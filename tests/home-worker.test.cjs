const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const home = "https://example.org/ai-math-frontier/";
const worker = fs.readFileSync(require.resolve("../home-worker.js"), "utf8");
const page = tag => new Response(tag, { headers: { etag: tag, "content-type": "text/html" } });

function visit(fetch, url = home) {
  const handlers = {};
  const state = { copy: page("before"), messages: [] };
  const cache = {
    match: async () => state.copy,
    put: async (key, response) => { state.copy = response; },
  };
  vm.runInNewContext(worker, {
    self: {
      registration: { scope: home },
      addEventListener: (name, fn) => { handlers[name] = fn; },
      clients: { get: async () => ({ postMessage: message => state.messages.push(message) }) },
    },
    caches: { open: async () => cache }, fetch,
  });
  handlers.fetch({
    request: { method: "GET", mode: "navigate", url },
    resultingClientId: "test",
    respondWith(response) { state.response = response; },
    waitUntil(promise) { state.done = promise; },
  });
  return state;
}

test("cached navigation is independent of the network and a new page triggers an update notice", async () => {
  let finish;
  const state = visit(() => new Promise(resolve => { finish = resolve; }));
  assert.equal(await (await state.response).text(), "before");
  finish(page("after"));
  await state.done;
  assert.equal(await state.copy.text(), "after");
  assert.deepEqual(state.messages, ["frontier-update"]);
});

test("an offline visit or an invalid response preserves the previous homepage", async () => {
  for (const fetch of [async () => { throw Error("offline"); }, async () => new Response("", { status: 503 })]) {
    const state = visit(fetch);
    await state.done;
    assert.equal(await state.response, state.copy);
    assert.deepEqual(state.messages, []);
  }
});

test("data, explicit refresh URLs and other projects bypass the homepage cache", () => {
  for (const url of [home + "archive.json", home + "?latest", "https://example.org/other/"]) {
    assert.equal(visit(() => assert.fail("unexpected request"), url).response, undefined);
  }
});

test("installing the complete archive retires only this site's preview cache", async () => {
  const handlers = {}, calls = [], messages = [];
  const cache = { put: async (key, value) => { assert.equal(await value.text(), 'complete'); calls.push(key); } };
  const clients = { claim: async () => calls.push('claim'), matchAll: async () => [{postMessage: m => messages.push(m)}] };
  vm.runInNewContext(worker, {
    self: { registration: {scope: home}, addEventListener: (name, fn) => handlers[name] = fn,
      skipWaiting: async () => calls.push('activate'), clients },
    caches: {open: async name => {assert.equal(name, 'frontier-home:complete:' + home); return cache;},
      delete: async name => {calls.push(name); return true;}},
    fetch: async (url, options) => {assert.equal(url, home); assert.equal(options.cache, 'reload');return page('complete');}
  });
  let done;
  handlers.install({waitUntil: p => {done = p;}}); await done;
  handlers.activate({waitUntil: p => {done = p;}}); await done;
  assert.deepEqual(calls, [home, 'activate', 'frontier-home:' + home, 'claim']);
  assert.deepEqual(messages, ['frontier-update']);
});
