# 20 · Advanced Data Structures & Design

**Why it matters:** Not asked in every loop, but senior/top-tier rounds (Google, Uber,
Codenation, DE Shaw) can include them. Design-a-data-structure questions are common
everywhere.

## Concepts

- [ ] Segment tree — range query + point update, O(log n)
- [ ] Lazy propagation (range updates) — good to know
- [ ] Fenwick tree (Binary Indexed Tree)
- [ ] Union-Find with rank + path compression (revisit from Graphs)
- [ ] Ordered set / TreeMap tricks (floor, ceiling)
- [ ] LRU / LFU cache design
- [ ] Sparse table (RMQ) — good to know

## Must-do problems

### Medium
- [ ] [Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) — segment tree / BIT
- [ ] [LRU Cache](https://leetcode.com/problems/lru-cache/)
- [ ] [Design Hit Counter](https://leetcode.com/problems/design-hit-counter/) — premium; practice on NeetCode/LintCode
- [ ] [My Calendar I](https://leetcode.com/problems/my-calendar-i/) — TreeMap
- [ ] [Snapshot Array](https://leetcode.com/problems/snapshot-array/)

### Hard
- [ ] [LFU Cache](https://leetcode.com/problems/lfu-cache/)
- [ ] [Count of Range Sum](https://leetcode.com/problems/count-of-range-sum/)
- [ ] [The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/)

## Common mistakes

- Segment tree array size: allocate `4 * n`.
- Fenwick tree is 1-indexed — convert indices carefully.
