# 01 · Arrays

**Why it matters:** The most asked topic. Almost every other pattern (two pointers,
sliding window, prefix sum, binary search, DP) is applied on arrays.

## 🎬 Interactive visualizer (Tanglish)

Step-by-step animations for every problem below + basics (insert/delete):
**https://dineshbabumurugesan2026-coder.github.io/STUDY/dsa/01-arrays/visualizer/**
(source: [`visualizer/`](visualizer/))

## Concepts

- [ ] Traversal, insertion, deletion and their costs
- [ ] In-place modification (overwrite pointer technique)
- [ ] Kadane's algorithm (maximum subarray)
- [ ] Dutch National Flag (3-way partition)
- [ ] Boyer–Moore majority vote
- [ ] Array rotation (reversal trick)
- [ ] Next permutation
- [ ] Matrix traversal: spiral, rotate, transpose
- [ ] Using the array itself as a hash (index marking / cyclic sort)

## Patterns

| Pattern | Clue in the question |
|---------|---------------------|
| Kadane | max/min sum subarray |
| Cyclic sort / index marking | numbers in range `1..n`, find missing/duplicate in O(1) space |
| Prefix/suffix products | "without division", product except self |
| Reversal trick | rotate array in place |
| Boyer–Moore | element appearing > n/2 or > n/3 times |

## Must-do problems

### Easy
- [ ] [Two Sum](https://leetcode.com/problems/two-sum/)
- [ ] [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)
- [ ] [Move Zeroes](https://leetcode.com/problems/move-zeroes/)
- [ ] [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)
- [ ] [Majority Element](https://leetcode.com/problems/majority-element/)
- [ ] [Missing Number](https://leetcode.com/problems/missing-number/)

### Medium
- [ ] [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Kadane
- [ ] [Sort Colors](https://leetcode.com/problems/sort-colors/) — Dutch flag
- [ ] [Rotate Array](https://leetcode.com/problems/rotate-array/)
- [ ] [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)
- [ ] [Next Permutation](https://leetcode.com/problems/next-permutation/)
- [ ] [Majority Element II](https://leetcode.com/problems/majority-element-ii/)
- [ ] [Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/)
- [ ] [Find All Duplicates in an Array](https://leetcode.com/problems/find-all-duplicates-in-an-array/)
- [ ] [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/)
- [ ] [Rotate Image](https://leetcode.com/problems/rotate-image/)
- [ ] [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/)
- [ ] [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/)

### Hard
- [ ] [First Missing Positive](https://leetcode.com/problems/first-missing-positive/) — cyclic sort
- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)

## Common mistakes

- Off-by-one errors at boundaries — test with arrays of size 0, 1, 2.
- Forgetting that all elements can be negative (Kadane must handle this).
- Modifying the array while iterating over it.
