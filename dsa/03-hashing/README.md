# 03 · Hashing (HashMap / HashSet)

**Why it matters:** The #1 tool for turning O(n²) into O(n). Interviewers expect you
to reach for a hash map instantly when you need fast lookup.

## Concepts

- [ ] How hashing works: hash function, buckets, collisions (chaining, open addressing)
- [ ] Load factor and rehashing; average O(1) vs worst O(n)
- [ ] HashMap vs TreeMap (ordered) — when to use each
- [ ] Using tuples / sorted strings / counts as keys
- [ ] Prefix sum + hash map (count subarrays with sum k)

## Patterns

| Pattern | Clue |
|---------|------|
| Complement lookup | find pair with target sum/difference |
| Frequency map | count, top-k, duplicates, anagrams |
| Canonical key | group items that are "equivalent" |
| Prefix sum + map | number of subarrays with a sum/XOR condition |
| Set for O(1) existence | longest consecutive sequence, cycle detection |

## Must-do problems

### Easy
- [ ] [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)
- [ ] [Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/)
- [ ] [Happy Number](https://leetcode.com/problems/happy-number/)
- [ ] [Ransom Note](https://leetcode.com/problems/ransom-note/)

### Medium
- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)
- [ ] [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/)
- [ ] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)
- [ ] [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/)
- [ ] [4Sum II](https://leetcode.com/problems/4sum-ii/)
- [ ] [Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/)
- [ ] [Contiguous Array](https://leetcode.com/problems/contiguous-array/)

### Hard
- [ ] [LRU Cache](https://leetcode.com/problems/lru-cache/) — Medium on LC; hash map + doubly linked list (very frequently asked)

## Common mistakes

- Using a mutable object (list) as a key.
- Forgetting to initialise `map[0] = 1` in prefix-sum counting problems.
