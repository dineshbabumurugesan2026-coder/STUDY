# 12 · Binary Trees

**Why it matters:** One of the most asked topics at every product company.
Almost every tree problem is a DFS that returns information from children to parent.

## Concepts

- [ ] Terminology: depth, height, diameter, balanced, complete, full
- [ ] Traversals — recursive AND iterative: preorder, inorder, postorder
- [ ] Level-order traversal (BFS with queue)
- [ ] Morris traversal (O(1) space) — good to know
- [ ] Views: left, right, top, bottom; vertical order
- [ ] "Return value from children" DFS pattern (height, diameter, max path sum)
- [ ] Root-to-leaf paths, path sums
- [ ] Lowest Common Ancestor
- [ ] Construct tree from traversals
- [ ] Serialize / deserialize

## Patterns

| Pattern | Clue |
|---------|------|
| Post-order DFS (bottom-up) | height, diameter, balanced, max path sum |
| Pre-order DFS (top-down) | pass state down: path sum, good nodes |
| BFS level order | level-wise answers, right view, min depth, zigzag |
| Parent map + BFS | distance K, burning tree |

## Must-do problems

### Easy
- [ ] [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) — also iterative
- [ ] [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)
- [ ] [Same Tree](https://leetcode.com/problems/same-tree/)
- [ ] [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/)
- [ ] [Symmetric Tree](https://leetcode.com/problems/symmetric-tree/)
- [ ] [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/)
- [ ] [Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/)
- [ ] [Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/)
- [ ] [Path Sum](https://leetcode.com/problems/path-sum/)

### Medium
- [ ] [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/)
- [ ] [Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/)
- [ ] [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/)
- [ ] [Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/)
- [ ] [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)
- [ ] [Path Sum II](https://leetcode.com/problems/path-sum-ii/)
- [ ] [Path Sum III](https://leetcode.com/problems/path-sum-iii/) — prefix sum on tree
- [ ] [Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/)
- [ ] [Maximum Width of Binary Tree](https://leetcode.com/problems/maximum-width-of-binary-tree/)
- [ ] [All Nodes Distance K in Binary Tree](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/)
- [ ] [Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/)

### Hard
- [ ] [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/)
- [ ] [Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)
- [ ] [Vertical Order Traversal of a Binary Tree](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/)

## Common mistakes

- Confusing height (edges vs nodes) — clarify with the interviewer.
- Returning the wrong thing: the value to the parent vs the global answer.
- Recursion depth on skewed trees (n = 10⁵) — mention the iterative version.
