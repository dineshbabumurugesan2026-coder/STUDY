#!/usr/bin/env node
// Build dsa/<slug>/index.html from dsa/<slug>/content/, mark the topic ready, rebuild the hub page.
// Usage: node dsa/_kit/build-page.mjs <slug|number>     (e.g. 05-sliding-window or 05)
//        node dsa/_kit/build-page.mjs <slug> --no-ready   (only write the page; leave topics.js + hub alone)
//        node dsa/_kit/build-page.mjs --hub              (only rebuild dsa/index.html)
//        node dsa/_kit/build-page.mjs --all              (rebuild every topic that has content/, mark ready, rebuild hub)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const DSA = path.resolve(KIT, "..");
const TOPICS_FILE = path.join(KIT, "topics.js");

function loadTopics() {
  const src = fs.readFileSync(TOPICS_FILE, "utf8");
  const win = {};
  new Function("window", src)(win);
  return { src, topics: win.DSA_TOPICS, repo: win.DSA_REPO_URL };
}

export function resolveSlug(arg) {
  const { topics } = loadTopics();
  const a = String(arg || "").trim().toLowerCase();
  const hit = topics.find((t) => t.slug === a) || topics.find((t) => t.slug.slice(0, 2) === a.padStart(2, "0"))
    || topics.find((t) => t.title.toLowerCase() === a) || topics.find((t) => t.slug.includes(a.replace(/\s+/g, "-")));
  return hit ? hit.slug : null;
}

function setReady(slug) {
  let { src } = loadTopics();
  const re = new RegExp(`(slug: "${slug}"[^}]*ready: )(true|false)`);
  if (!re.test(src)) throw new Error(`topic ${slug} not found in topics.js`);
  src = src.replace(re, "$1true");
  fs.writeFileSync(TOPICS_FILE, src);
}

function buildHub() {
  const { topics, repo } = loadTopics();
  const cards = topics.map((t) => {
    const href = t.ready ? `./${t.slug}/index.html` : `${repo}${t.slug}/README.md`;
    return `      <a class="nav-card" href="${href}"><span class="ic">${t.icon}</span><span>${t.slug.slice(0, 2)} · ${t.title}<small>Week ${t.week} · ${t.ready ? "✅ page ready" : "plan only"}</small></span></a>`;
  }).join("\n");
  const ready = topics.filter((t) => t.ready).length;
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>DSA Tanglish</title>
  <link rel="stylesheet" href="./_kit/dsa-kit.css" />
  <script src="./_kit/topics.js"></script>
  <script src="./_kit/dsa-kit.js"></script>
</head>
<body>
  <main class="kit-wrap">
    <section class="kit-hero">
      <h1>🧠 DSA Tanglish: Java-la interview crack pannalam</h1>
      <p>Ovvoru topic-kum Tanglish script, 3-scenario animation, live complexity, practice problems, interview questions and GeeksforGeeks list. ${ready} / ${topics.length} topic pages ready.</p>
    </section>
    <section class="kit-section">
      <h2><span class="num">🗺</span>Ella topics</h2>
      <div class="nav-grid">
${cards}
      </div>
    </section>
    <p class="kit-foot">Topic page create panna: Claude Code-la <code>/dsaagent &lt;topic&gt;</code></p>
  </main>
</body>
</html>
`;
  fs.writeFileSync(path.join(DSA, "index.html"), html);
}

function build(slug, { example = false, noReady = false } = {}) {
  const dir = example ? path.join(KIT, "example") : path.join(DSA, slug);
  const content = path.join(dir, "content");
  if (!fs.existsSync(content)) throw new Error(`missing ${path.relative(DSA, content)}/`);
  const read = (f) => (fs.existsSync(path.join(content, f)) ? fs.readFileSync(path.join(content, f), "utf8") : null);
  const { topics, repo } = loadTopics();
  const t = topics.find((x) => x.slug === slug);
  let meta = {};
  try { meta = JSON.parse(read("meta.json") || "{}"); } catch (e) { throw new Error("meta.json is not valid JSON: " + e.message); }
  const script = read("script.html") || '<p class="kit-missing">⚠ Script innum generate aagala. /dsaagent run pannunga.</p>';
  const missing = ["meta.json", "script.html", "visual.js", "complexity.js", "problems.js", "interview.js"].filter((f) => read(f) == null);
  const html = fs.readFileSync(path.join(KIT, "template.html"), "utf8")
    .replaceAll("{{SLUG}}", slug)
    .replaceAll("{{NUM}}", slug.slice(0, 2))
    .replaceAll("{{TITLE}}", meta.title || t.title)
    .replaceAll("{{ICON}}", meta.icon || t.icon)
    .replaceAll("{{TAGLINE}}", (meta.tagline || "").replace(/"/g, "&quot;"))
    .replaceAll("{{README}}", `${repo}${slug}/README.md`)
    .replace("{{SCRIPT}}", () => script.trim());
  if (example) {
    fs.writeFileSync(path.join(dir, "index.html"), html.replaceAll("../_kit/", "../"));
    console.log("Built dsa/_kit/example/index.html");
  } else {
    fs.writeFileSync(path.join(dir, "index.html"), html);
    if (!noReady) { setReady(slug); buildHub(); }
    console.log(`Built dsa/${slug}/index.html`);
  }
  if (missing.length) { console.log(`Missing content files: ${missing.join(", ")}`); process.exitCode = 2; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = process.argv[2];
  try {
    if (arg === "--hub") { buildHub(); console.log("Built dsa/index.html"); }
    else if (arg === "--all") {
      const { topics } = loadTopics();
      for (const t of topics) if (fs.existsSync(path.join(DSA, t.slug, "content", "meta.json"))) build(t.slug, { noReady: true });
      for (const t of topics) if (fs.existsSync(path.join(DSA, t.slug, "index.html"))) setReady(t.slug);
      buildHub(); console.log("Rebuilt hub");
    }
    else if (arg === "--example") build("07-binary-search", { example: true });
    else {
      const slug = resolveSlug(arg);
      if (!slug) { console.error(`Unknown topic "${arg}". Use a slug like 05-sliding-window or a number like 05.`); process.exit(1); }
      build(slug, { noReady: process.argv.includes("--no-ready") });
    }
  } catch (e) { console.error("Build failed: " + e.message); process.exit(1); }
}
