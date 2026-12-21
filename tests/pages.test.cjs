const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const { buildPages } = require("../scripts/build-pages.cjs");

const files = buildPages();
const html = files["index.html"];
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const archive = JSON.parse(files["archive.json"]);
const { version, events } = archive;

function runtime(fetch) {
  const context = vm.createContext({ document: { querySelector: () => ({}) }, URL, fetch });
  vm.runInContext(script.replace(/init\(\);\s*$/, ""), context);
  return context;
}

test("the page includes counts and a small preview without blocking assets", () => {
  assert.doesNotMatch(html, /<script src=|<link rel="stylesheet"|const SEED_EVENTS =/);
  assert.ok(html.includes(`id="stat-total">${events.length}</strong>`));
  const preview = vm.runInContext("SEED_BUNDLE.preview", runtime());
  assert.equal(preview.length, 4);
  assert.equal(preview[0].date, events.map(e => e.date).sort().at(-1));
  assert.ok(preview.every(item => events.some(e => e.id === item.id)));
});

test("fresh and older clients load complete archives, previous release gets only changes", async () => {
  const requests = [];
  const ctx = runtime(async url => {
    requests.push(url);
    return { ok: true, json: async () => JSON.parse(files[url.split("?")[0]]) };
  });
  assert.deepEqual(await ctx.loadSeeds(0), archive);
  const history = await ctx.loadSeeds(version - 2);
  assert.deepEqual(history.events, events);
  const delta = await ctx.loadSeeds(version - 1);
  const revisions = history.revisions[version] || [];
  const ids = new Set([...(history.migrations[version] || []), ...revisions.map(e => e.id)]);
  assert.deepEqual(delta.events, events.filter(e => ids.has(e.id)));
  assert.deepEqual(delta.revisions[version] || [], revisions);
  assert.deepEqual(requests, ["archive", "history", "update"].map(name => name + ".json?v=" + version));
});

test("a current local archive needs no fetch or migration", async () => {
  const ctx = runtime(() => assert.fail("unexpected download"));
  vm.runInContext(`
    bindEvents = () => {};
    setArchiveReady = () => {};
    openDatabase = async () => ({});
    storedVersion = async () => SEED_VERSION;
    getEvents = async () => [{id: 'local'}];
    render = () => {};
  `, ctx);
  await ctx.init();
  assert.equal(vm.runInContext("state.events[0].id", ctx), "local");
});

test("a stale response cannot advance the database marker", async () => {
  const ctx = runtime(async () => ({ok: true, json: async () => ({...archive, version: version - 1})}));
  await assert.rejects(ctx.loadSeeds(0), /版本不匹配/);
});

test("filtering reuses existing cards and hides empty months", () => {
  const ctx = runtime();
  const card = { hidden: false };
  const section = { hidden: false };
  ctx.group = { section, cards: [{ event: { title: "一条记录", domain: "math", sources: [{title: "BSD"}] }, card }] };
  vm.runInContext("timelineGroups = [group]; state.search = 'other'; filterTimeline()", ctx);
  assert.ok(card.hidden && section.hidden);
  vm.runInContext("state.search = 'bsd'; filterTimeline()", ctx);
  assert.ok(!card.hidden && !section.hidden);
  assert.equal(vm.runInContext("elements.visibleCount.textContent", ctx), 1);
});
