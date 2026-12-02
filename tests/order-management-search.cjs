const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, '../app.js'), 'utf8');
const startup = source.lastIndexOf('\nif ("serviceWorker" in navigator)');
assert.ok(startup > 0);

function setup({ rpc } = {}) {
  const rows = Array.from({ length: 681 }, (_, index) => ({
    id: String(index + 1).padStart(4, '0'),
    order_no: `order-${index + 1}`,
    created_at: new Date(Date.UTC(2026, 10, 1, 0, index)).toISOString(),
    order_status: index === 0 ? '已出库' : '待取件',
    phone: index < 2 ? '13900000001' : '13900000002',
    order_items: [{ barcode: `261101${String(index + 1).padStart(3, '0')}` }],
  }));
  const requests = [];
  let failCursor;
  const client = {
    rpc,
    from(table) {
      assert.equal(table, 'orders');
      let cursor = '', limit, newestFirst = false, ids;
      let isOverdueRead = false;
      const query = {
        select(fields) { isOverdueRead = fields.includes('status_logs('); return this; },
        not() { return this; },
        in(key, values) { if (key === 'id') ids = values; return this; },
        order(key) { if (key === 'created_at') newestFirst = true; return this; },
        limit(size) { limit = size; return this; },
        gt(key, id) { assert.equal(key, 'id'); cursor = id; return this; },
        then(resolve) {
          requests.push({ cursor, limit, newestFirst });
          if (failCursor === cursor) return resolve({ error: new Error('offline') });
          const ordered = newestFirst ? rows.slice().reverse() : rows.filter((row) => row.id > cursor);
          const filtered = ids ? ordered.filter((row) => ids.includes(row.id)) : ordered;
          return resolve({ data: structuredClone((isOverdueRead ? filtered.filter((row) => row.order_status !== '已送达') : filtered).slice(0, limit)) });
        },
      };
      return query;
    },
  };
  const nodes = {
    orderSearch: { value: '', addEventListener(event, listener) { this[event] = listener; } },
    orderStatusFilter: { value: '', addEventListener(event, listener) { this[event] = listener; } },
    orderOverdueFilter: { value: '', addEventListener(event, listener) { this[event] = listener; } },
    orderCustomOverdueDays: {
      value: '',
      get valueAsNumber() { return this.value ? Number(this.value) : NaN; },
      classList: { toggle() {} },
      addEventListener(event, listener) { this[event] = listener; },
      reportValidity() { return true; },
      focus() {},
    },
    orderNextPage: { addEventListener(event, listener) { this[event] = listener; } },
    orderPreviousPage: { addEventListener(event, listener) { this[event] = listener; } },
    orderPageSummary: {},
    orderPagination: { classList: { toggle() {}, add() {} } },
    orderRows: { replaceChildren() { this.innerHTML = ''; } },
    orderFilterSummary: {},
  };
  const context = vm.createContext({
    URL, URLSearchParams, clearTimeout, setTimeout,
    window: { location: { search: '' } },
    document: { getElementById: (id) => nodes[id] },
    client, useServerSearch: Boolean(rpc),
  });
  vm.runInContext(source.slice(0, startup), context);
  vm.runInContext(`
    sb = client;
    currentUser = { id: 'staff' };
    isWashLabelBusinessProject = () => useServerSearch;
    renderOrderManagement = () => {
      bindOrderManagementFilters();
      return applyOrderFilters();
    };
    renderOrderRows = (rows) => rows.map((row) => row.order_no).join(', ');
  `, context);
  return { context, nodes, requests, rows, failAt: (cursor) => { failCursor = cursor; } };
}

test('historical order search goes beyond 500 and keeps the newest default list', async () => {
  const { context, nodes, requests } = setup();
  await context.loadOrderManagement();
  assert.deepEqual(requests, [{ cursor: '', limit: 500, newestFirst: true }]);
  assert.match(nodes.orderFilterSummary.textContent, /最近订单，共 500 单/);

  nodes.orderSearch.value = '13900000001';
  const firstSearch = context.applyOrderFilters();
  nodes.orderSearch.value = '261101001';
  await context.applyOrderFilters();
  await firstSearch;
  assert.deepEqual(requests.slice(1).map(({ cursor }) => cursor), ['', '0300', '0600']);
  assert.equal(nodes.orderRows.innerHTML, 'order-1');
  assert.match(nodes.orderFilterSummary.textContent, /全部订单，共 1 单/);

  nodes.orderSearch.value = '13900000001';
  await context.applyOrderFilters();
  assert.equal(nodes.orderRows.innerHTML, 'order-2, order-1');
  nodes.orderStatusFilter.value = '已出库';
  await context.applyOrderFilters();
  assert.equal(nodes.orderRows.innerHTML, 'order-1');
  nodes.orderSearch.value = '';
  nodes.orderStatusFilter.value = '';
  await context.applyOrderFilters();
  assert.equal(requests.length, 4);
  assert.match(nodes.orderFilterSummary.textContent, /最近订单，共 500 单/);
});

test('failed historical read shows an error and a later search retries from page one', async () => {
  const { context, nodes, failAt } = setup();
  await context.loadOrderManagement();
  failAt('0300');
  nodes.orderSearch.value = 'order-1';
  await context.applyOrderFilters();
  assert.match(nodes.orderFilterSummary.textContent, /历史订单读取失败/);
  assert.equal(nodes.orderRows.innerHTML, '');
  failAt(undefined);
  nodes.orderSearch.value = '261101002';
  await context.applyOrderFilters();
  assert.equal(nodes.orderRows.innerHTML, 'order-2');
});

test('business search sends filters to the server and loads only the requested page', async () => {
  const calls = [];
  const { context, nodes, requests } = setup({
    rpc: async (name, params) => {
      assert.equal(name, 'search_admin_orders');
      calls.push(structuredClone(params));
      const orderNo = params.p_keyword ? 'old-match' : `page-start-${params.p_offset}`;
      return { data: { rows: [{ order_no: orderNo }], total: params.p_keyword ? 1 : 125 } };
    },
  });
  await context.loadOrderManagement();
  assert.deepEqual(requests, []);
  assert.equal(calls[0].p_offset, 0);
  assert.equal(nodes.orderPageSummary.textContent, '第 1 / 3 页');
  nodes.orderNextPage.click();
  await new Promise(setImmediate);
  assert.equal(calls[1].p_offset, 50);
  assert.equal(nodes.orderRows.innerHTML, 'page-start-50');

  nodes.orderSearch.value = '139';
  nodes.orderSearch.input();
  nodes.orderSearch.value = '13900000001';
  nodes.orderSearch.input();
  await new Promise((resolve) => setTimeout(resolve, 350));
  assert.equal(calls.length, 3);
  assert.equal(calls[2].p_keyword, '13900000001');
  assert.equal(calls[2].p_offset, 0);
  assert.equal(nodes.orderRows.innerHTML, 'old-match');
});

test('a slow earlier request cannot overwrite newer business search results', async () => {
  const responses = [];
  const { context, nodes } = setup({
    rpc: (_name, params) => new Promise((resolve) => responses.push({
      complete: () => resolve({ data: { rows: [{ order_no: params.p_keyword || 'initial' }], total: 1 } }),
    })),
  });
  const initial = context.loadOrderManagement();
  responses.shift().complete();
  await initial;
  nodes.orderSearch.value = 'old';
  const previous = context.applyOrderFilters();
  nodes.orderSearch.value = 'new';
  const latest = context.applyOrderFilters();
  responses.pop().complete();
  await latest;
  responses.pop().complete();
  await previous;
  assert.equal(nodes.orderRows.innerHTML, 'new');
});

test('changing overdue days or stage preserves other filters and restarts at page one', async () => {
  const calls = [];
  const { context, nodes, rows } = setup({
    rpc: async (_name, params) => {
      calls.push(structuredClone(params));
      return { data: { rows: [], total: 125 } };
    },
  });
  const at = (hours) => new Date(Date.now() - hours * 3600000).toISOString();
  Object.assign(rows[0], {
    order_status: '已取件', order_no: '订单一',
    order_items: [{ id: 'i1', item_status: '已取件' }],
    status_logs: [{ status: '已取件', created_at: at(100) }],
  });
  Object.assign(rows[1], {
    order_status: '已取件', order_no: '订单二',
    order_items: [{ id: 'i2', item_status: '已取件' }],
    status_logs: [{ status: '已取件', created_at: at(25) }],
  });
  await context.loadOrderManagement();
  nodes.orderNextPage.click();
  await new Promise(setImmediate);
  assert.equal(calls.at(-1).p_offset, 50);

  nodes.orderStatusFilter.value = '已取件';
  nodes.orderSearch.value = '订单';
  nodes.orderOverdueFilter.value = 'overdue-day-4';
  nodes.orderOverdueFilter.change();
  await new Promise(setImmediate);
  assert.equal(nodes.orderRows.innerHTML, '订单一');
  assert.match(nodes.orderFilterSummary.textContent, /超时 4 天.*共 1 单/);
  assert.equal(nodes.orderPreviousPage.disabled, true);
  assert.equal(calls.length, 2);

  nodes.orderOverdueFilter.value = 'overdue-record';
  nodes.orderOverdueFilter.change();
  await new Promise(setImmediate);
  assert.equal(nodes.orderRows.innerHTML, '订单二, 订单一');
  assert.match(nodes.orderFilterSummary.textContent, /取件后未录单.*共 2 单/);

  nodes.orderOverdueFilter.value = 'custom';
  nodes.orderOverdueFilter.change();
  await new Promise(setImmediate);
  assert.match(nodes.orderFilterSummary.textContent, /全部超时订单.*共 2 单/);
  nodes.orderCustomOverdueDays.value = '1';
  nodes.orderCustomOverdueDays.change();
  await new Promise(setImmediate);
  assert.equal(nodes.orderRows.innerHTML, '订单二');
  assert.match(nodes.orderFilterSummary.textContent, /超时 1 天.*共 1 单/);

  const snapshot = await context.loadOrderOverdueSnapshot();
  assert.equal(snapshot.counts['overdue-record'], 2);
});

test('overdue stages use their own event and threshold, including mixed orders', () => {
  const { context } = setup();
  const now = Date.UTC(2026, 11, 2);
  const at = (hours) => new Date(now - hours * 3600000).toISOString();
  const order = {
    order_status: '待取件', order_time: at(48), pay_time: at(47), updated_at: at(1),
    status_logs: [
      { status: '已取件', created_at: at(90) },
      { item_id: 'record', status: '已补取', created_at: at(24) },
      { item_id: 'within', status: '已补取', created_at: at(23.99) },
      { item_id: 'factory', status: '清洗中', created_at: at(3) },
      { item_id: 'out', status: '配送中', created_at: at(2) },
    ],
    order_items: [
      { id: 'pickup', item_status: '待取件' },
      { id: 'record', item_status: '已取件' },
      { id: 'within', item_status: '已取件' },
      { id: 'factory', item_status: '清洗中', factory_scans: [{ scan_type: 'factory_in', created_at: at(72) }] },
      { id: 'out', item_status: '配送中', factory_scans: [{ scan_type: 'factory_out', created_at: at(48) }] },
      { id: 'returned', item_status: '退洗', wash_decision: 'return_cancelled', factory_scans: [{ scan_type: 'factory_in', created_at: at(200) }] },
      { id: 'delivered', item_status: '已送达', factory_scans: [{ scan_type: 'factory_out', created_at: at(120) }] },
    ],
  };
  const stages = (row) => structuredClone(context.orderOverdueStages(row, now));
  assert.deepEqual(stages(order), [
    { key: 'overdue-outbound', hours: 72 }, { key: 'overdue-pickup', hours: 48 },
    { key: 'overdue-delivery', hours: 48 }, { key: 'overdue-record', hours: 24 },
  ]);
  assert.deepEqual(stages({ ...order, order_status: '已完结' }), []);
  assert.deepEqual(stages({ ...order, order_items: [order.order_items[2]] }), []);
  assert.deepEqual(stages({ ...order, order_items: [{ id: 'missing', item_status: '已入厂' }], updated_at: at(900) }), []);
  assert.deepEqual(stages({ ...order, order_items: [{ id: 'pickup', item_status: '未找到' }], order_time: at(47.99) }), []);
  assert.deepEqual(stages({ ...order, order_items: [{ id: 'return', item_status: '退洗', wash_decision: 'return_pending', factory_scans: [{ scan_type: 'factory_in', created_at: at(80) }] }],
    status_logs: [{ status: '已取件', created_at: at(95) }] }), [{ key: 'overdue-outbound', hours: 80 }]);
});
