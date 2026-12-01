/* Bit Manipulation complexity: Brian Kernighan set-bit count. Here "n" on the chart = number of set bits k. */
DSAKit.complexity({
  time: "O(set bits) ≤ O(32) = O(1)",
  space: "O(1)",
  curve: "n",
  cases: { Best: "O(1) (n = 0 or power of two)", Average: "O(set bits)", Worst: "O(32) (all ones, e.g. -1)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru <code>n &amp; (n - 1)</code> round-kum adhu same amount (5 ops) dhaan yerudhu. <code>44</code>-ku 3 rounds, <code>255</code>-ku 8 rounds, <code>64</code>-ku 1 round. Total bits evlo nu kavalai illa, <b>1 bits evlo</b> nu mattum dhaan loop count decide pannudhu. Keezha measured chart-la x-axis = set bits count k (input <code>2<sup>k</sup> - 1</code>, ellaam 1), adhanala ops straight line-a yerum.</p>",
  why: "<ol>" +
    "<li><code>count = 0</code>: oru thadava, 1 op.</li>" +
    "<li>Ovvoru iteration-layum: <code>n != 0</code> check (1) + <code>n - 1</code> (1) + <code>&amp;</code> and assign (2) + <code>count++</code> (1) = <b>5 ops</b>, constant work.</li>" +
    "<li>Ethana iteration? <code>n &amp; (n - 1)</code> ovvoru thadavaiyum <b>lowest set bit</b>-a mattum 1 → 0 aakkudhu. Mela irukkura bits maaradhu. So k set bits irundha, exactly k rounds-la n = 0 aagum. <code>44 = 101100</code> → 44 → 40 → 32 → 0, 3 rounds.</li>" +
    "<li>Last-a oru extra <code>n != 0</code> false check (1 op). Total = <code>5k + 2</code> → <b>O(k)</b>, k = set bits. Visual-la 44-ku 17 ops, 255-ku 42 ops, 64-ku 7 ops: formula match aagudhu.</li>" +
    "<li><b>Shift-by-one method</b> (<code>while (n != 0) { count += n &amp; 1; n &gt;&gt;&gt;= 1; }</code>) highest set bit varaikkum ella bits-ayum paakkum: <code>⌊log₂ n⌋ + 1</code> rounds. <code>64</code>-ku adhu 7 rounds, Kernighan 1 round mattum. Negative number-ku 32 rounds. Adhanala adhu O(log n), worst O(32).</li>" +
    "<li>k ≤ log₂ n + 1 ≤ 32 eppovume. Java <code>int</code> fixed 32-bit, so rendu method-um technically <b>O(1)</b>. Interview-la sollunga: \"fixed width-ku O(1), aana bits count b-a vechu paatha shift loop O(b), Kernighan O(set bits), sparse numbers-ku Kernighan fast.\"</li>" +
    "<li>Best: <code>n = 0</code> (0 rounds) or power of two (1 round). Worst: all ones, e.g. <code>-1</code> (32 set bits, 32 rounds).</li>" +
    "</ol>",
  spaceWhy: "<p><code>n</code> (in-place-a maarudhu), <code>count</code>, temporary <code>n - 1</code>: moonu int mattum. Input evlo periya number aanaalum extra memory maaradhu, so <b>O(1)</b>. Recursion illa, array illa. Lookup table approach-la mattum 256 (or 65536) entries table venum, adhuvum fixed size, so O(1) dhaan, aana memory cost real.</p>",
  table: [
    { approach: "Shift loop (n &amp; 1, n &gt;&gt;&gt;= 1)", time: "O(log n), max O(32)", space: "O(1)", note: "Simple, ella bit-ayum check pannum. Negative-ku &gt;&gt;&gt; use pannunga, &gt;&gt; illana infinite loop." },
    { approach: "Brian Kernighan (n &amp;= n - 1)", time: "O(set bits) ≤ O(32)", space: "O(1)", note: "Sparse numbers-ku fast. Power-of-two check-um idhey trick." },
    { approach: "Integer.bitCount(n)", time: "O(1)", space: "O(1)", note: "JVM hardware POPCNT instruction use pannum. Production-la idhu dhaan; interview-la manual-a ezhudha solluvaanga." },
    { approach: "Lookup table (8-bit chunks)", time: "O(1) (4 lookups)", space: "O(256)", note: "Kodi kanakkula numbers count panna fast; table precompute pannanum." },
    { approach: "Counting bits 0..n (dp[i] = dp[i &gt;&gt; 1] + (i &amp; 1))", time: "O(n)", space: "O(n)", note: "LeetCode 338. Ovvoru number-kum thani-a count panna O(n log n)." },
    { approach: "Subset enumeration with masks", time: "O(2ⁿ · n)", space: "O(n) per subset", note: "mask 0..2ⁿ-1, ovvoru mask-kum n bits check. n ≤ 20 varaikkum mattum ok." },
    { approach: "XOR tricks (single number, missing number)", time: "O(n)", space: "O(1)", note: "a ^ a = 0, a ^ 0 = a. HashMap O(n) space-a XOR O(1)-a maathudhu. Swap/toggle maadhiri ops O(1)." },
  ],
  makeInput: (k) => ({ n: 2 ** k - 1 }),
  sizes: Array.from({ length: 30 }, (_, i) => i + 1),
});
