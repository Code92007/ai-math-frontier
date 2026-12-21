// Build a single-response shell. The source checkout still works without a build or server.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

function buildPages() {
  const js = read("app.js");
  const { version, events, migrations, revisions, legacy, stats, preview } = vm.runInNewContext(
    js.split("const state =")[0] + `
      ({
        version: SEED_VERSION, events: SEED_EVENTS, migrations: SEED_MIGRATIONS,
        revisions: SEED_REVISIONS, legacy: [...LEGACY_ALGORITHM_DOMAINS],
        stats: archiveStats(SEED_EVENTS),
        preview: SEED_EVENTS.slice().sort(byNewest).slice(0, 4)
      })`, { URL });
  const ids = new Set([...(migrations[version] || []), ...(revisions[version] || []).map(e => e.id)]);
  const changes = events.filter(e => ids.has(e.id));
  assert.equal(changes.length, ids.size);
  assert.equal(new Set(events.map(e => e.id)).size, events.length);

  const runtime = js.replace(/\/\/ Begin bundled data[\s\S]*?\/\/ End bundled data/, () =>
    `const SEED_BUNDLE = ${JSON.stringify({ preview })};\n` +
    `const LEGACY_ALGORITHM_DOMAINS = new Map(${JSON.stringify(legacy)});`);
  assert.notEqual(runtime, js);
  new vm.Script(runtime);
  let html = read("index.html")
    .replace(/<link rel="stylesheet" href="styles\.css[^"]*">/, () => `<style>${read("styles.css")}</style>`)
    .replace(/<script src="app\.js[^"]*" defer><\/script>/, "")
    .replace("</body>", () => `<script>${runtime.replace(/<\/script/gi, "<\\/script")}</script>\n</body>`);
  assert.doesNotMatch(html, /<script src=|<link rel="stylesheet"/);
  for (const [key, value] of Object.entries({ ...stats, visible: stats.total })) {
    const id = key === "visible" ? "visible-count" : "stat-" + key;
    const field = `<strong id="${id}">—</strong>`;
    assert.ok(html.includes(field), id);
    html = html.replace(field, field.replace("—", value));
  }
  return {
    "index.html": html,
    "archive.json": JSON.stringify({ version, from: 0, events }),
    "history.json": JSON.stringify({ version, from: 1, events, migrations, revisions }),
    "update.json": JSON.stringify({
      version, from: version - 1, events: changes,
      migrations: { [version]: migrations[version] }, revisions: { [version]: revisions[version] }
    })
  };
}

if (require.main === module) {
  const out = path.join(root, "_site");
  fs.mkdirSync(out, { recursive: true });
  for (const name of fs.readdirSync(root)) {
    if (name.endsWith(".md") || ["assets", "app.js", "styles.css", "home-worker.js", "LICENSE"].includes(name)) {
      fs.cpSync(path.join(root, name), path.join(out, name), { recursive: true });
    }
  }
  for (const [name, content] of Object.entries(buildPages())) fs.writeFileSync(path.join(out, name), content);
}

module.exports = { buildPages };
