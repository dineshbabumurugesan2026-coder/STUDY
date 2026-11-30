# DSA Tutor (AI agent)

A web chat tutor built on Claude. It reads the [`dsa/`](../dsa/) study plan in this repo and can:

- **Teach** any topic from your plan, following its Concepts → Patterns → Must-do problems order
- **Quiz** you one question at a time
- **Review** code you paste: correctness, edge cases, time/space complexity, the pattern it uses
- **Track progress**: ticks `- [x]` in a topic's `README.md` when you solve a problem
- **Save** notes to `dsa/<topic>/notes.md` and reviewed solutions to `dsa/<topic>/solutions/`

You can chat in English or Tanglish. The sidebar shows how far you are in each topic.

## Run it

You need Node.js 20+ and an Anthropic API key from https://platform.claude.com.

```bash
cd tutor
npm install
ANTHROPIC_API_KEY=sk-ant-... npm start
```

Open http://localhost:3000.

On Windows PowerShell: `$env:ANTHROPIC_API_KEY="sk-ant-..."; npm start`

### Settings (environment variables)

| Variable | Default | Meaning |
|---|---|---|
| `ANTHROPIC_API_KEY` | (required) | Your API key. It stays on the server and is never sent to the browser. |
| `PORT` | `3000` | Port to listen on |
| `HOST` | `127.0.0.1` | Local only by default, because the agent edits files and uses your API credit |
| `TUTOR_MODEL` | `claude-opus-5-5` | Claude model to use |
| `DSA_DIR` | `../dsa` | Folder holding the study plan |

## How it works

```
browser (public/index.html)  ──POST /api/chat──▶  server.js  ──▶  Claude API (tool runner)
          ▲                                           │                  │
          └──── streamed text (Server-Sent Events) ◀──┘   calls tools ◀──┘
                                                          tools.js → dsa/ files
```

- `server.js` runs the agent loop with the Anthropic SDK's tool runner and streams the reply back.
- `tools.js` has the tools Claude can call: `list_topics`, `list_files`, `read_file`, `search_notes`,
  `mark_item`, `save_note`. Every path is confined to `dsa/`; the agent can't read or write anything else.
- Conversations are kept in server memory. Restarting the server or clicking **New chat** starts fresh.
  Progress and notes are written to files, so they persist. Commit them with git.

To give the agent a new skill, add a `betaZodTool` to `tools.js` and put it in the `TOOLS` list.
