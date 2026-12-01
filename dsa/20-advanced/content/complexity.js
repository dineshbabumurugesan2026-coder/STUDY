/* Complexity: Segment tree range sum (build O(n), query O(log n), space 4n) */
DSAKit.complexity({
  time: "O(log n) per query (build O(n))",
  space: "O(n) tree (4n slots) + O(log n) stack",
  curve: "logn",
  cases: { Best: "O(1) (root full cover)", Average: "O(log n)", Worst: "O(log n) (~4 nodes per level)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> chart-a paarunga: build phase-la ops <b>0</b>-laye irukkum (adhu one-time O(n) cost, chart query-ai mattum count pannudhu). Query start aanadhum ovvoru node visit-kum konjam ops yerum. <b>Space</b> chart call stack depth-a kaattum: root-la irundhu leaf varaikkum pogum podhu yerum, return aagum podhu irangum, max log n levels dhaan.</p><p>Keezha measured chart-la n = 8 → 512 nu 64 madangu periya aanaalum query ops konjam konjama dhaan koodum. Adhu dhaan log n!</p>",
  why: "<ol>" +
    "<li><b>Tree height:</b> ovvoru level-layum range paadhi aagudhu: n → n/2 → n/4 → … → 1. So levels = <code>⌈log₂ n⌉ + 1</code>. n = 8-ku 4 levels (0..3), n = 512-ku 10 levels.</li>" +
    "<li><b>Ovvoru node-um 3 type:</b> <span>outside</span> (udane 0 return), <span>full cover</span> (udane <code>tree[node]</code> return), <span>partial overlap</span> (split pannanum). Mudhal 2 type-la recursion nikkudhu, partial mattum dhaan keezha pogudhu.</li>" +
    "<li><b>Yen ovvoru level-la max 2 partial nodes?</b> Query range <code>[l..r]</code> oru continuous range. Oru level-la partial overlap aaga node-oda range-kulla <code>l</code> boundary-o <code>r</code> boundary-o vizhanum. Rendu boundary mattum dhaan irukku, so max <b>2 partial nodes</b> per level. Naduvula irukkura nodes ellam full cover, adhu keezha pogaadhu.</li>" +
    "<li><b>Adhanala max 4 visited nodes per level:</b> 2 partial nodes × 2 children = 4 children adutha level-la call aagum. Adhula middle-la irukkuradhu full cover / outside aagi udane return, boundary-la irukkura 2 mattum thirumba split. So <code>visited ≤ 4 × levels ≈ 4 log₂ n</code>.</li>" +
    "<li><b>Visual numbers:</b> scenario 1-la n = 8, query [1..6]: 15 nodes irundhaalum ~11 nodes mattum visit, log₂8 = 3, 4 × 4 levels = 16 bound-kulla. Ovvoru visit-kum constant ops (call + 2 checks + mid + add) so total <b>O(log n)</b>.</li>" +
    "<li><b>Best case:</b> scenario 2 maadhiri query = full array na root-laye full cover, 1 node visit, <b>O(1)</b>. Single element query (l == r) oru root-to-leaf path + side outside nodes, ~2 log n, still O(log n).</li>" +
    "<li><b>Build:</b> ovvoru node-um exactly oru dhadava fill aagudhu. Leaves n, internal nodes n − 1, total <code>2n − 1</code> nodes → <b>O(n)</b>. (n log n illa! ovvoru level-oda work-a koottinaa n + n/2 + n/4 + … = 2n.)</li>" +
    "<li><b>Point update:</b> leaf-la value maathi root varaikkum parent sums recompute, oru path = <b>O(log n)</b>. Adhanala query + update rendum log n, mix-a varum interview problems-ku idhu perfect.</li>" +
    "</ol>",
  spaceWhy: "<p><b>Tree array:</b> <code>new int[4 * n]</code>. Yen 4n? n power of 2-a irundha 2n − 1 nodes podhum. Aana n = 6 maadhiri irundha tree perfect-a balance aagaadhu, sila index gaps (null) varum (scenario 2-la paarunga). Next power of 2 ≤ 2n, adhoda tree size ≤ 2 × 2n = <b>4n</b>, so 4n safe upper bound → <b>O(n)</b>.</p><p><b>Recursion stack:</b> query / build root-la irundhu leaf varaikkum dhaan deep-a pogum, depth = log₂ n + 1. So stack <b>O(log n)</b> extra. Live space chart-la stack yeri irangradhu adhu dhaan.</p>",
  table: [
    { approach: "Naive range sum (loop l..r)", time: "Query O(n), update O(1)", space: "O(1)", note: "Queries konjam-na podhum; Q queries × n = TLE" },
    { approach: "Prefix sum array", time: "Query O(1), update O(n)", space: "O(n)", note: "Array maaradhu (static)-na best; update vandha full prefix rebuild" },
    { approach: "Segment tree", time: "Build O(n), query O(log n), update O(log n)", space: "O(4n)", note: "Query + update mix, min/max/gcd, lazy propagation range update kooda" },
    { approach: "Fenwick tree (BIT)", time: "Query O(log n), update O(log n)", space: "O(n) (n + 1 slots)", note: "Sum / XOR maadhiri invertible ops-ku; code chinna, memory kammi. Min/max range-ku kashtam" },
    { approach: "Sparse table", time: "Build O(n log n), RMQ O(1)", space: "O(n log n)", note: "Static array-la range min/max (idempotent) query; update support illa" },
    { approach: "DSU (Union-Find)", time: "~O(α(n)) per op (almost O(1))", space: "O(n)", note: "Path compression + union by rank; connectivity, Kruskal, groups" },
    { approach: "LRU cache (HashMap + doubly linked list)", time: "get / put O(1)", space: "O(capacity)", note: "Design question: HashMap node-a O(1)-la kandupidikkum, DLL order-a O(1)-la maathum" },
  ],
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => i % 7), l: Math.floor(n / 4) + 1, r: Math.floor((3 * n) / 4) - 1 }),
  sizes: [8, 16, 32, 64, 128, 256, 512],
});
