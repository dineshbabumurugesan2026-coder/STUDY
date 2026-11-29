# 10 · Stack, Queue & Monotonic Stack

**Why it matters:** Monotonic stack problems ("next greater element") are a favourite
at product companies because the O(n) trick is not obvious.

## Concepts

- [ ] Stack & queue operations; implement each using the other
- [ ] Deque (double-ended queue)
- [ ] Balanced parentheses / expression evaluation
- [ ] Infix → postfix, evaluate postfix (Reverse Polish)
- [ ] **Monotonic stack** — next/previous greater/smaller element
- [ ] **Monotonic deque** — sliding window max/min
- [ ] Min stack (O(1) getMin)

## Patterns

| Pattern | Clue |
|---------|------|
| Matching pairs | brackets, tags, undo operations |
| Monotonic increasing stack | next smaller, largest rectangle |
| Monotonic decreasing stack | next greater, daily temperatures, stock span |
| Stack for nested structure | decode string, calculator |

## Must-do problems

### Easy
- [ ] [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)
- [ ] [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/)
- [ ] [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/)

### Medium
- [ ] [Min Stack](https://leetcode.com/problems/min-stack/)
- [ ] [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/)
- [ ] [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/)
- [ ] [Next Greater Element II](https://leetcode.com/problems/next-greater-element-ii/)
- [ ] [Online Stock Span](https://leetcode.com/problems/online-stock-span/)
- [ ] [Asteroid Collision](https://leetcode.com/problems/asteroid-collision/)
- [ ] [Sum of Subarray Minimums](https://leetcode.com/problems/sum-of-subarray-minimums/)
- [ ] [Remove K Digits](https://leetcode.com/problems/remove-k-digits/)
- [ ] [Basic Calculator II](https://leetcode.com/problems/basic-calculator-ii/)

### Hard
- [ ] [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/)
- [ ] [Maximal Rectangle](https://leetcode.com/problems/maximal-rectangle/)
- [ ] [Basic Calculator](https://leetcode.com/problems/basic-calculator/)

## Common mistakes

- Popping from an empty stack.
- Storing values instead of indices in a monotonic stack (you usually need indices for distances).
