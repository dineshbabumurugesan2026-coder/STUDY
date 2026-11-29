# 04 · Two Pointers

**Why it matters:** Converts O(n²) pair searches into O(n) on sorted data, and gives
O(1)-space in-place solutions — interviewers love that follow-up.

## Concepts

- [ ] Opposite-direction pointers (start & end) on sorted arrays
- [ ] Same-direction pointers (slow/fast, read/write)
- [ ] Two pointers on two different arrays (merge step)
- [ ] Fixing one element + two pointers on the rest (3Sum, 4Sum)
- [ ] Skipping duplicates correctly

## Patterns

| Pattern | Clue |
|---------|------|
| Opposite ends | sorted array, pair with target sum, palindrome, container |
| Read/write pointer | remove elements / duplicates in place |
| Fix one + two pointers | triplets/quadruplets with a sum |
| Merge | two sorted arrays/lists |

## Must-do problems

### Easy
- [ ] [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium on LC
- [ ] [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/)
- [ ] [Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/)
- [ ] [Is Subsequence](https://leetcode.com/problems/is-subsequence/)
- [ ] [Valid Palindrome II](https://leetcode.com/problems/valid-palindrome-ii/)

### Medium
- [ ] [3Sum](https://leetcode.com/problems/3sum/)
- [ ] [3Sum Closest](https://leetcode.com/problems/3sum-closest/)
- [ ] [4Sum](https://leetcode.com/problems/4sum/)
- [ ] [Container With Most Water](https://leetcode.com/problems/container-with-most-water/)
- [ ] [Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/)
- [ ] [Boats to Save People](https://leetcode.com/problems/boats-to-save-people/)

### Hard
- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) — solve with O(1) space two pointers

## Common mistakes

- Not skipping duplicates in 3Sum → duplicate triplets.
- Using two pointers on an unsorted array where sorting breaks the answer (e.g. returning original indices).
