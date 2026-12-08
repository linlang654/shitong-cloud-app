const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, '../app.js'), 'utf8');
const startup = source.lastIndexOf('\nif ("serviceWorker" in navigator)');
assert.ok(startup > 0);

function setup(tasks, failingTable, historyRpc) {
  const panel = { innerHTML: '' };
  const search = {value: ''};
  const errors = [];
  const reads = [];
  const client = {
    rpc: historyRpc,
    from(table) {
      return {
        select() { return this; },
        or(expression) { this.scope = expression; return this; },
        in(key, ids) { (this.filters ||= []).push([key, ids]); return this; },
        order(field, { ascending }) {
          assert.equal(field, 'id');
          assert.equal(ascending, true);
          return this;
        },
        limit(size) { this.size = size; return this; },
        gt(field, id) {
          assert.equal(field, 'id');
          this.after = id;
          return this;
        },
        then(resolve) {
          reads.push([table, this.after, this.scope]);
          if (table === failingTable) return resolve({ error: { message: 'timeout' } });
          let rows = tasks[table] || [];
          if (this.scope) {
            const [, mode, statuses, dateField, date] = /^status\.(in|not\.in)\.\(([^)]+)\),(\w+)\.eq\.([^,]+)/.exec(this.scope);
            rows = rows.filter(row => (statuses.split(',').includes(row.status) !== (mode === 'not.in'))
              || row[dateField] === date || row.updated_at?.slice(0, 10) === date);
          }
          for (const [key, ids] of this.filters || []) {
            rows = rows.filter(row => ids.includes(key === 'order_items.order_id' ? row.order_items?.order_id : row[key]));
          }
          resolve({ data: rows.filter((row) => !this.after || row.id > this.after).slice(0, this.size) });
        },
      };
    },
  };
  const context = vm.createContext({
    client,
    URL,
    URLSearchParams,
    navigator: { userAgent: 'test' },
    window: { location: { search: '' } },
    document: {
      body: { dataset: { appMode: 'courier' } },
      getElementById: (id) => id === 'courierRouteTaskList' ? panel : id === 'courierSearch' ? search : null,
    },
    console: { error: (...args) => errors.push(args) },
  });
  const app = source.slice(0, startup);
  vm.runInContext(historyRpc ? app.replace(/const LAUNDRY_PERFORMANCE_READS_ENABLED = [^;]+/, "const LAUNDRY_PERFORMANCE_READS_ENABLED = true") : app, context);
  vm.runInContext(`sb = client;
    currentUser = { id: 'courier' };
    retryPickupSchemaAvailable = true;
    todayDate = () => '2026-11-11';
  `, context);
  return { context, panel, reads, errors, search };
}

function oldTasks(status) {
  return Array.from({ length: 1005 }, (_, index) => ({
    id: String(index).padStart(4, '0'),
    pickup_date: '2026-10-01',
    outbound_date: '2026-10-01',
    status,
  }));
}

function order(id, customer_name) {
  return { id, customer_name, school: '师大', campus: '东区', building: '2栋', order_items: [] };
}

test('completed courier cards expose the proof only through a click and keep the SMS link', () => {
  const { context } = setup({});
  const photoUrl = 'https://example.invalid/delivery-proof.jpg';
  context.client.storage = {
    from(bucket) {
      assert.equal(bucket, 'return-delivery-proof');
      return { getPublicUrl: () => ({ data: { publicUrl: photoUrl } }) };
    },
  };
  const html = context.renderCourierReturnCard({
    key: 'delivered-order',
    order: order('delivered-order', '测试客户'),
    records: [{ item: { barcode: '261208001' }, task: {
      id: 'delivered-task', status: '已送达', delivery_photo_path: 'fixture.jpg', delivery_short_code: '123456789a',
    } }],
  }, true);
  assert.doesNotMatch(html, /<img\b/);
  assert.match(html, /data-preview-images="return-proof-delivered-order">查看送达照片/);
  assert.match(html, /发送已送达短信/);
  assert.match(decodeURIComponent(html), /p\.html\?env=temporary&c=123456789a/);
  const stored = vm.runInContext('imagePreviewMap.get("return-proof-delivered-order")', context);
  assert.deepEqual(Array.from(stored), [photoUrl]);
});

test('initial load skips old tasks and preserves future pickups and partial deliveries', async () => {
  const { context, panel, reads } = setup({
    pickup_tasks: [
      ...oldTasks('已取件'),
      { id: 'new-1', pickup_date: '2026-11-11', status: '待取件', orders: order('p1', '今日取件') },
      { id: 'new-2', pickup_date: '2026-11-12', status: '待取件', orders: order('p2', '明天取件') },
    ],
    pickup_retry_tasks: [
      ...oldTasks('已补取'),
      { id: 'new-3', pickup_date: '2026-11-11', status: '待补取', order_items: { id: 'i1', orders: order('p3', '今日补取') } },
    ],
    return_tasks: [
      ...oldTasks('已送达'),
      { id: 'old-related', status: '已送达', outbound_date: '2026-10-02', order_items: {
        id: 'old-item', order_id: 'p4', barcode: 'older-delivery', orders: order('p4', '今日送回'),
      } },
      { id: 'new-4', outbound_date: '2026-11-11', status: '待送回', order_items: { id: 'i2', order_id: 'p4', orders: order('p4', '今日送回') } },
    ],
  });
  await context.loadCourierTasks();
  for (const table of ['pickup_tasks', 'pickup_retry_tasks', 'return_tasks']) {
    const scoped = reads.filter(([name, , scope]) => name === table && scope);
    assert.equal(scoped.length, 1);
    assert.equal(scoped[0][1], undefined);
  }
  assert.match(panel.innerHTML, /<strong>3<\/strong><span>全部待取/);
  assert.match(panel.innerHTML, /已到期取件 2 · 未来预约 1/);
  assert.match(panel.innerHTML, /<strong>1<\/strong><span>其中补取/);
  assert.match(panel.innerHTML, /<strong>1<\/strong><span>待送回/);
  assert.match(panel.innerHTML, /今日取件/);
  assert.match(panel.innerHTML, /今日补取/);
  assert.match(panel.innerHTML, /今日送回/);
  assert.match(panel.innerHTML, /older-delivery/);
  assert.doesNotMatch(panel.innerHTML, /明天取件/);
});

test('a failed courier request shows a load error instead of an empty-list claim', async () => {
  const { context, panel, errors } = setup({}, 'pickup_tasks');
  await context.loadCourierTasks();
  assert.equal(errors.length, 1);
  assert.match(panel.innerHTML, /取件任务加载失败/);
  assert.doesNotMatch(panel.innerHTML, /当前没有未完成/);
});


test('a keyword still searches past the initial page of historical tasks', async () => {
  const tasks = oldTasks('已取件');
  tasks.at(-1).orders = order('p1', '早期记录');
  const { context, reads, panel, search } = setup({pickup_tasks: tasks});
  await context.loadCourierTasks();
  assert.doesNotMatch(panel.innerHTML, /早期记录/);

  search.value = '早期记录';
  await context.loadCourierTasks();
  assert.match(panel.innerHTML, /早期记录/);
  assert.deepEqual(reads.filter(([table, , scope]) => table === 'pickup_tasks' && !scope).map(([, after]) => after),
    [undefined, '0299', '0599', '0899']);
});

test('gated history search pages candidates and retains exact phrase matches without reading all historical tasks', async () => {
  const tasks = oldTasks('已取件');
  const matching = { ...tasks.at(-1), orders: order('old-1', '客户旧订单 东区') };
  const nearMatch = { ...tasks.at(-2), orders: order('old-2', '客户旧订单 其他') };
  const calls = [];
  const s = setup({ pickup_tasks: tasks }, undefined, async (name, input) => {
    calls.push([name, input.p_term, input.p_after]);
    return { data: input.p_after
      ? { pickup: [matching], retries: [], returns: [], next_cursor: null }
      : { pickup: [nearMatch], retries: [], returns: [], next_cursor: 'next' } };
  });
  s.search.value = '客户旧订单 东区';
  await s.context.loadCourierTasks();
  assert.match(s.panel.innerHTML, /客户旧订单 东区/);
  assert.doesNotMatch(s.panel.innerHTML, /客户旧订单 其他/);
  assert.ok(s.reads.every(([, , scope]) => scope));
  assert.deepEqual(calls, [
    ['search_laundry_courier_history', '客户旧订单', null],
    ['search_laundry_courier_history', '客户旧订单', 'next'],
  ]);
});

test('candidate results for an older search cannot replace a newer term', async () => {
  let completeOldSearch;
  const oldSearch = new Promise((resolve) => { completeOldSearch = resolve; });
  function result(name) {
    return { data: { pickup: [{ id: name, status: '已取件', orders: order(name, name) }], retries: [], returns: [] } };
  }
  const s = setup({}, undefined, async (_name, params) => params.p_term === '旧搜索' ? oldSearch : result('新搜索'));
  s.search.value = '旧搜索';
  const pending = s.context.loadCourierTasks();
  s.search.value = '新搜索';
  await s.context.loadCourierTasks();
  completeOldSearch(result('旧搜索'));
  await pending;
  assert.match(s.panel.innerHTML, /新搜索/);
  assert.doesNotMatch(s.panel.innerHTML, /旧搜索/);
});

test('a confirmed pickup updates the displayed list while the audit request is still pending', async () => {
  const original = order('p1', '今日取件');
  original.order_items = [{ id: 'i1', barcode: '123456789', item_status: '待取件' }];
  const { context, panel, reads, errors } = setup({
    pickup_tasks: [{ id: 'p1', status: '待取件', pickup_date: '2026-11-11', orders: original }],
  });
  await context.loadCourierTasks();
  const initialReadCount = reads.length;
  let completeLog;
  context.requestAnimationFrame = () => {};
  context.audit = new Promise((resolve) => { completeLog = resolve; });
  context.alert = (message) => { throw new Error(message); };
  context.client.from = (table) => ({
    update() { return this; },
    eq() { return this; },
    in() { return this; },
    select() { return this; },
    maybeSingle() { return this; },
    then(resolve) {
      return resolve({ data: table === 'pickup_tasks' ? { id: 'p1' } : [{ id: 'i1', item_status: '已取件' }] });
    },
  });
  vm.runInContext('insertLog = () => audit;', context);
  const saving = context.updatePickup('p1', 'p1', '已取件');
  await new Promise(setImmediate);
  assert.match(panel.innerHTML, /已处理/);
  assert.doesNotMatch(panel.innerHTML, /data-pickup="p1"/);
  assert.equal(vm.runInContext('courierPickupBusyTaskId', context), '');
  assert.equal(reads.length, initialReadCount);
  assert.equal(errors.length, 0);
  completeLog({ error: null });
  await saving;
});
