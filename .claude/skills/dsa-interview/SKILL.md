---
name: dsa-interview
description: How to write interview questions with Tanglish answers and the numbered GeeksforGeeks practice list (content/interview.js) for a DSA topic, with verified links.
user-invocable: false
---

# Writing content/interview.js

## Interview questions (10-20)
Mix of:
- concept checks ("HashMap worst case enna? yen?")
- "why this and not X" (binary search vs two pointers, BFS vs DFS)
- follow-ups interviewers really ask after the main problem ("ippo array-la negatives irundha?", "stream-a vandha?", "O(1) space-la panna mudiyuma?")
- edge cases and dry-run questions
- one or two system/design flavoured where relevant (LRU, rate limiter, autocomplete)
Each answer in Tanglish, 3-8 lines, Java snippet when it helps (`<pre class="kit-code"><code>`), `level`
Easy/Medium/Hard, `askedBy` only when a source (search result) supports it.

## GeeksforGeeks list (10-20)
1. Search GeeksforGeeks practice for the topic (WebSearch: `site:geeksforgeeks.org/problems <topic>`), plus GFG "must do coding questions" lists.
2. Number them 1..n in learning order (Easy → Hard). Fields: `no`, `title` (exact GFG title), `url`
   (`https://www.geeksforgeeks.org/problems/...`), `difficulty`, `concept` (Tanglish, which idea it practises).
3. Verify every URL with WebFetch. Replace dead links. Report any you could not verify.
