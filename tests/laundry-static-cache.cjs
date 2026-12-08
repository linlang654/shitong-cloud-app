const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const scope = "https://example.com/shitong-cloud-app/";
const source = readFileSync(join(__dirname, "../sw.js"), "utf8");
const build = source.match(/const BUILD = "(\d+)"/)[1];

function setup() {
  const handlers = new Map();
  const entries = new Map();
  const calls = [];
  let offline = false;
  const key = (request) => request.url || request;
  const context = vm.createContext({
    self: { registration: { scope }, addEventListener: (event, handler) => handlers.set(event, handler) },
    caches: {
      async open() {
        return {
          async match(request) { return entries.get(key(request))?.clone(); },
          async put(request, response) { entries.set(key(request), response); },
        };
      },
    },
    URL,
    Response,
    async fetch(request, options) {
      calls.push([request.url, options?.cache]);
      if (offline) throw new TypeError("offline");
      return new Response(request.mode === "navigate" ? "html" : "static asset");
    },
  });
  vm.runInContext(source, context);
  async function request(path, { mode = "cors", method = "GET" } = {}) {
    const work = [];
    let result;
    handlers.get("fetch")({
      request: { url: new URL(path, scope).href, mode, method },
      respondWith: (response) => { result = response; },
      waitUntil: (promise) => { work.push(promise); },
    });
    const response = await result;
    await Promise.all(work);
    return response;
  }
  return { calls, entries, goOffline: () => { offline = true; }, request };
}

test("current-version static assets use the cache on a warm load", async () => {
  const app = setup();
  for (let visit = 0; visit < 2; visit += 1) {
    assert.equal(await (await app.request(`app.js?v=${build}`)).text(), "static asset");
  }
  assert.deepEqual(app.calls, [[`${scope}app.js?v=${build}`, undefined]]);
});

test("HTML revalidates online and falls back to the same shell without storing a lookup code", async () => {
  const app = setup();
  for (const code of ["first", "second"]) {
    assert.equal(await (await app.request(`p.html?code=${code}`, { mode: "navigate" })).text(), "html");
  }
  assert.deepEqual(app.calls.map((call) => call[1]), ["no-cache", "no-cache"]);
  assert.deepEqual([...app.entries.keys()], [scope + "p.html"]);
  app.goOffline();
  assert.equal(await (await app.request("p.html?code=third", { mode: "navigate" })).text(), "html");
  assert.equal((await app.request("courier.html", { mode: "navigate" })).type, "error");
});

test("other versions, backend requests, smartboard and writes bypass the service worker", async () => {
  const app = setup();
  for (const [path, options] of [
    ["app.js?v=125"],
    ["smartboard/", { mode: "navigate" }],
    [`smartboard/app.js?v=${build}`],
    ["https://fixture.supabase.co/rest/v1/orders"],
    [`app.js?v=${build}`, { method: "POST" }],
  ]) {
    assert.equal(await app.request(path, options), undefined);
  }
  assert.equal(app.calls.length, 0);
});

test("each entry defers the SDK and app in order and admin loads XLSX on demand", () => {
  for (const file of ["index.html", "factory.html", "courier.html", "track.html", "p.html"]) {
    const html = readFileSync(join(__dirname, "..", file), "utf8");
    const sdk = html.indexOf('<script defer src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"');
    const app = html.indexOf(`<script defer src="./app.js?v=${build}"`);
    assert.ok(sdk >= 0 && app > sdk, file);
    assert.equal(html.includes('src="./vendor/xlsx.full.min.js'), false, file);
  }
});
