---
name: dsa-problems
description: How to write the important-problems section (content/problems.js) of a DSA topic page - every most-asked problem of the topic as a card with problem number, Tanglish question, Tanglish walkthrough, Java solution and complexity. No links.
user-invocable: false
---

# Writing content/problems.js

Goal: a learner who works through this page has seen **every scenario and pattern** of the topic and
**every problem product companies commonly ask** on it, with the answer explained right on the page.
No links: give the problem number (`source: "LeetCode 3"`) so they can search it later.

## Steps
1. Read `dsa/<slug>/README.md`: its patterns and must-do problems are the backbone; include all of them.
2. Collect the important problems of this topic from what you know of the standard interview lists:
   Blind 75, NeetCode 150, Striver SDE sheet / A2Z, LeetCode Top Interview 150, GFG must-do, company-tagged
   favourites (Amazon, Google, Microsoft, Flipkart, Zoho...). If WebSearch works, use it to spot anything you missed;
   if it is blocked, rely on your knowledge.
3. Build a scenario matrix: for each pattern / scenario pick 1-4 problems. No scenario left empty.
4. Write **at least 20 cards, aim for 25-40**, numbered from 1, Easy → Medium → Hard. Card format: `dsa/_kit/CONTRACT.md`
   → "Problem card format". Every card needs:
   - `question`: the problem in Tanglish (what is given, what to return, key constraints)
   - `example`: one input/output (+ short why)
   - `approach`: Tanglish walkthrough: brute force → why slow → optimal idea → short dry run
   - `code`: correct, compiling Java method(s) (no `main`); `ListNode`/`TreeNode`/`Node` are predefined
   - `time`, `space`, and `followUp` when interviewers usually ask one
   - `mustDo: true` on the ~8-12 most important
5. Run `node dsa/_kit/run-java.mjs <slug>`: every card's code is compiled. Fix until all compile.
   For the must-do problems, double-check correctness on the example by hand (dry run).
6. A long page is fine. Completeness and correctness matter more than length.
