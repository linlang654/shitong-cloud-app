const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = readFileSync(join(__dirname, "../app.js"), "utf8");
const app = source.slice(0, source.lastIndexOf('\nif ("serviceWorker" in navigator)'));

function renderers(search = "") {
  const context = vm.createContext({
    URL, URLSearchParams, window: { location: { search } }, document: {},
  });
  vm.runInContext(app, context);
  return context;
}

test("a saved delivery code creates a collapsed, in-page photo preview", () => {
  const { renderOrderTimelineNote } = renderers();
  const html = renderOrderTimelineNote({
    status: "已送达",
    note: "配送员整单确认本次送达（1件）；送达凭证：123456abcd",
  });
  assert.match(html, /配送员整单确认送达（1件）/);
  assert.match(html, /<details [^>]+data-proof-code="123456abcd" data-proof-url=""/);
  assert.match(html, /<summary>查看送达凭证<\/summary>/);
  assert.doesNotMatch(html, /<img\b|<a\b|target=|123456abcd<\//);
  assert.match(renderers("?env=original").renderOrderTimelineNote({
    status: "已送达", note: "配送员整单确认本次送达（1件）；送达凭证：123456ABCD",
  }), /data-proof-code="123456abcd"/);
});

test("legacy receipt notes reveal only delivery photos on the active project's storage", () => {
  const { renderOrderTimelineNote } = renderers();
  const origin = "https://bjlimqtrkdokmjpdcraa.supabase.co";
  const valid = origin + "/storage/v1/object/public/return-delivery-proof/order/photo.jpg";
  const renderPhoto = (url) => renderOrderTimelineNote({
    status: "已送达", note: "配送员整单确认本次送达（2件）；送达照片：" + url,
  });
  assert.ok(renderPhoto(valid).includes('data-proof-url="' + valid + '"'));
  assert.doesNotMatch(renderPhoto(valid.replace(origin, "https://example.invalid")), /<details\b/);
  assert.doesNotMatch(renderPhoto(valid.replace("return-delivery-proof", "other-bucket")), /<details\b/);
  assert.doesNotMatch(renderPhoto("javascript:alert(1)"), /<details\b/);
});

test("ordinary notes remain plain escaped text", () => {
  const { renderOrderTimelineNote } = renderers();
  assert.equal(renderOrderTimelineNote({ status: "已送达", note: "手工备注；送达凭证：123456abcd" }),
    "<p>手工备注；送达凭证：123456abcd</p>");
  assert.equal(renderOrderTimelineNote({ status: "异常", note: "<script>example</script>" }),
    "<p>&lt;script&gt;example&lt;/script&gt;</p>");
});

test("student results show a receipt for the same order even after a newer note", () => {
  const { renderStudentOrder } = renderers();
  const receipt = "配送员整单确认本次送达（1件）；送达凭证：123456abcd";
  const order = { order_no: "fixture", customer_name: "测试", order_status: "已送达", items: [],
    logs: [{ status: "已送达", note: receipt }, { status: "异常", note: "电话已联系" }] };
  const html = renderStudentOrder({ ...order, latest_note: "电话已联系" });
  assert.match(html, /最新记录：电话已联系/);
  assert.match(html, /data-proof-code="123456abcd"/);
  assert.doesNotMatch(html, /<img\b|target=/);
  const fresh = renderStudentOrder({ ...order, latest_note: receipt });
  assert.equal((fresh.match(/查看送达凭证/g) || []).length, 1);
  assert.doesNotMatch(fresh, /送达凭证：123456abcd/);
});

test("opening a photo queries once, renders it in place, and reuses it when reopened", async () => {
  const context = renderers();
  const calls = [];
  const photoPath = "order/proof.jpg";
  context.client = {
    async rpc(name, params) {
      calls.push(["rpc", name, params.target_code]);
      return { data: [{ delivery_photo_path: photoPath }] };
    },
    storage: { from(bucket) {
      assert.equal(bucket, "return-delivery-proof");
      return { getPublicUrl: (path) => ({ data: { publicUrl: "https://example.invalid/" + path } }) };
    } },
  };
  context.document.createElement = (tag) => {
    assert.equal(tag, "img");
    return { set src(url) {
      calls.push(["photo", url]);
      this.onload();
    } };
  };
  vm.runInContext("sb = client", context);
  const content = {
    dataset: {},
    querySelector() { return this.image; },
    replaceChildren(image) { this.image = image; },
  };
  const details = { isConnected: true, open: false, dataset: { proofCode: "123456abcd" }, querySelector: () => content };
  await context.loadInlineDeliveryProof(details);
  assert.equal(calls.length, 0);
  details.open = true;
  await Promise.all([context.loadInlineDeliveryProof(details), context.loadInlineDeliveryProof(details)]);
  assert.deepEqual(calls, [["rpc", "get_return_delivery_proof", "123456abcd"], ["photo", "https://example.invalid/" + photoPath]]);
  assert.equal(content.image.alt, "送达照片");
  await context.loadInlineDeliveryProof(details);
  assert.equal(calls.length, 2);
});
