/* Trie complexity: insert / search / startsWith are O(L), L = word length */
DSAKit.complexity({
  time: "O(L) per operation",
  space: "O(total chars × 26)",
  curve: "n",
  cases: {
    Best: "O(1): search/startsWith-la first char-laye path illa (early exit)",
    Average: "O(L): word length L-ku L steps",
    Worst: "O(L): full word walk, kadaisi char varaikkum",
  },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru char-ukkum oru fixed set of steps (loop check, index calc, null check, <code>cur</code> move) mattum dhaan koodudhu. Trie-la evlo words already irundhaalum adhu matter illa; word <b>length L</b> dhaan ops-a decide pannudhu. <b>Space</b> chart-la pudhu node create aagum podhu mattum (yellow node) yerum, prefix share aana (already irukura node) flat-a irukkum.</p><p>Keela measured chart-la n = word length L. <code>\"a\".repeat(n)</code> insert panni, adhe word-a search pannrom, so ops n-ku straight line-a (linear) varum.</p>",
  why: "<ol>" +
    "<li><b>Insert:</b> <code>for (char c : word.toCharArray())</code> loop exactly <b>L</b> times odum. Ovvoru iteration-la: <code>i = c - 'a'</code>, <code>next[i] == null</code> check, venumna <code>new TrieNode()</code>, <code>cur = next[i]</code>. Idhu ellam O(1), because <code>next[26]</code> array-la direct index access, search panna vendaam.</li>" +
    "<li>So insert = L × O(1) + <code>isEnd = true</code> O(1) = <b>O(L)</b>.</li>" +
    "<li><b>Search / startsWith:</b> adhe <code>walk</code> loop, max L iterations, ovvonnum O(1). Search kadaisila <code>isEnd</code> check oru extra O(1). Total <b>O(L)</b>. Path illana first missing char-laye <code>null</code> return, adhanala best case O(1).</li>" +
    "<li><b>Yen N (number of words) varala?</b> Dictionary-la \"cart\" thedumbodhu 'c' section, apram 'ca', apram 'car' nu pogurom; dictionary-la 1 lakh words irundhaalum 4 page-flip dhaan. Trie-um adhe maadhiri: ovvoru level-la oru child-a mattum select pannrom, matha branches-a touch pannave maattom.</li>" +
    "<li>Visual numbers: <code>banana</code> (L = 6) insert-ku 6 iterations + 1 final check; <code>search(\"banana\")</code>-um 6 steps. <code>startsWith(\"bank\")</code> 4th char 'k'-la fail, so 4 steps-la mudinjiduchu.</li>" +
    "<li>N words-a insert panna total = sum of all lengths = <b>O(N × L)</b>, adhu trie build cost. Aana ovvoru query-um independent-a O(L) dhaan.</li>" +
    "<li>Measured chart: insert-ku per char 5 ops, search-ku per char 3 ops, so total ≈ <b>8n + 7</b>. n = 8 → 71 ops, n = 64 → 519 ops (≈ 7.3×). Double n → double ops = <b>linear</b>.</li>" +
    "</ol>",
  spaceWhy: "<p>Worst case-la ovvoru char-um pudhu node create pannum (prefix share aagalana), so total nodes = <b>total chars</b> across all words (+1 root). Ovvoru node-um <code>TrieNode[] next = new TrieNode[26]</code> vachirukkum, adhanala <b>O(total chars × 26)</b> pointers. Most slots null-a irundhaalum memory allocate aagidum; idhu dhaan array version-oda cost.</p>" +
    "<p><b>HashMap children</b> (<code>Map&lt;Character, TrieNode&gt; next = new HashMap&lt;&gt;()</code>) use pannina, irukura children-ku mattum entry, so space <b>O(total chars)</b> dhaan. Aana HashMap overhead (hashing, boxing) irukkradhaala per-step constant konjam adhigam; time innum O(L) expected. Lowercase a-z mattum na array fast; Unicode / big alphabet na HashMap better.</p>" +
    "<p>Prefix share aana memory save aagum: <code>cat, car, cart</code>-ku 10 chars irundhaalum 5 nodes mattum (c, a, t, r, t). Insert/search-la extra space O(1) (<code>cur</code>, <code>i</code> mattum); recursive version-na call stack O(L).</p>",
  table: [
    { approach: "Linear scan over List of words", time: "O(N × L) per query", space: "O(N × L)", note: "Brute force: ovvoru word-um compare pannrom. startsWith-um O(N × L). Small input-ku mattum." },
    { approach: "HashSet&lt;String&gt; of words", time: "O(L) per search (hash compute)", space: "O(N × L)", note: "Exact search fast, aana <b>prefix search illa</b>: startsWith-ku ella words-um scan pannanum, O(N × L). Ella prefixes-um set-la potta O(N × L²) space." },
    { approach: "Sorted list + binary search", time: "O(L log N) per query", space: "O(N × L)", note: "log N compares, ovvonnum string compare O(L). Prefix search-um lower bound vechu pannalaam. Insert O(N) (shift), so static dictionary-ku ok." },
    { approach: "Trie (array children)", time: "O(L) insert / search / startsWith", space: "O(total chars × 26)", note: "Best for prefix queries, autocomplete. a-z alphabet-ku fastest." },
    { approach: "Trie (HashMap children)", time: "O(L) expected", space: "O(total chars)", note: "Sparse / Unicode alphabet-ku memory save. Constant factor konjam adhigam." },
    { approach: "Word Search II (Trie + DFS on grid)", time: "O(R × C × 4 × 3^(L-1))", space: "O(total chars of words)", note: "Ovvoru word-kum separate DFS panna vendaam; trie-la ella words-um together, prefix illana DFS prune aagidum." },
    { approach: "XOR Trie (binary trie, max XOR pair)", time: "O(32) per number → O(N × 32)", space: "O(N × 32 × 2)", note: "Number-oda 32 bits-a MSB-la irundhu trie-la podrom; L = 32 fixed, so per number O(1)-like. Brute force O(N²)." },
  ],
  makeInput: (n) => ({ words: ["a".repeat(n)], queries: [{ op: "search", word: "a".repeat(n) }] }),
  sizes: [2, 4, 8, 16, 32, 64],
});
