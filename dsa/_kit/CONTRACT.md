# DSA page contract

Every topic page is built by the `/dsaagent <topic>` pipeline from small files that each sub-agent owns.
The shared engine (`dsa-kit.js` + `dsa-kit.css`) renders them, so every page looks and behaves the same.
Copy the working example in `dsa/_kit/example/` when unsure.

## Folder layout

```
dsa/<slug>/                       e.g. dsa/05-sliding-window/
├── README.md                     existing study plan (read it, never delete it)
├── index.html                    BUILT by build-page.mjs (do not hand-edit)
└── content/
    ├── meta.json                 dsa-page-builder      {title, tagline, icon}
    ├── script.html               dsa-script-writer     Tanglish lesson (HTML fragment)
    ├── visual.js                 dsa-visualizer        DSAKit.visual({...})
    ├── complexity.js             dsa-complexity-animator DSAKit.complexity({...})
    ├── problems.js               dsa-problem-curator   DSAKit.problems([...])
    ├── interview.js              dsa-interview-coach   DSAKit.interview({...})
    ├── java/*.java               script-writer + visualizer: runnable Java tests
    └── qa-report.json            dsa-qa-tester         last test result
```

## Global rules (every agent)

1. **Language:** all learner-facing text is **Tanglish** (Tamil words in English letters mixed with
   English tech terms). Example: *"Window-oda right side-a expand pannrom, condition break aana left-a shrink pannrom."*
   Keep tech terms (array, pointer, HashMap, O(n)) in English. Never Tamil script, never pure English paragraphs.
2. **Code language:** all code is **Java 17** (no other language). Use `int[]`, `List<Integer>`, `HashMap`, `ArrayDeque`, etc.
3. Files are plain UTF-8. JS content files must be valid browser JS (no imports, no modules); they only call `DSAKit.*`.
4. HTML inside strings is allowed (`<b>`, `<code>`, `<br>`). Escape `<` in code shown inside HTML as `&lt;`.
5. Never edit files owned by another agent. Report problems to the orchestrator instead.

## content/meta.json

```json
{ "title": "Sliding Window", "tagline": "Subarray / substring problems-a O(n)-la mudikka oru jannal technique", "icon": "🪟" }
```

## content/script.html (dsa-script-writer)

An HTML fragment (no `<html>`/`<body>`), Tanglish, in this order with these `<h3>` headings:

1. `<h3>🎯 Idhu enna?</h3>` simple definition + real-life analogy in a `<div class="kit-box">`
2. `<h3>🤔 Eppo use pannanum?</h3>` clues in the question that point to this topic
3. `<h3>🧠 Core idea step by step</h3>` numbered steps
4. `<h3>☕ Java template</h3>` reusable template in `<pre class="kit-code"><code>…</code></pre>`
5. `<h3>🔀 Variations / patterns</h3>` each pattern with a short Java snippet
6. `<h3>⚠️ Common mistakes</h3>` in `<div class="kit-box warn">`
7. `<h3>🎤 Interview-la eppadi explain pannanum</h3>` a 30-second spoken script the learner can say
8. `<h3>📝 Quick revision</h3>` 5–8 bullet cheat sheet

## content/visual.js (dsa-visualizer)

```js
DSAKit.visual({
  title: "Max sum subarray of size k",
  code: `int maxSum(int[] a, int k) {\n  ...\n}`,           // Java, lines are numbered from 1
  scenarios: [                                        // EXACTLY 3, each teaching a different case
    { name: "Normal case", tag: "average", story: "<p>Tanglish story…</p>", input: { arr: [2,1,5,1,3,2], k: 3 } },
    { name: "All negative", tag: "edge case", story: "…", input: { arr: [-3,-1,-2], k: 2 } },
    { name: "k == n", tag: "worst / boundary", story: "…", input: { arr: [4,2,7], k: 3 } },
  ],
  generate(input) {                                   // pure function: input -> frames
    const S = DSAKit.rec();
    // S(line, tanglishMsg, { views, vars, loop, ops, space, cx })
    return S.frames;
  },
});
```

Frame fields:

| field | meaning |
|---|---|
| `line` | Java line (1-based) being executed, highlighted in the code panel |
| `msg` | Tanglish explanation of THIS step: what happens, which value changes from what to what, and why |
| `views` | array of views drawn on the stage (below) |
| `vars` | `{name: value}`; the engine shows `old → new` when a value changes |
| `loop` | `{label:"for right", iter:3, cond:"right < n", result:true}` or an array for nested loops |
| `ops` | cumulative basic operations so far (drives the live time chart) |
| `space` | current extra space in units (drives the live space chart) |
| `cx` | optional one-line Tanglish note about complexity at this step |

Views (`type` + data; `hl` maps index/key → class `cur|ok|bad|sel|swap|win|dim`, space separated):

| type | data |
|---|---|
| `array` | `{label, data:[…], ptr:{left:0,right:2}, hl:{0:"win",2:"cur"}}` |
| `map` | `{label, data:{key:value}, hl:{key:"ok"}}` (HashMap / frequency) |
| `set` | `{label, data:[…]}` |
| `stack` | `{label, data:[bottom … top]}` (also use for the recursion call stack) |
| `queue` | `{label, data:[front … rear], hl}` |
| `list` | `{label, data:[…], ptr:{head:0,slow:1,fast:3}, hl}` linked list |
| `tree` | `{label, data:[level-order with null], hl:{index:cls}, ehl:{"parent-child":true}}` |
| `graph` | `{label, nodes:[{id,x,y}] (x,y in 0..100), edges:[[a,b,w?]], directed, hl:{id:cls}, ehl:{"a-b":true}}` |
| `grid` | `{label, data:[[…]], hl:{"r,c":cls}, rowLabels, colLabels}` (DP table, matrix) |
| `text` | `{html}` free-form note |

Rules: first frame shows the starting state ("start"), every loop iteration shows the condition check,
every assignment shows old→new value, the last frame shows the final answer with `hl` `ok`.
Aim for 10–60 frames per scenario. `generate` must not throw for any of the 3 inputs.

## content/complexity.js (dsa-complexity-animator)

```js
DSAKit.complexity({
  time: "O(n)", space: "O(1)", curve: "n",          // curve: 1 | logn | n | nlogn | n2 | n3 | 2n | nfact
  cases: { Best: "O(n)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Tanglish…</p>",
  why: "<ol><li>…Tanglish derivation of time…</li></ol>",
  spaceWhy: "<p>…Tanglish derivation of space…</p>",
  table: [{ approach: "Brute force", time: "O(n·k)", space: "O(1)", note: "…" }, …],
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => (i * 7) % 10), k: 3 }),  // feeds visual.generate
  sizes: [2, 4, 8, 16, 32, 64],
});
```

`makeInput(n)` must return an input that `visual.generate` accepts; the engine runs it and plots measured
`ops` against the theory curve, so `ops` counting in visual.js must be honest.

## Problem card format (used by problems.js and interview.js gfg)

No links. Every problem is explained **inside the page**: the question, a Tanglish walkthrough and a Java solution.

```js
{
  no: 1,                                   // running number on this page, 1..n
  title: "Maximum Average Subarray I",
  source: "LeetCode 643",                  // problem number to search later: "LeetCode 643" | "GFG: Max Sum Subarray of size K" | "Classic"
  difficulty: "Easy",                      // exactly Easy | Medium | Hard
  pattern: "fixed size window",
  scenario: "Window size fixed-a irukkum podhu",   // which scenario of the topic this covers (Tanglish)
  companies: "Amazon, Microsoft",          // optional, only if commonly reported
  mustDo: true,
  question: "<p>Tanglish-la question: enna kudupaanga, enna kekuraanga, constraints.</p>",
  example: "Input: nums = [1,12,-5,-6,50,3], k = 4\nOutput: 12.75\nWhy: (12 - 5 - 6 + 50) / 4",
  approach: "<ol><li>Tanglish step-by-step: brute force enna, yen slow, optimal idea, dry run</li></ol>",
  code: `double findMaxAverage(int[] nums, int k) {\n    ...\n}`,   // Java method(s) only, compiles inside a class
  time: "O(n)", space: "O(1)",
  followUp: "Optional Tanglish follow-up interviewers ask",
}
```

`code` is compiled by `run-java.mjs` inside `import java.util.*; class P { <code> }`, so it must be one or more
complete Java methods (helper classes allowed as `static class`), no `main`, no package.
`ListNode` (val, next), `TreeNode` (val, left, right) and `Node` (val, next, random, left, right, prev, child,
neighbors, children) are already provided, LeetCode style; use them without redefining.

## content/problems.js (dsa-problem-curator)

```js
DSAKit.problems([ { no: 1, ... }, { no: 2, ... } ]);
```

**At least 20 problems, aim for 25-40**: every important / most-asked problem of this topic that you know from
interview lists (Blind 75, NeetCode 150, Striver SDE sheet, LeetCode Top Interview 150, GFG must-do), plus every
must-do problem in the topic README. Every scenario and pattern of the topic covered. Ordered Easy → Medium → Hard.
Long pages are fine; completeness matters more than length.

## content/interview.js (dsa-interview-coach)

```js
DSAKit.interview({
  intro: "<p>Tanglish…</p>",
  questions: [ { q: "Sliding window eppo work aagadhu?", a: "<p>Tanglish answer with Java if needed</p>", level: "Medium", askedBy: "Amazon" } ],
  gfg: [ /* problem cards, source starts with "GFG", numbered 1..n */ ],
});
```

**At least 15 interview questions** (aim 20-30: concepts, why-this-not-that, follow-ups, edge cases, dry runs,
tricky variants) and **at least 10 GeeksforGeeks problems** (aim 12-20) as problem cards whose `source` is
`"GFG: <exact GFG problem name>"`. Don't repeat problems already in problems.js.

## content/java/*.java

Self-contained classes (no package) with `public static void main`. Each runs the topic's Java code on the
3 visual scenarios (and the template from script.html) and checks the expected answer:

```java
public class SlidingWindowTest {
  static void check(boolean ok, String what) { if (!ok) throw new AssertionError("FAIL: " + what); System.out.println("PASS: " + what); }
  public static void main(String[] a) { check(maxSum(new int[]{2,1,5,1,3,2}, 3) == 9, "normal case"); }
}
```

Expected answers in Java tests and the final frame of each visual scenario must agree.
Problem-card solutions are compile-checked automatically; add `check(...)` tests for the must-do ones here.

## Tools

| command | what it does |
|---|---|
| `node dsa/_kit/build-page.mjs <slug>` | builds `dsa/<slug>/index.html` from `content/`, marks the topic ready in `topics.js`, rebuilds the hub `dsa/index.html` (add `--no-ready` to only write the page, used when many topics build in parallel) |
| `node dsa/_kit/check-page.mjs <slug>` | static checks + opens the page in Chromium and checks every section; writes `content/qa-report.json`; exit 1 on failure |
| `node dsa/_kit/run-java.mjs <slug>` | compiles and runs every `content/java/*.java`, and compile-checks every problem-card `code`; exit 1 on failure |
