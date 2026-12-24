const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = readFileSync(join(__dirname, "../app.js"), "utf8");
const app = source.slice(0, source.lastIndexOf('\nif ("serviceWorker" in navigator)'));

function setup({ denyClipboard = false, missingPhoto = false, switchUser = false } = {}) {
  const signed = [];
  const fetched = [];
  let clipboardStarted = false;
  let copied;
  let downloadHidden = true;
  const status = {};
  const png = new Blob(["sheet"], { type: "image/png" });
  const download = { classList: { add() { downloadHidden = true; }, remove() { downloadHidden = false; } } };
  const result = {
    classList: { add() {}, remove() {} },
    querySelector: (selector) => selector === '[role="status"]' ? status : download,
  };
  const group = {
    isConnected: true,
    closest: () => null,
    querySelector: () => result,
    querySelectorAll(selector) {
      assert.equal(selector, "[data-exception-ticket]:not(.hidden)");
      return ["first", "second"].map((id) => ({ dataset: { exceptionTicket: id } }));
    },
  };
  const button = { disabled: false, closest: () => group };
  const context = vm.createContext({
    URL, URLSearchParams, window: { location: { search: "" } },
    document: {
      createElement(tagName) {
        assert.equal(tagName, "canvas");
        return {
          getContext: () => ({ fillRect() {}, drawImage() {} }),
          toBlob(callback, type) { assert.equal(type, "image/png"); callback(png); },
        };
      },
    },
    navigator: { clipboard: { async write(items) {
      clipboardStarted = true;
      assert.equal(items.length, 1);
      if (denyClipboard) throw new Error("Clipboard denied");
      copied = await items[0].format["image/png"];
    } } },
    ClipboardItem: class { constructor(format) { this.format = format; } },
    async fetch(url) {
      fetched.push(url);
      return { ok: true, async blob() { return new Blob(["fixture"]); } };
    },
    async createImageBitmap() { return { width: 100, height: 200, close() {} }; },
    client: { storage: { from(bucket) {
      assert.equal(bucket, "exception-evidence");
      return { async createSignedUrls(paths) {
        assert.ok(clipboardStarted);
        signed.push(...paths);
        if (switchUser) run('currentUser = { id: "other" }');
        return { data: paths.filter((path) => !missingPhoto || path !== "c")
          .map((path) => ({ path, signedUrl: "https://example.invalid/" + path })) };
      } };
    } } },
  });
  const run = (script) => vm.runInContext(script, context);
  run(app);
  run(`
    sb = client; currentUser = { id: "admin" }; currentProfile = { role: "admin" };
    currentExceptionTickets = [
      { id: "first", evidence_paths: ["a", "b"] },
      { id: "second", evidencePaths: ["b", "c"] },
      { id: "filtered", evidence_paths: ["excluded"] }
    ];
  `);
  return { context, button, group, run, signed, fetched, status, png, copied: () => copied, downloadHidden: () => downloadHidden };
}

test("one clipboard write uses all visible photos in customer-group order, without duplicate links", async () => {
  const s = setup();
  await s.context.copyExceptionGroupPhotos(s.button);
  assert.deepEqual(s.signed, ["a", "b", "c"]);
  assert.deepEqual(s.fetched, ["https://example.invalid/a", "https://example.invalid/b", "https://example.invalid/c"]);
  assert.equal(s.copied(), s.png);
  assert.match(s.status.textContent, /已复制 3 张/);
});

test("a missing link leaves the clipboard untouched instead of silently copying a partial sheet", async () => {
  const s = setup({ missingPhoto: true });
  await s.context.copyExceptionGroupPhotos(s.button);
  assert.equal(s.copied(), undefined);
  assert.equal(s.fetched.length, 0);
  assert.match(s.status.textContent, /读取失败/);
});

test("clipboard denial keeps a downloadable sheet and an account change cancels the copy", async () => {
  const denied = setup({ denyClipboard: true });
  await denied.context.copyExceptionGroupPhotos(denied.button);
  assert.equal(denied.downloadHidden(), false);
  assert.match(denied.status.textContent, /可下载/);
  const switched = setup({ switchUser: true });
  await switched.context.copyExceptionGroupPhotos(switched.button);
  assert.equal(switched.copied(), undefined);
  assert.equal(switched.downloadHidden(), true);
  assert.equal(switched.fetched.length, 0);
});

test("ticket copy stays separate even with a shared customer and barcode", async () => {
  const s = setup();
  s.run(`currentExceptionTickets = [
    { id: "first", evidence_paths: ["a","b"] },
    { id: "empty", evidence_paths: [] },
    { id: "second", evidence_paths: ["c","d","e","f","g"] }
  ].map(t => ({ ...t, barcode: "261223003", orders: { phone: "123" }, order_items: {}, status: "待客服" }))`);
  const cards = s.run("currentExceptionTickets.map(renderExceptionTicketCard)");
  assert.match(cards[0], /复制本条图片（2张）/);
  assert.doesNotMatch(cards[1], /data-copy-ticket-photos/);
  assert.match(cards[2], /复制本条图片（5张）/);
  for (const [id, expected] of [["first", ["a","b"]], ["empty", []], ["second", ["c","d","e","f","g"]]]) {
    const card = { ...s.group, dataset: { exceptionTicket: id } };
    await s.context.copyExceptionGroupPhotos({ closest: selector => selector.includes("[data-exception-ticket]") ? card : s.group });
    assert.deepEqual(s.signed.splice(0), expected);
  }
  await s.context.copyExceptionGroupPhotos(s.button);
  assert.deepEqual(s.signed, ["a","b","c","d","e","f","g"]);
});
