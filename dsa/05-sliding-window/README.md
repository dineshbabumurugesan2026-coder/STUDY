# 05 · Sliding Window

**Why it matters:** The standard solution for "longest/shortest/count subarray or
substring with condition X". Extremely common at Amazon, Google, Microsoft.

## Concepts

- [ ] Fixed-size window (size k)
- [ ] Variable-size window: expand right, shrink left while invalid
- [ ] Maintaining window state with a count map / counter of "matched" chars
- [ ] "Exactly K" = "at most K" − "at most K−1" trick
- [ ] Monotonic deque for window max/min
- [ ] Why sliding window fails with negative numbers (use prefix sum instead)

## Template (variable window)

```
left = 0
for right in range(n):
    add arr[right] to window
    while window is invalid:
        remove arr[left] from window
        left += 1
    update answer using window [left, right]
```

## Must-do problems

### Easy
- [ ] [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — fixed window
- [ ] [Contains Duplicate II](https://leetcode.com/problems/contains-duplicate-ii/)

### Medium
- [ ] [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- [ ] [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/)
- [ ] [Permutation in String](https://leetcode.com/problems/permutation-in-string/)
- [ ] [Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/)
- [ ] [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/)
- [ ] [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/)
- [ ] [Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/)
- [ ] [Binary Subarrays With Sum](https://leetcode.com/problems/binary-subarrays-with-sum/) — at-most trick

### Hard
- [ ] [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) — monotonic deque
- [ ] [Subarrays with K Different Integers](https://leetcode.com/problems/subarrays-with-k-different-integers/)
- [ ] [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)

## Common mistakes

- Updating the answer before the window becomes valid again.
- Using `if` instead of `while` when shrinking.
