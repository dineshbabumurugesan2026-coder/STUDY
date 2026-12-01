/* Graphs: interview questions + GeeksforGeeks problem cards (dsa-interview-coach) */
DSAKit.interview({
  intro: "<p>Graph round-la interviewer code-a vida <b>modelling</b>-a dhaan paapaanga: nodes enna, edges enna, weighted-a illaya, directed-a illaya. Indha questions-ku first neenga sollunga, apram open panni check pannunga. Kadaisila GFG classics irukku, problems.js-la illadha Floyd Warshall, Kosaraju, articulation point, M-coloring maadhiri problems.</p>",
  questions: [
    { q: "Adjacency list vs adjacency matrix: eppo edhu use pannuvinga?", a: "<p><b>List</b>: space O(V + E), neighbours iterate panna fast. Sparse graph-ku (E ~ V) idhu dhaan default, interview-la 95% idhu dhaan.</p><p><b>Matrix</b>: space O(V²), aana \"u-v edge irukka?\" O(1)-la check pannalam. Dense graph (E ~ V²) illana Floyd Warshall maadhiri all-pairs DP-ku matrix nalla fit.</p><p>Example: 10<sup>5</sup> nodes-ku matrix 10<sup>10</sup> cells, memory blast aagum. Adhanala list.</p>", level: "Easy", askedBy: "Amazon" },
    { q: "BFS vs DFS: eppo edhu?", a: "<p><b>BFS</b> level by level pogum, bus stop queue maadhiri first vandhavanga first. Unweighted graph-la <b>shortest path</b> venumna BFS dhaan, yena first time oru node-a reach pannumbodhu adhu minimum edges-la dhaan.</p><p><b>DFS</b> oru path-la aazhama poyi backtrack pannum. Cycle detection, topo sort, connected components, bridges, path enumerate panna DFS natural.</p><p>Space: BFS O(width), DFS O(depth). Romba deep graph-la recursive DFS StackOverflow aagalam, appo iterative stack use pannunga.</p>", level: "Easy", askedBy: "Google" },
    { q: "BFS-la visited-a push pannumbodhu mark pannanuma, pop pannumbodhu mark pannanuma?", a: "<p><b>Push pannumbodhu</b> mark pannunga. Pop pannumbodhu mark panna, adhe node-a pala parents queue-la thirumba thirumba podalam. Grid-la idhu O(V)-a irukka vendiya queue-a O(E) or worse-a aakkum, TLE varum.</p><pre class=\"kit-code\"><code>for (int nb : adj.get(u)) {\n    if (!vis[nb]) { vis[nb] = true; q.add(nb); } // ingaye mark\n}</code></pre><p>Dijkstra mattum exception: anga pop pannumbodhu dhaan node finalize aagum.</p>", level: "Easy" },
    { q: "Disconnected graph-la BFS/DFS start node-la irundhu mattum pannina enna aagum?", a: "<p>Start node-oda component mattum dhaan visit aagum. Matha components miss aagum, cycle detection, topo sort, component count ellam wrong answer.</p><p>Fix: <code>for (int i = 0; i &lt; V; i++) if (!vis[i]) dfs(i);</code>. Ovvoru murai outer loop-la puthu dfs start aana, component count++.</p>", level: "Easy" },
    { q: "Undirected graph-la cycle eppadi detect pannuvinga? Directed-ku adhe logic work aagumaa?", a: "<p><b>Undirected</b>: DFS-la neighbour already visited aagi, adhu en parent illana cycle. Illana Union-Find: oru edge-oda rendu end-um same set-la already irundha cycle.</p><p><b>Directed</b>-ku 'visited + parent' work aagadhu. 0→1, 0→2, 2→1 la 1 already visited aana cycle illa. Adhanala <b>current recursion path</b> (pathVis / colour GRAY) track pannanum: GRAY node-a thirumba paatha dhaan back edge, adhu dhaan cycle. Illana Kahn's algo: topo order-la V nodes varalana cycle irukku.</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Topological sort-ku Kahn's (BFS) vs DFS: enna difference?", a: "<p>Rendum O(V + E). <b>Kahn's</b>: indegree 0 nodes-a queue-la pottu, edge remove panna indegree kuraiyum, 0 aana push. Cycle irundha output size &lt; V, adhanala cycle detection free-a kidaikkum.</p><p><b>DFS</b>: node finish aana apram stack-la push, kadaisila reverse. Recursion depth issue irukkalam.</p><p>Lexicographically smallest order kettaa Kahn's-la queue badhila PriorityQueue podunga. Course schedule maadhiri questions-ku Kahn's explain panna easy.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Dijkstra negative edge weight-oda yen fail aagum?", a: "<p>Dijkstra-oda assumption: PQ-la irundhu pop aana node-oda distance final, yena innum vara path ellam periya distance-la irundhu dhaan start aagum, adhula positive weight add aana kuraiyadhu.</p><p>Negative edge irundha, already finalize aana node-ku apram oru shorter path varalam. Example: A→B 2, A→C 5, C→B -4. B=2 finalize aagum, aana real answer 1.</p><p>Negative weights-ku <b>Bellman-Ford</b> O(V·E). Negative cycle irundha shortest path define aagadhu, Bellman-Ford adha V-th relaxation-la detect pannum.</p>", level: "Medium", askedBy: "Google" },
    { q: "Dijkstra time complexity enna? PriorityQueue-la decrease-key illaye, eppadi handle pannuvinga?", a: "<p>Binary heap-oda <b>O((V + E) log V)</b>. Java PriorityQueue-la decrease-key illa, adhanala <b>lazy deletion</b>: puthu distance kidaicha puthu pair push pannrom, pop pannumbodhu stale entry-a skip pannrom.</p><pre class=\"kit-code\"><code>int[] cur = pq.poll();\nif (cur[1] &gt; dist[cur[0]]) continue; // stale, skip</code></pre><p>Heap size worst O(E) aagalam, aana log E ≤ 2 log V, adhanala complexity maaradhu.</p>", level: "Medium" },
    { q: "0-1 BFS enna? Eppo Dijkstra badhila use pannuvinga?", a: "<p>Edge weights 0 or 1 mattum irundha, Deque use pannrom: weight 0 edge-na <code>addFirst</code>, weight 1 edge-na <code>addLast</code>. Deque eppovum sorted-a irukkum, adhanala PQ venaam. Time O(V + E), Dijkstra-oda log factor illa.</p><p>Example: grid-la sila move free, sila move cost 1 (\"minimum obstacles to remove\", \"minimum arrow changes\").</p>", level: "Medium" },
    { q: "Bellman-Ford-la yen V-1 times relax pannrom?", a: "<p>Shortest simple path-la max V-1 edges dhaan irukkum. Ovvoru round-la kuraindhadhu oru edge kooda correct aagum, adhanala V-1 rounds-la ellam settle aagidum.</p><p>V-th round-la kooda edhavadhu distance kuraindha, adhu <b>negative cycle</b>. Time O(V·E), space O(V).</p><p>Follow-up: \"at most K stops\" (cheapest flights) kettaa K+1 rounds mattum, aana ovvoru round-um previous round-oda copy-la irundhu relax pannanum.</p>", level: "Medium" },
    { q: "Floyd Warshall eppo use pannuvinga? Loop order mukkiyam yen?", a: "<p>All-pairs shortest path, V chinnadhu (≤ 400 maadhiri). O(V³) time, O(V²) space. Negative edges ok, negative cycle-a <code>dist[i][i] &lt; 0</code> vachu kandupidikkalam.</p><p><b>k (via node) dhaan outermost loop</b> irukkanum. DP meaning: \"0..k nodes mattum intermediate-a use panni i→j shortest\". k-a ulla vachaa, inner values innum ready aagama irukkum, wrong answer.</p>", level: "Medium" },
    { q: "Union-Find-la path compression + union by rank yen venum?", a: "<p>Ilaama irundha tree oru linked list maadhiri neelamaagi find O(n) aagum. <b>Path compression</b>: find pannumbodhu ellarayum direct-a root-ku point panna vaikkrom. <b>Union by rank/size</b>: chinna tree-a periya tree-oda root-ku keela podrom.</p><p>Rendum serndhaa amortized O(α(n)), practically constant.</p><pre class=\"kit-code\"><code>int find(int x) {\n    if (parent[x] != x) parent[x] = find(parent[x]);\n    return parent[x];\n}</code></pre>", level: "Medium", askedBy: "Flipkart" },
    { q: "Union-Find vs DFS: connected components-ku edhu better?", a: "<p>Graph static-a, ellam munnadiye kidaichaa DFS/BFS O(V + E) simple. <b>Edges stream-a varudhu</b>, \"ippo rendum connected-a?\" nu pala queries online-a kettaa Union-Find dhaan, yena ovvoru edge-kum DFS thirumba panna mudiyadhu.</p><p>Edge <b>delete</b> pannanum na Union-Find support pannadhu; offline-a reverse order-la add pannra trick use pannuvaanga.</p>", level: "Medium" },
    { q: "Kruskal vs Prim: MST-ku edhu choose pannuvinga?", a: "<p><b>Kruskal</b>: edges-a weight order-la sort panni, cycle create pannaadha edges-a (Union-Find) edukkrom. O(E log E). Sparse graph, edge list input-ku nalladhu.</p><p><b>Prim</b>: oru node-la start panni, tree-la irundhu veliya pora cheapest edge-a PQ vachu edukkrom. O(E log V). Dense graph / adjacency list-ku nalladhu.</p><p>Rendum greedy, cut property dhaan correctness reason. Graph disconnected-na MST illa, spanning forest dhaan.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Bipartite check eppadi? Odd cycle-kum adhukkum enna sambandham?", a: "<p>BFS/DFS-la nodes-a 2 colour (0/1) pannrom: ovvoru neighbour-um opposite colour. Neighbour already same colour-na bipartite illa. Disconnected components ellathukum loop pannanum.</p><p>Theorem: graph bipartite <b>iff</b> odd length cycle illa. Triangle (3-cycle) irundha 2 colour-la mudiyadhu.</p>", level: "Medium" },
    { q: "Grid problem-a graph-a eppadi model pannuvinga?", a: "<p>Ovvoru cell = node, 4 (or 8) direction neighbours = edges. Adjacency list build panna venaam, <code>int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}}</code> vachu on-the-fly generate pannalam. V = R·C, E ≤ 4·R·C, adhanala BFS O(R·C).</p><p>Bounds check (<code>r &gt;= 0 &amp;&amp; r &lt; R ...</code>) first, apram cell value check. Input grid-a modify panni visited-a use pannalaama nu interviewer-a kelunga.</p>", level: "Easy" },
    { q: "Multi-source BFS enna? Yen ovvoru source-la irundhu thaniya BFS pannakoodadhu?", a: "<p>Ella sources-ayum (rotten oranges, ella 0 cells) <b>start-laye queue-la</b> distance 0-oda podrom. Appo ovvoru cell-um nearest source-oda distance-a first reach-la pidikkum.</p><p>Thaniya pannina k sources × O(V) = O(k·V). Multi-source onnu dhaan O(V). Idhu oru super-source node-la irundhu ella sources-kum 0 weight edge podra maadhiri.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "State-space BFS: word ladder / open lock-la graph enga irukku?", a: "<p>Graph explicit-a kudukala. Ovvoru <b>state</b> (word, lock combination, board) = node; oru valid move = edge. BFS start state-la irundhu target varaikkum, minimum moves.</p><p>Word ladder-la ovvoru position-layum 'a'..'z' try panni neighbours generate pannrom: O(N · L · 26). Visited set mukkiyam, illana infinite loop. Bidirectional BFS search space-a romba kuraikkum.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Bridge enna, articulation point enna? Tarjan's idea sollunga.", a: "<p><b>Bridge</b>: remove panna components increase aagura edge. <b>Articulation point</b>: remove panna components increase aagura vertex. Network-la single point of failure kandupidikka.</p><p>DFS-la <code>tin[u]</code> (discovery time), <code>low[u]</code> (subtree-la irundhu back edge vachu reach panna mudiyura min tin). Child v-ku <code>low[v] &gt; tin[u]</code> na u-v bridge. <code>low[v] &gt;= tin[u]</code> and u root illana u articulation point. Root-ku 2+ DFS children irundha mattum AP. O(V + E).</p>", level: "Hard", askedBy: "Google" },
    { q: "Strongly Connected Components: Kosaraju eppadi work aagudhu?", a: "<p>3 steps: (1) DFS panni finish time order-la stack-la podu. (2) Ella edges-ayum reverse pannu (transpose). (3) Stack-la irundhu pop panni, unvisited-na transpose-la DFS; ovvoru DFS = oru SCC.</p><p>Yen work aagudhu: kadaisila finish aana node 'source SCC'-la irukkum. Transpose-la andha SCC-la irundhu veliya poga mudiyadhu, adhanala DFS adhu ulla mattum suthum. O(V + E).</p>", level: "Hard" },
    { q: "Tree-um graph-um enna difference? Graph-a tree-nu eppadi check pannuvinga?", a: "<p>Tree = connected + acyclic undirected graph, exactly V-1 edges. Check: <code>edges == V - 1</code> and oru DFS-la ella V nodes-um visit aaganum (connected). Rendum true-na cycle irukka mudiyadhu.</p><p>Union-Find vachum: edge add pannumbodhu same root-na cycle; kadaisila oru component mattum irukkanum.</p>", level: "Easy" },
    { q: "Recursive DFS 10^5 nodes-ku crash aagudhu. Enna pannuvinga?", a: "<p>Linear chain graph-la recursion depth 10<sup>5</sup>, Java default stack-la <b>StackOverflowError</b>. Options: (1) explicit <code>Deque&lt;Integer&gt; stack</code> vachu iterative DFS; (2) BFS use panna mudiyumna adhu; (3) periya stack size-oda thread start pannradhu (competitive-la mattum).</p><p>Interview-la \"input deep-a irundha iterative-a maathuven\" nu sonnaale plus point.</p>", level: "Medium" },
    { q: "Dry run: 0-1, 0-2, 1-3, 2-3, 3-4 undirected, start 0, neighbours ascending order. BFS order enna? DFS order enna?", a: "<p><b>BFS</b>: queue [0] → pop 0, push 1,2 → pop 1, push 3 → pop 2 (3 already visited) → pop 3, push 4 → pop 4. Order: <b>0 1 2 3 4</b>.</p><p><b>DFS</b>: 0 → 1 → 3 → (3-oda neighbours 1,2,4) 2 → back to 3 → 4. Order: <b>0 1 3 2 4</b>.</p><p>Neighbour order maarina DFS order maarum, adhanala question-la order specify pannala na kelunga.</p>", level: "Easy" },
    { q: "Dijkstra-la path-um print pannanum na enna pannuvinga?", a: "<p><code>parent[]</code> array maintain pannunga. <code>dist[v]</code> update aagumbodhu <code>parent[v] = u</code>. Kadaisila target-la irundhu parent follow panni source varaikkum poyi list-a reverse pannunga.</p><p>Same idea BFS-kum: shortest path reconstruct panna parent array dhaan standard trick. Extra space O(V).</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Dijkstra-ku edge weights ellam same (1) na enna simplify aagum?", a: "<p>PQ venaam, plain BFS podhum. Ella weights equal-na BFS level = distance. O(V + E), log factor pochu. Interviewer-ku idha sollunga, simple solution-a choose panradhu oru signal.</p>", level: "Easy" },
    { q: "Graph-la ella nodes-um ore oru murai visit panra path (Hamiltonian) kandupidikka polynomial algorithm irukka?", a: "<p>Illa, Hamiltonian path <b>NP-complete</b>. Backtracking worst O(V!), bitmask DP <code>dp[mask][v]</code> O(2<sup>V</sup> · V²), V ≤ 20 maadhiri limits-ku mattum.</p><p>Confuse aagaadheenga: <b>Euler path</b> (ella <i>edges</i>-um ore murai) polynomial: undirected-la odd degree nodes 0 or 2 irundha path irukkum, Hierholzer's O(E).</p>", level: "Hard" },
    { q: "Design flavour: social network-la 'people you may know' (2nd degree friends) eppadi kandupidippinga?", a: "<p>User = node, friendship = undirected edge. Source-la irundhu BFS 2 levels mattum: level 2-la irukkura, already friend illadha users-a mutual friends count vachu rank pannrom (HashMap&lt;user, count&gt;).</p><p>Scale-la: adjacency lists sharded store, high-degree users (celebrities) sample pannuvaanga, results precompute panni cache pannuvaanga. Bidirectional BFS 'degree of separation'-ku use aagum.</p>", level: "Hard", askedBy: "Meta" },
  ],
  gfg: [
    {
      no: 1, title: "BFS of graph", source: "GFG: BFS of graph", difficulty: "Easy", pattern: "BFS", scenario: "Basic traversal, level by level",
      question: "<p>Directed graph adjacency list-a kudukkuraanga (<code>ArrayList&lt;ArrayList&lt;Integer&gt;&gt; adj</code>). Node 0-la irundhu BFS traversal order return pannanum, neighbours list-la irukkura order-la.</p>",
      example: "Input: adj = [[1,2,3],[],[4],[],[]]\nOutput: [0, 1, 2, 3, 4]",
      approach: "<ol><li>Queue-la 0 pottu <code>vis[0] = true</code>.</li><li>Pop pannina node-a result-la add pannu, adhoda unvisited neighbours-a mark panni push pannu.</li><li>Push pannumbodhe mark pannradhu dhaan duplicates varaama paathukkum.</li><li>Dry run: [0] → pop 0, push 1,2,3 → pop 1 → pop 2, push 4 → pop 3 → pop 4.</li></ol>",
      code: `ArrayList<Integer> bfsOfGraph(ArrayList<ArrayList<Integer>> adj) {
    int V = adj.size();
    boolean[] vis = new boolean[V];
    ArrayList<Integer> res = new ArrayList<>();
    Deque<Integer> q = new ArrayDeque<>();
    q.add(0);
    vis[0] = true;                       // push pannumbodhe mark
    while (!q.isEmpty()) {
        int u = q.poll();
        res.add(u);
        for (int nb : adj.get(u)) {
            if (!vis[nb]) { vis[nb] = true; q.add(nb); }
        }
    }
    return res;
}`,
      time: "O(V + E)", space: "O(V)",
    },
    {
      no: 2, title: "DFS of Graph", source: "GFG: DFS of Graph", difficulty: "Easy", pattern: "DFS", scenario: "Basic traversal, aazhama poyi backtrack",
      question: "<p>Undirected connected graph-oda adjacency list kudukkuraanga. Node 0-la irundhu recursive DFS order return pannanum.</p>",
      example: "Input: adj = [[2,3,1],[0],[0,4],[0],[2]]\nOutput: [0, 2, 4, 3, 1]",
      approach: "<ol><li>Node-a visit pannu, result-la podu.</li><li>Adhoda ovvoru unvisited neighbour-kum recursive call.</li><li>0 → 2 → 4 (4-ku vera unvisited illa, back) → 3 → 1.</li><li>Deep graph-na explicit stack vachu iterative-a maathalam.</li></ol>",
      code: `ArrayList<Integer> dfsOfGraph(ArrayList<ArrayList<Integer>> adj) {
    ArrayList<Integer> res = new ArrayList<>();
    dfs(0, adj, new boolean[adj.size()], res);
    return res;
}
void dfs(int u, ArrayList<ArrayList<Integer>> adj, boolean[] vis, ArrayList<Integer> res) {
    vis[u] = true;
    res.add(u);
    for (int nb : adj.get(u)) {
        if (!vis[nb]) dfs(nb, adj, vis, res);   // aazhama po
    }
}`,
      time: "O(V + E)", space: "O(V) recursion",
    },
    {
      no: 3, title: "Detect cycle in an undirected graph", source: "GFG: Undirected Graph Cycle", difficulty: "Medium", pattern: "BFS with parent", scenario: "Undirected cycle detection",
      companies: "Amazon, Samsung",
      question: "<p>V nodes, adjacency list kudukkuraanga (disconnected-a irukkalam). Graph-la cycle irukka nu true/false sollanum.</p>",
      example: "Input: V = 5, edges = 0-1, 1-2, 2-0, 3-4\nOutput: true   (0-1-2-0 cycle)",
      approach: "<ol><li>Ovvoru unvisited node-la irundhum BFS start pannu (disconnected handle panna).</li><li>Queue-la (node, parent) pair.</li><li>Neighbour visited and adhu en parent illa na, vera path-la already reach aagirukkom, cycle.</li><li>Parent check illana undirected edge u-v, v-u-ve cycle-a thappa kaattum.</li></ol>",
      code: `boolean isCycle(int V, ArrayList<ArrayList<Integer>> adj) {
    boolean[] vis = new boolean[V];
    for (int s = 0; s < V; s++) {
        if (vis[s]) continue;
        Deque<int[]> q = new ArrayDeque<>();
        q.add(new int[]{s, -1});
        vis[s] = true;
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int u = cur[0], par = cur[1];
            for (int nb : adj.get(u)) {
                if (!vis[nb]) { vis[nb] = true; q.add(new int[]{nb, u}); }
                else if (nb != par) return true;   // parent illadha visited = cycle
            }
        }
    }
    return false;
}`,
      time: "O(V + E)", space: "O(V)",
      followUp: "Union-Find vachu pannunga: edge (u, v)-la find(u) == find(v) na cycle.",
    },
    {
      no: 4, title: "Detect cycle in a directed graph", source: "GFG: Directed Graph Cycle", difficulty: "Medium", pattern: "DFS colours", scenario: "Directed cycle detection (recursion path)",
      companies: "Microsoft, Flipkart",
      question: "<p>Directed graph-la cycle irukka nu sollanum.</p>",
      example: "Input: V = 4, edges = 0→1, 1→2, 2→3, 3→1\nOutput: true   (1→2→3→1)",
      approach: "<ol><li>State array: 0 = unvisited, 1 = current path-la (GRAY), 2 = done (BLACK).</li><li>DFS-la neighbour state 1-na back edge, cycle.</li><li>Node-oda ella neighbours mudinja state = 2.</li><li>Plain visited podhaadhu: 0→1, 0→2, 2→1-la 1 visited aana cycle illa.</li></ol>",
      code: `boolean isCyclic(int V, ArrayList<ArrayList<Integer>> adj) {
    int[] state = new int[V];
    for (int i = 0; i < V; i++) {
        if (state[i] == 0 && dfs(i, adj, state)) return true;
    }
    return false;
}
boolean dfs(int u, ArrayList<ArrayList<Integer>> adj, int[] state) {
    state[u] = 1;                         // current path-la irukku
    for (int nb : adj.get(u)) {
        if (state[nb] == 1) return true;  // back edge
        if (state[nb] == 0 && dfs(nb, adj, state)) return true;
    }
    state[u] = 2;                         // mudinjidhu
    return false;
}`,
      time: "O(V + E)", space: "O(V)",
    },
    {
      no: 5, title: "Topological sort", source: "GFG: Topological sort", difficulty: "Medium", pattern: "Kahn's BFS", scenario: "DAG ordering",
      companies: "Amazon, Flipkart",
      question: "<p>DAG kudukkuraanga. Ovvoru edge u→v-kum u, v-ku munnadi varra maadhiri oru order return pannanum.</p>",
      example: "Input: V = 6, edges = 5→2, 5→0, 4→0, 4→1, 2→3, 3→1\nOutput: [4, 5, 2, 0, 3, 1]  (oru valid order)",
      approach: "<ol><li>Ovvoru node-oda indegree count pannu.</li><li>Indegree 0 nodes queue-la.</li><li>Pop pannina node-a order-la podu, adhoda neighbours indegree--; 0 aana push.</li><li>Order size &lt; V na cycle irukku (DAG illa).</li></ol>",
      code: `ArrayList<Integer> topoSort(int V, ArrayList<ArrayList<Integer>> adj) {
    int[] indeg = new int[V];
    for (int u = 0; u < V; u++) for (int v : adj.get(u)) indeg[v]++;
    Deque<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < V; i++) if (indeg[i] == 0) q.add(i);
    ArrayList<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll();
        order.add(u);
        for (int v : adj.get(u)) {
            if (--indeg[v] == 0) q.add(v);   // ellaa dependency-um mudinjidhu
        }
    }
    return order;   // size < V na cycle
}`,
      time: "O(V + E)", space: "O(V)",
    },
    {
      no: 6, title: "Shortest path in Undirected Graph having unit distance", source: "GFG: Shortest path in Undirected Graph", difficulty: "Medium", pattern: "BFS shortest path", scenario: "Unweighted single-source shortest path",
      question: "<p>Undirected graph, ella edges weight 1. Source-la irundhu ovvoru node-kum shortest distance; reach panna mudiyalana -1.</p>",
      example: "Input: V = 4, edges = 0-1, 1-2, 0-3, src = 0\nOutput: [0, 1, 2, 1]",
      approach: "<ol><li>dist ellam -1, dist[src] = 0.</li><li>BFS: neighbour dist -1 na dist[nb] = dist[u] + 1, push.</li><li>BFS first reach = minimum edges, adhanala Dijkstra venaam.</li></ol>",
      code: `int[] shortestPath(ArrayList<ArrayList<Integer>> adj, int src) {
    int V = adj.size();
    int[] dist = new int[V];
    Arrays.fill(dist, -1);
    dist[src] = 0;
    Deque<Integer> q = new ArrayDeque<>();
    q.add(src);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int nb : adj.get(u)) {
            if (dist[nb] == -1) { dist[nb] = dist[u] + 1; q.add(nb); }
        }
    }
    return dist;
}`,
      time: "O(V + E)", space: "O(V)",
    },
    {
      no: 7, title: "Knight Walk", source: "GFG: Knight Walk", difficulty: "Medium", pattern: "grid BFS", scenario: "Chess board-la minimum moves",
      companies: "Amazon",
      question: "<p>N×N chess board, knight position and target position (1-indexed) kudukkuraanga. Knight target-a reach panna minimum steps enna? Mudiyalana -1.</p>",
      example: "Input: N = 6, knight = (4,5), target = (1,1)\nOutput: 3",
      approach: "<ol><li>Ovvoru cell = node, knight-oda 8 L-shaped moves = edges.</li><li>Start cell-la irundhu BFS, level = steps.</li><li>Target pop aana adhoda distance return.</li><li>Start == target na 0.</li></ol>",
      code: `int minStepToReachTarget(int[] knightPos, int[] targetPos, int n) {
    int[] dr = {-2, -2, -1, -1, 1, 1, 2, 2};
    int[] dc = {-1, 1, -2, 2, -2, 2, -1, 1};
    int sr = knightPos[0] - 1, sc = knightPos[1] - 1;
    int tr = targetPos[0] - 1, tc = targetPos[1] - 1;
    int[][] dist = new int[n][n];
    for (int[] row : dist) Arrays.fill(row, -1);
    dist[sr][sc] = 0;
    Deque<int[]> q = new ArrayDeque<>();
    q.add(new int[]{sr, sc});
    while (!q.isEmpty()) {
        int[] c = q.poll();
        if (c[0] == tr && c[1] == tc) return dist[tr][tc];
        for (int d = 0; d < 8; d++) {
            int r = c[0] + dr[d], col = c[1] + dc[d];
            if (r >= 0 && r < n && col >= 0 && col < n && dist[r][col] == -1) {
                dist[r][col] = dist[c[0]][c[1]] + 1;
                q.add(new int[]{r, col});
            }
        }
    }
    return -1;
}`,
      time: "O(N²)", space: "O(N²)",
    },
    {
      no: 8, title: "Snake and Ladder Problem", source: "GFG: Snake and Ladder Problem", difficulty: "Medium", pattern: "BFS on board", scenario: "Dice throw = edge, minimum throws",
      companies: "Amazon, MakeMyTrip",
      question: "<p>30 cells board (1..30), N snakes/ladders pairs kudukkuraanga (arr-la start, end alternate-a). Cell 1-la irundhu 30 reach panna minimum dice throws enna? Dice-la 1..6 namma choose pannalam.</p>",
      example: "Input: N = 8, arr = [3,22, 5,8, 11,26, 20,29, 17,4, 19,7, 27,1, 21,9]\nOutput: 3",
      approach: "<ol><li><code>move[i]</code> = cell i-la land aana final cell (snake/ladder illana i).</li><li>Cell = node; ovvoru cell-la irundhu i+1..i+6 = 6 edges, weight 1.</li><li>BFS 1-la irundhu, 30 reach aana throws return.</li><li>Snake/ladder jump free, adhanala andha edge-oda destination-a <code>move[]</code> vachu direct-a podrom.</li></ol>",
      code: `int minThrow(int N, int[] arr) {
    int[] move = new int[31];
    for (int i = 1; i <= 30; i++) move[i] = i;
    for (int i = 0; i < 2 * N; i += 2) move[arr[i]] = arr[i + 1];
    int[] dist = new int[31];
    Arrays.fill(dist, -1);
    dist[1] = 0;
    Deque<Integer> q = new ArrayDeque<>();
    q.add(1);
    while (!q.isEmpty()) {
        int u = q.poll();
        if (u == 30) return dist[u];
        for (int d = 1; d <= 6 && u + d <= 30; d++) {
            int v = move[u + d];               // snake / ladder follow pannu
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }
        }
    }
    return -1;
}`,
      time: "O(30 · 6)", space: "O(30)",
    },
    {
      no: 9, title: "Number of Distinct Islands", source: "GFG: Number of Distinct Islands", difficulty: "Medium", pattern: "DFS + shape hashing", scenario: "Island shape compare",
      companies: "Amazon, Microsoft",
      question: "<p>0/1 grid. Rendu islands translate (shift) panni same shape aana adhu same. Distinct island shapes count pannanum (rotate / reflect consider panna venaam).</p>",
      example: "Input: grid = [[1,1,0,1,1],[1,0,0,0,0],[0,0,0,0,1],[1,1,0,1,1]]\nOutput: 3",
      approach: "<ol><li>Ovvoru island-ayum DFS pannu.</li><li>Ovvoru cell-ayum island start cell-ku relative-a <code>(r - r0, c - c0)</code> string-a record pannu.</li><li>Same DFS order-la record aagradhaala same shape = same string.</li><li>HashSet-la podu, size dhaan answer.</li></ol>",
      code: `int countDistinctIslands(int[][] grid) {
    int R = grid.length, C = grid[0].length;
    Set<String> shapes = new HashSet<>();
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 1) {
                StringBuilder sb = new StringBuilder();
                dfs(grid, r, c, r, c, sb);
                shapes.add(sb.toString());
            }
        }
    }
    return shapes.size();
}
void dfs(int[][] g, int r, int c, int r0, int c0, StringBuilder sb) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return;
    g[r][c] = 0;                                   // visited
    sb.append(r - r0).append(',').append(c - c0).append(';');
    dfs(g, r + 1, c, r0, c0, sb);
    dfs(g, r - 1, c, r0, c0, sb);
    dfs(g, r, c + 1, r0, c0, sb);
    dfs(g, r, c - 1, r0, c0, sb);
}`,
      time: "O(R · C)", space: "O(R · C)",
    },
    {
      no: 10, title: "Shortest Path in Weighted undirected graph", source: "GFG: Shortest Path in Weighted undirected graph", difficulty: "Medium", pattern: "Dijkstra + parent", scenario: "Weighted shortest path with path print",
      companies: "Microsoft, Amazon",
      question: "<p>n nodes (1..n), weighted undirected edges [u, v, w]. Node 1-la irundhu n varaikkum shortest path-oda nodes return pannanum. Path illana [-1]. (GFG output-la first element total weight; inga path mattum.)</p>",
      example: "Input: n = 5, edges = [[1,2,2],[2,5,5],[2,3,4],[1,4,1],[4,3,3],[3,5,1]]\nOutput: [1, 4, 3, 5]   (cost 5)",
      approach: "<ol><li>Adjacency list build, Dijkstra 1-la irundhu.</li><li><code>dist[v]</code> kuraiyumbodhu <code>parent[v] = u</code>.</li><li>Stale PQ entries skip.</li><li>n-la irundhu parent follow panni 1 varaikkum, reverse.</li></ol>",
      code: `List<Integer> shortestPath(int n, int[][] edges) {
    List<List<int[]>> adj = new ArrayList<>();
    for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(new int[]{e[1], e[2]});
        adj.get(e[1]).add(new int[]{e[0], e[2]});
    }
    long[] dist = new long[n + 1];
    int[] parent = new int[n + 1];
    Arrays.fill(dist, Long.MAX_VALUE);
    dist[1] = 0;
    PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[1], b[1]));
    pq.add(new long[]{1, 0});
    while (!pq.isEmpty()) {
        long[] cur = pq.poll();
        int u = (int) cur[0];
        if (cur[1] > dist[u]) continue;            // stale entry
        for (int[] e : adj.get(u)) {
            if (dist[u] + e[1] < dist[e[0]]) {
                dist[e[0]] = dist[u] + e[1];
                parent[e[0]] = u;
                pq.add(new long[]{e[0], dist[e[0]]});
            }
        }
    }
    List<Integer> path = new ArrayList<>();
    if (dist[n] == Long.MAX_VALUE) { path.add(-1); return path; }
    for (int v = n; v != 1; v = parent[v]) path.add(v);
    path.add(1);
    Collections.reverse(path);
    return path;
}`,
      time: "O((V + E) log V)", space: "O(V + E)",
    },
    {
      no: 11, title: "Distance from the Source (Bellman-Ford Algorithm)", source: "GFG: Distance from the Source (Bellman-Ford Algorithm)", difficulty: "Medium", pattern: "Bellman-Ford", scenario: "Negative weights + negative cycle",
      question: "<p>V nodes, directed weighted edges [u, v, w] (negative weights irukkalam), source S. Ovvoru node-kum shortest distance; reach aagalana 100000000. Negative cycle irundha [-1] return.</p>",
      example: "Input: V = 3, edges = [[0,1,5],[1,0,3],[1,2,-1],[2,0,1]], S = 2\nOutput: [1, 6, 0]",
      approach: "<ol><li>dist = INF, dist[S] = 0.</li><li>V-1 rounds: ovvoru edge-ayum relax pannu (dist[u] INF illana).</li><li>Innum oru round: edhavadhu relax aana negative cycle, [-1].</li><li>Dijkstra-la idhu mudiyadhu, adhanala O(V·E) cost pay pannrom.</li></ol>",
      code: `int[] bellmanFord(int V, int[][] edges, int S) {
    final int INF = 100000000;
    int[] dist = new int[V];
    Arrays.fill(dist, INF);
    dist[S] = 0;
    for (int i = 0; i < V - 1; i++) {
        for (int[] e : edges) {
            if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
        }
    }
    for (int[] e : edges) {
        if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) return new int[]{-1};  // negative cycle
    }
    return dist;
}`,
      time: "O(V · E)", space: "O(V)",
    },
    {
      no: 12, title: "Floyd Warshall", source: "GFG: Floyd Warshall", difficulty: "Medium", pattern: "all-pairs DP", scenario: "Ella pairs-kum shortest path",
      companies: "Amazon, Samsung",
      question: "<p>V×V matrix <code>dist</code>, <code>dist[i][j]</code> = edge weight, edge illana -1 (GFG convention). In-place-a ella pairs shortest distance-a update pannanum.</p>",
      example: "Input: [[0,25],[-1,0]]\nOutput: [[0,25],[-1,0]]\n\nInput: [[0,1,43],[1,0,6],[-1,-1,0]]\nOutput: [[0,1,7],[1,0,6],[-1,-1,0]]",
      approach: "<ol><li>-1-a INF-a maathu.</li><li><b>k outermost</b>: ovvoru (i, j)-kum <code>dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])</code>.</li><li>Meaning: 0..k nodes mattum via-va use panni best path.</li><li>Kadaisila INF-a thirumba -1. Negative cycle check: <code>dist[i][i] &lt; 0</code>.</li></ol>",
      code: `void shortestDistance(int[][] dist) {
    int V = dist.length;
    final int INF = Integer.MAX_VALUE / 2;
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (dist[i][j] == -1) dist[i][j] = INF;
    for (int k = 0; k < V; k++)                  // via node outermost
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            if (dist[i][j] >= INF) dist[i][j] = -1;
}`,
      time: "O(V³)", space: "O(1) extra",
    },
    {
      no: 13, title: "Minimum Spanning Tree", source: "GFG: Minimum Spanning Tree", difficulty: "Medium", pattern: "Prim's algorithm", scenario: "MST total weight",
      companies: "Amazon, Flipkart, Samsung",
      question: "<p>Connected weighted undirected graph, V nodes, edges [u, v, w]. MST-oda total weight return pannanum.</p>",
      example: "Input: V = 3, edges = [[0,1,5],[1,2,3],[0,2,1]]\nOutput: 4   (0-2 + 1-2)",
      approach: "<ol><li>Node 0-la start, PQ-la (weight, node).</li><li>Pop: node already MST-la irundha skip; illana add, sum += weight.</li><li>Adhoda neighbours-a PQ-la push.</li><li>Ovvoru step-layum tree-la irundhu veliya pora cheapest edge (cut property), adhanala greedy correct.</li></ol>",
      code: `int spanningTree(int V, int[][] edges) {
    List<List<int[]>> adj = new ArrayList<>();
    for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(new int[]{e[1], e[2]});
        adj.get(e[1]).add(new int[]{e[0], e[2]});
    }
    boolean[] inMst = new boolean[V];
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.add(new int[]{0, 0});                     // {weight, node}
    int sum = 0;
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int w = cur[0], u = cur[1];
        if (inMst[u]) continue;
        inMst[u] = true;
        sum += w;
        for (int[] e : adj.get(u)) if (!inMst[e[0]]) pq.add(new int[]{e[1], e[0]});
    }
    return sum;
}`,
      time: "O(E log E)", space: "O(V + E)",
      followUp: "Kruskal-la pannunga: edges sort + Union-Find, V-1 edges edutha stop.",
    },
    {
      no: 14, title: "Mother Vertex", source: "GFG: Mother Vertex", difficulty: "Medium", pattern: "DFS finish order", scenario: "Ella nodes-ayum reach pannra vertex",
      question: "<p>Directed graph-la, ella vertices-kum path irukkura vertex = mother vertex. Smallest mother vertex return pannanum, illana -1.</p>",
      example: "Input: V = 5, edges = 0→2, 0→3, 1→0, 2→1, 3→4\nOutput: 0",
      approach: "<ol><li>Brute: ovvoru node-la irundhum DFS, O(V·(V+E)).</li><li>Optimal (Kosaraju idea): full DFS pass-la <b>kadaisiya start aana</b> DFS root dhaan candidate. Mother vertex irundha adhu indha candidate (or adhe SCC).</li><li>Candidate-la irundhu oru DFS: ella nodes-um reach aana candidate valid.</li><li>Smallest venum, adhanala candidate-oda SCC-la smallest: candidate reach pannra nodes-la, candidate-a thirumba reach pannra smallest. Simple-a: ella i &lt; candidate check pannalam, aana inga candidate-la irundhu reach aagura node i-la irundhu full DFS check pannrom.</li></ol>",
      code: `int findMotherVertex(int V, ArrayList<ArrayList<Integer>> adj) {
    boolean[] vis = new boolean[V];
    int cand = -1;
    for (int i = 0; i < V; i++) {
        if (!vis[i]) { dfs(i, adj, vis); cand = i; }   // kadaisi root
    }
    vis = new boolean[V];
    dfs(cand, adj, vis);
    for (boolean b : vis) if (!b) return -1;
    // same SCC-la chinna node irundha adhuvum mother vertex
    for (int i = 0; i < cand; i++) {
        boolean[] v2 = new boolean[V];
        dfs(i, adj, v2);
        boolean all = true;
        for (boolean b : v2) if (!b) { all = false; break; }
        if (all) return i;
    }
    return cand;
}
void dfs(int u, ArrayList<ArrayList<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    for (int nb : adj.get(u)) if (!vis[nb]) dfs(nb, adj, vis);
}`,
      time: "O(V + E) to find one, O(V·(V+E)) worst for smallest", space: "O(V)",
    },
    {
      no: 15, title: "M-Coloring Problem", source: "GFG: M-Coloring Problem", difficulty: "Medium", pattern: "backtracking on graph", scenario: "Adjacent nodes different colour",
      companies: "Amazon, Microsoft, Samsung",
      question: "<p>Undirected graph (V nodes, edges list) and m colours. Adjacent nodes same colour illama ella nodes-ayum m colours-kulla colour panna mudiyuma?</p>",
      example: "Input: V = 4, edges = [[0,1],[1,2],[2,3],[3,0],[0,2]], m = 3\nOutput: true",
      approach: "<ol><li>Node 0-la irundhu ovvoru node-kum colour 1..m try pannu.</li><li>Neighbour yaarum adhe colour illana assign panni next node-ku recurse.</li><li>Fail aana colour-a 0-ku reset (backtrack), next colour try.</li><li>m = 2 na idhu bipartite check, BFS-la O(V+E). General m-ku NP-complete, O(m^V).</li></ol>",
      code: `boolean graphColoring(int V, int[][] edges, int m) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
    return solve(0, V, m, adj, new int[V]);
}
boolean solve(int node, int V, int m, List<List<Integer>> adj, int[] color) {
    if (node == V) return true;
    for (int c = 1; c <= m; c++) {
        boolean ok = true;
        for (int nb : adj.get(node)) if (color[nb] == c) { ok = false; break; }
        if (!ok) continue;
        color[node] = c;
        if (solve(node + 1, V, m, adj, color)) return true;
        color[node] = 0;                         // backtrack
    }
    return false;
}`,
      time: "O(m^V · V)", space: "O(V)",
    },
    {
      no: 16, title: "Hamiltonian Path", source: "GFG: Hamiltonian Path", difficulty: "Medium", pattern: "bitmask DP", scenario: "Ella vertices-um ore murai",
      question: "<p>Undirected graph, N vertices (1..N), M edges. Ella vertices-ayum exactly oru murai visit pannra path irukka?</p>",
      example: "Input: N = 4, edges = [[1,2],[2,3],[3,4],[2,4]]\nOutput: true   (1-2-3-4)",
      approach: "<ol><li>Brute: ella permutations O(N!).</li><li>Bitmask DP: <code>dp[mask][v]</code> = mask-la irukkura nodes-a visit panni v-la mudiyura path irukka.</li><li>Base: <code>dp[1&lt;&lt;v][v] = true</code>.</li><li>Transition: v-oda neighbour u mask-la illana <code>dp[mask | 1&lt;&lt;u][u] = true</code>.</li><li>Full mask-la edhavadhu v true-na answer true. N ≤ 20 limits-ku mattum.</li></ol>",
      code: `boolean check(int N, int M, ArrayList<ArrayList<Integer>> edges) {
    boolean[][] g = new boolean[N][N];
    for (ArrayList<Integer> e : edges) {
        int a = e.get(0) - 1, b = e.get(1) - 1;
        g[a][b] = g[b][a] = true;
    }
    int full = 1 << N;
    boolean[][] dp = new boolean[full][N];
    for (int v = 0; v < N; v++) dp[1 << v][v] = true;
    for (int mask = 1; mask < full; mask++) {
        for (int v = 0; v < N; v++) {
            if (!dp[mask][v]) continue;
            for (int u = 0; u < N; u++) {
                if (g[v][u] && (mask & (1 << u)) == 0) dp[mask | (1 << u)][u] = true;
            }
        }
    }
    for (int v = 0; v < N; v++) if (dp[full - 1][v]) return true;
    return false;
}`,
      time: "O(2^N · N²)", space: "O(2^N · N)",
    },
    {
      no: 17, title: "Word Ladder II", source: "GFG: Word Ladder II", difficulty: "Hard", pattern: "BFS levels + backtrack", scenario: "Ella shortest transformation sequences",
      companies: "Amazon, Google",
      question: "<p>startWord, targetWord, wordList kudukkuraanga. Ovvoru step-la oru letter maathalam, intermediate word list-la irukkanum. <b>Ella</b> shortest sequences-um return pannanum.</p>",
      example: "Input: start = \"der\", target = \"dfs\", list = [\"des\",\"der\",\"dfr\",\"dgt\",\"dfs\"]\nOutput: [[der, dfr, dfs], [der, des, dfs]]",
      approach: "<ol><li>Word Ladder I (count) maadhiri BFS, aana level by level. Ovvoru level-la discover aana words-a level mudinja apram dhaan dictionary-la irundhu remove (adhe level-la pala parents allow panna).</li><li>Ovvoru word-kum <code>parents</code> map: endha previous-level words-la irundhu vandhom.</li><li>Target reach aana adhe level-la stop.</li><li>Target-la irundhu parents map vachu DFS backtrack panni ella paths build, reverse.</li><li>Ellaa paths-ayum BFS queue-la store pannina memory blast aagum, adhanala parents map trick.</li></ol>",
      code: `List<List<String>> findSequences(String start, String target, String[] wordList) {
    Set<String> dict = new HashSet<>(Arrays.asList(wordList));
    List<List<String>> res = new ArrayList<>();
    if (!dict.contains(target)) return res;
    Map<String, List<String>> parents = new HashMap<>();
    Set<String> level = new HashSet<>();
    level.add(start);
    dict.remove(start);
    boolean found = false;
    while (!level.isEmpty() && !found) {
        Set<String> next = new HashSet<>();
        for (String w : level) {
            char[] ch = w.toCharArray();
            for (int i = 0; i < ch.length; i++) {
                char orig = ch[i];
                for (char c = 'a'; c <= 'z'; c++) {
                    if (c == orig) continue;
                    ch[i] = c;
                    String nw = new String(ch);
                    if (dict.contains(nw)) {
                        next.add(nw);
                        parents.computeIfAbsent(nw, k -> new ArrayList<>()).add(w);
                        if (nw.equals(target)) found = true;
                    }
                }
                ch[i] = orig;
            }
        }
        dict.removeAll(next);          // level mudinja apram dhaan remove
        level = next;
    }
    if (!found) return res;
    LinkedList<String> path = new LinkedList<>();
    path.add(target);
    build(target, start, parents, path, res);
    return res;
}
void build(String w, String start, Map<String, List<String>> parents, LinkedList<String> path, List<List<String>> res) {
    if (w.equals(start)) { res.add(new ArrayList<>(path)); return; }
    for (String p : parents.getOrDefault(w, new ArrayList<>())) {
        path.addFirst(p);
        build(p, start, parents, path, res);
        path.removeFirst();
    }
}`,
      time: "O(N · L · 26) BFS + output size", space: "O(N · L)",
    },
    {
      no: 18, title: "Strongly Connected Components (Kosaraju's Algo)", source: "GFG: Strongly Connected Components (Kosaraju's Algo)", difficulty: "Hard", pattern: "Kosaraju", scenario: "Directed graph-la SCC count",
      companies: "Amazon, Microsoft",
      question: "<p>Directed graph-la strongly connected components ethana? (SCC = ovvoru pair-um oruthar innoruthar-a reach panna mudiyura maximal group.)</p>",
      example: "Input: V = 5, edges = 1→0, 0→2, 2→1, 0→3, 3→4\nOutput: 3   ({0,1,2}, {3}, {4})",
      approach: "<ol><li>Pass 1: DFS, node finish aana stack-la push.</li><li>Transpose graph build (ella edges reverse).</li><li>Pass 2: stack-la irundhu pop, unvisited-na transpose-la DFS, count++.</li><li>Finish time order 'source SCC'-a first kudukkum; transpose-la adhu veliya leak aagadhu.</li></ol>",
      code: `int kosaraju(int V, ArrayList<ArrayList<Integer>> adj) {
    boolean[] vis = new boolean[V];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < V; i++) if (!vis[i]) dfs1(i, adj, vis, stack);
    ArrayList<ArrayList<Integer>> rev = new ArrayList<>();
    for (int i = 0; i < V; i++) rev.add(new ArrayList<>());
    for (int u = 0; u < V; u++) for (int v : adj.get(u)) rev.get(v).add(u);   // transpose
    Arrays.fill(vis, false);
    int count = 0;
    while (!stack.isEmpty()) {
        int u = stack.pop();
        if (!vis[u]) { dfs2(u, rev, vis); count++; }
    }
    return count;
}
void dfs1(int u, ArrayList<ArrayList<Integer>> adj, boolean[] vis, Deque<Integer> stack) {
    vis[u] = true;
    for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, stack);
    stack.push(u);                               // finish aana apram push
}
void dfs2(int u, ArrayList<ArrayList<Integer>> rev, boolean[] vis) {
    vis[u] = true;
    for (int v : rev.get(u)) if (!vis[v]) dfs2(v, rev, vis);
}`,
      time: "O(V + E)", space: "O(V + E)",
    },
    {
      no: 19, title: "Articulation Point - I", source: "GFG: Articulation Point - I", difficulty: "Hard", pattern: "Tarjan low-link", scenario: "Remove panna graph udaiyura vertices",
      companies: "Google, Amazon",
      question: "<p>Undirected graph-la articulation points (remove panna components increase aagura vertices) ellam sorted order-la return pannanum. Illana [-1].</p>",
      example: "Input: V = 5, edges = 0-1, 1-4, 2-3, 2-4, 3-4\nOutput: [1, 4]",
      approach: "<ol><li>DFS-la <code>tin[u]</code> = discovery time, <code>low[u]</code> = subtree-la irundhu back edge vachu reach aagura min tin.</li><li>Child v mudinja apram <code>low[u] = min(low[u], low[v])</code>; visited neighbour (parent illa) na <code>low[u] = min(low[u], tin[v])</code>.</li><li>Non-root u: edhavadhu child-ku <code>low[v] &gt;= tin[u]</code> na u AP (child subtree u-va thaandi mela poga mudiyadhu).</li><li>Root: DFS children ≥ 2 na mattum AP.</li><li>Ellaa components-kum loop pannanum.</li></ol>",
      code: `int timer = 0;
ArrayList<Integer> articulationPoints(int V, ArrayList<ArrayList<Integer>> adj) {
    int[] tin = new int[V], low = new int[V];
    boolean[] vis = new boolean[V], isAp = new boolean[V];
    timer = 0;
    for (int i = 0; i < V; i++) if (!vis[i]) dfs(i, -1, adj, vis, tin, low, isAp);
    ArrayList<Integer> res = new ArrayList<>();
    for (int i = 0; i < V; i++) if (isAp[i]) res.add(i);
    if (res.isEmpty()) res.add(-1);
    return res;
}
void dfs(int u, int parent, ArrayList<ArrayList<Integer>> adj, boolean[] vis, int[] tin, int[] low, boolean[] isAp) {
    vis[u] = true;
    tin[u] = low[u] = timer++;
    int children = 0;
    for (int v : adj.get(u)) {
        if (v == parent) continue;
        if (vis[v]) {
            low[u] = Math.min(low[u], tin[v]);        // back edge
        } else {
            dfs(v, u, adj, vis, tin, low, isAp);
            low[u] = Math.min(low[u], low[v]);
            if (low[v] >= tin[u] && parent != -1) isAp[u] = true;
            children++;
        }
    }
    if (parent == -1 && children > 1) isAp[u] = true;   // root rule
}`,
      time: "O(V + E)", space: "O(V)",
      followUp: "Bridges-ku same code, condition mattum <code>low[v] &gt; tin[u]</code> (strict) and root rule venaam.",
    },
    {
      no: 20, title: "Alien Dictionary", source: "GFG: Alien Dictionary", difficulty: "Hard", pattern: "topo sort on characters", scenario: "Sorted words-la irundhu letter order",
      companies: "Amazon, Google, Microsoft, Flipkart",
      question: "<p>Alien language-la sorted dictionary words kudukkuraanga. Letters-oda order (string) return pannanum. Invalid (cycle, or prefix rule break) na \"\".</p>",
      example: "Input: words = [\"baa\",\"abcd\",\"abca\",\"cab\",\"cad\"]\nOutput: \"bdac\"",
      approach: "<ol><li>Adjacent words pair-la first different character: w1[i] → w2[i] edge.</li><li>Different illama w1 periya prefix-na (\"abc\" before \"ab\") invalid.</li><li>Words-la vara ella letters-um nodes; Kahn's topo sort.</li><li>Output length &lt; letters count na cycle, \"\".</li></ol>",
      code: `String findOrder(String[] words) {
    Map<Character, Set<Character>> adj = new HashMap<>();
    Map<Character, Integer> indeg = new HashMap<>();
    for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new HashSet<>()); indeg.putIfAbsent(c, 0); }
    for (int i = 0; i + 1 < words.length; i++) {
        String a = words[i], b = words[i + 1];
        int len = Math.min(a.length(), b.length()), j = 0;
        while (j < len && a.charAt(j) == b.charAt(j)) j++;
        if (j == len) { if (a.length() > b.length()) return ""; continue; }   // prefix rule
        if (adj.get(a.charAt(j)).add(b.charAt(j))) indeg.merge(b.charAt(j), 1, Integer::sum);
    }
    Deque<Character> q = new ArrayDeque<>();
    for (char c : indeg.keySet()) if (indeg.get(c) == 0) q.add(c);
    StringBuilder sb = new StringBuilder();
    while (!q.isEmpty()) {
        char c = q.poll();
        sb.append(c);
        for (char nb : adj.get(c)) if (indeg.merge(nb, -1, Integer::sum) == 0) q.add(nb);
    }
    return sb.length() == indeg.size() ? sb.toString() : "";
}`,
      time: "O(total chars + 26²)", space: "O(26²)",
    },
  ],
});
