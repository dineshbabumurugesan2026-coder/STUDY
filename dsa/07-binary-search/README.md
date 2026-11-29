# 07 · Binary Search

**Why it matters:** Asked in nearly every product-company loop — both on arrays and
in the disguised "binary search on the answer" form (Google/Amazon favourite).

## Concepts

- [ ] Classic binary search; avoiding overflow `mid = lo + (hi - lo) / 2`
- [ ] Lower bound / upper bound (first ≥ x, first > x)
- [ ] First and last occurrence
- [ ] Rotated sorted array search
- [ ] Peak finding / bitonic arrays
- [ ] Binary search on a 2D matrix
- [ ] **Binary search on the answer** — monotonic predicate `possible(x)`
- [ ] Choosing loop invariants: `lo <= hi` vs `lo < hi`

## Patterns

| Pattern | Clue |
|---------|------|
| Classic | sorted array, find element |
| Boundary | first/last position, insert position |
| Rotated | sorted then rotated |
| On answer | "minimum maximum", "maximum minimum", "smallest capacity/speed/days" |

## Must-do problems

### Easy
- [ ] [Binary Search](https://leetcode.com/problems/binary-search/)
- [ ] [Search Insert Position](https://leetcode.com/problems/search-insert-position/)
- [ ] [First Bad Version](https://leetcode.com/problems/first-bad-version/)

### Medium
- [ ] [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)
- [ ] [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/)
- [ ] [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)
- [ ] [Find Peak Element](https://leetcode.com/problems/find-peak-element/)
- [ ] [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/)
- [ ] [Single Element in a Sorted Array](https://leetcode.com/problems/single-element-in-a-sorted-array/)
- [ ] [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — on answer
- [ ] [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) — on answer
- [ ] [Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) — on answer
- [ ] [Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/)

### Hard
- [ ] [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/)
- [ ] [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) — on answer (also "Book Allocation")

## Common mistakes

- Infinite loops from `lo = mid` with `lo < hi` — use `mid = lo + (hi - lo + 1) / 2` then.
- Wrong search range for binary-search-on-answer (set `lo`/`hi` to the true min/max possible answers).
