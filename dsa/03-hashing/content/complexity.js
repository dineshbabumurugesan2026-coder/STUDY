/* Hashing complexity: Subarray Sum Equals K (prefix sum + HashMap) */
DSAKit.complexity({
  time: "O(n) average",
  space: "O(n)",
  curve: "n",
  cases: {
    Best: "O(n): loop eppovume full-a odum, early exit illa",
    Average: "O(n): ovvoru element-kum average O(1) HashMap get/put",
    Worst: "O(n²) theory-la (ellaa keys oru bucket-la collide aana, pre-Java 8). Java 8+ treeify-la O(n log n)",
  },
  intro: "<p>Animation play pannum podhu <b>Operations</b> line-a paarunga: ovvoru <code>i</code>-kum almost same count (loop check, <code>sum +=</code>, <code>need</code>, <code>containsKey</code>, <code>put</code>) dhaan yerudhu. Adhanala adhu oru <b>straight line</b>, staircase maadhiri. <b>Space</b> line-um map-la pudhu prefix sum key serum podhu ellaam +1 yerum: n elements-ku max n+1 keys. Ellaa zero scenario-la same key thirumba varradhala space yeradhu, adha kavaninga.</p>",
  why: "<ol>"
    + "<li><b>Setup:</b> <code>new HashMap</code>, <code>freq.put(0, 1)</code>, <code>sum = 0, count = 0</code>: constant work, oru thadava mattum. Visual-la idhu 4 ops.</li>"
    + "<li><b>Loop:</b> <code>for i = 0 .. n-1</code> exactly <b>n</b> thadava odudhu. Answer kidachaalum break illa, adhanala best case-um O(n) dhaan.</li>"
    + "<li><b>Ovvoru iteration-layum:</b> condition check 1, <code>sum += arr[i]</code> 1, <code>need = sum - k</code> 1, <code>containsKey</code> 1, hit aana <code>count += get</code> 2, <code>put(getOrDefault + 1)</code> 2. Total 6 to 8 ops, n-a poruthu maaradhu: idhu <b>constant c</b>.</li>"
    + "<li><b>Sum pannunga:</b> 4 + c·n + 1 (last false check). Scenario 1-la n = 8, 4 hits: 4 + 8·6 + 4·2 + 1 = <b>61 ops</b>. Scenario 3-la n = 4, hit illa: 4 + 4·6 + 1 = <b>29 ops</b>. n double aana ops-um double: adhu dhaan <b>O(n)</b>.</li>"
    + "<li><b>HashMap O(1) yen 'average'?</b> <code>hashCode() % capacity</code> vechu bucket kandupidikkrom. Load factor 0.75 thaandina capacity double aagi rehash aagum (amortized O(1)). Nalla hash-la ovvoru bucket-la 1-2 entries dhaan, so get/put O(1).</li>"
    + "<li><b>Worst case: collisions.</b> Ellaa keys-um oru bucket-la vizhundha (bad hashCode or adversarial input), adhu linked list aagidum: ovvoru lookup O(n), total <b>O(n²)</b>. Bus stop-la ellaarum oru door-la mattum yeranum nu sonna maadhiri!</li>"
    + "<li><b>Java 8 treeify:</b> oru bucket-la 8 entries-ku mela (TREEIFY_THRESHOLD = 8, table size ≥ 64) aana, linked list-a <b>Red-Black tree</b>-a maathidum. Appo bucket lookup O(log n), so worst case <b>O(n log n)</b>. Integer keys-ku Java hash spread nalla irukkradhala practically O(n) dhaan.</li>"
    + "<li><b>Brute force compare:</b> ovvoru start i-kum ovvoru end j-kum running sum: n(n+1)/2 pairs. n = 8-ku 36 pairs, n = 64-ku 2080. Prefix + map n = 64-ku around 500 ops mattum.</li>"
    + "</ol>",
  spaceWhy: "<p><code>sum</code>, <code>count</code>, <code>need</code>, <code>i</code>: idhu O(1). Main cost <b>freq HashMap</b>: ovvoru distinct prefix sum-um oru key. Ellaa prefix sums-um different-a irundha (e.g. all positive), <b>n + 1</b> keys (extra 1 = <code>freq.put(0, 1)</code>), so <b>O(n)</b>. All zeros <code>[0,0,0]</code> maadhiri input-la oru key (0) mattum, adhu O(1) best case. Recursion illa, so call stack space kooda illa. Brute force-ku O(1) space dhaan: time-ku badhila memory kudukkrom, adhu dhaan hashing trade-off.</p>",
  table: [
    { approach: "Brute force (3 loops: i, j, then sum i..j)", time: "O(n³)", space: "O(1)", note: "Interview-la mention panni udane skip pannunga" },
    { approach: "Brute force (2 loops, running sum)", time: "O(n²)", space: "O(1)", note: "n ≤ 10⁴ varaikkum ok. Memory strict-a irundha idhu" },
    { approach: "Prefix sum array + 2 loops", time: "O(n²)", space: "O(n)", note: "sum(i..j) = pre[j+1] - pre[i] O(1), aana pairs innum n²" },
    { approach: "Sliding window", time: "O(n)", space: "O(1)", note: "Ellaa numbers positive-a irundha mattum. Negatives / zeros irundha thappu answer" },
    { approach: "Prefix sum + HashMap (optimal)", time: "O(n) avg", space: "O(n)", note: "Negatives irundhaalum work aagum. Interview expected answer" },
    { approach: "Same, HashMap worst case (pre-Java 8, full collisions)", time: "O(n²)", space: "O(n)", note: "Ellaa keys oru bucket-la: linked list scan" },
    { approach: "Same, Java 8+ treeified buckets", time: "O(n log n)", space: "O(n)", note: "Bucket > 8 entries aana Red-Black tree" },
    { approach: "Prefix sum + TreeMap", time: "O(n log n)", space: "O(n)", note: "Order venum na (e.g. sum ≤ k range queries); idhukku avasiyam illa" },
  ],
  // Worst case for ops and space: all 1s, k = 1. Ovvoru prefix sum-um pudhu key (map n+1 keys),
  // ovvoru step-layum need = sum - 1 map-la irukku (hit), so per-iteration ops max (8).
  makeInput: (n) => ({ arr: Array.from({ length: n }, () => 1), k: 1 }),
  sizes: [2, 4, 8, 16, 32, 64],
});
