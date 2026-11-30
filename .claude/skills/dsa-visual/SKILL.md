---
name: dsa-visual
description: How to build the interactive 3-scenario step-by-step visualizer (content/visual.js) for a DSA topic page - frame generation, views, loop and variable tracking, ops/space counting.
user-invocable: false
---

# Writing content/visual.js

The shared engine (`dsa/_kit/dsa-kit.js`) already gives Play / Pause / Step / slow-motion speed / scrubber,
Java line highlight, loop panel, variable old→new panel and custom input. You only provide data + a
`generate(input)` function that **simulates the Java code** and records frames. Study
`dsa/_kit/example/content/visual.js` first, and the views table in `dsa/_kit/CONTRACT.md`.

## Pick the algorithm
The single most important algorithm of the topic (or the sub-topic focus). Java code ≤ 25 lines, same logic
as the script's template where possible.

## Pick 3 different scenarios (exactly 3)
Each must teach something different, e.g.
- normal / average case (answer found the usual way)
- worst case or "not found" (loop runs fully)
- edge case: boundary, duplicates, negatives, empty-ish, all same, already sorted, cycle present...
Name them in Tanglish, `tag` like "average case", "worst case", "edge case: duplicates". `story` = 2-3 Tanglish
lines on what to watch.

## generate(input) rules
- Pure JS, mirror the Java line by line. `const S = DSAKit.rec();` then `S(line, msg, {views, vars, loop, ops, space, cx})`.
- First frame = initial state. Record a frame for: each loop condition check (with `loop: {label, iter, cond, result}`; last check `result:false`),
  each comparison, each assignment (msg says `x: old → new`), each push/pop/insert, the final answer (`hl` `ok`).
- `ops`: cumulative count of basic operations (comparisons + assignments + data-structure ops), never decreasing. Honest counting matters: the complexity chart plots it against n.
- `space`: current extra memory units (variables + size of extra structures). For recursion, include stack depth.
- Choose views that make the idea visible: `array` with `ptr` + `hl` (`win` for window/range, `cur` current, `ok`/`bad` result, `dim` discarded), `map` for HashMap, `stack`/`queue`, `list` with pointers, `tree`/`graph` with node highlights, `grid` for DP / matrix. Several views per frame is fine (e.g. array + map, or array + call stack).
- 10-60 frames per scenario. Messages Tanglish, explain *why*, not just *what*.
- Must not throw for the 3 inputs, and must accept any input of the same shape (users edit the JSON).

## Java test
Write `dsa/<slug>/content/java/<Topic>VisualTest.java` with the same algorithm in Java and a `check` per scenario: the expected value must equal the visual's final answer. Run `node dsa/_kit/run-java.mjs <slug>`.

## Verify
Run a quick Node check: `node -e` loading visual.js with a stub `DSAKit` (see `dsa/_kit/check-page.mjs` loadContent) or just run `node dsa/_kit/check-page.mjs <slug>` after a build, and fix every `[dsa-visualizer]` failure.
