# Interview Guide — Product-Based Companies

## How to approach a problem in the interview (45 minutes)

| Minutes | Step |
|---------|------|
| 0–5 | **Clarify**: restate the problem, ask about input size, constraints, edge cases (empty, duplicates, negatives) |
| 5–10 | **Examples**: walk through 1–2 examples, including an edge case |
| 10–15 | **Brute force**: explain it + complexity. Then optimise out loud — identify the pattern |
| 15–35 | **Code**: clean names, small helper functions, talk while coding |
| 35–40 | **Test**: dry-run your code on an example, then edge cases |
| 40–45 | **Complexity + follow-ups**: time/space, what if input is huge/streaming? |

**Golden rule:** never code silently. The interviewer grades your thinking, not just the answer.

## Pattern recognition cheat sheet

| If the problem says… | Think of… |
|----------------------|-----------|
| Sorted array | Binary search, two pointers |
| Subarray / substring with condition | Sliding window, prefix sum + hash map |
| Top / K-th / K most frequent | Heap, quickselect, bucket sort |
| All combinations / permutations / subsets | Backtracking |
| Tree | DFS (recursion), BFS (level order) |
| Grid, connected regions | DFS/BFS flood fill |
| Shortest path, minimum steps | BFS (unweighted), Dijkstra (weighted) |
| Dependencies / ordering | Topological sort |
| Grouping / connectivity | Union-Find |
| Optimal value with choices + overlapping subproblems | Dynamic programming |
| "Minimise the maximum" / "maximise the minimum" | Binary search on answer |
| Next greater / smaller | Monotonic stack |
| Intervals | Sort + merge / sweep line / heap |
| Prefix of words | Trie |
| O(1) lookup needed | Hash map / set |

## What companies focus on

| Company | Focus |
|---------|-------|
| Google | Graphs, DP, binary search on answer, clean code, follow-ups |
| Amazon | Arrays, strings, trees, graphs, heap + Leadership Principles stories |
| Microsoft | Arrays, strings, linked list, trees, DP — clear explanation |
| Meta | Speed: 2 Medium problems in 45 min; arrays, strings, trees, graphs |
| Adobe / Atlassian / Flipkart | Arrays, DP, trees, design-a-data-structure (LRU, etc.) |

## Last 2 weeks before interviews

- [ ] Re-solve every problem marked for revision
- [ ] 3–4 timed mock interviews per week (Pramp, interviewing.io, friends)
- [ ] Do 1 LeetCode contest per week to practise under time pressure
- [ ] Solve company-tagged problems for your target company (last 6 months)
- [ ] Prepare 5–6 behavioural stories (STAR format): conflict, failure, ownership, leadership, tight deadline
- [ ] Revise one pattern per day from the cheat sheet above

## Recommended resources

- **Problem lists:** NeetCode 150, Striver's A2Z DSA Sheet, Blind 75, LeetCode company tags
- **Learning:** NeetCode (YouTube), take U forward (Striver), Abdul Bari (algorithms)
- **Books:** *Cracking the Coding Interview*, *Elements of Programming Interviews*
- **Practice:** LeetCode, GeeksforGeeks, Codeforces (for speed)
