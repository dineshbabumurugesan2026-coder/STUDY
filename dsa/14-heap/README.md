# 14 · Heap / Priority Queue

**Why it matters:** The standard answer for "top K", "K-th smallest", "merge K sorted"
and streaming problems. Very frequent at Amazon and Uber.

## Concepts

- [ ] Binary heap as an array; heapify up/down; build heap in O(n)
- [ ] Min-heap vs max-heap; custom comparators
- [ ] Top-K with a heap of size K → O(n log k)
- [ ] K-way merge
- [ ] Two heaps (running median)
- [ ] Lazy deletion
- [ ] Heap vs sorting vs quickselect trade-offs

## Patterns

| Pattern | Clue |
|---------|------|
| Size-K heap | k largest/smallest/most frequent/closest |
| K-way merge | k sorted lists/arrays/matrix rows |
| Two heaps | median, balance two halves |
| Greedy + heap | scheduling, always pick the best available |

## Must-do problems

### Easy
- [ ] [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/)
- [ ] [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/)

### Medium
- [ ] [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)
- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)
- [ ] [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/)
- [ ] [Task Scheduler](https://leetcode.com/problems/task-scheduler/)
- [ ] [Kth Smallest Element in a Sorted Matrix](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/)
- [ ] [Reorganize String](https://leetcode.com/problems/reorganize-string/)
- [ ] [Design Twitter](https://leetcode.com/problems/design-twitter/)

### Hard
- [ ] [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) — two heaps
- [ ] [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/)
- [ ] [IPO](https://leetcode.com/problems/ipo/)

## Common mistakes

- Using a max-heap of all n elements for top-K (O(n log n)) instead of a min-heap of size K.
- Python `heapq` is a min-heap only — negate values for max-heap.
