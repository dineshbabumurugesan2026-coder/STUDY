---
name: dsa-complexity
description: How to write the real-time time and space complexity section (content/complexity.js) - Tanglish derivation, cases, approach comparison, and makeInput(n) for the measured-vs-theory chart.
user-invocable: false
---

# Writing content/complexity.js

The engine draws three things from your data: (1) a live ops/space chart synced with the visual player,
(2) an "n periya aana enna aagum" growth explorer, (3) a measured-vs-theory chart that runs
`visual.generate(makeInput(n))` for each size and plots the final `ops` against your `curve`.

## Steps
1. Read `dsa/<slug>/content/visual.js`: understand its input shape and how it counts `ops` and `space`.
2. Write `content/complexity.js` per CONTRACT.md:
   - `time`, `space`, `curve` (`1|logn|n|nlogn|n2|n3|2n|nfact`), `cases` {Best, Average, Worst}.
   - `intro`: tell the learner what to watch in the live chart while the animation plays.
   - `why`: step-by-step Tanglish derivation (count loops, how many times each runs, sum it up). Use the
     visual's numbers ("n = 10-ku 4 iterations, log₂10 ≈ 3.3").
   - `spaceWhy`: what extra memory exists and why; recursion stack counts.
   - `table`: brute force → better → optimal approaches with time, space, when to use.
   - `makeInput(n)`: returns an input of size n in the visual's shape. Choose the **worst case** input so the
     measured curve matches the theory. Keep it fast (sizes up to 64, or smaller like [1..10] for 2ⁿ / n!, set `sizes`).
3. Check: `node -e` or `node dsa/_kit/check-page.mjs <slug>`; the measured ops must grow with n like your curve.
   If it doesn't, either your curve is wrong or the visual's ops counting is (report that to the orchestrator; don't edit visual.js).
