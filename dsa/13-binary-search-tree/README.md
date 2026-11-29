# 13 · Binary Search Tree (BST)

**Why it matters:** Tests whether you use the BST property to get O(h) solutions
instead of treating it like a normal tree.

## Concepts

- [ ] BST property; inorder traversal of a BST is sorted
- [ ] Search, insert, delete (3 delete cases)
- [ ] Validate BST using (min, max) range
- [ ] Floor / ceil, successor / predecessor
- [ ] LCA in a BST
- [ ] BST iterator (controlled inorder with a stack)
- [ ] Balanced BSTs (AVL / Red-Black) — know the idea and that TreeMap uses one

## Must-do problems

### Easy
- [ ] [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/)
- [ ] [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)
- [ ] [Two Sum IV - Input is a BST](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/)

### Medium
- [ ] [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/)
- [ ] [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)
- [ ] [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)
- [ ] [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/)
- [ ] [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/)
- [ ] [Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/)

### Hard
- [ ] [Recover Binary Search Tree](https://leetcode.com/problems/recover-binary-search-tree/)

## Common mistakes

- Validating by only comparing a node with its immediate children (wrong!).
- Using `int` min/max as bounds when node values can equal them — use `long` or null bounds.
