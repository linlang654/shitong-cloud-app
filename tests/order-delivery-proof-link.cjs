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

test("a saved delivery code is a clickable link for the active environment", () => {
  const { renderOrderTimelineNote } = renderers();
  const html = renderOrderTimelineNote({
    status: "已送达",
    note: "配送员整单确认本次送达（1件）；送达凭证：123456abcd",
  });
  assert.match(html, /配送员整单确认送达（1件）/);
  assert.match(html, /p\.html\?env=temporary&amp;c=123456abcd" target="_blank" rel="noopener noreferrer">查看送达凭证/);
  assert.doesNotMatch(html, /<img\b/);
  assert.match(renderers("?env=original").renderOrderTimelineNote({
    status: "已送达", note: "配送员整单确认本次送达（1件）；送达凭证：123456ABCD",
  }), /p\.html\?env=original&amp;c=123456abcd/);
});

test("legacy receipt notes link only to delivery photos on the active project's storage", () => {
  const { renderOrderTimelineNote } = renderers();
  const origin = "https://bjlimqtrkdokmjpdcraa.supabase.co";
  const valid = origin + "/storage/v1/object/public/return-delivery-proof/order/photo.jpg";
  const renderPhoto = (url) => renderOrderTimelineNote({
    status: "已送达", note: "配送员整单确认本次送达（2件）；送达照片：" + url,
  });
  assert.ok(renderPhoto(valid).includes('href="' + valid + '"'));
  assert.doesNotMatch(renderPhoto(valid.replace(origin, "https://example.invalid")), /<a\b/);
  assert.doesNotMatch(renderPhoto(valid.replace("return-delivery-proof", "other-bucket")), /<a\b/);
  assert.doesNotMatch(renderPhoto("javascript:alert(1)"), /<a\b/);
});

test("ordinary notes remain plain escaped text", () => {
  const { renderOrderTimelineNote } = renderers();
  assert.equal(renderOrderTimelineNote({ status: "已送达", note: "手工备注；送达凭证：123456abcd" }),
    "<p>手工备注；送达凭证：123456abcd</p>");
  assert.equal(renderOrderTimelineNote({ status: "异常", note: "<script>example</script>" }),
    "<p>&lt;script&gt;example&lt;/script&gt;</p>");
});
