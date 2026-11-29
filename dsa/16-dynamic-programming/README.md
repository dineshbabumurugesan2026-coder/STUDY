# 16 · Dynamic Programming

**Why it matters:** The hardest and most decisive topic in product-company interviews
(especially Google, Amazon, Microsoft). Learn it by **patterns**, not by memorising problems.

## How to solve any DP problem

1. Write the **recursive brute force** (what choices do I have at each step?).
2. Identify the **state** — the parameters that change (index, capacity, last choice…).
3. Add **memoization** (top-down).
4. Convert to **tabulation** (bottom-up) — fill the table in dependency order.
5. **Space-optimise** (keep only previous row(s)).
6. State complexity = number of states × work per state.

## DP patterns

### 1. 1D DP (linear)
- [ ] [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
- [ ] [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) — Easy
- [ ] [House Robber](https://leetcode.com/problems/house-robber/)
- [ ] [House Robber II](https://leetcode.com/problems/house-robber-ii/)
- [ ] [Decode Ways](https://leetcode.com/problems/decode-ways/)
- [ ] [Word Break](https://leetcode.com/problems/word-break/)

### 2. 2D grid DP
- [ ] [Unique Paths](https://leetcode.com/problems/unique-paths/)
- [ ] [Unique Paths II](https://leetcode.com/problems/unique-paths-ii/)
- [ ] [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/)
- [ ] [Triangle](https://leetcode.com/problems/triangle/)
- [ ] [Maximal Square](https://leetcode.com/problems/maximal-square/)
- [ ] [Cherry Pickup II](https://leetcode.com/problems/cherry-pickup-ii/) — Hard, 3D DP

### 3. Knapsack (0/1 and unbounded)
- [ ] [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) — 0/1
- [ ] [Target Sum](https://leetcode.com/problems/target-sum/) — 0/1 count
- [ ] [Last Stone Weight II](https://leetcode.com/problems/last-stone-weight-ii/) — 0/1
- [ ] [Coin Change](https://leetcode.com/problems/coin-change/) — unbounded, min
- [ ] [Coin Change II](https://leetcode.com/problems/coin-change-ii/) — unbounded, count
- [ ] [Perfect Squares](https://leetcode.com/problems/perfect-squares/)

### 4. Subsequences / LIS
- [ ] [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) — O(n²) and O(n log n)
- [ ] [Number of Longest Increasing Subsequence](https://leetcode.com/problems/number-of-longest-increasing-subsequence/)
- [ ] [Largest Divisible Subset](https://leetcode.com/problems/largest-divisible-subset/)
- [ ] [Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/) — Hard

### 5. DP on strings (two sequences)
- [ ] [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/)
- [ ] [Edit Distance](https://leetcode.com/problems/edit-distance/)
- [ ] [Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/)
- [ ] [Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/) — Hard
- [ ] [Wildcard Matching](https://leetcode.com/problems/wildcard-matching/) — Hard
- [ ] [Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/) — Hard

### 6. Stocks (state machine DP)
- [ ] [Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/)
- [ ] [Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/)
- [ ] [Best Time to Buy and Sell Stock IV](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) — Hard

### 7. Interval / partition DP (matrix chain)
- [ ] [Burst Balloons](https://leetcode.com/problems/burst-balloons/) — Hard
- [ ] [Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) — Hard
- [ ] [Palindrome Partitioning II](https://leetcode.com/problems/palindrome-partitioning-ii/) — Hard

### 8. DP on trees / bitmask (advanced)
- [ ] [House Robber III](https://leetcode.com/problems/house-robber-iii/) — tree DP
- [ ] [Partition to K Equal Sum Subsets](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) — bitmask

## Common mistakes

- Jumping to tabulation before you understand the recursion.
- Wrong base cases / wrong loop order in 0/1 knapsack (iterate capacity **backwards** in 1D).
- Using greedy where DP is needed (e.g. Coin Change with arbitrary coins).
