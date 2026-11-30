/* Complexity: Binary Search Tree (build by n inserts + one search) */
DSAKit.complexity({
  time: "O(n log n) build, O(h) per search",
  space: "O(n)",
  curve: "nlogn",
  cases: { Best: "O(log n) per op (balanced)", Average: "O(log n) per op (random order)", Worst: "O(n) per op (skewed, sorted inserts)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru insert-um root-la irundhu keezha <b>oru path</b> mattum odudhu, adhanala oru insert-oda cost = tree height h. Balanced tree-la ovvoru insert-um konjam steps dhaan; aana 3rd scenario (sorted inserts, skewed tree)-la ovvoru puthu value-um munnaadi irundha ellaa node-um thaandi poganum, counter vegama yerum. <b>Space</b> chart nodes count kooda serndhu linear-a yerudhu.</p>",
  why: "<ol>" +
    "<li><b>Oru search / insert:</b> <code>while</code> loop ovvoru iteration-layum oru level keezha pogudhu (left <i>or</i> right, rendula onnu mattum). Max iterations = height <b>h</b>. So oru operation = <b>O(h)</b>.</li>" +
    "<li><b>Balanced tree-la h evlo?</b> Level 0-la 1 node, level 1-la 2, level 2-la 4 … level k-la 2<sup>k</sup>. n nodes-ku <code>2<sup>h</sup> ≈ n</code> → <b>h ≈ log₂ n</b>. Example: n = 7 (scenario 1) → h = 2 edges, 3 levels; 60-a thedradhuku 3 comparisons dhaan. n = 1,000,000-na kooda ~20 levels!</li>" +
    "<li><b>Skewed tree-la h = n:</b> sorted <code>10 20 30 40 50</code> insert pannina ellaam right-la mattum pogum, tree oru linked list maadhiri. 50-a thedha 5 nodes-um touch pannanum. So worst case oru operation <b>O(n)</b>.</li>" +
    "<li><b>n values build panna (balanced order):</b> i-th insert-ku cost ≈ log i. Total = log 1 + log 2 + … + log n = log(n!) ≈ <b>n log n</b>. Measured chart-la makeInput middle-first order-la insert pannudhu (balanced), adhanala curve n log n-a follow pannum.</li>" +
    "<li><b>Skewed order-la build:</b> 0 + 1 + 2 + … + (n−1) = n(n−1)/2 = <b>O(n²)</b>. n = 64-ku ~2000 comparisons, balanced-la ~400 dhaan. Idhu dhaan sorted data-va plain BST-la potta problem.</li>" +
    "<li><b>Yen TreeMap / TreeSet safe?</b> Java <code>TreeMap</code> oru <b>Red-Black tree</b>: insert / delete apram rotations + recoloring panni height-a <code>≤ 2·log₂(n+1)</code>-kulla vechikkum. AVL tree kooda height difference ≤ 1 nu maintain pannum. Adhanala input sorted-a irundhaalum ovvoru operation-um <b>guaranteed O(log n)</b>.</li>" +
    "<li><b>Inorder traversal / validate BST:</b> ovvoru node-um exactly oru dhadava visit, so <b>O(n)</b> (shape edhuva irundhaalum).</li>" +
    "</ol>",
  spaceWhy: "<p>Tree-ye n nodes vechirukku, adhanala storage <b>O(n)</b> (Space chart nodes count kooda yerudhu). Iterative insert / search extra-va <code>cur</code> pointer mattum use pannudhu: <b>O(1)</b> extra. Recursive version-na call stack-la h frames irukkum: balanced-na <b>O(log n)</b>, skewed-na <b>O(n)</b> (periya skewed tree-la StackOverflowError kooda varalaam!). Inorder / validate recursion-um O(h) stack edukkum.</p>",
  table: [
    { approach: "Search (balanced BST)", time: "O(log n)", space: "O(1) iterative", note: "Ovvoru step-layum paadhi subtree skip" },
    { approach: "Search (skewed BST)", time: "O(n)", space: "O(1) iterative", note: "Sorted inserts: linked list maadhiri aayidum" },
    { approach: "Insert (balanced / skewed)", time: "O(log n) / O(n)", space: "O(1) iterative, O(h) recursive", note: "Null idam varaikkum search, apram attach" },
    { approach: "Delete (balanced / skewed)", time: "O(log n) / O(n)", space: "O(h) recursive", note: "2 children-na inorder successor-a copy panni adha delete" },
    { approach: "Inorder traversal", time: "O(n)", space: "O(h)", note: "Sorted order output; ovvoru node oru dhadava" },
    { approach: "Validate BST (min/max range)", time: "O(n)", space: "O(h)", note: "Ellaa node-um range-kulla irukkanum" },
    { approach: "Build BST from n values", time: "O(n log n) avg / O(n²) worst", space: "O(n)", note: "Sorted input-na middle-first (sorted array → BST) O(n)-la build pannalaam" },
    { approach: "TreeMap / TreeSet (Red-Black)", time: "O(log n) guaranteed", space: "O(n)", note: "Self-balancing: interview-la ordered map venum-na idhu" },
  ],
  makeInput: (n) => {
    // middle-first (balanced) insert order, target missing (-1 → leftmost path till null)
    const sorted = Array.from({ length: n }, (_, i) => i * 2);
    const values = [];
    const q = [[0, n - 1]];
    while (q.length) {
      const [lo, hi] = q.shift();
      if (lo > hi) continue;
      const mid = (lo + hi) >> 1;
      values.push(sorted[mid]);
      q.push([lo, mid - 1], [mid + 1, hi]);
    }
    return { values, target: -1 };
  },
  sizes: [2, 4, 8, 16, 32, 64],
});
