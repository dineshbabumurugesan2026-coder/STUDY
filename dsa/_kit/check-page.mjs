#!/usr/bin/env node
// QA checker for a generated topic page.
// Usage: node dsa/_kit/check-page.mjs <slug|number> [--relaxed] [--dir <path>]
//   --relaxed  smaller minimum counts (used for dsa/_kit/example)
//   --dir      check a content folder somewhere else (e.g. dsa/_kit/example)
// Writes <dir>/content/qa-report.json. Exit code 0 = all checks passed, 1 = something failed.
//
// Every check names the "owner" agent, so the orchestrator knows whom to re-run.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const DSA = path.resolve(KIT, "..");
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const dirArg = args.includes("--dir") ? args[args.indexOf("--dir") + 1] : null;
const relaxed = flag("--relaxed");
const MIN = relaxed ? { problems: 5, questions: 3, gfg: 3, frames: 5 } : { problems: 20, questions: 15, gfg: 10, frames: 8 };

const win = {}; new Function("window", fs.readFileSync(path.join(KIT, "topics.js"), "utf8"))(win);
const TOPICS = win.DSA_TOPICS;
let slug = null, dir;
if (dirArg) { dir = path.resolve(dirArg); slug = path.basename(dir); }
else {
  const a = String(args.find((x) => !x.startsWith("--")) || "").toLowerCase();
  const t = TOPICS.find((x) => x.slug === a) || TOPICS.find((x) => x.slug.slice(0, 2) === a.padStart(2, "0"));
  if (!t) { console.error(`Unknown topic "${a}"`); process.exit(1); }
  slug = t.slug; dir = path.join(DSA, slug);
}
const content = path.join(dir, "content");
const checks = [];
const add = (owner, name, ok, detail = "") => checks.push({ owner, name, ok: !!ok, detail: String(detail).slice(0, 600) });
const read = (f) => { try { return fs.readFileSync(path.join(content, f), "utf8"); } catch { return null; } };

/* ---------- Tanglish heuristic ---------- */
const TANGLISH = new Set(("pannrom pannanum pannunga pannum panna pannalam panniduvom panniten irukku irukkum irukkanum irukeenga illa illana illai " +
  "aagum aagudhu aaguthu aagidum aana aanaa aaga aagala eppo eppadi enna yen yenna edhu adhu idhu inga anga ange inge ippo appo apram " +
  "nu nga da paarunga paaru paakalam paakanum mudiyum mudichu mudichadhu mudinja vandhuchu vandha varum venum vendam theriyum therinja " +
  "purinjukalam puriyum sollunga solren sollanum kandupidi kandupidikkanum edukkanum edunga eduthu kudukkanum kudu podunga podanum " +
  "maathu maarudhu maarum maari vachu vechu thaan dhaan dhan romba konjam ellam ellaa ovvoru oru rendu moonu naalu adhanala adhunaala " +
  "appadi ippadi madhiri maadhiri mattum kooda kitta mela keezha munnadi pinnadi naduvula kulla veliya pakkathula varaikkum vara thirumba " +
  "check-pannrom move-pannrom start-pannrom update-pannrom compare-pannrom").split(/\s+/));
function tanglishScore(html) {
  const text = String(html || "").replace(/<pre[\s\S]*?<\/pre>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ");
  const words = text.toLowerCase().match(/[a-z][a-z'-]*/g) || [];
  if (!words.length) return { words: 0, hits: 0, ratio: 0 };
  let hits = 0;
  for (const w of words) {
    const parts = w.split("-");
    if (parts.some((p) => TANGLISH.has(p)) || /(rom|unga|anum|kkum|kku|oda|ula|la|ku|nu|dhu|thu)$/.test(parts[parts.length - 1]) && w.length > 3 && /-/.test(w)) hits++;
  }
  return { words: words.length, hits, ratio: hits / words.length };
}
const isTanglish = (s, min = 0.05) => { const r = tanglishScore(s); return { ok: r.words < 6 || r.ratio >= min, r }; };
const hasTamilScript = (s) => /[஀-௿]/.test(String(s || ""));

/* ---------- load content in a sandbox ---------- */
function loadContent() {
  const reg = { visual: null, complexity: null, problems: null, interview: null };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const rec = () => { const frames = []; const S = (line, msg, o = {}) => frames.push(clone({ line, msg, ...o })); S.frames = frames; return S; };
  const DSAKit = { rec, clone, visual: (d) => (reg.visual = d), complexity: (d) => (reg.complexity = d), problems: (d) => (reg.problems = d), interview: (d) => (reg.interview = d) };
  const ctx = vm.createContext({ DSAKit, console, Math, JSON, Array, Object, String, Number, Set, Map, Infinity, structuredClone: clone });
  for (const [f, owner] of [["visual.js", "dsa-visualizer"], ["complexity.js", "dsa-complexity-animator"], ["problems.js", "dsa-problem-curator"], ["interview.js", "dsa-interview-coach"]]) {
    const src = read(f);
    if (src == null) { add(owner, `${f} exists`, false, "file missing"); continue; }
    try { vm.runInContext(src, ctx, { filename: f, timeout: 5000 }); add(owner, `${f} runs`, true); }
    catch (e) { add(owner, `${f} runs`, false, e.message); }
  }
  return reg;
}

/* ---------- static checks ---------- */
function staticChecks() {
  // meta
  const metaSrc = read("meta.json");
  let meta = null;
  try { meta = JSON.parse(metaSrc); } catch { /* reported below */ }
  add("dsa-page-builder", "meta.json valid", meta && meta.title && meta.tagline, metaSrc == null ? "missing" : "needs title + tagline");

  // script
  const script = read("script.html");
  add("dsa-script-writer", "script.html exists", script, "missing");
  if (script) {
    const heads = ["Idhu enna", "Eppo use", "Core idea", "Java template", "Variations", "Common mistakes", "Interview", "Quick revision"];
    const missingHeads = heads.filter((h) => !script.toLowerCase().includes(h.toLowerCase()));
    add("dsa-script-writer", "script has all 8 sections", !missingHeads.length, missingHeads.length ? "missing: " + missingHeads.join(", ") : "");
    const codes = script.match(/<pre class=["']kit-code["']>\s*<code>[\s\S]*?<\/code>\s*<\/pre>/g) || [];
    const anyPre = (script.match(/<pre[\s\S]*?<\/pre>/g) || []);
    add("dsa-script-writer", "script has Java code blocks (>=3)", codes.length >= 3, `${codes.length} found`);
    const nonJava = anyPre.map((c) => c.replace(/\/\/[^\n]*/g, "").replace(/\/\*[\s\S]*?\*\//g, "")).filter((c) => /\bdef |\bprint\(|console\.log|#include|\bfunc |\bfn |\blet \w+ =|=>/.test(c.replace(/&gt;/g, ">")));
    add("dsa-script-writer", "script code is Java", !nonJava.length, nonJava.length ? nonJava[0].slice(0, 120) : "");
    const t = isTanglish(script);
    add("dsa-script-writer", "script is Tanglish", t.ok, `ratio ${(t.r.ratio * 100).toFixed(1)}% of ${t.r.words} words`);
    add("dsa-script-writer", "no Tamil script letters", !hasTamilScript(script), "use English letters only");
  }

  const reg = loadContent();

  // visual
  const v = reg.visual;
  if (v) {
    const codeLines = String(v.code || "").split("\n").length;
    add("dsa-visualizer", "visual has Java code", /;|\bint\b|\bpublic\b|\breturn\b/.test(v.code || "") && !/console\.log|def |=>/.test(v.code || ""), "");
    add("dsa-visualizer", "exactly 3 scenarios", Array.isArray(v.scenarios) && v.scenarios.length === 3, `${(v.scenarios || []).length} found`);
    const names = new Set((v.scenarios || []).map((s) => JSON.stringify(s.input)));
    add("dsa-visualizer", "scenarios use different inputs", names.size === (v.scenarios || []).length, "");
    (v.scenarios || []).forEach((sc, i) => {
      let frames = null;
      try { const out = v.generate(JSON.parse(JSON.stringify(sc.input))); frames = Array.isArray(out) ? out : out && out.frames; }
      catch (e) { add("dsa-visualizer", `scenario ${i + 1} generate()`, false, e.message); return; }
      const n = frames ? frames.length : 0;
      add("dsa-visualizer", `scenario ${i + 1} has >= ${MIN.frames} frames`, n >= MIN.frames, `${n} frames`);
      if (!n) return;
      const badLine = frames.findIndex((f) => !(Number.isInteger(f.line) && f.line >= 0 && f.line <= codeLines));
      add("dsa-visualizer", `scenario ${i + 1} line numbers valid`, badLine < 0, badLine >= 0 ? `frame ${badLine + 1} line=${frames[badLine].line} (code has ${codeLines} lines)` : "");
      const noMsg = frames.findIndex((f) => !f.msg || !String(f.msg).trim());
      add("dsa-visualizer", `scenario ${i + 1} every frame explained`, noMsg < 0, noMsg >= 0 ? `frame ${noMsg + 1} has no msg` : "");
      const noViews = frames.findIndex((f) => !Array.isArray(f.views) || !f.views.length);
      add("dsa-visualizer", `scenario ${i + 1} every frame has views`, noViews < 0, noViews >= 0 ? `frame ${noViews + 1}` : "");
      const types = new Set(["array", "map", "set", "stack", "queue", "list", "tree", "graph", "grid", "text"]);
      const badType = frames.flatMap((f) => f.views || []).find((x) => !types.has(x.type));
      add("dsa-visualizer", `scenario ${i + 1} view types valid`, !badType, badType ? `unknown type ${badType.type}` : "");
      const opsOk = frames.every((f, k) => typeof f.ops === "number" && (k === 0 || f.ops >= frames[k - 1].ops));
      add("dsa-visualizer", `scenario ${i + 1} ops counted (number, never decreasing)`, opsOk, "");
      add("dsa-visualizer", `scenario ${i + 1} space counted`, frames.every((f) => typeof f.space === "number"), "");
      add("dsa-visualizer", `scenario ${i + 1} shows loops`, frames.some((f) => f.loop), "no frame has loop info");
      add("dsa-visualizer", `scenario ${i + 1} shows variable changes`, frames.some((f) => f.vars && Object.keys(f.vars).length), "no vars");
      const msgs = frames.map((f) => f.msg).join(" ") + " " + (sc.story || "");
      const t = isTanglish(msgs);
      add("dsa-visualizer", `scenario ${i + 1} Tanglish`, t.ok && !hasTamilScript(msgs), `ratio ${(t.r.ratio * 100).toFixed(1)}%`);
    });
  } else add("dsa-visualizer", "DSAKit.visual registered", false, "visual.js did not call DSAKit.visual");

  // complexity
  const c = reg.complexity;
  if (c) {
    add("dsa-complexity-animator", "time + space given", c.time && c.space, "");
    add("dsa-complexity-animator", "curve valid", ["1", "logn", "n", "nlogn", "n2", "n3", "2n", "nfact"].includes(String(c.curve)), `curve=${c.curve}`);
    add("dsa-complexity-animator", "why + spaceWhy explained", c.why && c.spaceWhy, "");
    const t = isTanglish((c.intro || "") + (c.why || "") + (c.spaceWhy || ""));
    add("dsa-complexity-animator", "complexity Tanglish", t.ok, `ratio ${(t.r.ratio * 100).toFixed(1)}%`);
    if (typeof c.makeInput === "function" && v) {
      try {
        const pts = (c.sizes || [2, 4, 8, 16, 32, 64]).map((n) => { const out = v.generate(c.makeInput(n)); const fr = Array.isArray(out) ? out : out.frames; return fr[fr.length - 1].ops; });
        add("dsa-complexity-animator", "makeInput(n) works with visual.generate", pts.every((p) => typeof p === "number"), "ops: " + pts.join(", "));
        add("dsa-complexity-animator", "measured ops grow with n", pts[pts.length - 1] >= pts[0], "ops: " + pts.join(", "));
      } catch (e) { add("dsa-complexity-animator", "makeInput(n) works with visual.generate", false, e.message); }
    } else add("dsa-complexity-animator", "makeInput(n) provided", false, "missing makeInput");
  } else add("dsa-complexity-animator", "DSAKit.complexity registered", false, "");

  // problem cards (problems.js + interview gfg)
  const cardChecks = (owner, label, list, min) => {
    add(owner, `>= ${min} ${label}`, list.length >= min, `${list.length}`);
    const need = ["title", "source", "question", "approach", "code", "time", "space"];
    const bad = list.filter((x) => need.some((k) => !x[k] || !String(x[k]).trim()) || !["Easy", "Medium", "Hard"].includes(x.difficulty));
    add(owner, `every ${label} card has title, source, difficulty, question, approach, Java code, time, space`, !bad.length,
      bad.slice(0, 6).map((x) => `#${x.no} ${x.title || ""} missing ${need.filter((k) => !x[k]).join("/") || "difficulty"}`).join("; "));
    add(owner, `${label} numbered 1..n`, list.every((x, i) => Number(x.no) === i + 1), "");
    const titles = list.map((x) => String(x.title || "").toLowerCase().trim());
    add(owner, `${label} titles unique`, new Set(titles).size === titles.length, titles.filter((t, i) => titles.indexOf(t) !== i).join(", "));
    const nonJava = list.filter((x) => /\bdef |console\.log|print\(|#include|\bfunc |\blet \w+ =|std::/.test(String(x.code || "").replace(/\/\/[^\n]*/g, "")));
    add(owner, `${label} solutions are Java`, !nonJava.length, nonJava.map((x) => "#" + x.no).join(", "));
    const t = isTanglish(list.map((x) => (x.question || "") + " " + (x.approach || "")).join(" "));
    add(owner, `${label} explanations Tanglish`, t.ok && !hasTamilScript(list.map((x) => x.approach).join(" ")), `ratio ${(t.r.ratio * 100).toFixed(1)}%`);
  };
  const p = reg.problems;
  if (Array.isArray(p)) {
    cardChecks("dsa-problem-curator", "problems", p, MIN.problems);
    const lv = new Set(p.map((x) => x.difficulty));
    add("dsa-problem-curator", "Easy + Medium + Hard all present", relaxed || (lv.has("Easy") && lv.has("Medium") && lv.has("Hard")), [...lv].join(","));
    add("dsa-problem-curator", "must-do problems marked", p.some((x) => x.mustDo), "");
  } else add("dsa-problem-curator", "DSAKit.problems registered", false, "");

  // interview
  const iv = reg.interview;
  if (iv) {
    const qs = iv.questions || [], g = iv.gfg || [];
    add("dsa-interview-coach", `>= ${MIN.questions} interview questions`, qs.length >= MIN.questions, `${qs.length}`);
    add("dsa-interview-coach", "every question answered", qs.every((q) => q.q && q.a), "");
    const t = isTanglish(qs.map((q) => q.a).join(" "));
    add("dsa-interview-coach", "answers Tanglish", t.ok && !hasTamilScript(qs.map((q) => q.a).join(" ")), `ratio ${(t.r.ratio * 100).toFixed(1)}%`);
    cardChecks("dsa-interview-coach", "GFG", g, MIN.gfg);
    add("dsa-interview-coach", "GFG sources start with 'GFG'", g.every((x) => /^GFG/i.test(x.source || "")), g.filter((x) => !/^GFG/i.test(x.source || "")).map((x) => "#" + x.no).join(", "));
    const pt = new Set((reg.problems || []).map((x) => String(x.title).toLowerCase().trim()));
    const dup = g.filter((x) => pt.has(String(x.title).toLowerCase().trim()));
    add("dsa-interview-coach", "GFG list does not repeat problems.js", !dup.length, dup.map((x) => x.title).join(", "));
  } else add("dsa-interview-coach", "DSAKit.interview registered", false, "");

  // java tests present
  const jdir = path.join(content, "java");
  const javaFiles = fs.existsSync(jdir) ? fs.readdirSync(jdir).filter((f) => f.endsWith(".java")) : [];
  add("dsa-visualizer", "Java test files present", javaFiles.length >= 1, `${javaFiles.length} files in content/java`);
  return reg;
}

/* ---------- browser checks ---------- */
async function browserChecks() {
  let chromium;
  try { chromium = createRequire(import.meta.url)("playwright").chromium; }
  catch {
    try { chromium = (await import("playwright")).chromium; }
    catch { console.log("Playwright not installed: skipping browser checks (npm i -g playwright && npx playwright install chromium)"); return; }
  }
  const file = path.join(dir, "index.html");
  add("dsa-page-builder", "index.html exists", fs.existsSync(file), "run build-page.mjs");
  if (!fs.existsSync(file)) return;
  let browser;
  try { browser = await chromium.launch(); }
  catch { browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" }).catch(() => null); }
  if (!browser) { console.log("Could not launch Chromium: skipping browser checks"); return; }
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("requestfailed", (r) => errors.push("failed to load " + r.url()));
    page.on("dialog", (d) => d.dismiss());
    await page.goto(pathToFileURL(file).href);
    await page.waitForSelector("body[data-kit-ready]", { timeout: 10000 }).catch(() => {});
    add("dsa-page-builder", "page loads without JS errors", !errors.length, errors.slice(0, 5).join(" | "));
    const kitErrors = await page.evaluate(() => (window.DSAKit ? window.DSAKit.registry.errors : ["DSAKit missing"]));
    add("dsa-page-builder", "kit reports no render errors", !kitErrors.length, kitErrors.join(" | "));
    for (const [id, owner] of [["script", "dsa-script-writer"], ["visual", "dsa-visualizer"], ["complexity", "dsa-complexity-animator"], ["problems", "dsa-problem-curator"], ["interview", "dsa-interview-coach"], ["gfg", "dsa-interview-coach"], ["topics", "dsa-page-builder"]]) {
      const st = await page.evaluate((i) => { const s = document.getElementById(i); return s ? { len: s.innerText.trim().length, missing: !!s.querySelector(".kit-missing") } : null; }, id);
      add(owner, `section #${id} rendered`, st && st.len > 80 && !st.missing, st ? (st.missing ? "shows 'not generated' warning" : `${st.len} chars`) : "section missing");
    }
    const tabs = await page.locator("#visual .vz-tab").count();
    add("dsa-visualizer", "3 scenario tabs in page", tabs === 3, `${tabs}`);
    if (tabs) {
      for (let i = 0; i < tabs; i++) {
        await page.locator("#visual .vz-tab").nth(i).click();
        const before = await page.locator("#visual .vz-count").innerText();
        await page.locator("#visual .vz-play").click();
        await page.waitForTimeout(1800);
        const after = await page.locator("#visual .vz-count").innerText();
        await page.locator("#visual .vz-play").click();
        add("dsa-visualizer", `scenario ${i + 1} Play button animates`, before !== after, `${before} -> ${after}`);
      }
      const hl = await page.locator("#visual .kit-code-view .ln.active").count();
      add("dsa-visualizer", "code line highlighted while playing", hl === 1, `${hl} active lines`);
    }
    const cards = await page.locator("#problems details.pb-card").count();
    add("dsa-problem-curator", "problem cards rendered", cards === (reg.problems || []).length, `${cards} cards`);
    if (cards) { await page.locator("#problems details.pb-card").first().locator("summary").click(); add("dsa-problem-curator", "problem card opens with Java solution", await page.locator("#problems details.pb-card[open] pre.kit-code").count() >= 1, ""); }
    const gcards = await page.locator("#gfg details.pb-card").count();
    add("dsa-interview-coach", "GFG cards rendered", gcards === ((reg.interview && reg.interview.gfg) || []).length, `${gcards} cards`);
    const svgs = await page.locator("#complexity svg").count();
    add("dsa-complexity-animator", "complexity charts drawn", svgs >= 2, `${svgs} charts`);
    const others = TOPICS.filter((t) => t.slug !== slug).map((t) => t.slug);
    const linked = await page.evaluate(() => [...document.querySelectorAll("#topics a[data-slug]")].map((a) => a.dataset.slug));
    const missingLinks = others.filter((s) => !linked.includes(s));
    add("dsa-page-builder", "links to every other DSA topic", !missingLinks.length || dirArg, missingLinks.join(", "));
    await page.setViewportSize({ width: 390, height: 844 });
    const hscroll = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    add("dsa-page-builder", "no horizontal scroll on phone", !hscroll, "");
    const shot = path.join(os.tmpdir(), `dsa-${slug}-qa.png`);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.screenshot({ path: shot, fullPage: true });
    console.log("Screenshot: " + shot);
  } finally { await browser.close(); }
}

/* ---------- run ---------- */
const reg = staticChecks();
await browserChecks();
const failed = checks.filter((c) => !c.ok);
const report = { slug, checkedAt: new Date().toISOString(), passed: !failed.length, total: checks.length, failed: failed.length, owners: [...new Set(failed.map((c) => c.owner))], checks };
try { fs.mkdirSync(content, { recursive: true }); fs.writeFileSync(path.join(content, "qa-report.json"), JSON.stringify(report, null, 2) + "\n"); } catch { /* read-only */ }
for (const c of checks) console.log(`${c.ok ? "✅" : "❌"} [${c.owner}] ${c.name}${!c.ok && c.detail ? " — " + c.detail : ""}`);
console.log(`\n${report.passed ? "PASSED" : "FAILED"}: ${checks.length - failed.length}/${checks.length} checks${failed.length ? ` · fix owners: ${report.owners.join(", ")}` : ""}`);
process.exit(report.passed ? 0 : 1);
