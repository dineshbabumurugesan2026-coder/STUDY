# 11 · Recursion & Backtracking

**Why it matters:** The foundation for trees, graphs and DP. Backtracking problems
(subsets, permutations, N-Queens) are asked to test clean recursive thinking.

## Concepts

- [ ] Base case, recursive case, recursion tree, call stack
- [ ] Head vs tail recursion
- [ ] Pick / not-pick pattern (subsets, subsequences)
- [ ] Choose → explore → un-choose (backtracking template)
- [ ] Handling duplicates (sort + skip same element at same level)
- [ ] Pruning to cut the search space
- [ ] Complexity of backtracking: O(2ⁿ), O(n!), O(kⁿ)

## Template

```
def backtrack(state, choices):
    if is_solution(state):
        record(state); return
    for choice in choices:
        if not valid(choice): continue
        make(choice)
        backtrack(state, remaining_choices)
        undo(choice)
```

## Must-do problems

### Medium
- [ ] [Subsets](https://leetcode.com/problems/subsets/)
- [ ] [Subsets II](https://leetcode.com/problems/subsets-ii/)
- [ ] [Permutations](https://leetcode.com/problems/permutations/)
- [ ] [Permutations II](https://leetcode.com/problems/permutations-ii/)
- [ ] [Combinations](https://leetcode.com/problems/combinations/)
- [ ] [Combination Sum](https://leetcode.com/problems/combination-sum/)
- [ ] [Combination Sum II](https://leetcode.com/problems/combination-sum-ii/)
- [ ] [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/)
- [ ] [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/)
- [ ] [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/)
- [ ] [Word Search](https://leetcode.com/problems/word-search/)
- [ ] [Restore IP Addresses](https://leetcode.com/problems/restore-ip-addresses/)

### Hard
- [ ] [N-Queens](https://leetcode.com/problems/n-queens/)
- [ ] [Sudoku Solver](https://leetcode.com/problems/sudoku-solver/)
- [ ] [Word Search II](https://leetcode.com/problems/word-search-ii/) — backtracking + Trie

## Common mistakes

- Forgetting to undo the choice (state leaks into other branches).
- Appending a reference to the mutable path instead of a copy.
