---
name: dsa-problems
description: How to research and curate the practice problem list (content/problems.js) that covers every scenario of a DSA topic, from the internet, with verified links.
user-invocable: false
---

# Writing content/problems.js

Goal: a learner who solves this list in order has seen **every scenario and pattern** of the topic and the
problems product companies actually ask.

## Steps
1. Read `dsa/<slug>/README.md`: its patterns and must-do problems are the backbone; include all of them.
2. Search the internet (WebSearch) for the topic's most important / most asked problems: LeetCode lists
   (e.g. "Top Interview 150", "Blind 75", "NeetCode 150"), GeeksforGeeks "must do" lists, company-tagged lists.
3. Build a scenario matrix: for each pattern / scenario (e.g. fixed window, variable window, window + HashMap,
   window with negatives, count subarrays...) pick 1-3 problems. No scenario left empty.
4. 15-30 problems, ordered Easy → Medium → Hard, numbered from 1. Fields per CONTRACT.md. `platform` like
   "LeetCode 3" or "GFG". `why` in Tanglish: which scenario this problem teaches. Mark ~6-10 `mustDo: true`.
5. Verify every URL with WebFetch (or a search result showing that exact URL). Replace any dead or guessed
   link. Prefer canonical forms: `https://leetcode.com/problems/<slug>/`,
   `https://www.geeksforgeeks.org/problems/<name>/1`.
6. List in your final reply any URL you could not verify.
