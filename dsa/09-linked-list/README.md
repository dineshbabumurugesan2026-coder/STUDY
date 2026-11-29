# 09 · Linked List

**Why it matters:** Tests pointer manipulation and clean code under pressure.
Very common at Amazon, Microsoft and Adobe.

## Concepts

- [ ] Singly vs doubly linked list; implement insert/delete/search
- [ ] Dummy (sentinel) head node to avoid edge cases
- [ ] Reversal — iterative and recursive
- [ ] Fast & slow pointers: middle, cycle detection (Floyd), cycle start
- [ ] Merging sorted lists
- [ ] Reversing in groups of k
- [ ] Deep copy with random pointers

## Must-do problems

### Easy
- [ ] [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)
- [ ] [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/)
- [ ] [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/)
- [ ] [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/)
- [ ] [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/)
- [ ] [Intersection of Two Linked Lists](https://leetcode.com/problems/intersection-of-two-linked-lists/)

### Medium
- [ ] [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)
- [ ] [Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/)
- [ ] [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/)
- [ ] [Reorder List](https://leetcode.com/problems/reorder-list/)
- [ ] [Odd Even Linked List](https://leetcode.com/problems/odd-even-linked-list/)
- [ ] [Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/)
- [ ] [Sort List](https://leetcode.com/problems/sort-list/) — merge sort on list
- [ ] [Rotate List](https://leetcode.com/problems/rotate-list/)

### Hard
- [ ] [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/)
- [ ] [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) — heap or divide & conquer

## Common mistakes

- Losing the reference to the next node before re-linking.
- Null-pointer errors on empty list / single node — always test them.
