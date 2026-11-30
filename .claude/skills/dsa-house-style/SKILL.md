---
name: dsa-house-style
description: Shared writing rules for every DSA page agent - Tanglish voice, Java 17 code style, interview focus, and where files go. Load before writing any DSA page content.
user-invocable: false
---

# DSA house style

## Tanglish voice
- Tanglish = Tamil words in **English letters** mixed with English tech terms. Never Tamil script (தமிழ்), never pure English paragraphs.
- Tone: friendly senior anna/akka teaching a junior before an interview. Short sentences.
- Keep technical words in English: array, index, pointer, HashMap, recursion, O(n), edge case.
- Useful words: idhu, adhu, enna, yen, eppo, eppadi, irukku, illa, pannrom, pannanum, paarunga, aagum, varum, venum, mattum, kooda, apram, adhanala, ovvoru, maadhiri.
- Good: "Window size k-a thaandina, left element-a remove panni right element-a add pannrom. Adhanala ovvoru step-um O(1) dhaan."
- Bad: "We slide the window by removing the left element." (pure English)
- Every explanation says **what** happens, **why**, and **which value changes from what to what**.
- Real-life analogies (cinema queue, dictionary, tiffin box, bus stop) make it stick: use one per concept.

## Java
- Java 17, no package line, no external libraries. Standard names: `int[] arr`, `int n = arr.length`, `lo/hi/mid`, `left/right`, `Map<Integer, Integer> freq = new HashMap<>()`, `Deque<Integer> stack = new ArrayDeque<>()`.
- Interview style: method that takes the input and returns the answer, not `main`-heavy code.
- Comments in Tanglish, short: `// window size thaandina left-a remove pannu`.
- Inside HTML, escape `<` as `&lt;` and `>` as `&gt;` (in `<pre class="kit-code"><code>`).
- Every code you show must compile; the same logic goes into a `content/java/*Test.java` with checks.

## Interview focus
- Product-company level (Amazon, Google, Microsoft, Flipkart, Zoho, Atlassian...).
- Always cover: brute force → optimal, time/space, edge cases (empty, single element, duplicates, negatives, overflow), and how to explain it aloud.

## Files
- Follow `dsa/_kit/CONTRACT.md` exactly. Reference implementation: `dsa/_kit/example/content/`.
- Only write the files your agent owns.
