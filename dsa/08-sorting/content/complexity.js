/* Sorting complexity: Merge Sort (n log n via recursion tree) + every sort compared */
DSAKit.complexity({
  time: "O(n log n)",
  space: "O(n)",
  curve: "nlogn",
  cases: { Best: "O(n log n)", Average: "O(n log n)", Worst: "O(n log n)" },
  intro: "<p>Animation play aagum podhu rendu vishayam paarunga. <b>Operations</b> counter: split phase-la konjam dhaan yerum, aana ovvoru <code>merge</code>-layum range size-ku proportional-a jump aagum. <b>Space</b> chart: call stack depth log n varaikkum mattum dhaan valarum, aana merge nadakkum podhu <code>tmp</code> array size serndhu space spike aagum. Already sorted array kudutha kooda ops almost same: merge sort-ku input order care illa, adhanala best = worst = O(n log n).</p>",
  why: "<ol>" +
    "<li><b>Recursion tree</b> varanju paarunga. Root-la oru call, size n. Adhu rendu calls aagum, size n/2. Apram 4 calls size n/4, apram 8 calls size n/8… size 1 aagura varaikkum.</li>" +
    "<li><b>Ethana levels?</b> n-a ethana thadava paadhi panna 1 varum? <code>n / 2<sup>k</sup> = 1</code> → <code>k = log₂ n</code>. Scenario-la n = 6: 6 → 3 → 2 → 1, adhaavadhu ⌈log₂6⌉ = 3 levels (log₂6 ≈ 2.6). Call stack-la max depth idhu dhaan.</li>" +
    "<li><b>Ovvoru level-la evlo work?</b> Level 1-la 2 merges, ovvonnum n/2 elements: total n. Level 2-la 4 merges × n/4 = n. Ovvoru level-layum ella elements-um sariyaa oru thadava tmp-ku poi, thirumba arr-ku copy aagudhu. So <b>per level = O(n)</b>. (Library-la ovvoru floor-layum motham n books-a oru thadava adukki vekkura maadhiri: floors maaruthu, books count maaradhu.)</li>" +
    "<li><b>Multiply:</b> log n levels × n work per level = <b>n log n</b>. Recurrence-a sollanum-na <code>T(n) = 2T(n/2) + O(n)</code> → Master theorem case 2 → <code>O(n log n)</code>.</li>" +
    "<li><b>Numbers-la:</b> n = 6-ku 6 × 2.6 ≈ 16 element moves; n = 64-ku 64 × 6 = 384; n = 1024-ku ~10,240. Bubble sort-ku n = 1024-na ~5 lakh compares! Adhu dhaan n² vs n log n difference.</li>" +
    "<li><b>Best case yen improve aagala?</b> Sorted input-la kooda splits same, merges same. Comparisons konjam kammi (left side first-e kaali aagidum), aana copy work innum n per level. So Best = Average = Worst = O(n log n). Insertion sort maadhiri sorted input-la O(n) aagaadhu.</li>" +
    "</ol>",
  spaceWhy: "<p>Rendu extra memory irukku. (1) <code>tmp</code> array: ovvoru merge-um <code>hi - lo + 1</code> size tmp create pannudhu. Oru nerathula active-a irukura biggest tmp root merge-oda size n, so <b>O(n)</b>. (2) Recursion call stack: depth log₂n (n = 6-ku 3 frames, n = 64-ku 6 frames), so <b>O(log n)</b>. Total O(n) + O(log n) = <b>O(n)</b>. Interview-la sollunga: merge sort in-place illa, idhu dhaan adhoda trade-off. Linked list-a merge sort panna tmp theva illa, pointers maathinaa podhum, appo O(log n) stack mattum.</p>",
  table: [
    { approach: "Bubble sort", time: "O(n²) (best O(n) with swapped flag)", space: "O(1)", note: "Pakkathu pakkathu swap; stable. Teaching-ku mattum, real code-la venaam" },
    { approach: "Selection sort", time: "O(n²) ellaa case-um", space: "O(1)", note: "Swaps minimum (n-1); unstable. Write costly-a irundha mattum yosikkalaam" },
    { approach: "Insertion sort", time: "O(n²) (best O(n))", space: "O(1)", note: "Stable, almost-sorted / chinna array-ku super fast. TimSort ulla idha use pannudhu" },
    { approach: "Merge sort", time: "O(n log n) ellaa case-um", space: "O(n)", note: "Stable, guaranteed n log n. Linked list sort, external sort, inversion count-ku best" },
    { approach: "Quick sort", time: "Avg O(n log n), worst O(n²)", space: "O(log n) stack", note: "In-place, practice-la fastest. Bad pivot (sorted input + first pivot) na n²; random pivot use pannunga. Unstable" },
    { approach: "Heap sort", time: "O(n log n) ellaa case-um", space: "O(1)", note: "In-place + guaranteed n log n, aana unstable, cache-friendly illa" },
    { approach: "Counting sort", time: "O(n + k)", space: "O(k)", note: "k = value range. Range chinnadha irundha (marks 0..100) comparison illaama linear" },
    { approach: "Radix sort", time: "O(d·(n + k))", space: "O(n + k)", note: "d digits, ovvoru digit-um stable counting sort. Fixed-width integers / strings-ku" },
    { approach: "Java Arrays.sort(int[]) primitives", time: "O(n log n) avg", space: "O(log n)", note: "Dual-pivot quicksort. Primitives-ku stability theva illa, adhanala fast unstable sort" },
    { approach: "Java Arrays.sort(Object[]) / Collections.sort", time: "O(n log n), best O(n)", space: "O(n)", note: "TimSort (merge + insertion hybrid), stable. Comparator-oda objects sort panna idhu dhaan" },
  ],
  // interleaved values: merge-la rendu side-um kadaisi varaikkum compare aagum (max comparisons)
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => (i * 37 + 11) % 101) }),
  sizes: [2, 4, 8, 16, 32, 64],
});
