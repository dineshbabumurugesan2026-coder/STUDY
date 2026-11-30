---
name: dsa-interview
description: How to write the interview section (content/interview.js) of a DSA topic page - important interview questions with Tanglish answers, plus numbered GeeksforGeeks problems as question + answer + Java cards. No links.
user-invocable: false
---

# Writing content/interview.js

## Interview questions: at least 15, aim 20-30
Cover everything an interviewer can ask on this topic:
- concept checks ("HashMap worst case enna? yen?")
- "why this and not X" (binary search vs two pointers, BFS vs DFS, recursion vs iteration)
- follow-ups after the main problem ("negatives irundha?", "stream-a vandha?", "O(1) space-la?", "duplicates?")
- edge cases, dry-run / output-prediction questions, common bugs
- complexity questions, and design-flavoured ones where relevant (LRU, rate limiter, autocomplete)
Each answer in Tanglish, 3-10 lines, Java snippet in `<pre class="kit-code"><code>` when it helps, `level`
Easy/Medium/Hard, `askedBy` only for well-known cases.

## GeeksforGeeks problems: at least 10, aim 12-20
Problem cards (format in `dsa/_kit/CONTRACT.md`), numbered 1..n Easy → Hard, `source: "GFG: <exact GFG problem name>"`
(no link). Pick classic GFG practice / must-do problems of the topic that are **not already in problems.js**.
Each card: Tanglish question, example, Tanglish approach, compiling Java solution, time, space.

## Check
`node dsa/_kit/run-java.mjs <slug>` compiles every GFG card's code. Fix until all compile.
