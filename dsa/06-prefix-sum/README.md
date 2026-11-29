# 06 · Prefix Sum

**Why it matters:** O(1) range-sum queries and the go-to technique for subarray
problems with negative numbers (where sliding window fails).

## Concepts

- [ ] 1D prefix sum: `sum(l..r) = pre[r+1] - pre[l]`
- [ ] 2D prefix sum (matrix region sums)
- [ ] Prefix sum + hash map (count subarrays with sum k, divisible by k)
- [ ] Prefix XOR
- [ ] Difference array (range updates in O(1))
- [ ] Prefix & suffix arrays (left max / right max)

## Must-do problems

### Easy
- [ ] [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/)
- [ ] [Find Pivot Index](https://leetcode.com/problems/find-pivot-index/)

### Medium
- [ ] [Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/)
- [ ] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)
- [ ] [Subarray Sums Divisible by K](https://leetcode.com/problems/subarray-sums-divisible-by-k/)
- [ ] [Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/)
- [ ] [Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/) — difference array

### Hard
- [ ] [Number of Submatrices That Sum to Target](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/)

## Common mistakes

- Off-by-one: use a prefix array of size `n + 1`.
- Negative modulo in "divisible by k" problems — normalise with `((x % k) + k) % k`.
