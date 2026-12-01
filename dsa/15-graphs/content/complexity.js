/* Graphs complexity: BFS / DFS O(V + E) */
DSAKit.complexity({
  time: "O(V + E)",
  space: "O(V + E)",
  curve: "n",
  cases: { Best: "O(V + E) build + O(1) search (src == target)", Average: "O(V + E)", Worst: "O(V + E) (target unreachable)" },
  intro: "<p>Animation play aagumbodhu <b>Operations</b> counter-a paarunga: first adjacency list build pannumbodhu ovvoru edge-kkum +2 yerudhu (undirected, rendu side-um add). Apram BFS-la ovvoru node poll aagumbodhu oru chinna jump, ovvoru neighbour check-kkum +1. <b>Space</b> chart adj list + dist[] + queue size-a kaattum: adhu V + E alavukku mela poga maattudhu. Keezha measured chart-la V-um E-um sethu double aana ops-um kitta thatta double aagum, adhu dhaan linear O(V + E).</p>",
  why: "<ol>"
    + "<li><b>Adjacency list build:</b> <code>n</code> empty lists create pannrom (V work), apram ovvoru edge-um rendu list-la add aagum (2E work). Total <code>V + 2E</code>.</li>"
    + "<li><b>dist[] fill:</b> <code>Arrays.fill(dist, -1)</code>, V work.</li>"
    + "<li><b>Ovvoru vertex oru dhaba dhaan queue-ku varum:</b> <code>dist[nb] == -1</code> check pass aana udane dist set panni offer pannrom. Apram adhu -1 illa, so thirumba offer aagadhu. So <code>poll()</code> maximum V murai, while loop maximum V + 1 iterations.</li>"
    + "<li><b>Ovvoru edge undirected-la rendu dhaba paakkapadum:</b> node u poll aagumbodhu <code>adj[u]</code> muzhusaa scan pannrom. Ellaa node-oda adj size-um sethaa <code>Σ deg(u) = 2E</code> (handshake lemma: ovvoru edge rendu node-oda degree-la count aagum). Directed graph-na E dhaan.</li>"
    + "<li><b>Sum:</b> V + 2E (build) + V (fill) + V (polls) + 2E (neighbour checks) = <code>3V + 4E</code> ≈ <b>O(V + E)</b>. Constants drop pannidrom.</li>"
    + "<li>Example: visual-oda scenario 1-la V = 6, E = 6. Neighbour checks max 2·6 = 12, polls max 6. Keezha measured chart-la makeInput(n) ~2n edges kudukkudhu, so E ≈ 2V. Visual loop check, target compare, dist set, offer ellaathaiyum count pannudhu, adhanala measured ops ≈ 15V (n = 16-ku 216, n = 32-ku 456): constant maarum, aana straight line dhaan.</li>"
    + "<li><b>Yen O(V·E) illa?</b> Nested loop maadhiri therinjaalum inner for loop ovvoru node-kkum avanga sondha neighbours mattum dhaan oduthu. Total inner iterations = 2E, V × E illa. Bus route maadhiri: ovvoru stop-la andha stop-oda routes mattum check pannrom, ellaa route-um illa.</li>"
    + "<li><b>Best case:</b> src == target-na first poll-laye return, aana build already O(V + E) aayiduchu. Graph already adj list-a kudutha search mattum O(1).</li>"
    + "<li><b>Worst case:</b> target unreachable (illa vera component-la). Source component muzhusaa explore aagum, apram dhaan -1. makeInput idhe worst case-a build pannudhu: last node isolated, target adhu.</li>"
    + "<li><b>DFS-um same:</b> recursion / stack use pannaalum ovvoru vertex visited aagumbodhu oru dhaba, ovvoru edge oru (directed) / rendu (undirected) dhaba. So DFS-um O(V + E).</li>"
    + "</ol>",
  spaceWhy: "<p><b>Adjacency list:</b> V lists + 2E entries (undirected) = <b>O(V + E)</b>. Sparse graph-ku (E ≈ V) idhu best: phone contacts list maadhiri, unga contacts mattum store pannreenga, ulagathula ellaarum illa.</p>"
    + "<p><b>Adjacency matrix:</b> <code>boolean[V][V]</code>, edge irundhaalum illaatiyum V² cells. V = 10⁵-na 10¹⁰ cells, memory-la poradhu. Aana edge (u, v) irukka nu O(1)-la check pannalam, dense graph (E ≈ V²) / Floyd-Warshall-ku matrix ok. Matrix-la BFS pannaa ovvoru node-kkum V columns scan, so time O(V²) aagum.</p>"
    + "<p><b>BFS extra:</b> <code>dist[]</code> V size, queue worst case V nodes (star graph-la center poll aana udane V - 1 neighbours queue-la). So adj tavira extra O(V).</p>"
    + "<p><b>DFS recursive:</b> call stack depth worst case V (long chain / path graph 0-1-2-…-V). V = 10⁵-na StackOverflowError varalaam, adhanala iterative DFS with <code>Deque</code> interview-la safe.</p>",
  table: [
    { approach: "BFS / DFS (adjacency list)", time: "O(V + E)", space: "O(V + E)", note: "Traversal, connected components, unweighted shortest path (BFS), cycle detection" },
    { approach: "BFS / DFS (adjacency matrix)", time: "O(V²)", space: "O(V²)", note: "Dense graph mattum; sparse-ku waste" },
    { approach: "Topological sort (Kahn BFS / DFS)", time: "O(V + E)", space: "O(V + E)", note: "DAG-la dependency order (course schedule)" },
    { approach: "Dijkstra (PriorityQueue)", time: "O((V + E) log V)", space: "O(V + E)", note: "Non-negative weights single-source shortest path" },
    { approach: "Bellman-Ford", time: "O(V · E)", space: "O(V)", note: "Negative weights ok, negative cycle detect pannum; V - 1 rounds relax" },
    { approach: "Floyd-Warshall", time: "O(V³)", space: "O(V²)", note: "All-pairs shortest path, chinna V (≤ 400) mattum" },
    { approach: "Union-Find (path compression + rank)", time: "~O(α(n)) per op", space: "O(V)", note: "Dynamic connectivity, cycle check in undirected graph; α(n) ≤ 4 practically" },
    { approach: "Kruskal MST", time: "O(E log E)", space: "O(V + E)", note: "Edges sort + Union-Find; sparse graph-ku nalladhu" },
    { approach: "Prim MST (PriorityQueue)", time: "O(E log V)", space: "O(V + E)", note: "Dijkstra maadhiri grow pannum; dense graph-ku nalladhu" },
  ],
  makeInput: (n) => {
    // worst case: nodes 0..n-2 connected (~2n edges), node n-1 isolated = target, so BFS full component explore pannum
    const edges = [];
    for (let i = 0; i + 1 < n - 1; i++) edges.push([i, i + 1]);
    for (let i = 0; i + 2 < n - 1; i++) edges.push([i, i + 2]);
    const cols = Math.max(1, Math.ceil(Math.sqrt(n)));
    const rows = Math.max(1, Math.ceil(n / cols));
    const pos = Array.from({ length: n }, (_, i) => [
      Math.round(5 + (90 * (i % cols)) / Math.max(1, cols - 1)),
      Math.round(5 + (90 * Math.floor(i / cols)) / Math.max(1, rows - 1)),
    ]);
    return { n, edges, src: 0, target: n - 1, pos };
  },
  sizes: [2, 4, 8, 16, 24, 32, 40],
});
