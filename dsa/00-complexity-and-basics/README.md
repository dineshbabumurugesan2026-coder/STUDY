# 00 · Complexity Analysis & Basics

**Why it matters:** Every interview answer must end with "Time O(?), Space O(?)".
Interviewers reject correct-but-slow solutions. You must know which complexity
passes for a given input size.

## Concepts

- [ ] Big-O, Big-Ω, Big-Θ — what each means
- [ ] Time complexity of loops, nested loops, `log n` loops (halving/doubling)
- [ ] Recursion complexity — recursion tree, Master theorem (basic use)
- [ ] Space complexity — auxiliary space vs input space, recursion stack space
- [ ] Amortized analysis (dynamic array append, hash map operations)
- [ ] Complexity of built-in operations in your language (sort, slice, string concat, map/set)

## Input size → required complexity (≈10⁸ simple ops/sec)

| n | Acceptable complexity |
|---|-----------------------|
| ≤ 10 | O(n!) , O(2ⁿ · n) |
| ≤ 20 | O(2ⁿ) |
| ≤ 500 | O(n³) |
| ≤ 5,000 | O(n²) |
| ≤ 10⁶ | O(n log n) |
| ≤ 10⁸ | O(n) |
| > 10⁸ | O(log n) or O(1) |

## Language basics to master (pick ONE: C++ / Java / Python)

- [ ] Arrays / dynamic arrays (`vector`, `ArrayList`, `list`)
- [ ] Hash map & hash set
- [ ] Stack, queue, deque
- [ ] Priority queue (min-heap and max-heap, custom comparator)
- [ ] Sorting with a custom comparator
- [ ] Ordered map / TreeMap (C++ `map`, Java `TreeMap`, Python `sortedcontainers`/`bisect`)
- [ ] String building efficiently (`StringBuilder`, `''.join`)
- [ ] Integer overflow limits (use `long` / `long long`)

## Must-do problems

- [ ] [Fizz Buzz](https://leetcode.com/problems/fizz-buzz/) — Easy — warm-up
- [ ] [Count Primes](https://leetcode.com/problems/count-primes/) — Medium — Sieve, O(n log log n)
- [ ] [Pow(x, n)](https://leetcode.com/problems/powx-n/) — Medium — fast exponentiation, O(log n)
- [ ] [Sqrt(x)](https://leetcode.com/problems/sqrtx/) — Easy — think about O(n) vs O(log n)
- [ ] [Reverse Integer](https://leetcode.com/problems/reverse-integer/) — Medium — overflow handling

## Interview tips

- State brute force first with its complexity, then optimize.
- Always mention the recursion stack in space complexity.
- Hash map operations are O(1) **average**, O(n) worst case — say so if asked.
