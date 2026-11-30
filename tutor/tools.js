// Tools the tutor agent can call. All file access is confined to the dsa/ folder.

import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DSA_ROOT = path.resolve(process.env.DSA_DIR ?? path.join(HERE, "..", "dsa"));
const MAX_FILE_CHARS = 60_000;

// ---------------------------------------------------------------------------
// File helpers — everything is confined to the dsa/ folder
// ---------------------------------------------------------------------------

/** Resolve a model-supplied path inside dsa/, rejecting anything that escapes it. */
async function safePath(relPath, { mustExist = true } = {}) {
  const target = path.resolve(DSA_ROOT, relPath);
  const rel = path.relative(DSA_ROOT, target);
  if (rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel)) {
    throw new Error(`Path "${relPath}" is outside the dsa/ folder`);
  }
  if (mustExist) {
    const real = await fs.realpath(target);
    const realRel = path.relative(await fs.realpath(DSA_ROOT), real);
    if (realRel.startsWith("..") || path.isAbsolute(realRel)) {
      throw new Error(`Path "${relPath}" is outside the dsa/ folder`);
    }
  }
  return target;
}

export async function topicDirs() {
  const entries = await fs.readdir(DSA_ROOT, { withFileTypes: true });
  return entries
    .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name))
    .map((e) => e.name)
    .sort();
}

/** Count `- [x]` / `- [ ]` checkboxes in a topic README. */
export async function topicProgress(topic) {
  const text = await fs.readFile(path.join(DSA_ROOT, topic, "README.md"), "utf8").catch(() => "");
  const done = (text.match(/^\s*- \[x\]/gim) ?? []).length;
  const todo = (text.match(/^\s*- \[ \]/gm) ?? []).length;
  const title = (text.match(/^#\s+(.+)$/m)?.[1] ?? topic).trim();
  return { topic, title, done, total: done + todo };
}

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "node_modules") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

async function resolveTopic(topic) {
  const topics = await topicDirs();
  const match = topics.find((t) => t === topic) ?? topics.find((t) => t.startsWith(topic.slice(0, 2) + "-"));
  if (!match) throw new Error(`Unknown topic "${topic}". Valid topics: ${topics.join(", ")}`);
  return match;
}

// ---------------------------------------------------------------------------
// Agent tools
// ---------------------------------------------------------------------------

const listTopics = betaZodTool({
  name: "list_topics",
  description:
    "List every DSA topic folder with its title and progress (checked boxes / total boxes in its README). Use it to see where the student is in the 16-week plan.",
  inputSchema: z.object({}),
  eager_input_streaming: true,
  run: async () => {
    const rows = await Promise.all((await topicDirs()).map(topicProgress));
    return rows.map((r) => `${r.topic} — ${r.title}: ${r.done}/${r.total} done`).join("\n");
  },
});

const listFiles = betaZodTool({
  name: "list_files",
  description:
    "List files inside dsa/ (or inside one topic folder), e.g. to find notes.md or solutions the student wrote.",
  inputSchema: z.object({
    folder: z.string().optional().describe('Folder relative to dsa/, e.g. "01-arrays". Omit for all of dsa/.'),
  }),
  eager_input_streaming: true,
  run: async ({ folder }) => {
    const base = await safePath(folder ?? ".");
    const files = await walk(base);
    return files.map((f) => path.relative(DSA_ROOT, f)).join("\n") || "(empty)";
  },
});

const readFile = betaZodTool({
  name: "read_file",
  description:
    'Read a text file from dsa/. Paths are relative to dsa/, e.g. "README.md", "interview-guide.md", "05-sliding-window/README.md", "01-arrays/solutions/two-sum.py".',
  inputSchema: z.object({ path: z.string() }),
  eager_input_streaming: true,
  run: async ({ path: rel }) => {
    const text = await fs.readFile(await safePath(rel), "utf8");
    return text.length > MAX_FILE_CHARS
      ? text.slice(0, MAX_FILE_CHARS) + `\n\n[file is ${text.length} chars; showing first ${MAX_FILE_CHARS}]`
      : text;
  },
});

const searchNotes = betaZodTool({
  name: "search_notes",
  description:
    "Case-insensitive text search across all Markdown files in dsa/. Returns matching lines with file and line number. Use it to find which topic covers a problem or pattern.",
  inputSchema: z.object({ query: z.string().min(2) }),
  eager_input_streaming: true,
  run: async ({ query }) => {
    const needle = query.toLowerCase();
    const hits = [];
    for (const file of (await walk(DSA_ROOT)).filter((f) => f.endsWith(".md"))) {
      const lines = (await fs.readFile(file, "utf8")).split("\n");
      lines.forEach((line, i) => {
        if (line.toLowerCase().includes(needle)) hits.push(`${path.relative(DSA_ROOT, file)}:${i + 1}: ${line.trim()}`);
      });
      if (hits.length > 80) break;
    }
    return hits.slice(0, 80).join("\n") || "No matches.";
  },
});

const markItem = betaZodTool({
  name: "mark_item",
  description:
    "Tick or untick a checklist item (concept or problem) in a topic's README.md. Only tick a problem when the student says they solved it from scratch, or after you reviewed a correct solution from them.",
  inputSchema: z.object({
    topic: z.string().describe('Topic folder, e.g. "01-arrays"'),
    item: z.string().describe('Item text or problem name, e.g. "Two Sum" or "Kadane"'),
    done: z.boolean(),
  }),
  eager_input_streaming: true,
  run: async ({ topic, item, done }) => {
    const dir = await resolveTopic(topic);
    const file = path.join(DSA_ROOT, dir, "README.md");
    const lines = (await fs.readFile(file, "utf8")).split("\n");
    const needle = item.toLowerCase();
    const matches = lines
      .map((line, i) => ({ line, i }))
      .filter(({ line }) => /^\s*- \[[ x]\]/i.test(line) && line.toLowerCase().includes(needle));
    if (matches.length === 0) return `No checklist item containing "${item}" in ${dir}/README.md.`;
    if (matches.length > 1) {
      return `"${item}" matches ${matches.length} items; be more specific:\n` + matches.map((m) => m.line.trim()).join("\n");
    }
    const { line, i } = matches[0];
    lines[i] = line.replace(/- \[[ x]\]/i, done ? "- [x]" : "- [ ]");
    await fs.writeFile(file, lines.join("\n"));
    const p = await topicProgress(dir);
    return `Updated ${dir}/README.md: ${lines[i].trim()}\nProgress: ${p.done}/${p.total}`;
  },
});

const saveNote = betaZodTool({
  name: "save_note",
  description:
    "Save study material for the student inside a topic folder: append to notes.md (key insights, mistakes, patterns) or write a reviewed solution to solutions/<file>. Only save what the student asked for or agreed to.",
  inputSchema: z.object({
    topic: z.string().describe('Topic folder, e.g. "04-two-pointers"'),
    kind: z.enum(["note", "solution"]),
    filename: z
      .string()
      .regex(/^[a-z0-9][a-z0-9._-]{0,80}$/i)
      .optional()
      .describe('For solutions only, e.g. "container-with-most-water.py"'),
    content: z.string().min(1),
  }),
  eager_input_streaming: true,
  run: async ({ topic, kind, filename, content }) => {
    const dir = await resolveTopic(topic);
    if (kind === "note") {
      const file = path.join(DSA_ROOT, dir, "notes.md");
      const exists = await fs.stat(file).then(() => true, () => false);
      const header = exists ? "" : `# Notes · ${dir}\n`;
      await fs.appendFile(file, `${header}\n## ${new Date().toISOString().slice(0, 10)}\n\n${content.trim()}\n`);
      return `Appended to ${dir}/notes.md`;
    }
    if (!filename) throw new Error("filename is required for a solution");
    if (filename !== path.basename(filename) || filename.startsWith(".")) {
      throw new Error(`Invalid filename "${filename}": use a plain name like "two-sum.py"`);
    }
    const solDir = path.join(DSA_ROOT, dir, "solutions");
    await fs.mkdir(solDir, { recursive: true });
    await fs.writeFile(path.join(solDir, filename), content.endsWith("\n") ? content : content + "\n");
    return `Saved ${dir}/solutions/${filename}`;
  },
});

export const TOOLS = [listTopics, listFiles, readFile, searchNotes, markItem, saveNote];
