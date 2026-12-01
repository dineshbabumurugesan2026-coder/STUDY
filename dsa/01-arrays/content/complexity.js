/* Arrays complexity: Kadane's algorithm (maximum subarray sum) */
DSAKit.complexity({
  time: "O(n)",
  space: "O(1)",
  curve: "n",
  cases: { Best: "O(n)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Mela animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru element-ku oru fixed chunk ops (around 5 to 8) mattum dhaan yerudhu, nested loop illa. Adhanala graph oru <b>straight line</b> maadhiri pogum. <b>Space</b> chart flat-a irukkum, yen na <code>curSum</code>, <code>maxSum</code>, <code>start</code>, <code>bestL</code>, <code>bestR</code>, <code>i</code> nu 6 variables mattum dhaan, n evlo periya aanaalum adhu maaradhu.</p>",
  why: "<ol>"
    + "<li><b>Setup:</b> <code>curSum</code>, <code>maxSum</code>, <code>start/bestL/bestR</code> init panna constant work (visual-la 5 ops). Idhu n-a depend pannala: O(1).</li>"
    + "<li><b>Loop:</b> <code>for (int i = 0; i &lt; n; i++)</code> exactly <b>n</b> times odudhu, plus last-la oru failed check (<code>i &lt; n</code> false). Ulla innoru loop illa.</li>"
    + "<li><b>Ovvoru iteration-la:</b> condition check (1) + <code>curSum &lt; 0</code> check (1) + maybe reset (2) + <code>curSum += arr[i]</code> (1) + <code>curSum &gt; maxSum</code> check (1) + maybe update (3) + <code>i++</code> (1). Worst-la max <b>10 ops</b>, best-la 5 ops. Rendume constant <code>c</code> dhaan.</li>"
    + "<li><b>Sum it up:</b> total = 5 + c·n + 1 → constants-a thooki pottaa <b>O(n)</b>. Example: mixed scenario n = 9-ku visual 9 iterations + 1 exit check dhaan pannudhu; n = 18 aana roughly double ops.</li>"
    + "<li><b>Best = Average = Worst = O(n):</b> answer kandupidikka ovvoru element-aiyum oru dhadava paathe aaganum (paakaadha element huge positive-a irukkalaam). Adhanala early exit illa, eppavum n steps. Lower bound-um Ω(n) dhaan, so Kadane optimal.</li>"
    + "<li><b>Array basics (interview-la kekkuvaanga):</b> <code>arr[i]</code> access <b>O(1)</b>, yen na address = base + i × size, direct calculation. Aana middle-la <b>insert/delete O(n)</b>: pinnaadi irukkura ellaa elements-aiyum oru step shift pannanum (cinema queue-la naduvula oruthar nozhanja ellaarum pinnaadi nagaranum). <code>ArrayList.add()</code> end-la <b>amortized O(1)</b>: capacity full aana 1.5x size-la pudhu array create panni copy pannum (O(n)), aana adhu rare, total n adds-ku copy cost n + n/1.5 + ... ≈ 3n, so per add average O(1).</li>"
    + "</ol>",
  spaceWhy: "<p>Extra array, HashMap, recursion edhuvum illa. <code>curSum</code>, <code>maxSum</code>, <code>start</code>, <code>bestL</code>, <code>bestR</code>, <code>i</code> nu 6 int variables mattum: n = 4 aanaalum n = 10 lakh aanaalum 6 dhaan. So <b>O(1)</b> extra space. Input array-a count panna maattom (adhu already kudutha input). Divide &amp; conquer version-na recursion stack depth log n, adhanala adhu O(log n) space edukkum.</p>",
  table: [
    { approach: "Brute force (3 loops)", time: "O(n³)", space: "O(1)", note: "Ovvoru (i, j) pair-kum i to j varai thirumba sum pannrom. Concept explain panna mattum, n = 10⁴-ku TLE." },
    { approach: "Running sum (2 loops)", time: "O(n²)", space: "O(1)", note: "i fix panni j-a extend pannumbodhu sum += arr[j]; inner sum loop thevai illa. Interview-la first brute force-a idha sollunga." },
    { approach: "Prefix sum + 2 loops", time: "O(n²)", space: "O(n)", note: "sum(i..j) = prefix[j+1] - prefix[i] O(1)-la, aana pairs innum n² dhaan. Range query neraya irundha useful." },
    { approach: "Divide &amp; conquer", time: "O(n log n)", space: "O(log n)", note: "Left half, right half, middle cross pannura best. T(n) = 2T(n/2) + O(n). Follow-up-la kekkuvaanga (LeetCode 53 follow-up)." },
    { approach: "Kadane's algorithm", time: "O(n)", space: "O(1)", note: "curSum negative aana drop pannu. Single pass, optimal: interview-la idhu dhaan final answer." },
    { approach: "Array access arr[i]", time: "O(1)", space: "O(1)", note: "base address + i × size: direct jump, dictionary page number maadhiri." },
    { approach: "Array insert/delete (middle)", time: "O(n)", space: "O(1)", note: "Pinnaadi irukkura elements-a shift pannanum. End-la na O(1)." },
    { approach: "ArrayList.add() at end", time: "O(1) amortized", space: "O(n)", note: "Full aana resize + copy O(n), aana rare; average per add O(1)." },
  ],
  // Worst case for ops: strictly increasing positives -> curSum never resets, but maxSum + bestL/bestR update every iteration.
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => i + 1) }),
  sizes: [2, 4, 8, 16, 32, 64],
});
