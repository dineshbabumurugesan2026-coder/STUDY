#!/usr/bin/env node
// Compile and run every content/java/*.java of a topic. Each class must have main() and exit
// normally when its checks pass (throw / System.exit(1) on failure).
// Usage: node dsa/_kit/run-java.mjs <slug|number>   or   node dsa/_kit/run-java.mjs --dir <topic folder>
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const DSA = path.resolve(KIT, "..");
const args = process.argv.slice(2);
let dir;
if (args[0] === "--dir") dir = path.resolve(args[1]);
else {
  const a = String(args[0] || "").toLowerCase();
  const found = fs.readdirSync(DSA).find((d) => d === a || d.slice(0, 2) === a.padStart(2, "0"));
  if (!found) { console.error(`Unknown topic "${a}"`); process.exit(1); }
  dir = path.join(DSA, found);
}
const jdir = path.join(dir, "content", "java");
const files = fs.existsSync(jdir) ? fs.readdirSync(jdir).filter((f) => f.endsWith(".java")) : [];
if (!files.length) { console.error(`❌ No Java files in ${path.relative(process.cwd(), jdir)}`); process.exit(1); }

const out = fs.mkdtempSync(path.join(os.tmpdir(), "dsa-java-"));
let failedSnippets = 0;

/* ---- 1. compile-check every problem-card solution (problems.js + interview gfg) ---- */
{
  const reg = {};
  const DSAKit = { rec: () => { const f = []; const S = () => {}; S.frames = f; return S; }, clone: (o) => o,
    visual() {}, complexity() {}, problems: (l) => (reg.problems = l), interview: (d) => (reg.gfg = d.gfg) };
  const ctx = vm.createContext({ DSAKit, console, Math, JSON, Array, Object, String, Number });
  for (const f of ["problems.js", "interview.js"]) {
    const p = path.join(dir, "content", f);
    if (fs.existsSync(p)) { try { vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { timeout: 5000 }); } catch (e) { console.log(`❌ ${f} does not load: ${e.message}`); failedSnippets++; } }
  }
  const cards = [...(reg.problems || []).map((c) => ["P", c]), ...(reg.gfg || []).map((c) => ["G", c])].filter(([, c]) => c.code);
  if (cards.length) {
    const sdir = fs.mkdtempSync(path.join(os.tmpdir(), "dsa-snip-"));
    const shared = `import java.util.*;
class ListNode { int val; ListNode next; ListNode() {} ListNode(int v) { val = v; } ListNode(int v, ListNode n) { val = v; next = n; } }
class TreeNode { int val; TreeNode left, right; TreeNode() {} TreeNode(int v) { val = v; } TreeNode(int v, TreeNode l, TreeNode r) { val = v; left = l; right = r; } }
class Node { int val; Node next, random, left, right, prev, child; List<Node> neighbors = new ArrayList<>(), children = new ArrayList<>();
  Node() {} Node(int v) { val = v; } Node(int v, List<Node> c) { val = v; children = c; neighbors = c; } }
`;
    fs.writeFileSync(path.join(sdir, "Shared.java"), shared);
    const names = {};
    for (const [k, c] of cards) {
      const cls = `${k}${c.no}_${String(c.title).replace(/[^A-Za-z0-9]/g, "").slice(0, 30)}`;
      names[cls + ".java"] = `${k === "P" ? "problems" : "GFG"} #${c.no} ${c.title}`;
      fs.writeFileSync(path.join(sdir, cls + ".java"), `import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\nclass ${cls} {\n${c.code}\n}\n`);
    }
    const all = fs.readdirSync(sdir).map((f) => path.join(sdir, f));
    const r = spawnSync("javac", ["-encoding", "UTF-8", "-nowarn", "-Xmaxerrs", "1000", "-d", path.join(sdir, "out"), ...all], { encoding: "utf8" });
    if (r.error) { console.error("❌ javac not found. Install a JDK (17+)."); process.exit(1); }
    const bad = new Map();
    for (const line of (r.stderr || "").split("\n")) {
      const m = line.match(/([A-Za-z0-9_]+\.java):(\d+): error: (.*)/);
      if (m && names[m[1]]) { if (!bad.has(m[1])) bad.set(m[1], []); bad.get(m[1]).push(`line ${m[2] - 4}: ${m[3]}`); }
    }
    if (r.status !== 0 && !bad.size) { console.log("❌ Snippet compile failed:\n" + r.stderr); failedSnippets++; }
    for (const [f, errs] of bad) { failedSnippets++; console.log(`❌ ${names[f]} does not compile: ${errs.slice(0, 3).join(" | ")}`); }
    console.log(`${bad.size ? "❌" : "✅"} Problem-card solutions compile: ${cards.length - bad.size}/${cards.length}`);
    fs.rmSync(sdir, { recursive: true, force: true });
  }
}
const javac = spawnSync("javac", ["-encoding", "UTF-8", "-d", out, ...files.map((f) => path.join(jdir, f))], { encoding: "utf8" });
if (javac.error) { console.error("❌ javac not found. Install a JDK (17+)."); process.exit(1); }
if (javac.status !== 0) { console.error("❌ Compile failed:\n" + javac.stderr); process.exit(1); }
console.log(`✅ Compiled ${files.length} file(s)`);

let failed = 0;
for (const f of files) {
  const cls = f.replace(/\.java$/, "");
  const r = spawnSync("java", ["-ea", "-cp", out, cls], { encoding: "utf8", timeout: 20000 });
  const text = (r.stdout + r.stderr).split("\n").filter((l) => !/^Picked up /.test(l)).join("\n").trim();
  if (r.status === 0) console.log(`✅ ${cls}\n${text.replace(/^/gm, "   ")}`);
  else { failed++; console.log(`❌ ${cls} (exit ${r.status ?? "timeout"})\n${text.replace(/^/gm, "   ")}`); }
}
fs.rmSync(out, { recursive: true, force: true });
console.log(failed || failedSnippets ? `\nFAILED: ${failed}/${files.length} Java test classes, ${failedSnippets} solution(s) not compiling` : `\nPASSED: all ${files.length} Java test classes + all problem solutions compile`);
process.exit(failed || failedSnippets ? 1 : 0);
