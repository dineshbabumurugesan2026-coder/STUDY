# 08 · Sorting

**Why it matters:** You must be able to implement Merge Sort and Quick Sort from
scratch and explain stability and complexity. Sorting is also a pre-processing
step for many greedy / two-pointer solutions.

## Concepts

- [ ] Bubble, Selection, Insertion sort — O(n²), when insertion sort is good
- [ ] **Merge sort** — O(n log n), stable, O(n) space; counting inversions
- [ ] **Quick sort** — partition (Lomuto/Hoare), average O(n log n), worst O(n²), randomised pivot
- [ ] Quickselect — k-th element in average O(n)
- [ ] Heap sort
- [ ] Counting sort, Bucket sort, Radix sort — when O(n) sorting is possible
- [ ] Stability and custom comparators

## Must-do problems

### Medium
- [ ] [Sort an Array](https://leetcode.com/problems/sort-an-array/) — implement merge sort AND quick sort
- [ ] [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — quickselect
- [ ] [Largest Number](https://leetcode.com/problems/largest-number/) — custom comparator
- [ ] [Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/) — bucket sort
- [ ] [H-Index](https://leetcode.com/problems/h-index/)
- [ ] [Wiggle Sort II](https://leetcode.com/problems/wiggle-sort-ii/)

### Hard
- [ ] [Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) — merge sort
- [ ] [Reverse Pairs](https://leetcode.com/problems/reverse-pairs/) — merge sort (count inversions variant)

## Common mistakes

- Comparator that is not consistent (violates transitivity) → runtime errors in Java/C++.
- Forgetting quicksort's O(n²) worst case on sorted input without a random pivot.
