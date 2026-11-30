# DSA agent pipeline (`/dsaagent <topic>`)

Type `/dsaagent <topic>` in Claude Code (opened in this repo) and a team of sub-agents builds a full
learning page for that topic: **Tanglish** explanations, **Java** code, tested.

```
/dsaagent sliding window      → dsa/05-sliding-window/index.html
/dsaagent 07                  → dsa/07-binary-search/index.html
/dsaagent kadane              → arrays page, centred on Kadane's algorithm
/dsaagent all                 → every topic that has no page yet (long!)
```

## What each page has

| # | Section | Made by sub-agent | Skill |
|---|---|---|---|
| 1 | Tanglish script: idea, when to use, Java template, variations, mistakes, interview explanation, revision | `dsa-script-writer` | `dsa-script` |
| 2 | Visual: 3 different scenarios, Play / Pause / Step / slow-motion, Java line highlight, loop status, variables old → new, your own input | `dsa-visualizer` | `dsa-visual` |
| 3 | Time & space complexity flowing live with the animation, growth explorer, measured vs theory chart | `dsa-complexity-animator` | `dsa-complexity` |
| 4 | Problem list from the internet covering every scenario (20-40 cards: problem number, question, Tanglish answer, Java solution) | `dsa-problem-curator` | `dsa-problems` |
| 5 | Interview questions with Tanglish answers | `dsa-interview-coach` | `dsa-interview` |
| 6 | Numbered GeeksforGeeks problems: question + answer + Java | `dsa-interview-coach` | `dsa-interview` |
| 7 | Links to every other DSA topic (top bar, grid, previous / next) | `dsa-page-builder` | `dsa-page` |
| ✔ | Tests: Java tests compiled and run, browser checks, solution compile checks, manual review | `dsa-qa-tester` | `dsa-qa` |
| ↻ | Regenerates anything missing or broken, up to 3 rounds | `dsa-page-fixer` | `dsa-fix` |

All agents also load `dsa-house-style` (Tanglish voice + Java rules). The orchestrator is the `dsaagent` skill.

## Flow

```
/dsaagent <topic>
  Phase 0  resolve topic, read dsa/<slug>/README.md
  Phase 1  script-writer ┐
           visualizer    ├ parallel
           problem-curator│
           interview-coach┘
  Phase 2  complexity-animator + page-builder (meta.json, build)
  Phase 3  build-page.mjs  → index.html, topics.js ready, hub dsa/index.html
  Phase 4  qa-tester       → run-java.mjs + check-page.mjs + review
  Phase 5  failed? → re-run owner agent / page-fixer → rebuild → re-test (max 3)
  Phase 6  report in Tanglish
```

## Files

| Path | What |
|---|---|
| `.claude/skills/dsaagent/SKILL.md` | the `/dsaagent` orchestrator |
| `.claude/skills/dsa-*/SKILL.md` | one skill per sub-agent + shared house style |
| `.claude/agents/dsa-*.md` | the 8 sub-agents |
| `dsa/_kit/CONTRACT.md` | file formats every agent follows |
| `dsa/_kit/dsa-kit.js`, `dsa-kit.css` | shared engine: player, renderers (array, map, stack, queue, linked list, tree, graph, DP grid), complexity charts, problem tables, topic links |
| `dsa/_kit/topics.js` | all topics; `ready: true` once a page exists (all pages then link to it) |
| `dsa/_kit/template.html` | page shell |
| `dsa/_kit/build-page.mjs` | builds a page from `dsa/<slug>/content/` |
| `dsa/_kit/check-page.mjs` | QA: ~80 checks, writes `content/qa-report.json` |
| `dsa/_kit/run-java.mjs` | compiles + runs the page's Java tests |
| `dsa/_kit/example/` | complete working example (Binary Search) the agents copy from |

## Needs on your computer

- Claude Code, opened in this repo folder
- Node.js 18+ and a JDK 17+ (`javac`) for the tests
- Optional, for the browser checks: `npm i -g playwright && npx playwright install chromium`

Run the tools by hand any time:

```bash
node dsa/_kit/build-page.mjs 05
node dsa/_kit/run-java.mjs 05
node dsa/_kit/check-page.mjs 05
```

Optional: to stop Claude Code asking permission for these three commands and for problem-site lookups
every run, allow them in your own Claude Code settings (`/permissions`).
