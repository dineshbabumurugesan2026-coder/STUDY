# 02 · Strings

**Why it matters:** Very common in phone screens. Tests careful indexing,
hashing, and two-pointer / sliding-window skills.

## Concepts

- [ ] Immutability and the cost of concatenation in your language
- [ ] Character frequency counting (array of 26 / 128 vs hash map)
- [ ] Palindromes: two pointers, expand around center
- [ ] Anagram detection (sorting vs counting)
- [ ] String parsing (atoi, splitting, handling spaces/signs)
- [ ] Pattern matching: KMP (LPS array), Rabin–Karp (rolling hash)
- [ ] Z-algorithm (good to know)

## Patterns

| Pattern | Clue |
|---------|------|
| Frequency array | anagrams, permutations, "contains all characters" |
| Expand around center | longest palindromic substring/count palindromes |
| Sliding window | longest/shortest substring with a condition |
| KMP / rolling hash | find pattern in text in O(n + m) |
| Stack | valid brackets, decode strings, remove adjacent duplicates |

## Must-do problems

### Easy
- [ ] [Valid Anagram](https://leetcode.com/problems/valid-anagram/)
- [ ] [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)
- [ ] [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)
- [ ] [Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/) — Medium on LC
- [ ] [Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) — implement KMP

### Medium
- [ ] [Group Anagrams](https://leetcode.com/problems/group-anagrams/)
- [ ] [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/)
- [ ] [Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/)
- [ ] [String to Integer (atoi)](https://leetcode.com/problems/string-to-integer-atoi/)
- [ ] [Decode String](https://leetcode.com/problems/decode-string/)
- [ ] [Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/) — premium; practice on NeetCode
- [ ] [Repeated DNA Sequences](https://leetcode.com/problems/repeated-dna-sequences/) — rolling hash
- [ ] [Count and Say](https://leetcode.com/problems/count-and-say/)

### Hard
- [ ] [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)
- [ ] [Shortest Palindrome](https://leetcode.com/problems/shortest-palindrome/) — KMP

## Common mistakes

- Building strings with `+=` inside a loop (O(n²) in Java/Python).
- Forgetting uppercase / non-alphanumeric / Unicode cases — ask the interviewer.
- Empty string input.
