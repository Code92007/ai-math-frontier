const assert = require("node:assert/strict");
const test = require("node:test");
const vm = require("node:vm");
const { buildPages } = require("../scripts/build-pages.cjs");

const files = buildPages();
const html = files["index.html"];
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const archive = JSON.parse(files["archive.json"]);
const { version, events } = archive;
const plain = value => JSON.parse(JSON.stringify(value));

function runtime() {
  const context = vm.createContext({ document: { querySelector: () => ({}) }, URL,
    fetch: () => assert.fail("archive must work without a network request"),
    console: {error() {}} });
  vm.runInContext(script.replace(/init\(\);\s*$/, ""), context);
  return context;
}

test("the self-contained page includes every historical event and its migration history", () => {
  assert.doesNotMatch(html, /<script src=|<link rel="stylesheet"|const SEED_EVENTS =/);
  assert.ok(html.includes(`id="stat-total">${events.length}</strong>`));
  const bundle = plain(vm.runInContext("SEED_BUNDLE", runtime()));
  const history = JSON.parse(files["history.json"]);
  assert.deepEqual(bundle.events, events);
  assert.deepEqual(bundle.migrations, history.migrations);
  assert.deepEqual(bundle.revisions, history.revisions);
  assert.equal(events.filter(e => e.domain === "cp").length, 12);
});

test("the linear subset sum tutorial reaches existing archives through the competition timeline", () => {
  const id = "cp-2026-umnik-linear-subset-sum";
  const history = JSON.parse(files["history.json"]);
  assert.ok(history.migrations[29].includes(id));
  const tutorial = events.find(e => e.id === id);
  assert.equal(tutorial.domain, "cp");
  assert.ok(tutorial.sources.some(s => s.url === "https://codeforces.com/blog/entry/160077"));
});

test("fresh and outdated clients can load the complete archive even when fetch fails", async () => {
  for (const localVersion of [0, version - 2, version - 1]) {
    const bundle = plain(await runtime().loadSeeds(localVersion));
    assert.deepEqual(bundle.events, events);
  }
});

test("a current local archive preserves local records without running seed migration", async () => {
  const ctx = runtime();
  vm.runInContext(`
    bindEvents = () => {};
    setArchiveReady = () => {};
    openDatabase = async () => ({});
    storedVersion = async () => SEED_VERSION;
    getEvents = async () => [{id: 'local'}];
    ensureSeedData = () => { throw new Error('unexpected migration'); };
    render = () => {};
  `, ctx);
  await ctx.init();
  assert.equal(vm.runInContext("state.events[0].id", ctx), "local");
});

test("all public records remain available when browser storage fails", async () => {
  const ctx = runtime();
  vm.runInContext(`
    bindEvents = () => {};
    setArchiveReady = ready => { state.canSave = ready; };
    openDatabase = async () => { throw new Error('storage disabled'); };
    render = () => {};
  `, ctx);
  await ctx.init();
  assert.deepEqual(plain(vm.runInContext("state.events", ctx)), events);
  assert.equal(vm.runInContext("state.canSave", ctx), false);
  assert.match(vm.runInContext("elements.loading.textContent", ctx), /仍可浏览/);
});

test("failed local updates keep edits and deletions instead of replacing them with public seeds", async () => {
  const ctx = runtime();
  vm.runInContext(`
    bindEvents = () => {};
    setArchiveReady = ready => { state.canSave = ready; };
    openDatabase = async () => ({});
    storedVersion = async () => SEED_VERSION - 1;
    getEvents = async () => [{id: 'local', title: '我的编辑'}];
    ensureSeedData = async () => { throw new Error('quota exceeded'); };
    render = () => {};
  `, ctx);
  await ctx.init();
  assert.equal(vm.runInContext("state.events.length", ctx), 1);
  assert.equal(vm.runInContext("state.events[0].title", ctx), "我的编辑");
  assert.equal(vm.runInContext("state.canSave", ctx), true);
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
