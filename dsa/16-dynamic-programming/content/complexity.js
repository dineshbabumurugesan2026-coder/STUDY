/* Dynamic Programming complexity (LCS table fill + backtrack) */
DSAKit.complexity({
  time: "O(m·n)",
  space: "O(m·n)",
  curve: "n2",
  cases: { Best: "O(m·n)", Average: "O(m·n)", Worst: "O(m·n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru cell fill aagum podhu konjam konjam (2-5 ops) yerum, row mudinja apram adutha row-la adhe maadhiri. <b>Space</b> chart start-laye <code>(m+1)·(n+1)</code> cells-ku jump aagi flat-a irukkum, yenna DP table-a first-laye allocate pannrom. Backtrack phase-la ops metha-va dhaan yerum (oru path mattum, max m + n steps).</p>",
  why: "<ol>" +
    "<li><b>DP golden rule:</b> Time = <b>states × transitions per state</b>. Space = <b>table size</b> (states store panna evlo cells venum).</li>" +
    "<li>LCS-la state = <code>(i, j)</code>: text1-oda first i chars, text2-oda first j chars. i-ku m values, j-ku n values, so <b>m × n states</b>.</li>" +
    "<li>Ovvoru state-um O(1) transition dhaan: oru compare, apram match-na diagonal + 1, illana <code>max(mel, idadhu)</code>. 3 cells mattum paakkrom, loop illa.</li>" +
    "<li>So outer loop m times × inner loop n times × O(1) = <b>O(m·n)</b>. Example: \"ABCD\" vs \"BAD\" → 4 × 3 = 12 cells; \"ABC\" vs \"XYZ\" → 3 × 3 = 9 cells.</li>" +
    "<li>Backtrack: ovvoru step-la i or j (or rendum) oru step kammi aagum, so max <b>m + n</b> steps. O(m·n) munnadi idhu chinnadhu, ignore pannalaam.</li>" +
    "<li>Best / worst rendum same: match irundhaalum illanaalum ellaa cell-um fill pannanum (\"ABC\" vs \"XYZ\" kooda full table). Adhanala Best = Average = Worst = O(m·n). Measured chart-la m = n vechu test pannrom, so O(n²) curve varum.</li>" +
    "<li><b>Yen plain recursion O(2ⁿ)?</b> <code>lcs(i, j)</code> mismatch-la rendu calls pannum: <code>lcs(i-1, j)</code> and <code>lcs(i, j-1)</code>. Same <code>(i, j)</code> pala thadava recompute aagum, recursion tree depth m + n, so ~2<sup>m+n</sup> calls. Memo / table vechaa ovvoru state-um <b>oru thadava mattum</b> compute aagum: idhu dhaan DP-oda magic. Exam-la padicha answer-a notebook-la ezhudhi vechaa, thirumba solve panna vendaam maadhiri.</li>" +
    "</ol>",
  spaceWhy: "<p><code>int[][] dp = new int[m + 1][n + 1]</code>: <b>(m+1)·(n+1)</b> cells, adhu dhaan O(m·n) space. Plus <code>i, j, m, n</code> nu few variables (O(1)) and backtrack-la <code>StringBuilder</code> max min(m, n) chars.</p>" +
    "<p><b>Space optimisation (1-2 rows):</b> <code>dp[i][j]</code> calculate panna <b>row i-1</b> (mel + diagonal) and <b>row i</b> (idadhu) mattum dhaan venum. Adhanala <code>int[] prev</code>, <code>int[] cur</code> nu rendu rows vechu, row mudinja apram swap pannalaam → <b>O(n)</b> space. Oru row + oru <code>diag</code> variable vechaa kooda podhum. Catch: full table illana backtrack panni actual string edukka mudiyaadhu, length mattum dhaan kidaikkum.</p>" +
    "<p>Memoization (top-down) version-na memo table O(m·n) + recursion call stack depth O(m + n). Bottom-up tabulation-la stack illa, adhanala StackOverflow bayam illa.</p>",
  table: [
    { approach: "LCS: plain recursion", time: "O(2^(m+n))", space: "O(m+n) stack", note: "Overlapping subproblems thirumba thirumba compute aagum; m, n 20-ku mela TLE" },
    { approach: "LCS: memoization (top-down)", time: "O(m·n)", space: "O(m·n) + O(m+n) stack", note: "Recursion-ku memo[i][j] add pannaa podhum; ezhudha easy" },
    { approach: "LCS: tabulation (bottom-up)", time: "O(m·n)", space: "O(m·n)", note: "Indha page-la kaattinadhu; backtrack panni actual LCS string kidaikkum" },
    { approach: "LCS: space-optimised (2 rows)", time: "O(m·n)", space: "O(min(m, n))", note: "Length mattum venum-na best; chinna string-a column-a vechukko" },
    { approach: "Fibonacci: recursion → memo → tabulation", time: "O(2ⁿ) → O(n) → O(n)", space: "O(n) → O(n) → O(n)", note: "1D DP; 2 variables (prev, cur) vechaa O(1) space" },
    { approach: "0/1 Knapsack: recursion → dp[n+1][W+1]", time: "O(2ⁿ) → O(n·W)", space: "O(n) → O(n·W)", note: "1D array-la W-ku reverse-a loop pannaa O(W) space; pseudo-polynomial (W periya number-na slow)" },
    { approach: "LIS: dp[i] = max(dp[j] + 1)", time: "O(n²)", space: "O(n)", note: "Ovvoru i-kum munnaadi irukkira ellaa j-um check; n ≤ 10⁴ varaikkum ok" },
    { approach: "LIS: tails[] + binary search", time: "O(n log n)", space: "O(n)", note: "Patience sorting; interview follow-up-la idhu dhaan expected" },
    { approach: "Edit distance: dp[m+1][n+1]", time: "O(m·n)", space: "O(m·n) → O(n)", note: "LCS maadhiri same 2D grid; insert/delete/replace min + 1, 2 rows podhum" },
  ],
  // worst-ish case: common char illa, ellaa cell-um max branch (5 ops); m = n so curve n²
  makeInput: (n) => ({ text1: "A".repeat(n), text2: "B".repeat(n) }),
  sizes: [2, 4, 8, 16, 24, 32, 48, 64],
});
