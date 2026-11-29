# 19 · Bit Manipulation

**Why it matters:** Short, tricky questions used to test fundamentals; also used for
O(1)-space solutions and bitmask DP / subset generation.

## Concepts

- [ ] AND, OR, XOR, NOT, left/right shift; two's complement
- [ ] Check / set / clear / toggle the i-th bit
- [ ] `x & (x - 1)` removes the lowest set bit; `x & -x` isolates it
- [ ] Power of two check
- [ ] XOR properties: `a ^ a = 0`, `a ^ 0 = a`, commutative
- [ ] Count set bits (Brian Kernighan)
- [ ] Generating all subsets with bitmasks

## Must-do problems

### Easy
- [ ] [Single Number](https://leetcode.com/problems/single-number/)
- [ ] [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/)
- [ ] [Counting Bits](https://leetcode.com/problems/counting-bits/)
- [ ] [Power of Two](https://leetcode.com/problems/power-of-two/)
- [ ] [Reverse Bits](https://leetcode.com/problems/reverse-bits/)

### Medium
- [ ] [Single Number II](https://leetcode.com/problems/single-number-ii/)
- [ ] [Single Number III](https://leetcode.com/problems/single-number-iii/)
- [ ] [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/)

## Common mistakes

- Operator precedence: always parenthesise `(x & 1) == 0`.
- Right-shifting negative numbers (arithmetic vs logical shift: `>>` vs `>>>` in Java).
