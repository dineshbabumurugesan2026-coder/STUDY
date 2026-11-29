# 17 · Greedy & Intervals

**Why it matters:** Interval problems (merge, meeting rooms) are very common at
Google, Amazon and Microsoft. Greedy questions test whether you can justify a
locally-optimal choice.

## Concepts

- [ ] Greedy choice property; prove with exchange argument or counter-example
- [ ] Sort by start vs sort by end — when to use which
- [ ] Merge overlapping intervals
- [ ] Activity selection (max non-overlapping intervals → sort by end)
- [ ] Meeting rooms (min rooms → sort + min-heap or sweep line)
- [ ] Sweep line technique
- [ ] Jump game style reachability

## Must-do problems

### Easy
- [ ] [Assign Cookies](https://leetcode.com/problems/assign-cookies/)
- [ ] [Lemonade Change](https://leetcode.com/problems/lemonade-change/)

### Medium
- [ ] [Jump Game](https://leetcode.com/problems/jump-game/)
- [ ] [Jump Game II](https://leetcode.com/problems/jump-game-ii/)
- [ ] [Gas Station](https://leetcode.com/problems/gas-station/)
- [ ] [Merge Intervals](https://leetcode.com/problems/merge-intervals/)
- [ ] [Insert Interval](https://leetcode.com/problems/insert-interval/)
- [ ] [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/)
- [ ] [Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/)
- [ ] [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) — premium; practice on NeetCode/LintCode
- [ ] [Partition Labels](https://leetcode.com/problems/partition-labels/)
- [ ] [Hand of Straights](https://leetcode.com/problems/hand-of-straights/)

### Hard
- [ ] [Candy](https://leetcode.com/problems/candy/)

## Common mistakes

- Applying greedy without checking a counter-example — always test 2–3 tricky cases.
- Touching intervals `[1,2]` and `[2,3]`: do they overlap? Clarify with the interviewer.
