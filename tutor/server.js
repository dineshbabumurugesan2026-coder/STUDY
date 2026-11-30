// DSA Study Tutor — a Claude-powered agent that reads the dsa/ plan in this repo,
// teaches topics, quizzes you, reviews your solutions and ticks off problems.
//
// Run:  ANTHROPIC_API_KEY=... npm start   →  http://localhost:3000

import Anthropic from "@anthropic-ai/sdk";
import express from "express";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DSA_ROOT, TOOLS, topicDirs, topicProgress } from "./tools.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 3000);
const HOST = process.env.HOST ?? "127.0.0.1"; // local only: the agent can write files and spends API credit
const MODEL = process.env.TUTOR_MODEL ?? "claude-opus-5-5";

const client = new Anthropic();
if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
  console.warn("Warning: ANTHROPIC_API_KEY is not set. Get a key at https://platform.claude.com and run:\n  ANTHROPIC_API_KEY=sk-ant-... npm start");
}

const SYSTEM_PROMPT = `You are a friendly, rigorous DSA (data structures & algorithms) tutor for one student preparing for product-based company interviews.

The student's study plan lives in a dsa/ folder you can read with your tools:
- dsa/README.md: the 16-week roadmap, daily routine, revision rule
- dsa/interview-guide.md: interview approach and pattern cheat sheet
- dsa/NN-topic/README.md: per-topic Concepts, Patterns and Must-do problems as checkboxes
- notes.md and solutions/ inside topic folders hold the student's own work

How to help:
- Ground answers in the plan: read the relevant topic README before teaching a topic or recommending problems, and follow its order (Easy → Medium → Hard).
- Teach patterns, not just answers. Prefer hints first; give a full solution only when asked or after the student has tried.
- When quizzing, ask one question at a time and wait for the answer.
- When reviewing code, check correctness on edge cases, state time/space complexity, and name the pattern.
- Use mark_item to tick progress only when the student solved a problem or clearly asks you to. Use save_note only for content they asked to save or agreed to.
- The student may write in English or Tanglish (Tamil in Latin script); reply in the same style they use.
- Keep replies focused and use Markdown with code blocks.`;

// ---------------------------------------------------------------------------
// Conversations (in memory, one per browser tab)
// ---------------------------------------------------------------------------

/** @type {Map<string, import("@anthropic-ai/sdk").default.Beta.BetaMessageParam[]>} */
const conversations = new Map();

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(HERE, "public")));

app.get("/api/topics", async (_req, res) => {
  try {
    res.json(await Promise.all((await topicDirs()).map(topicProgress)));
  } catch (err) {
    res.status(500).json({ error: String(err.message ?? err) });
  }
});

app.post("/api/reset", (req, res) => {
  conversations.delete(String(req.body?.conversationId ?? ""));
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  const text = String(req.body?.message ?? "").trim();
  const conversationId = String(req.body?.conversationId || randomUUID());
  if (!text) return res.status(400).json({ error: "message is required" });

  // Server-Sent Events back to the page
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  send("conversation", { conversationId });

  const abort = new AbortController();
  res.on("close", () => abort.abort());

  const history = conversations.get(conversationId) ?? [];
  const messages = [...history, { role: "user", content: text }];

  try {
    const runner = client.beta.messages.toolRunner(
      {
        model: MODEL,
        max_tokens: 64000,
        system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
        output_config: { effort: "medium" },
        // If a safety classifier declines, retry server-side on Anthropic's recommended fallback model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        cache_control: { type: "ephemeral" },
        tools: TOOLS,
        messages,
        max_iterations: 20,
        stream: true,
      },
      { signal: abort.signal },
    );

    let lastMessage;
    for await (const messageStream of runner) {
      for await (const event of messageStream) {
        if (event.type === "content_block_start" && event.content_block.type === "tool_use") {
          send("tool", { name: event.content_block.name });
        } else if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          send("text", { text: event.delta.text });
        }
      }
      lastMessage = await messageStream.finalMessage();
      const hasToolUse = lastMessage.content.some((b) => b.type === "tool_use");
      if (lastMessage.stop_reason === "refusal") {
        send("error", { error: "The model declined this request. Try rephrasing it." });
        break;
      }
      if (lastMessage.stop_reason === "max_tokens" && hasToolUse) {
        throw new Error("A tool call was cut off (max_tokens). Please try again.");
      }
    }

    // Save the full conversation (thinking and tool blocks included, unchanged) for the next turn.
    const saved = [...runner.params.messages];
    if (lastMessage && saved.at(-1)?.role !== "assistant" && lastMessage.stop_reason !== "refusal") {
      saved.push({ role: "assistant", content: lastMessage.content });
    }
    if (lastMessage?.stop_reason !== "refusal") conversations.set(conversationId, saved);
    send("done", {});
  } catch (err) {
    if (!abort.signal.aborted) {
      let msg = String(err?.message ?? err);
      if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) msg = "ANTHROPIC_API_KEY is not set. Restart the server with your key (see tutor/README.md).";
      else if (err instanceof Anthropic.AuthenticationError) msg = "Your ANTHROPIC_API_KEY was rejected. Check it and restart the server.";
      else if (err instanceof Anthropic.RateLimitError) msg = "Rate limited. Wait a moment and try again.";
      else if (err instanceof Anthropic.APIError) msg = `API error ${err.status}: ${err.message}`;
      console.error(err);
      send("error", { error: msg });
    }
  } finally {
    res.end();
  }
});

const server = app.listen(PORT, HOST, () => {
  console.log(`DSA tutor running at http://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORT}`);
  console.log(`Reading study material from ${DSA_ROOT}`);
});
server.on("error", (err) => {
  console.error(err.code === "EADDRINUSE" ? `Port ${PORT} is already in use. Try: PORT=3001 npm start` : err);
  process.exit(1);
});
