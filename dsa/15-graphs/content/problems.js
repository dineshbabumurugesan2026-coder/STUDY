/* Graphs: problem cards, Easy -> Medium -> Hard. Every pattern: BFS/DFS, grid, cycle, topo, Union-Find, shortest paths, MST, bipartite, SCC, bridges. */
DSAKit.problems([
  {
    no: 1, title: "Find if Path Exists in Graph", source: "LeetCode 1971", difficulty: "Easy", pattern: "BFS / DFS basics", scenario: "Edge list-la irundhu adjacency list build panni reachability check", companies: "Amazon, Microsoft",
    question: "<p><code>n</code> nodes (0..n-1), undirected <code>edges</code> list kudupaanga. <code>source</code>-la irundhu <code>destination</code>-ku oru path irukkaa nu <code>true/false</code> return pannanum. n, edges 2*10^5 varaikkum.</p>",
    example: "Input: n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2\nOutput: true\nWhy: 0 -> 2 direct edge irukku",
    approach: "<ol><li>Graph problem-la mudhal step: edge list-a <b>adjacency list</b>-a maathu. Undirected-nu rendu side-um add pannanum (u->v, v->u).</li><li>Source-la irundhu BFS. Queue-la podumbodhe <code>visited</code> mark pannu, illana same node pala thadava queue-ku varum.</li><li>Pop aagura node destination-na <code>true</code>. Queue kaali aanaa <code>false</code>.</li><li>Dry run: adj = {0:[1,2], 1:[0,2], 2:[1,0]}. Queue [0] -> pop 0, push 1,2 -> pop 1 -> pop 2 == destination -> true.</li><li>Alternative: Union-Find-la ellaa edge-um union panni <code>find(source) == find(destination)</code> check.</li></ol>",
    code: `boolean validPath(int n, int[][] edges, int source, int destination) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
    boolean[] visited = new boolean[n];
    Deque<Integer> q = new ArrayDeque<>();
    q.offer(source);
    visited[source] = true;           // push pannumbodhe mark
    while (!q.isEmpty()) {
        int u = q.poll();
        if (u == destination) return true;
        for (int v : adj.get(u)) {
            if (!visited[v]) { visited[v] = true; q.offer(v); }
        }
    }
    return false;
}`,
    time: "O(V + E)", space: "O(V + E)",
    followUp: "Queries romba irundha (same graph, pala source/destination)? Union-Find oru thadava build panni ovvoru query-um almost O(1).",
  },
  {
    no: 2, title: "Find the Town Judge", source: "LeetCode 997", difficulty: "Easy", pattern: "indegree / outdegree", scenario: "Directed graph-la degree count mattum vachu answer", companies: "Amazon",
    question: "<p>Town-la <code>n</code> per (1..n). <code>trust[i] = [a, b]</code> na a, b-a trust pannraar. Judge yaarayum trust panna maattaar, aana mathha ellaarum (n-1 per) judge-a trust pannuvaanga. Judge label return pannu, illana -1.</p>",
    example: "Input: n = 3, trust = [[1,3],[2,3]]\nOutput: 3",
    approach: "<ol><li>Idhu directed graph: a -> b. Judge-ku <b>indegree = n-1</b>, <b>outdegree = 0</b>.</li><li>Rendu array venaam: <code>score[b]++</code>, <code>score[a]--</code>. Judge-ku mattum score exactly n-1 varum (yaarayum trust pannala-na minus aagaadhu).</li><li>Dry run: score[1] = -1, score[2] = -1, score[3] = 2 = n-1 -> answer 3.</li><li>Edge case: n = 1, trust empty -> score[1] = 0 = n-1 -> 1 dhaan judge.</li></ol>",
    code: `int findJudge(int n, int[][] trust) {
    int[] score = new int[n + 1];
    for (int[] t : trust) {
        score[t[0]]--;   // trust pannavan -> outdegree
        score[t[1]]++;   // trust vaangunavan -> indegree
    }
    for (int i = 1; i <= n; i++) if (score[i] == n - 1) return i;
    return -1;
}`,
    time: "O(n + E)", space: "O(n)",
  },
  {
    no: 3, title: "Flood Fill", source: "LeetCode 733", difficulty: "Easy", pattern: "grid DFS", scenario: "Grid-a graph-a paakradhu (4 directions)", mustDo: true, companies: "Amazon, Google",
    question: "<p>2D <code>image</code>, start cell <code>(sr, sc)</code>, <code>color</code> kudupaanga. Start cell-oda original color-la irukkura, 4-direction-la connected-a irukkura ellaa cell-ayum new <code>color</code>-a maathanum (MS Paint bucket tool maadhiri).</p>",
    example: "Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2\nOutput: [[2,2,2],[2,2,0],[2,0,1]]\nWhy: bottom-right 1 connected illa, adhanala maaradhu",
    approach: "<ol><li>Grid-la ovvoru cell oru node, up/down/left/right neighbours dhaan edges.</li><li>Original color <code>orig</code>-a save pannu. <b>Edge case:</b> <code>orig == color</code>-na udane return, illana infinite recursion (already painted cell-a thirumba thirumba visit pannum).</li><li>DFS(r,c): out of bounds or <code>image[r][c] != orig</code>-na return. Illana paint panni 4 side-um DFS. Paint pannradhe visited mark maadhiri work aagudhu, separate visited array venaam.</li><li>Dry run: (1,1)=1 -> 2, apram (0,1),(1,0),(0,0),(0,2) ellaam 2. (2,2) reach aagaadhu because (1,2), (2,1) rendum 0.</li></ol>",
    code: `int[][] floodFill(int[][] image, int sr, int sc, int color) {
    int orig = image[sr][sc];
    if (orig != color) dfs(image, sr, sc, orig, color);
    return image;
}
void dfs(int[][] img, int r, int c, int orig, int color) {
    if (r < 0 || c < 0 || r >= img.length || c >= img[0].length || img[r][c] != orig) return;
    img[r][c] = color;               // paint = visited
    dfs(img, r + 1, c, orig, color);
    dfs(img, r - 1, c, orig, color);
    dfs(img, r, c + 1, orig, color);
    dfs(img, r, c - 1, orig, color);
}`,
    time: "O(m * n)", space: "O(m * n) recursion stack worst case",
    followUp: "Grid 10^6 cells-na recursion stack overflow aagalaam: BFS with queue use pannunga.",
  },
  {
    no: 4, title: "Island Perimeter", source: "LeetCode 463", difficulty: "Easy", pattern: "grid counting", scenario: "Grid neighbours count panni answer (traversal kooda venaam)", companies: "Google, Facebook",
    question: "<p>Grid-la 1 = land, 0 = water. Exactly oru island irukku (lakes illa). Adhoda perimeter return pannu.</p>",
    example: "Input: grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]\nOutput: 16",
    approach: "<ol><li>Ovvoru land cell-um 4 sides kudukkum. Rendu land cells pakkathula (shared side) irundha andha side rendu perukkum perimeter illa, adhanala 2 kuraikkanum.</li><li>Formula: <code>4 * land - 2 * sharedEdges</code>. Double count avoid panna up and left neighbours mattum check pannu.</li><li>Dry run: land = 7, shared = 6 (row1 la 2, vertical 3, row3 la 1) -> 28 - 12 = 16.</li></ol>",
    code: `int islandPerimeter(int[][] grid) {
    int land = 0, shared = 0;
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            if (grid[r][c] != 1) continue;
            land++;
            if (r > 0 && grid[r - 1][c] == 1) shared++;   // mela neighbour
            if (c > 0 && grid[r][c - 1] == 1) shared++;   // left neighbour
        }
    }
    return 4 * land - 2 * shared;
}`,
    time: "O(m * n)", space: "O(1)",
  },
  {
    no: 5, title: "Number of Islands", source: "LeetCode 200", difficulty: "Medium", pattern: "DFS/BFS flood fill", scenario: "Connected components in grid count pannradhu", mustDo: true, companies: "Amazon, Google, Microsoft, Flipkart, Uber",
    question: "<p><code>char[][] grid</code>-la '1' = land, '0' = water. 4-direction-la connected land oru island. Total islands count return pannu.</p>",
    example: "Input: grid = [\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"1\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"1\",\"1\"]]\nOutput: 3",
    approach: "<ol><li>Ovvoru cell-ayum scan pannu. Unvisited '1' kidaicha adhu oru <b>pudhu island</b>: <code>count++</code>.</li><li>Udane andha cell-la irundhu DFS panni connected land ellaathayum '0'-a maathu (sink). Appo adhe island thirumba count aagaadhu.</li><li>Yen correct: ovvoru island-um exactly oru thadava 'first cell' kidaikkum; matha cells already sink aayidum.</li><li>Dry run: (0,0) -> count 1, top-left 2x2 sink. (2,2) -> count 2. (3,3) -> count 3, (3,4) sink. Answer 3.</li><li>Input modify panna koodaadhu-na <code>boolean[][] visited</code> use pannu. Union-Find kooda possible (count = land cells - successful unions).</li></ol>",
    code: `int numIslands(char[][] grid) {
    int count = 0;
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            if (grid[r][c] == '1') { count++; sink(grid, r, c); }
        }
    }
    return count;
}
void sink(char[][] g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';                  // visited-a mark
    sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);
}`,
    time: "O(m * n)", space: "O(m * n) worst case recursion",
    followUp: "Number of Islands II (LC 305): land onnu onna add aagum, ovvoru add-kum count venum -> Union-Find. Distinct islands (LC 694) -> shape-a string-a encode panni HashSet.",
  },
  {
    no: 6, title: "Max Area of Island", source: "LeetCode 695", difficulty: "Medium", pattern: "DFS returning size", scenario: "Component size kandupidikkradhu", mustDo: true, companies: "Amazon, Google",
    question: "<p>Binary grid-la (1 = land) biggest island-oda area (cells count) return pannu. Island illana 0.</p>",
    example: "Input: grid = [[1,1,0],[0,1,0],[0,0,1]]\nOutput: 3",
    approach: "<ol><li>Number of Islands maadhiri dhaan, aana DFS ippo <b>size return</b> pannum: <code>1 + dfs(4 sides)</code>.</li><li>Ovvoru pudhu island-kum area kandupidichu <code>best = max(best, area)</code>.</li><li>Dry run: (0,0) -> 1 + (0,1) -> 1 + (1,1) -> 1 = 3. (2,2) -> 1. best = 3.</li></ol>",
    code: `int maxAreaOfIsland(int[][] grid) {
    int best = 0;
    for (int r = 0; r < grid.length; r++)
        for (int c = 0; c < grid[0].length; c++)
            if (grid[r][c] == 1) best = Math.max(best, area(grid, r, c));
    return best;
}
int area(int[][] g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;
    g[r][c] = 0;
    return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);
}`,
    time: "O(m * n)", space: "O(m * n)",
    followUp: "Making A Large Island (LC 827, Hard): ovvoru island-ku id + size store panni, ovvoru 0-vum flip panna distinct neighbour island sizes sum + 1.",
  },
  {
    no: 7, title: "Number of Provinces", source: "LeetCode 547", difficulty: "Medium", pattern: "connected components (adjacency matrix)", scenario: "Adjacency matrix-la components count, DFS or Union-Find", mustDo: true, companies: "Amazon, Microsoft, Goldman Sachs",
    question: "<p><code>isConnected[i][j] = 1</code> na city i and j directly connected. Directly or indirectly connected cities ellaam oru province. Total provinces return pannu.</p>",
    example: "Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]\nOutput: 2",
    approach: "<ol><li>Idhu adjacency matrix. Ovvoru unvisited city-kum <code>count++</code>, apram DFS panni avanoda full component-a visited mark pannu.</li><li><b>Disconnected components</b> miss pannaama irukka outer loop ellaa nodes-um poganum: idhu dhaan common mistake.</li><li>Matrix-nala DFS ovvoru node-kum n neighbours check pannum -> O(n^2).</li><li>Dry run: city 0 -> count 1, visit 1. city 1 already visited. city 2 -> count 2.</li></ol>",
    code: `int findCircleNum(int[][] isConnected) {
    int n = isConnected.length, count = 0;
    boolean[] visited = new boolean[n];
    for (int i = 0; i < n; i++) {
        if (!visited[i]) { count++; dfs(isConnected, i, visited); }
    }
    return count;
}
void dfs(int[][] g, int u, boolean[] visited) {
    visited[u] = true;
    for (int v = 0; v < g.length; v++)
        if (g[u][v] == 1 && !visited[v]) dfs(g, v, visited);
}`,
    time: "O(n^2)", space: "O(n)",
    followUp: "Union-Find version: count = n, ovvoru successful union-kum count--. Rendum interview-la solla theriyanum.",
  },
  {
    no: 8, title: "Clone Graph", source: "LeetCode 133", difficulty: "Medium", pattern: "DFS + HashMap (old -> new)", scenario: "Graph deep copy, cycles irukkum", mustDo: true, companies: "Facebook, Amazon, Google, Microsoft",
    question: "<p>Connected undirected graph-oda oru <code>Node</code> reference kudupaanga (val + <code>List&lt;Node&gt; neighbors</code>). Full graph-oda <b>deep copy</b> return pannu. Input null-a irukkalaam.</p>",
    example: "Input: adjList = [[2,4],[1,3],[2,4],[1,3]]\nOutput: [[2,4],[1,3],[2,4],[1,3]] (pudhu objects)",
    approach: "<ol><li>Problem: graph-la cycle irukku (1-2-3-4-1). Simple recursion panna infinite loop.</li><li>Solution: <code>HashMap&lt;Node, Node&gt; old -> copy</code>. Idhu visited set-um, copy lookup-um rendum.</li><li>clone(node): map-la irundha adhe copy return. Illana pudhu copy create panni <b>neighbors-a recurse pannradhukku munnaadiye</b> map-la podu (cycle back varumbodhu ready-a irukkanum), apram ovvoru neighbour clone-a add pannu.</li><li>Dry run: clone(1) -> map{1:1'} -> clone(2) -> map{2:2'} -> clone(1) map-la irukku, return 1' -> clone(3) ... -> 4 -> neighbours 1', 3' map-la irukku.</li></ol>",
    code: `Map<Node, Node> copies = new HashMap<>();
Node cloneGraph(Node node) {
    if (node == null) return null;
    if (copies.containsKey(node)) return copies.get(node);
    Node copy = new Node(node.val);
    copies.put(node, copy);           // recurse munnaadiye map-la podu
    for (Node nb : node.neighbors) copy.neighbors.add(cloneGraph(nb));
    return copy;
}`,
    time: "O(V + E)", space: "O(V)",
    followUp: "Copy List with Random Pointer (LC 138) same old->new map idea.",
  },
  {
    no: 9, title: "Rotting Oranges", source: "LeetCode 994", difficulty: "Medium", pattern: "multi-source BFS", scenario: "Pala starting points-la irundhu ore neram spread aagum", mustDo: true, companies: "Amazon, Microsoft, Flipkart",
    question: "<p>Grid: 0 empty, 1 fresh orange, 2 rotten. Ovvoru minute-um rotten orange-oda 4 neighbours-la irukkura fresh rot aagum. Ellaa orange-um rot aaga minimum minutes return pannu; mudiyaadhu-na -1.</p>",
    example: "Input: grid = [[2,1,1],[1,1,0],[0,1,1]]\nOutput: 4",
    approach: "<ol><li>Brute force: ovvoru minute-um full grid scan panni rot pannradhu -> O((mn)^2).</li><li>Better: <b>ellaa rotten oranges-ayum first-ae queue-la podu</b> (multi-source BFS). BFS level = 1 minute. Ore neram ellaa source-um spread aagradhu simulate aagum.</li><li>Fresh count track pannu. Level by level process panni, ovvoru level-la yaaraavadhu rot aana mattum <code>minutes++</code>.</li><li>End-la fresh &gt; 0 -> -1 (isolated orange).</li><li>Dry run: minute1: (0,1),(1,0). minute2: (0,2),(1,1). minute3: (2,1). minute4: (2,2). fresh 0 -> 4.</li><li>Edge: fresh illave illa -> 0.</li></ol>",
    code: `int orangesRotting(int[][] grid) {
    int m = grid.length, n = grid[0].length, fresh = 0, minutes = 0;
    Deque<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) {
            if (grid[r][c] == 2) q.offer(new int[]{r, c});   // ellaa source-um start-la
            else if (grid[r][c] == 1) fresh++;
        }
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.isEmpty() && fresh > 0) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int r = cur[0] + d[0], c = cur[1] + d[1];
                if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] != 1) continue;
                grid[r][c] = 2; fresh--;
                q.offer(new int[]{r, c});
            }
        }
        minutes++;                     // oru level = oru minute
    }
    return fresh == 0 ? minutes : -1;
}`,
    time: "O(m * n)", space: "O(m * n)",
  },
  {
    no: 10, title: "01 Matrix", source: "LeetCode 542", difficulty: "Medium", pattern: "multi-source BFS (distance to nearest)", scenario: "Ovvoru cell-kum nearest X-oda distance", mustDo: true, companies: "Google, Amazon",
    question: "<p>Binary matrix kudupaanga. Ovvoru cell-kum nearest 0-oda distance (adjacent move = 1) return pannu.</p>",
    example: "Input: mat = [[0,0,0],[0,1,0],[1,1,1]]\nOutput: [[0,0,0],[0,1,0],[1,2,1]]",
    approach: "<ol><li>Brute: ovvoru 1-la irundhum separate BFS -> O((mn)^2), TLE.</li><li>Reverse yosi: <b>ellaa 0-vum source</b>. Avangala distance 0-oda queue-la podu, 1-s ellaam -1 (unvisited).</li><li>BFS-la first time reach aagura distance dhaan shortest (unweighted graph). <code>dist[nr][nc] = dist[r][c] + 1</code>.</li><li>Dry run: zeros 7 queue-la. (1,1),(2,0),(2,2) dist 1 (pakkathula 0 irukku). (2,1) -> (1,1)-la irundhu dist 2.</li></ol>",
    code: `int[][] updateMatrix(int[][] mat) {
    int m = mat.length, n = mat[0].length;
    int[][] dist = new int[m][n];
    Deque<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) {
            if (mat[r][c] == 0) q.offer(new int[]{r, c});
            else dist[r][c] = -1;       // innum theriyaadhu
        }
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.isEmpty()) {
        int[] cur = q.poll();
        for (int[] d : dirs) {
            int r = cur[0] + d[0], c = cur[1] + d[1];
            if (r < 0 || c < 0 || r >= m || c >= n || dist[r][c] != -1) continue;
            dist[r][c] = dist[cur[0]][cur[1]] + 1;
            q.offer(new int[]{r, c});
        }
    }
    return dist;
}`,
    time: "O(m * n)", space: "O(m * n)",
    followUp: "DP 2-pass (top-left to bottom-right, apram reverse) kooda O(mn), extra queue illama. Walls and Gates (LC 286) same pattern.",
  },
  {
    no: 11, title: "Surrounded Regions", source: "LeetCode 130", difficulty: "Medium", pattern: "boundary DFS (reverse thinking)", scenario: "Border-oda connected-a irukkuradhu safe, matha ellaam capture", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>'X' and 'O' board. 'X'-aala fully surround aana 'O' region-a 'X'-a flip pannanum. Border-la irukkura 'O' or border 'O' kooda connected 'O' flip aagaadhu. In-place modify.</p>",
    example: "Input: [[X,X,X,X],[X,O,O,X],[X,X,O,X],[X,O,X,X]]\nOutput: [[X,X,X,X],[X,X,X,X],[X,X,X,X],[X,O,X,X]]\nWhy: (3,1) border-la irukku, safe",
    approach: "<ol><li>Direct-a 'idhu surrounded-aa' nu ovvoru region-kum check pannradhu kashtam.</li><li><b>Reverse:</b> border-la irukkura ovvoru 'O'-la irundhum DFS panni connected 'O'-a temporary '#' (safe) mark pannu.</li><li>Apram full board scan: innum 'O' irundha adhu surrounded -> 'X'. '#' -> thirumba 'O'.</li><li>Dry run: border O = (3,1) mattum -> '#'. Inner (1,1),(1,2),(2,2) 'O' -> 'X'. (3,1) '#' -> 'O'.</li></ol>",
    code: `void solve(char[][] board) {
    int m = board.length, n = board[0].length;
    for (int r = 0; r < m; r++) { mark(board, r, 0); mark(board, r, n - 1); }
    for (int c = 0; c < n; c++) { mark(board, 0, c); mark(board, m - 1, c); }
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) {
            if (board[r][c] == 'O') board[r][c] = 'X';      // surrounded
            else if (board[r][c] == '#') board[r][c] = 'O'; // safe
        }
}
void mark(char[][] b, int r, int c) {
    if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != 'O') return;
    b[r][c] = '#';
    mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1);
}`,
    time: "O(m * n)", space: "O(m * n)",
  },
  {
    no: 12, title: "Number of Enclaves", source: "LeetCode 1020", difficulty: "Medium", pattern: "boundary multi-source BFS", scenario: "Border-a reach panna mudiyaadha land cells count", companies: "Amazon, Google",
    question: "<p>Binary grid (1 = land). Oru move-la 4 direction-la land-ku pogalaam. Grid boundary-ku veliya poga mudiyaadha land cells count return pannu.</p>",
    example: "Input: grid = [[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,0,0,0]]\nOutput: 3\nWhy: (1,0) border-la irukku; matha 3 enclosed",
    approach: "<ol><li>Surrounded Regions-oda counting version. Border land cells ellaathayum queue-la podu (multi-source BFS), reach aagura land ellaam 0-a maathu.</li><li>Apram grid-la meedhi irukkura 1-s count = answer.</li><li>Dry run: border 1 = (1,0) mattum, adhu isolated -> 0. Meedhi (1,2),(2,1),(2,2) = 3.</li></ol>",
    code: `int numEnclaves(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    Deque<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++)
            if ((r == 0 || c == 0 || r == m - 1 || c == n - 1) && grid[r][c] == 1) {
                grid[r][c] = 0; q.offer(new int[]{r, c});
            }
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.isEmpty()) {
        int[] cur = q.poll();
        for (int[] d : dirs) {
            int r = cur[0] + d[0], c = cur[1] + d[1];
            if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] != 1) continue;
            grid[r][c] = 0; q.offer(new int[]{r, c});
        }
    }
    int count = 0;
    for (int[] row : grid) for (int v : row) count += v;
    return count;
}`,
    time: "O(m * n)", space: "O(m * n)",
  },
  {
    no: 13, title: "Pacific Atlantic Water Flow", source: "LeetCode 417", difficulty: "Medium", pattern: "reverse multi-source DFS from two borders", scenario: "Rendu target-um reach aagura cells (intersection)", mustDo: true, companies: "Google, Amazon",
    question: "<p>Height grid. Pacific = top + left border, Atlantic = bottom + right border. Water oru cell-la irundhu adjacent cell-ku height &lt;= current-a irundha flow aagum. Rendu ocean-kum flow aagura cells list return pannu.</p>",
    example: "Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]\nOutput: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
    approach: "<ol><li>Brute: ovvoru cell-la irundhum DFS panni rendu ocean reach aagudhaa paaru -> O((mn)^2).</li><li><b>Reverse:</b> ocean-la irundhu mela yeru. Water downhill pogum, so reverse-la neighbour height <code>&gt;=</code> current-a irundha mattum pogalaam.</li><li>Pacific border cells-la irundhu DFS -> <code>pac[][]</code>. Atlantic border-la irundhu -> <code>atl[][]</code>.</li><li>Rendu-lum true aana cells dhaan answer.</li><li>Dry run: (2,2)=5 peak, ellaa side-um downhill, so rendu ocean-um reach -> answer-la irukku.</li></ol>",
    code: `List<List<Integer>> pacificAtlantic(int[][] heights) {
    int m = heights.length, n = heights[0].length;
    boolean[][] pac = new boolean[m][n], atl = new boolean[m][n];
    for (int r = 0; r < m; r++) { climb(heights, pac, r, 0, 0); climb(heights, atl, r, n - 1, 0); }
    for (int c = 0; c < n; c++) { climb(heights, pac, 0, c, 0); climb(heights, atl, m - 1, c, 0); }
    List<List<Integer>> res = new ArrayList<>();
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++)
            if (pac[r][c] && atl[r][c]) res.add(Arrays.asList(r, c));
    return res;
}
void climb(int[][] h, boolean[][] seen, int r, int c, int prev) {
    if (r < 0 || c < 0 || r >= h.length || c >= h[0].length || seen[r][c] || h[r][c] < prev) return;
    seen[r][c] = true;                    // reverse: uphill or equal mattum
    climb(h, seen, r + 1, c, h[r][c]); climb(h, seen, r - 1, c, h[r][c]);
    climb(h, seen, r, c + 1, h[r][c]); climb(h, seen, r, c - 1, h[r][c]);
}`,
    time: "O(m * n)", space: "O(m * n)",
  },
  {
    no: 14, title: "Detect Cycle in an Undirected Graph", source: "Classic (GFG: Detect cycle in an undirected graph)", difficulty: "Medium", pattern: "DFS with parent", scenario: "Undirected cycle detection", mustDo: true, companies: "Amazon, Microsoft, Samsung",
    question: "<p><code>V</code> nodes, adjacency list <code>adj</code> (undirected, disconnected-a irukkalaam). Cycle irukkaa nu return pannu.</p>",
    example: "Input: V = 4, edges = 0-1, 1-2, 2-0, 2-3\nOutput: true\nWhy: 0-1-2-0 cycle",
    approach: "<ol><li>Undirected graph-la ovvoru edge-um rendu side irukku, so neighbour visited-a irundhaalum adhu namma vandha <b>parent</b>-a irundha adhu cycle illa.</li><li>DFS(u, parent): ovvoru neighbour v: unvisited -> recurse; visited and <code>v != parent</code> -> <b>cycle</b>.</li><li>Disconnected components-ku outer loop venum.</li><li>Dry run: dfs(0,-1) -> dfs(1,0) -> dfs(2,1) -> neighbour 0 visited, parent 1 illa -> cycle true.</li><li>Union-Find alternative: edge (u,v)-la <code>find(u) == find(v)</code> already-na cycle.</li></ol>",
    code: `boolean isCycle(int V, List<List<Integer>> adj) {
    boolean[] visited = new boolean[V];
    for (int i = 0; i < V; i++)
        if (!visited[i] && dfs(i, -1, adj, visited)) return true;
    return false;
}
boolean dfs(int u, int parent, List<List<Integer>> adj, boolean[] visited) {
    visited[u] = true;
    for (int v : adj.get(u)) {
        if (!visited[v]) { if (dfs(v, u, adj, visited)) return true; }
        else if (v != parent) return true;   // back edge = cycle
    }
    return false;
}`,
    time: "O(V + E)", space: "O(V)",
    followUp: "Parallel edges (u-v rendu thadava) irundha parent check fail aagum; appo edge id vachu track pannanum.",
  },
  {
    no: 15, title: "Course Schedule", source: "LeetCode 207", difficulty: "Medium", pattern: "directed cycle detection (Kahn's BFS)", scenario: "Dependencies-la cycle irukkaa", mustDo: true, companies: "Amazon, Google, Microsoft, Uber",
    question: "<p><code>numCourses</code> courses, <code>prerequisites[i] = [a, b]</code> na a padikka munnaadi b mudikkanum. Ellaa course-um finish panna mudiyumaa?</p>",
    example: "Input: numCourses = 2, prerequisites = [[1,0],[0,1]]\nOutput: false\nWhy: 0 -> 1 -> 0 cycle",
    approach: "<ol><li>Edge b -> a. Cycle irundha mudiyaadhu; illana (DAG) mudiyum.</li><li><b>Kahn's algorithm:</b> indegree count pannu. Indegree 0 courses (prerequisite illaadhavai) queue-la.</li><li>Pop panni 'take' pannu (<code>taken++</code>), avanoda dependents-oda indegree-a kurai; 0 aana queue-la podu.</li><li>Cycle-la irukkura node-oda indegree eppovume 0 aagaadhu. So <code>taken == numCourses</code>-na true.</li><li>Dry run: indeg[0]=1, indeg[1]=1. Queue empty -> taken 0 != 2 -> false.</li></ol>",
    code: `boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    int[] indeg = new int[numCourses];
    for (int[] p : prerequisites) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
    Deque<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.offer(i);
    int taken = 0;
    while (!q.isEmpty()) {
        int u = q.poll();
        taken++;
        for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
    }
    return taken == numCourses;       // cycle irundha sila node vidupadum
}`,
    time: "O(V + E)", space: "O(V + E)",
    followUp: "DFS 3-color version: 0 = white, 1 = gray (current path-la), 2 = black (done). Gray node-a thirumba paatha cycle.",
  },
  {
    no: 16, title: "Course Schedule II", source: "LeetCode 210", difficulty: "Medium", pattern: "topological sort (DFS post-order)", scenario: "Valid order return pannanum", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p>Course Schedule maadhiri, aana ellaa course-um mudikka oru valid <b>order</b> return pannu. Mudiyaadhu-na empty array.</p>",
    example: "Input: numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]\nOutput: [0,2,1,3] (or [0,1,2,3])",
    approach: "<ol><li>Kahn's BFS-la pop aagura order-ae answer. Inga <b>DFS version</b> paakalaam (rendum theriyanum).</li><li>3 states: 0 unvisited, 1 visiting (current recursion path), 2 done. Visiting node-a thirumba paatha <b>cycle</b>.</li><li>Node-oda ellaa dependents-um mudinja apram (post-order) adha stack-la podu. Stack reverse = topo order.</li><li>Dry run: dfs(0) -> dfs(1) -> dfs(3) push 3, push 1 -> dfs(2) (3 done) push 2 -> push 0. Stack top->bottom: 0,2,1,3.</li></ol>",
    code: `int[] findOrder(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    for (int[] p : prerequisites) adj.get(p[1]).add(p[0]);
    int[] state = new int[numCourses];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < numCourses; i++)
        if (state[i] == 0 && hasCycle(i, adj, state, stack)) return new int[0];
    int[] order = new int[numCourses];
    for (int i = 0; i < numCourses; i++) order[i] = stack.pop();
    return order;
}
boolean hasCycle(int u, List<List<Integer>> adj, int[] state, Deque<Integer> stack) {
    state[u] = 1;                                   // current path-la
    for (int v : adj.get(u)) {
        if (state[v] == 1) return true;              // back edge
        if (state[v] == 0 && hasCycle(v, adj, state, stack)) return true;
    }
    state[u] = 2;
    stack.push(u);                                   // post-order
    return false;
}`,
    time: "O(V + E)", space: "O(V + E)",
    followUp: "Lexicographically smallest order venum-na Kahn's-la queue-ku badhila PriorityQueue.",
  },
  {
    no: 17, title: "Find Eventual Safe States", source: "LeetCode 802", difficulty: "Medium", pattern: "reverse graph + Kahn's", scenario: "Cycle-ku poga mudiyaadha nodes", companies: "Google, Amazon",
    question: "<p>Directed graph <code>graph[i]</code> = i-oda out-neighbours. Oru node-la irundhu edha path-la ponaalum terminal node (out-edge illaadhadhu)-la mudinja adhu <b>safe</b>. Ellaa safe nodes-um sorted-a return pannu.</p>",
    example: "Input: graph = [[1,2],[2,3],[5],[0],[5],[],[]]\nOutput: [2,4,5,6]",
    approach: "<ol><li>Unsafe = cycle-la irukku or cycle-ku pogum.</li><li>Graph-a <b>reverse</b> pannu. Terminal nodes (outdegree 0) safe -> queue. Pop panni, reverse-neighbours-oda outdegree kurai; 0 aana avanum safe (avanoda ellaa path-um safe node-ku dhaan pogudhu).</li><li>Idhu outdegree vachu Kahn's. Cycle-la irukkura nodes eppovume 0 aagaadhu.</li><li>Dry run: terminal 5,6 -> 2 (out = [5]) safe, 4 safe. 0,1,3 cycle -> illa.</li></ol>",
    code: `List<Integer> eventualSafeNodes(int[][] graph) {
    int n = graph.length;
    List<List<Integer>> rev = new ArrayList<>();
    for (int i = 0; i < n; i++) rev.add(new ArrayList<>());
    int[] out = new int[n];
    for (int u = 0; u < n; u++) {
        out[u] = graph[u].length;
        for (int v : graph[u]) rev.get(v).add(u);
    }
    Deque<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) if (out[i] == 0) q.offer(i);
    boolean[] safe = new boolean[n];
    while (!q.isEmpty()) {
        int v = q.poll();
        safe[v] = true;
        for (int u : rev.get(v)) if (--out[u] == 0) q.offer(u);
    }
    List<Integer> res = new ArrayList<>();
    for (int i = 0; i < n; i++) if (safe[i]) res.add(i);
    return res;
}`,
    time: "O(V + E)", space: "O(V + E)",
  },
  {
    no: 18, title: "Is Graph Bipartite?", source: "LeetCode 785", difficulty: "Medium", pattern: "2-coloring BFS", scenario: "Bipartite check (odd cycle irukkaa)", mustDo: true, companies: "Facebook, Amazon, Google",
    question: "<p>Undirected graph adjacency list <code>graph</code>. Nodes-a rendu groups-a pirikkanum, ovvoru edge-um rendu different group-a connect pannanum. Mudiyumaa? Graph disconnected-a irukkalaam.</p>",
    example: "Input: graph = [[1,3],[0,2],[1,3],[0,2]]\nOutput: true\nWhy: {0,2} and {1,3}",
    approach: "<ol><li>Idhu 2-coloring: neighbour eppovume opposite color. <b>Odd length cycle</b> irundha mudiyaadhu.</li><li><code>color[]</code> = 0 (uncolored), 1, -1. Ovvoru uncolored node-la BFS start (disconnected parts).</li><li>Neighbour uncolored -> <code>-color[u]</code> kudu; same color-a irundha false.</li><li>Dry run: 0 = 1 -> 1,3 = -1 -> 2 = 1. Edges ellaam opposite -> true. Triangle-na 3rd node conflict -> false.</li></ol>",
    code: `boolean isBipartite(int[][] graph) {
    int n = graph.length;
    int[] color = new int[n];
    for (int s = 0; s < n; s++) {
        if (color[s] != 0) continue;
        color[s] = 1;
        Deque<Integer> q = new ArrayDeque<>();
        q.offer(s);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : graph[u]) {
                if (color[v] == 0) { color[v] = -color[u]; q.offer(v); }
                else if (color[v] == color[u]) return false;   // same side conflict
            }
        }
    }
    return true;
}`,
    time: "O(V + E)", space: "O(V)",
    followUp: "Possible Bipartition (LC 886): dislikes list-la irundhu graph build panni same code.",
  },
  {
    no: 19, title: "Graph Valid Tree", source: "LeetCode 261", difficulty: "Medium", pattern: "Union-Find basics", scenario: "Tree = connected + no cycle", companies: "Google, Facebook, LinkedIn",
    question: "<p><code>n</code> nodes, undirected <code>edges</code>. Indha edges oru valid tree form pannudhaa?</p>",
    example: "Input: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]\nOutput: true",
    approach: "<ol><li>Tree property: exactly <code>n-1</code> edges and no cycle (appo automatic-a connected).</li><li>Edges != n-1 -> false.</li><li>Union-Find: ovvoru edge (u,v)-ku <code>find(u) == find(v)</code>-na already connected, indha edge cycle create pannum -> false.</li><li><b>Path compression</b> (find-la parent-a root-ku point pannradhu) + <b>union by rank</b> -> almost O(1) per op (inverse Ackermann).</li><li>Dry run: 4 edges = n-1. Ellaa union-um different roots -> true.</li></ol>",
    code: `int[] parent, rank;
int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);   // path compression
    return parent[x];
}
boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;                          // already same group
    if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra;
    if (rank[ra] == rank[rb]) rank[ra]++;
    return true;
}
boolean validTree(int n, int[][] edges) {
    if (edges.length != n - 1) return false;
    parent = new int[n]; rank = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int[] e : edges) if (!union(e[0], e[1])) return false;
    return true;
}`,
    time: "O(E * α(n)) ≈ O(n)", space: "O(n)",
  },
  {
    no: 20, title: "Redundant Connection", source: "LeetCode 684", difficulty: "Medium", pattern: "Union-Find cycle edge", scenario: "Cycle create pannra edge kandupidi", mustDo: true, companies: "Google, Amazon",
    question: "<p>n nodes-oda tree-la oru extra edge add pannirukkaanga. Edges list (1-indexed) kudupaanga. Remove panna tree-a aagura edge return pannu; pala irundha input-la last-a varradhu.</p>",
    example: "Input: edges = [[1,2],[1,3],[2,3]]\nOutput: [2,3]",
    approach: "<ol><li>Brute: ovvoru edge-a remove panni DFS-la tree-aa check -> O(E * (V+E)).</li><li>Union-Find: edges-a order-la process pannu. <code>find(u) == find(v)</code> already-na indha edge dhaan cycle mudikkudhu -> return.</li><li>First-a kidaikkura such edge dhaan 'last in input among cycle edges' (yen-na cycle-la irukkura matha edges ellaam munnaadiye add aagidichu).</li><li>Dry run: [1,2] union, [1,3] union, [2,3]: find(2)=find(3)=1 -> answer [2,3].</li></ol>",
    code: `int[] findRedundantConnection(int[][] edges) {
    int n = edges.length;
    int[] parent = new int[n + 1];
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int[] e : edges) {
        int ra = find(parent, e[0]), rb = find(parent, e[1]);
        if (ra == rb) return e;          // cycle close aagudhu
        parent[ra] = rb;
    }
    return new int[0];
}
int find(int[] parent, int x) {
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }  // path halving
    return x;
}`,
    time: "O(n * α(n))", space: "O(n)",
    followUp: "Redundant Connection II (LC 685, Hard): directed version, indegree 2 node case separate-a handle pannanum.",
  },
  {
    no: 21, title: "Keys and Rooms", source: "LeetCode 841", difficulty: "Medium", pattern: "DFS reachability (implicit graph)", scenario: "Node 0-la irundhu ellaa node-um reach aagudhaa", companies: "Amazon, Google",
    question: "<p><code>n</code> rooms (0..n-1). Room 0 mattum open. <code>rooms[i]</code> = room i-kulla irukkura keys (vera room numbers). Ellaa room-ayum visit panna mudiyumaa nu return pannu.</p>",
    example: "Input: rooms = [[1],[2],[3],[]]\nOutput: true\nWhy: 0 -> 1 -> 2 -> 3, ellaa room-um open",
    approach: "<ol><li>Idhu already adjacency list dhaan: room i -> rooms[i] keys. Hotel-la oru room-la adutha room saavi irukkura maadhiri.</li><li>Room 0-la irundhu DFS (stack). Pudhu room open aana <code>count++</code>.</li><li>Kadaisila <code>count == n</code>-na true.</li><li>Dry run: stack [0] -> pop 0, push 1 (count 2) -> pop 1, push 2 (3) -> pop 2, push 3 (4) -> count 4 == n -> true.</li></ol>",
    code: `boolean canVisitAllRooms(List<List<Integer>> rooms) {
    int n = rooms.size();
    boolean[] seen = new boolean[n];
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(0);
    seen[0] = true;
    int count = 1;
    while (!stack.isEmpty()) {
        int room = stack.pop();
        for (int key : rooms.get(room)) {
            if (!seen[key]) { seen[key] = true; count++; stack.push(key); }  // pudhu room open
        }
    }
    return count == n;
}`,
    time: "O(V + E)", space: "O(V)",
  },
  {
    no: 22, title: "Number of Operations to Make Network Connected", source: "LeetCode 1319", difficulty: "Medium", pattern: "Union-Find component count", scenario: "Extra edges vachu components-a connect pannradhu", companies: "Amazon, Microsoft",
    question: "<p><code>n</code> computers, <code>connections[i] = [a, b]</code> cables. Oru cable-a eduthu vera rendu computers-a connect pannalaam. Ellaa computers-um connected aaga minimum moves enna? Mudiyaadhu-na -1.</p>",
    example: "Input: n = 4, connections = [[0,1],[0,2],[1,2]]\nOutput: 1\nWhy: [1,2] extra cable, adha eduthu 3-a connect pannu",
    approach: "<ol><li>Key observation: n nodes connect panna minimum n-1 cables venum. <code>connections.length &lt; n - 1</code>-na udane -1.</li><li>Illana answer = <b>components - 1</b>. Yen-na k islands-a join panna k-1 bridges podhum, extra cables kandippa irukkum (count check pannitom).</li><li>Union-Find: components = n-la start. Ovvoru successful union-ku components--.</li><li>Dry run: n=4, union(0,1) comp 3, union(0,2) comp 2, union(1,2) same root skip. Answer 2-1 = 1.</li></ol>",
    code: `int[] parent;
int find(int x) {
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
}
int makeConnected(int n, int[][] connections) {
    if (connections.length < n - 1) return -1;   // cables pathala
    parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int components = n;
    for (int[] c : connections) {
        int ra = find(c[0]), rb = find(c[1]);
        if (ra != rb) { parent[ra] = rb; components--; }
    }
    return components - 1;
}`,
    time: "O(E * α(n))", space: "O(n)",
  },
  {
    no: 23, title: "Accounts Merge", source: "LeetCode 721", difficulty: "Medium", pattern: "Union-Find on strings (email -> id)", scenario: "Common item vachu groups merge pannradhu", mustDo: true, companies: "Facebook, Google, Amazon, Microsoft",
    question: "<p><code>accounts[i] = [name, email1, email2, ...]</code>. Rendu accounts-la oru common email irundha adhu same person. Merge panni ovvoru person-kum <code>[name, sorted emails...]</code> return pannu.</p>",
    example: "Input: [[\"John\",\"a@x\",\"b@x\"],[\"John\",\"c@x\"],[\"John\",\"a@x\",\"d@x\"]]\nOutput: [[\"John\",\"a@x\",\"b@x\",\"d@x\"],[\"John\",\"c@x\"]]\nWhy: a@x common, adhanala account 0, 2 merge",
    approach: "<ol><li>Brute: ovvoru pair account-um compare panni merge, thirumba thirumba -> O(n^2 * k) and messy.</li><li>Graph view: account index = node. Rendu accounts same email share pannina union. Same name-a irundhaalum common email illana vera person!</li><li><code>Map&lt;String, Integer&gt; owner</code>: email mudhal thadava paatha account index save. Thirumba paatha <code>union(i, owner.get(email))</code>.</li><li>Apram ovvoru email-um <code>find(owner)</code> root group-la podu, TreeSet-la sorted-a vachu name munnaadi add pannu.</li><li>Dry run: a@x owner 0, b@x owner 0, c@x owner 1, account 2-la a@x already 0 -> union(2,0). Groups: root0 {a,b,d}, root1 {c}.</li></ol>",
    code: `int[] parent;
int find(int x) {
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
}
List<List<String>> accountsMerge(List<List<String>> accounts) {
    int n = accounts.size();
    parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    Map<String, Integer> owner = new HashMap<>();
    for (int i = 0; i < n; i++) {
        List<String> acc = accounts.get(i);
        for (int j = 1; j < acc.size(); j++) {
            String email = acc.get(j);
            if (owner.containsKey(email)) parent[find(i)] = find(owner.get(email));  // common email -> merge
            else owner.put(email, i);
        }
    }
    Map<Integer, TreeSet<String>> groups = new HashMap<>();
    for (Map.Entry<String, Integer> e : owner.entrySet())
        groups.computeIfAbsent(find(e.getValue()), k -> new TreeSet<>()).add(e.getKey());
    List<List<String>> res = new ArrayList<>();
    for (Map.Entry<Integer, TreeSet<String>> g : groups.entrySet()) {
        List<String> row = new ArrayList<>();
        row.add(accounts.get(g.getKey()).get(0));   // name
        row.addAll(g.getValue());
        res.add(row);
    }
    return res;
}`,
    time: "O(N log N) (N = total emails, sorting)", space: "O(N)",
    followUp: "DFS version: email-a node-a vachu, same account-la irukkura emails-a edge podu, components = persons.",
  },
  {
    no: 24, title: "Most Stones Removed with Same Row or Column", source: "LeetCode 947", difficulty: "Medium", pattern: "Union-Find (row/col as nodes)", scenario: "Answer = total - components", companies: "Google, Amazon",
    question: "<p>2D plane-la <code>stones[i] = [x, y]</code>. Oru stone-oda same row or same column-la vera stone irundha adha remove pannalaam. Maximum evvalavu stones remove pannalaam?</p>",
    example: "Input: stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]\nOutput: 5\nWhy: ellaam ore component, oru stone mattum minjum",
    approach: "<ol><li>Same row/col share pannra stones ellaam oru component. Ovvoru component-layum leaf-la irundhu remove panna kadaisila 1 stone mattum minjum.</li><li>So answer = <b>stones - components</b>.</li><li>Trick: stone-a node-a paakaama, <b>row x</b> and <b>column y</b>-a nodes-a vachu union(x, y + 10001). Columns-a offset pannrom so row 1 and col 1 mix aagaadhu.</li><li>Components = stones use pannina distinct roots count.</li><li>Dry run: rows 0,1,2 and cols 0,1,2 ellaam stones moolam link aagudhu -> 1 component -> 6 - 1 = 5.</li></ol>",
    code: `Map<Integer, Integer> parent = new HashMap<>();
int find(int x) {
    parent.putIfAbsent(x, x);
    int p = parent.get(x);
    if (p != x) { p = find(p); parent.put(x, p); }   // path compression
    return p;
}
int removeStones(int[][] stones) {
    for (int[] s : stones) {
        int ra = find(s[0]), rb = find(s[1] + 10001);   // row node, col node
        if (ra != rb) parent.put(ra, rb);
    }
    Set<Integer> roots = new HashSet<>();
    for (int[] s : stones) roots.add(find(s[0]));
    return stones.length - roots.size();
}`,
    time: "O(n * α(n))", space: "O(n)",
  },
  {
    no: 25, title: "Shortest Path in Binary Matrix", source: "LeetCode 1091", difficulty: "Medium", pattern: "grid BFS 8 directions", scenario: "Unweighted grid-la shortest path", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p><code>n x n</code> binary grid. Top-left (0,0)-la irundhu bottom-right-ku <b>8 directions</b>-la (diagonal kooda) 0 cells vazhiya mattum pogalaam. Shortest path-la evvalavu cells? Illana -1.</p>",
    example: "Input: grid = [[0,0,0],[1,1,0],[1,1,0]]\nOutput: 4\nWhy: (0,0) -> (0,1) -> (1,2) -> (2,2)",
    approach: "<ol><li>Ellaa move-um cost 1 -> unweighted -> <b>BFS</b> dhaan shortest path tharum (first time reach pannumbodhe minimum). DFS use panna ellaa path-um try pannanum, exponential.</li><li>Edge case: start or end cell 1-na udane -1. n = 1, grid [[0]] -> 1.</li><li>Queue-la (r, c), distance = 1-la start. Visit pannumbodhe grid cell-a 1 aakkidu (visited mark, extra array venaam).</li><li>Level by level process pannu; end cell pop aana current dist return.</li><li>Dry run: dist1 {(0,0)} -> dist2 {(0,1)} -> dist3 {(0,2),(1,2)} -> dist4 {(2,2)} = end -> 4.</li></ol>",
    code: `int shortestPathBinaryMatrix(int[][] grid) {
    int n = grid.length;
    if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;
    Deque<int[]> q = new ArrayDeque<>();
    q.offer(new int[]{0, 0});
    grid[0][0] = 1;                 // visited
    int dist = 1;
    while (!q.isEmpty()) {
        for (int size = q.size(); size > 0; size--) {
            int[] cur = q.poll();
            if (cur[0] == n - 1 && cur[1] == n - 1) return dist;
            for (int dr = -1; dr <= 1; dr++) {
                for (int dc = -1; dc <= 1; dc++) {
                    int r = cur[0] + dr, c = cur[1] + dc;
                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {
                        grid[r][c] = 1;
                        q.offer(new int[]{r, c});
                    }
                }
            }
        }
        dist++;                     // adutha level
    }
    return -1;
}`,
    time: "O(n^2)", space: "O(n^2)",
    followUp: "Input modify panna koodaadhu-na separate visited array. A* search with Chebyshev heuristic kooda sollalaam.",
  },
  {
    no: 26, title: "Network Delay Time", source: "LeetCode 743", difficulty: "Medium", pattern: "Dijkstra (min-heap)", scenario: "Weighted single-source shortest path, max of distances", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p><code>n</code> nodes (1..n), directed <code>times[i] = [u, v, w]</code> (u -> v, w time). Node <code>k</code>-la irundhu signal anuppuraanga. Ellaa node-um signal receive panna minimum time enna? Yaaravadhu reach aagalana -1.</p>",
    example: "Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2\nOutput: 2\nWhy: dist = {1:1, 3:1, 4:2}, max = 2",
    approach: "<ol><li>Ellaa node-um receive panna = farthest node-oda shortest distance. So single-source shortest path, apram max.</li><li>Weights positive -> <b>Dijkstra</b>. BFS work aagaadhu, edges weight different.</li><li>Min-heap-la (dist, node). Pop pannumbodhu stale entry (<code>d &gt; dist[u]</code>) skip. Neighbour-ku <code>dist[u] + w &lt; dist[v]</code>-na update panni push.</li><li>Kadaisila dist array-la INF irundha -1, illana max.</li><li>Dry run: dist[2]=0. Pop 2 -> dist[1]=1, dist[3]=1. Pop 1 (no edges). Pop 3 -> dist[4]=2. Max = 2.</li></ol>",
    code: `int networkDelayTime(int[][] times, int n, int k) {
    List<List<int[]>> adj = new ArrayList<>();
    for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
    for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});
    int[] dist = new int[n + 1];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[k] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, k});
    while (!pq.isEmpty()) {
        int[] top = pq.poll();
        int d = top[0], u = top[1];
        if (d > dist[u]) continue;              // pazhaya entry, skip
        for (int[] e : adj.get(u)) {
            if (d + e[1] < dist[e[0]]) {
                dist[e[0]] = d + e[1];
                pq.offer(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == Integer.MAX_VALUE) return -1;
        ans = Math.max(ans, dist[i]);
    }
    return ans;
}`,
    time: "O(E log V)", space: "O(V + E)",
    followUp: "Negative weights irundha? Dijkstra fail aagum, Bellman-Ford O(V*E) use pannu.",
  },
  {
    no: 27, title: "Path With Minimum Effort", source: "LeetCode 1631", difficulty: "Medium", pattern: "Dijkstra on grid (minimax path)", scenario: "Path cost = sum illa, max edge", companies: "Google, Amazon",
    question: "<p><code>heights</code> grid. Top-left-la irundhu bottom-right-ku 4 directions-la pogalaam. Path-oda <b>effort</b> = adjacent cells-oda maximum absolute height difference. Minimum effort path-oda effort return pannu.</p>",
    example: "Input: heights = [[1,2,2],[3,8,2],[5,3,5]]\nOutput: 2\nWhy: 1 -> 3 -> 5 -> 3 -> 5 path-la max diff 2",
    approach: "<ol><li>Mountain trekking maadhiri: total distance illa, path-la irukkura <b>steepest step</b> dhaan kashtam. Adha minimize pannanum.</li><li>Dijkstra modify: <code>newEffort = max(effort[u], |h[u] - h[v]|)</code>. Sum-ku badhila max. Max-um monotonic (path neela neela kuraiyaadhu), adhanala greedy pop correct.</li><li>Target cell first-a pop aagumbodhu adhu dhaan answer.</li><li>Alternative: binary search on effort + BFS/DFS check (O(mn log 10^6)), or Union-Find edges sorted by diff.</li><li>Dry run: (0,0) effort 0 -> (1,0) effort 2, (0,1) effort 1 ... bottom path effort 2 vazhiya reach; (1,1)=8 vazhiya pona 6, so avoid.</li></ol>",
    code: `int minimumEffortPath(int[][] heights) {
    int m = heights.length, n = heights[0].length;
    int[][] effort = new int[m][n];
    for (int[] row : effort) Arrays.fill(row, Integer.MAX_VALUE);
    effort[0][0] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, 0, 0});
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!pq.isEmpty()) {
        int[] top = pq.poll();
        int e = top[0], r = top[1], c = top[2];
        if (r == m - 1 && c == n - 1) return e;
        if (e > effort[r][c]) continue;
        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue;
            int ne = Math.max(e, Math.abs(heights[nr][nc] - heights[r][c]));   // sum illa, max
            if (ne < effort[nr][nc]) { effort[nr][nc] = ne; pq.offer(new int[]{ne, nr, nc}); }
        }
    }
    return 0;
}`,
    time: "O(mn log(mn))", space: "O(mn)",
  },
  {
    no: 28, title: "Cheapest Flights Within K Stops", source: "LeetCode 787", difficulty: "Medium", pattern: "Bellman-Ford with K rounds", scenario: "Edges count limit irukkura shortest path", mustDo: true, companies: "Amazon, Google, Airbnb, Uber",
    question: "<p><code>n</code> cities, <code>flights[i] = [from, to, price]</code>. <code>src</code>-la irundhu <code>dst</code>-ku <b>atmost k stops</b> (so atmost k+1 flights) use panni cheapest price enna? Illana -1.</p>",
    example: "Input: n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1\nOutput: 700\nWhy: 0 -> 1 -> 3 = 700. 0 -> 1 -> 2 -> 3 = 400 aana 2 stops, allowed illa",
    approach: "<ol><li>Plain Dijkstra fail aagum: cheap-aana aana stops adhigamaana path munnaadi pop aagi node-a 'finalise' pannidum, k constraint-a ignore pannum.</li><li><b>Bellman-Ford with k+1 rounds</b>: round i mudinjaa <code>dist</code> = atmost i edges use panni minimum cost.</li><li>Important trick: ovvoru round-um <b>previous round copy</b> (<code>tmp = dist.clone()</code>) la irundhu relax pannanum. Same array-la update panna, oru round-la rendu edges chain aagidum (stop count thappaagum).</li><li>Dry run k=1 (2 rounds): Round1 from {0:0}: dist[1]=100. Round2 from {0:0,1:100}: dist[2]=200, dist[3]=700. Answer 700 (400 path-ku 3 rounds venum).</li></ol>",
    code: `int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    int INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[src] = 0;
    for (int round = 0; round <= k; round++) {      // k stops = k+1 edges
        int[] tmp = dist.clone();                     // previous round copy
        for (int[] f : flights) {
            if (dist[f[0]] == INF) continue;
            if (dist[f[0]] + f[2] < tmp[f[1]]) tmp[f[1]] = dist[f[0]] + f[2];
        }
        dist = tmp;
    }
    return dist[dst] == INF ? -1 : dist[dst];
}`,
    time: "O(k * E)", space: "O(n)",
    followUp: "BFS level-wise (stops = level) with dist pruning, or Dijkstra with state (node, stops) kooda sollalaam.",
  },
  {
    no: 29, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", source: "LeetCode 1334", difficulty: "Medium", pattern: "Floyd-Warshall (all pairs)", scenario: "Ella pairs distance venum, n chinna (≤ 100)", companies: "Amazon, Google",
    question: "<p><code>n</code> cities, undirected weighted <code>edges[i] = [u, v, w]</code>, <code>distanceThreshold</code> kudupaanga. Ovvoru city-kum threshold-kulla reach aagura cities count. Count minimum-a irukkura city return pannu; tie-na <b>periya number</b> city.</p>",
    example: "Input: n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4\nOutput: 3\nWhy: city 0 -> {1,2}, city 3 -> {1,2}, rendum 2; tie-la periya number 3",
    approach: "<ol><li>Ovvoru city-kum ella city-oda distance venum -> all-pairs. n ≤ 100 so <b>Floyd-Warshall</b> O(n^3) = 10^6, perfect.</li><li><code>dist[i][j] = min(dist[i][j], dist[i][via] + dist[via][j])</code>, <code>via</code> outer loop-la irukkanum (idhu dhaan DP order: 'via 0..k nodes mattum use pannalaam').</li><li>Apram ovvoru i-kum <code>dist[i][j] &lt;= threshold</code> count. <code>count &lt;= best</code>-na update (equal-um update pannradhaala tie-la periya index win).</li><li>Overflow: INF-a <code>1e9</code> vachu add pannalaam, Integer.MAX_VALUE add panna overflow.</li><li>Alternative: n thadava Dijkstra -> O(n * E log n), sparse graph-ku better.</li></ol>",
    code: `int findTheCity(int n, int[][] edges, int distanceThreshold) {
    int INF = 1_000_000_000;
    int[][] dist = new int[n][n];
    for (int i = 0; i < n; i++) { Arrays.fill(dist[i], INF); dist[i][i] = 0; }
    for (int[] e : edges) { dist[e[0]][e[1]] = e[2]; dist[e[1]][e[0]] = e[2]; }
    for (int via = 0; via < n; via++)               // via outer loop-la
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i][via] + dist[via][j] < dist[i][j]) dist[i][j] = dist[i][via] + dist[via][j];
    int best = Integer.MAX_VALUE, ans = -1;
    for (int i = 0; i < n; i++) {
        int count = 0;
        for (int j = 0; j < n; j++) if (i != j && dist[i][j] <= distanceThreshold) count++;
        if (count <= best) { best = count; ans = i; }   // tie -> periya index
    }
    return ans;
}`,
    time: "O(n^3)", space: "O(n^2)",
  },
  {
    no: 30, title: "Min Cost to Connect All Points", source: "LeetCode 1584", difficulty: "Medium", pattern: "MST (Prim's on dense graph)", scenario: "Complete graph-la minimum spanning tree", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>2D <code>points</code> kudupaanga. Rendu points connect panna cost = Manhattan distance <code>|x1-x2| + |y1-y2|</code>. Ellaa points-um connected aaga minimum total cost enna?</p>",
    example: "Input: points = [[0,0],[2,2],[3,10],[5,2],[7,0]]\nOutput: 20",
    approach: "<ol><li>'Ellaarum connected, minimum total cost, cycle thevai illa' = <b>Minimum Spanning Tree</b>. Oru town-la ellaa veedum minimum wire-la connect pannra maadhiri.</li><li>Ovvoru pair-um edge -> n^2 edges (dense graph). Kruskal-ku n^2 edges sort pannanum O(n^2 log n).</li><li>Dense-ku <b>Prim's array version</b> O(n^2), heap kooda venaam: <code>minDist[v]</code> = tree-la irundhu v-ku cheapest edge. Ovvoru step-um tree-la illaadha minimum minDist node-a eduthu add, apram matha nodes-oda minDist update.</li><li>Dry run: start 0, minDist {1:4, 2:13, 3:7, 4:7}. Pick 1 (+4), update 2 -> 9, 3 -> 3. Pick 3 (+3), update 4 -> 4. Pick 4 (+4). Pick 2 (+9). Total 20.</li></ol>",
    code: `int minCostConnectPoints(int[][] points) {
    int n = points.length;
    int[] minDist = new int[n];
    Arrays.fill(minDist, Integer.MAX_VALUE);
    boolean[] inTree = new boolean[n];
    minDist[0] = 0;
    int total = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int v = 0; v < n; v++)                       // tree-la illaadha cheapest node
            if (!inTree[v] && (u == -1 || minDist[v] < minDist[u])) u = v;
        inTree[u] = true;
        total += minDist[u];
        for (int v = 0; v < n; v++) {
            if (inTree[v]) continue;
            int d = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
            if (d < minDist[v]) minDist[v] = d;
        }
    }
    return total;
}`,
    time: "O(n^2)", space: "O(n)",
    followUp: "Sparse graph-na Kruskal (sort edges + Union-Find) O(E log E). Rendum explain panna theriyanum.",
  },
  {
    no: 31, title: "Evaluate Division", source: "LeetCode 399", difficulty: "Medium", pattern: "weighted graph DFS (ratio product)", scenario: "Edges-la ratio, path product = answer", companies: "Google, Amazon, Uber, Facebook",
    question: "<p><code>equations[i] = [A, B]</code>, <code>values[i] = A / B</code>. <code>queries[j] = [C, D]</code>-ku C / D compute pannu. Theriyaadha variable or path illana -1.0.</p>",
    example: "Input: equations = [[a,b],[b,c]], values = [2.0,3.0], queries = [[a,c],[b,a],[a,e],[a,a]]\nOutput: [6.0, 0.5, -1.0, 1.0]\nWhy: a/c = a/b * b/c = 2 * 3",
    approach: "<ol><li>Currency exchange maadhiri: rupee -> dollar -> euro rate multiply panna rupee -> euro rate.</li><li>Graph: A -> B weight v, B -> A weight 1/v.</li><li>Query (C, D): C or D graph-la illana -1. Illana C-la irundhu DFS, path-la weights multiply; D reach aana product return.</li><li>C == D (graph-la irukkura) -> 1.0. 'a/a' work aagum, aana 'x/x' (x unknown) -1.</li><li>Dry run a/c: a -> b (2.0) -> c (2.0 * 3.0 = 6.0).</li></ol>",
    code: `Map<String, Map<String, Double>> graph = new HashMap<>();
double[] calcEquation(List<List<String>> equations, double[] values, List<List<String>> queries) {
    for (int i = 0; i < values.length; i++) {
        String a = equations.get(i).get(0), b = equations.get(i).get(1);
        graph.computeIfAbsent(a, x -> new HashMap<>()).put(b, values[i]);
        graph.computeIfAbsent(b, x -> new HashMap<>()).put(a, 1.0 / values[i]);  // reverse edge
    }
    double[] res = new double[queries.size()];
    for (int i = 0; i < res.length; i++) {
        String c = queries.get(i).get(0), d = queries.get(i).get(1);
        if (!graph.containsKey(c) || !graph.containsKey(d)) res[i] = -1.0;
        else res[i] = dfs(c, d, 1.0, new HashSet<>());
    }
    return res;
}
double dfs(String cur, String target, double product, Set<String> seen) {
    if (cur.equals(target)) return product;
    seen.add(cur);
    for (Map.Entry<String, Double> e : graph.get(cur).entrySet()) {
        if (seen.contains(e.getKey())) continue;
        double r = dfs(e.getKey(), target, product * e.getValue(), seen);
        if (r != -1.0) return r;
    }
    return -1.0;
}`,
    time: "O(Q * (V + E))", space: "O(V + E)",
    followUp: "Queries romba-na weighted Union-Find (ovvoru node-kum root-oda ratio store) -> almost O(1) per query.",
  },
  {
    no: 32, title: "Reorder Routes to Make All Paths Lead to the City Zero", source: "LeetCode 1466", difficulty: "Medium", pattern: "DFS with edge direction flag", scenario: "Tree-la directed edges-a reverse panna minimum count", companies: "Amazon, Google",
    question: "<p><code>n</code> cities, <code>n-1</code> one-way roads (underlying tree). <code>connections[i] = [a, b]</code> na a -> b. Ellaa city-um city 0-ku poga mudiyanum. Minimum evvalavu roads reverse pannanum?</p>",
    example: "Input: n = 6, connections = [[0,1],[1,3],[2,3],[4,0],[4,5]]\nOutput: 3\nWhy: 0->1, 1->3, 4->5 reverse pannanum",
    approach: "<ol><li>Undirected-a graph build pannu, aana ovvoru edge-kum oru flag: original direction-a irundha cost 1, reverse direction-na cost 0.</li><li>0-la irundhu DFS/BFS. 0-la irundhu veliya pogura direction-la original edge irundha (<code>a -&gt; b</code>, naama a-la irundhu b-ku pogrom), adhu 0-ku thirumba varaadhu -> reverse venum, count++.</li><li>Encode trick: a -> b-ku <code>adj[a].add(+b)</code>, <code>adj[b].add(-a)</code>. Positive neighbour = reverse pannanum. (Node 0 neighbour-a varaadhu because 0 dhaan root, start-la visited.)</li><li>Dry run: 0 -> +1 (count 1), -4 (ok). 1 -> +3 (count 2). 3 -> -2 ok. 4 -> +5 (count 3). Answer 3.</li></ol>",
    code: `int minReorder(int n, int[][] connections) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] c : connections) {
        adj.get(c[0]).add(c[1]);     // original direction -> cost 1
        adj.get(c[1]).add(-c[0]);    // reverse direction -> cost 0
    }
    boolean[] seen = new boolean[n];
    Deque<Integer> q = new ArrayDeque<>();
    q.offer(0);
    seen[0] = true;
    int count = 0;
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int x : adj.get(u)) {
            int v = Math.abs(x);
            if (seen[v]) continue;
            seen[v] = true;
            if (x > 0) count++;      // 0-ku ethira pogudhu, flip pannu
            q.offer(v);
        }
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 33, title: "Word Ladder", source: "LeetCode 127", difficulty: "Hard", pattern: "BFS on implicit graph (word = node)", scenario: "Nodes-a naame generate pannra shortest path", mustDo: true, companies: "Amazon, Google, Facebook, Microsoft",
    question: "<p><code>beginWord</code>, <code>endWord</code>, <code>wordList</code> kudupaanga. Ovvoru step-la oru letter mattum maathalaam, pudhu word wordList-la irukkanum. beginWord-la irundhu endWord-ku shortest sequence-la evvalavu words (begin and end serthu)? Mudiyalana 0.</p>",
    example: "Input: beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]\nOutput: 5\nWhy: hit -> hot -> dot -> dog -> cog",
    approach: "<ol><li>Ovvoru word oru node; oru letter difference = edge. Shortest transformation = unweighted shortest path = <b>BFS</b>.</li><li>Brute edge building: ovvoru pair compare -> O(N^2 * L). Better: current word-la ovvoru position-layum 'a'..'z' try panni set-la irukkaa paaru -> O(N * L * 26).</li><li>Set-la irundhu word-a queue-ku podumbodhe <b>remove</b> pannidu (visited maadhiri), thirumba varaadhu.</li><li>Edge case: endWord wordList-la illana udane 0.</li><li>Dry run: level1 {hit} -> level2 {hot} -> level3 {dot, lot} -> level4 {dog, log} -> level5 {cog} = end -> 5.</li></ol>",
    code: `int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> words = new HashSet<>(wordList);
    if (!words.contains(endWord)) return 0;
    Deque<String> q = new ArrayDeque<>();
    q.offer(beginWord);
    words.remove(beginWord);
    int level = 1;
    while (!q.isEmpty()) {
        for (int size = q.size(); size > 0; size--) {
            String w = q.poll();
            if (w.equals(endWord)) return level;
            char[] arr = w.toCharArray();
            for (int i = 0; i < arr.length; i++) {
                char orig = arr[i];
                for (char ch = 'a'; ch <= 'z'; ch++) {
                    arr[i] = ch;
                    String next = new String(arr);
                    if (words.remove(next)) q.offer(next);   // remove = visited mark
                }
                arr[i] = orig;
            }
        }
        level++;
    }
    return 0;
}`,
    time: "O(N * L^2 * 26)", space: "O(N * L)",
    followUp: "Bidirectional BFS (rendu pakkam irundhu, chinna frontier-a expand) search space-a romba kuraikkum. All shortest paths venum-na Word Ladder II.",
  },
  {
    no: 34, title: "Swim in Rising Water", source: "LeetCode 778", difficulty: "Hard", pattern: "Dijkstra minimax on grid", scenario: "Path-la maximum value-a minimize", companies: "Google, Amazon",
    question: "<p><code>n x n</code> grid, <code>grid[i][j]</code> = elevation (0..n^2-1, distinct). Time t-la water level t. Elevation ≤ t irukkura adjacent cells-ku swim pannalaam (instant). (0,0)-la irundhu (n-1,n-1) reach aaga minimum time?</p>",
    example: "Input: grid = [[0,2],[1,3]]\nOutput: 3\nWhy: (1,1) = 3, adhu varaikkum wait pannanum",
    approach: "<ol><li>Path-oda cost = path-la irukkura <b>maximum elevation</b>. Adha minimize pannanum (Path With Minimum Effort maadhiri, inga cell value).</li><li>Dijkstra: heap-la (time, r, c). <code>newTime = max(time, grid[nr][nc])</code>. Lowest time cell-a mudhal-la expand pannrom, so target first pop = answer.</li><li>Visited array podhum: max monotonic, first pop dhaan best.</li><li>Alternatives: binary search on t + BFS (O(n^2 log n)), or Union-Find: cells-a elevation order-la add panni (0,0) and end connect aagura t.</li><li>Dry run: pop (0,0,t0) -> push (2 at (0,1)), (1 at (1,0)). Pop t1 (1,0) -> push (1,1) with max(1,3)=3. Pop t2 (0,1) -> (1,1) already pushed. Pop t3 end -> 3.</li></ol>",
    code: `int swimInWater(int[][] grid) {
    int n = grid.length;
    boolean[][] seen = new boolean[n][n];
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{grid[0][0], 0, 0});
    seen[0][0] = true;
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!pq.isEmpty()) {
        int[] top = pq.poll();
        int t = top[0], r = top[1], c = top[2];
        if (r == n - 1 && c == n - 1) return t;
        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;
            seen[nr][nc] = true;
            pq.offer(new int[]{Math.max(t, grid[nr][nc]), nr, nc});   // path-la max
        }
    }
    return -1;
}`,
    time: "O(n^2 log n)", space: "O(n^2)",
  },
  {
    no: 35, title: "Critical Connections in a Network", source: "LeetCode 1192", difficulty: "Hard", pattern: "Tarjan bridges (disc / low)", scenario: "Remove panna graph udaiyura edges (bridges)", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p><code>n</code> servers, undirected <code>connections</code>. Oru connection-a remove panna sila servers reach aagaadhu-na adhu <b>critical connection</b> (bridge). Ellaa bridges-um return pannu.</p>",
    example: "Input: n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]\nOutput: [[1,3]]\nWhy: 0-1-2 cycle-la irukkura edge poanaalum vera vazhi irukku; 1-3 poana 3 thaniya",
    approach: "<ol><li>Brute: ovvoru edge-a remove panni connectivity check -> O(E * (V+E)), 10^5-ku TLE.</li><li><b>Tarjan</b>: DFS-la ovvoru node-kum <code>disc[u]</code> (discovery time), <code>low[u]</code> = u-oda subtree-la irundhu back edge vazhiya reach aagura minimum disc.</li><li>Tree edge u -> v: v-a DFS panni <code>low[u] = min(low[u], low[v])</code>. <b><code>low[v] &gt; disc[u]</code></b>-na v subtree u-ku mela poga vera vazhi illa -> (u, v) bridge.</li><li>Back edge u -> v (already visited, parent illa): <code>low[u] = min(low[u], disc[v])</code>.</li><li>Dry run: disc 0:0, 1:1, 2:2. 2 -> 0 back edge, low[2]=0, low[1]=0. 1 -> 3: disc 3, low[3]=3 &gt; disc[1]=1 -> bridge [1,3]. Edges in cycle low 0, not bridges.</li></ol>",
    code: `List<List<Integer>> adj = new ArrayList<>();
int[] disc, low;
int timer = 0;
List<List<Integer>> bridges = new ArrayList<>();
List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections) {
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (List<Integer> c : connections) { adj.get(c.get(0)).add(c.get(1)); adj.get(c.get(1)).add(c.get(0)); }
    disc = new int[n]; low = new int[n];
    Arrays.fill(disc, -1);
    for (int i = 0; i < n; i++) if (disc[i] == -1) dfs(i, -1);
    return bridges;
}
void dfs(int u, int parent) {
    disc[u] = low[u] = timer++;
    for (int v : adj.get(u)) {
        if (v == parent) continue;                 // vandha edge-a thirumba use pannaadhe
        if (disc[v] == -1) {
            dfs(v, u);
            low[u] = Math.min(low[u], low[v]);
            if (low[v] > disc[u]) bridges.add(Arrays.asList(u, v));   // vera vazhi illa
        } else {
            low[u] = Math.min(low[u], disc[v]);    // back edge
        }
    }
}`,
    time: "O(V + E)", space: "O(V + E)",
    followUp: "Articulation points-ku condition <code>low[v] &gt;= disc[u]</code> (root-ku 2+ children). n 10^5-na recursion depth problem, iterative DFS pathi pesalaam.",
  },
  {
    no: 36, title: "Bus Routes", source: "LeetCode 815", difficulty: "Hard", pattern: "BFS on routes (nodes = buses)", scenario: "Correct-aana node choose pannradhu dhaan trick", companies: "Google, Amazon, Uber",
    question: "<p><code>routes[i]</code> = bus i loop-a poga stops list. <code>source</code> stop-la irundhu <code>target</code> stop-ku minimum evvalavu buses edukkanum? Mudiyalana -1.</p>",
    example: "Input: routes = [[1,2,7],[3,6,7]], source = 1, target = 6\nOutput: 2\nWhy: bus 0-la 7 varaikkum, apram bus 1-la 6",
    approach: "<ol><li>Count pannradhu <b>buses</b>, stops illa. So stops-a node-a vacha edges explode aagum (oru route-la k stops -> k^2 edges).</li><li>Map <code>stop -&gt; list of buses</code> build pannu. BFS level = buses count. Source stop-la irukkura ellaa buses level 1.</li><li>Oru bus-a pop panna adhoda ellaa stops-um paaru; target irundha return level. Illana andha stops-la irukkura unvisited buses next level.</li><li>Bus visited and stop visited rendum mark pannu, illana same route-a thirumba scan pannum (TLE).</li><li>Edge case: source == target -> 0.</li><li>Dry run: stop 1 -> bus 0 (level 1). Bus 0 stops {1,2,7}; 7 -> bus 1 (level 2). Bus 1 stops has 6 -> 2.</li></ol>",
    code: `int numBusesToDestination(int[][] routes, int source, int target) {
    if (source == target) return 0;
    Map<Integer, List<Integer>> stopToBus = new HashMap<>();
    for (int b = 0; b < routes.length; b++)
        for (int s : routes[b]) stopToBus.computeIfAbsent(s, k -> new ArrayList<>()).add(b);
    if (!stopToBus.containsKey(source)) return -1;
    boolean[] busSeen = new boolean[routes.length];
    Set<Integer> stopSeen = new HashSet<>();
    Deque<Integer> q = new ArrayDeque<>();
    for (int b : stopToBus.get(source)) { busSeen[b] = true; q.offer(b); }
    stopSeen.add(source);
    int buses = 1;
    while (!q.isEmpty()) {
        for (int size = q.size(); size > 0; size--) {
            int bus = q.poll();
            for (int s : routes[bus]) {
                if (s == target) return buses;
                if (!stopSeen.add(s)) continue;           // already scan pannina stop
                for (int nb : stopToBus.get(s))
                    if (!busSeen[nb]) { busSeen[nb] = true; q.offer(nb); }
            }
        }
        buses++;                                          // innoru bus maaranum
    }
    return -1;
}`,
    time: "O(sum of route lengths)", space: "O(sum of route lengths)",
  },
  {
    no: 37, title: "Reconstruct Itinerary", source: "LeetCode 332", difficulty: "Hard", pattern: "Eulerian path (Hierholzer)", scenario: "Ellaa edges-um exactly once use pannanum", companies: "Google, Facebook, Uber",
    question: "<p><code>tickets[i] = [from, to]</code>. Ellaa tickets-um exactly once use panni \"JFK\"-la start aagura itinerary return pannu. Pala valid answers irundha <b>lexicographically smallest</b>.</p>",
    example: "Input: tickets = [[\"JFK\",\"SFO\"],[\"JFK\",\"ATL\"],[\"SFO\",\"ATL\"],[\"ATL\",\"JFK\"],[\"ATL\",\"SFO\"]]\nOutput: [JFK, ATL, JFK, SFO, ATL, SFO]",
    approach: "<ol><li>Ellaa <b>edges</b>-um once = Eulerian path. Nodes illa, edges dhaan count.</li><li>Greedy 'smallest neighbour first' mattum podhaadhu: dead end-la maatikkalaam (JFK -> KUL dead end, JFK -> NRT -> JFK vazhiya poganum).</li><li><b>Hierholzer</b>: ovvoru airport-kum min-heap of destinations. DFS: heap-la irundhu poll panni (ticket use aagidichu) recursive pogu. Outgoing edges theerndha appram dhaan airport-a result <b>front</b>-la add (post-order). Dead end automatic-a kadaisi-la poidum.</li><li>Dry run: JFK -> ATL -> JFK -> SFO -> ATL -> SFO (stuck, add SFO) -> back ATL add ... reverse post-order = answer.</li></ol>",
    code: `Map<String, PriorityQueue<String>> graph = new HashMap<>();
LinkedList<String> route = new LinkedList<>();
List<String> findItinerary(List<List<String>> tickets) {
    for (List<String> t : tickets)
        graph.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));
    visit("JFK");
    return route;
}
void visit(String airport) {
    PriorityQueue<String> next = graph.get(airport);
    while (next != null && !next.isEmpty()) visit(next.poll());   // ticket use pannu
    route.addFirst(airport);                                       // post-order, front-la
}`,
    time: "O(E log E)", space: "O(E)",
  },
  {
    no: 38, title: "Making A Large Island", source: "LeetCode 827", difficulty: "Hard", pattern: "component labelling + size map", scenario: "Oru cell flip panna component merge", companies: "Google, Amazon, Facebook",
    question: "<p><code>n x n</code> binary grid. Atmost oru 0-a 1-a maathalaam. Apram largest island (4-direction connected 1s) size enna?</p>",
    example: "Input: grid = [[1,0],[0,1]]\nOutput: 3\nWhy: (0,1)-a flip panna 3 cells connect aagum",
    approach: "<ol><li>Brute: ovvoru 0-a flip panni full DFS -> O(n^4).</li><li>Optimal 2 pass: Pass 1-la ovvoru island-kum unique id (2, 3, 4...) kuduthu grid-la write pannu, <code>size[id]</code> store.</li><li>Pass 2: ovvoru 0 cell-kum 4 neighbours-oda distinct island ids (Set, illana same island rendu thadava count aagum) eduthu <code>1 + sum sizes</code>.</li><li>Edge case: 0 illave illa (full 1s) -> answer n*n. Adhanala answer-a max island size-la initialise pannu.</li><li>Dry run: island 2 = {(0,0)} size 1, island 3 = {(1,1)} size 1. Cell (0,1): neighbours ids {2,3} -> 1+1+1 = 3.</li></ol>",
    code: `int n;
int largestIsland(int[][] grid) {
    n = grid.length;
    Map<Integer, Integer> size = new HashMap<>();
    int id = 2, best = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++)
            if (grid[r][c] == 1) {
                int s = paint(grid, r, c, id);
                size.put(id++, s);
                best = Math.max(best, s);          // flip illaama kooda answer
            }
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) {
            if (grid[r][c] != 0) continue;
            Set<Integer> ids = new HashSet<>();
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < n && nc < n && grid[nr][nc] > 1) ids.add(grid[nr][nc]);
            }
            int total = 1;
            for (int x : ids) total += size.get(x);  // distinct islands mattum
            best = Math.max(best, total);
        }
    return best;
}
int paint(int[][] grid, int r, int c, int id) {
    if (r < 0 || c < 0 || r >= n || c >= n || grid[r][c] != 1) return 0;
    grid[r][c] = id;
    return 1 + paint(grid, r + 1, c, id) + paint(grid, r - 1, c, id) + paint(grid, r, c + 1, id) + paint(grid, r, c - 1, id);
}`,
    time: "O(n^2)", space: "O(n^2)",
  },
  {
    no: 39, title: "Minimum Cost to Make at Least One Valid Path in a Grid", source: "LeetCode 1368", difficulty: "Hard", pattern: "0-1 BFS (deque)", scenario: "Edge weights 0 or 1 mattum", companies: "Google, Amazon",
    question: "<p><code>m x n</code> grid, ovvoru cell-la oru sign: 1 right, 2 left, 3 down, 4 up. Sign follow panna free. Oru cell-oda sign-a maatha cost 1 (oru thadava). (0,0)-la irundhu (m-1,n-1) reach aaga minimum cost?</p>",
    example: "Input: grid = [[1,1,1,1],[2,2,2,2],[1,1,1,1],[2,2,2,2]]\nOutput: 3",
    approach: "<ol><li>Ovvoru cell-la irundhu 4 edges: sign direction-la weight 0, matha 3 direction weight 1.</li><li>Dijkstra work aagum, aana weights 0/1 mattum-na <b>0-1 BFS</b> faster: Deque use pannu. Weight 0 edge -> <code>offerFirst</code>, weight 1 -> <code>offerLast</code>. Deque eppovum distance order-la irukkum, O(V + E).</li><li>Stale entries skip pannradhukku dist array check.</li><li>Dry run (example): row 0 free-a right poyi (0,3), down ponaa cost 1; row 1 left-a free; ippadi ovvoru row maarum podhu 1 cost -> total 3.</li></ol>",
    code: `int minCost(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};   // sign 1,2,3,4
    int[][] dist = new int[m][n];
    for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
    dist[0][0] = 0;
    Deque<int[]> dq = new ArrayDeque<>();
    dq.offerFirst(new int[]{0, 0});
    while (!dq.isEmpty()) {
        int[] cur = dq.pollFirst();
        int r = cur[0], c = cur[1];
        for (int k = 0; k < 4; k++) {
            int nr = r + dirs[k][0], nc = c + dirs[k][1];
            if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue;
            int w = (grid[r][c] == k + 1) ? 0 : 1;   // sign follow pannina free
            if (dist[r][c] + w < dist[nr][nc]) {
                dist[nr][nc] = dist[r][c] + w;
                if (w == 0) dq.offerFirst(new int[]{nr, nc});
                else dq.offerLast(new int[]{nr, nc});
            }
        }
    }
    return dist[m - 1][n - 1];
}`,
    time: "O(mn)", space: "O(mn)",
  },
  {
    no: 40, title: "Longest Increasing Path in a Matrix", source: "LeetCode 329", difficulty: "Hard", pattern: "DFS + memo on DAG (or topo sort)", scenario: "Grid-la implicit DAG, longest path", mustDo: true, companies: "Google, Amazon, Facebook, Microsoft",
    question: "<p><code>m x n</code> integer matrix. 4 directions-la strictly increasing-a pogura longest path length enna?</p>",
    example: "Input: matrix = [[9,9,4],[6,6,8],[2,1,1]]\nOutput: 4\nWhy: 1 -> 2 -> 6 -> 9",
    approach: "<ol><li>Edge a -> b only if <code>b &gt; a</code>, so cycle vara mudiyaadhu -> idhu <b>DAG</b>. General graph-la longest path NP-hard, aana DAG-la easy.</li><li>Brute: ovvoru cell-la irundhu full DFS, memo illaama exponential.</li><li><code>memo[r][c]</code> = (r,c)-la start aagura longest path. DFS: 4 bigger neighbours-oda max + 1. Ovvoru cell oru thadava dhaan compute aagum. Visited array kooda venaam (increasing condition cycle-a thadukkudhu).</li><li>Dry run: cell 1 (2,1) -> 2 (2,0) -> 6 (1,0) -> 9 (0,0). memo[0][0]=1, memo[1][0]=2, memo[2][0]=3, memo[2][1]=4.</li></ol>",
    code: `int[][] memo;
int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
int longestIncreasingPath(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    memo = new int[m][n];
    int best = 0;
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) best = Math.max(best, dfs(matrix, r, c));
    return best;
}
int dfs(int[][] matrix, int r, int c) {
    if (memo[r][c] != 0) return memo[r][c];   // already compute pannitom
    int best = 1;
    for (int[] d : dirs) {
        int nr = r + d[0], nc = c + d[1];
        if (nr >= 0 && nc >= 0 && nr < matrix.length && nc < matrix[0].length && matrix[nr][nc] > matrix[r][c])
            best = Math.max(best, 1 + dfs(matrix, nr, nc));
    }
    return memo[r][c] = best;
}`,
    time: "O(mn)", space: "O(mn)",
    followUp: "Recursion illaama: outdegree 0 cells-la irundhu Kahn's topo sort (peel layers), layers count = answer.",
  },
]);
