# 18 · Trie (Prefix Tree)

**Why it matters:** Asked for autocomplete, dictionary and word-search problems,
and for max-XOR problems with bitwise tries.

## Concepts

- [ ] Trie node structure (children array of 26 vs hash map, end-of-word flag)
- [ ] Insert, search, startsWith — O(L)
- [ ] Counting prefixes / words with prefix
- [ ] Deleting a word
- [ ] Wildcard search with DFS
- [ ] Bitwise trie for maximum XOR

## Must-do problems

### Medium
- [ ] [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/)
- [ ] [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/)
- [ ] [Replace Words](https://leetcode.com/problems/replace-words/)
- [ ] [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/)
- [ ] [Maximum XOR of Two Numbers in an Array](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/)

### Hard
- [ ] [Word Search II](https://leetcode.com/problems/word-search-ii/)

## Common mistakes

- Forgetting the end-of-word flag (search("app") returns true when only "apple" was inserted).
