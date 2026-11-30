#!/usr/bin/env node
// Compile and run every content/java/*.java of a topic. Each class must have main() and exit
// normally when its checks pass (throw / System.exit(1) on failure).
// Usage: node dsa/_kit/run-java.mjs <slug|number>   or   node dsa/_kit/run-java.mjs --dir <topic folder>
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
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
console.log(failed ? `\nFAILED: ${failed}/${files.length} Java test classes` : `\nPASSED: all ${files.length} Java test classes`);
process.exit(failed ? 1 : 0);
