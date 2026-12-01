import java.util.*;

public class GraphsTemplateTest {

    // ---------- Template: adjacency list + BFS + DFS ----------
    static List<List<Integer>> buildGraph(int n, int[][] edges, boolean directed) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            if (!directed) adj.get(e[1]).add(e[0]); // undirected-na rendu pakkamum
        }
        return adj;
    }

    static List<Integer> bfs(List<List<Integer>> adj, int src) {
        int n = adj.size();
        boolean[] visited = new boolean[n];
        List<Integer> order = new ArrayList<>();
        Deque<Integer> q = new ArrayDeque<>();
        q.offer(src);
        visited[src] = true; // push pannum podhe visited mark pannu
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : adj.get(u)) {
                if (!visited[v]) { visited[v] = true; q.offer(v); }
            }
        }
        return order;
    }

    static int[] bfsDist(List<List<Integer>> adj, int src) {
        int[] dist = new int[adj.size()];
        Arrays.fill(dist, -1);
        Deque<Integer> q = new ArrayDeque<>();
        dist[src] = 0; q.offer(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.offer(v); }
        }
        return dist;
    }

    static void dfs(List<List<Integer>> adj, int u, boolean[] visited, List<Integer> order) {
        visited[u] = true;
        order.add(u);
        for (int v : adj.get(u)) if (!visited[v]) dfs(adj, v, visited, order);
    }

    static List<Integer> dfsIterative(List<List<Integer>> adj, int src) {
        boolean[] visited = new boolean[adj.size()];
        List<Integer> order = new ArrayList<>();
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(src);
        while (!stack.isEmpty()) {
            int u = stack.pop();
            if (visited[u]) continue;
            visited[u] = true;
            order.add(u);
            List<Integer> nb = adj.get(u);
            for (int i = nb.size() - 1; i >= 0; i--) if (!visited[nb.get(i)]) stack.push(nb.get(i));
        }
        return order;
    }

    static int countComponents(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, false);
        boolean[] visited = new boolean[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (!visited[i]) { count++; dfs(adj, i, visited, new ArrayList<>()); }
        }
        return count;
    }

    // ---------- Grid flood fill ----------
    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    static int numIslands(char[][] grid) {
        if (grid.length == 0) return 0;
        int rows = grid.length, cols = grid[0].length, count = 0;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (grid[r][c] == '1') { count++; sink(grid, r, c); }
        return count;
    }

    static void sink(char[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') return;
        grid[r][c] = '0'; // visited mark
        for (int[] d : DIRS) sink(grid, r + d[0], c + d[1]);
    }

    // ---------- Multi-source BFS (rotting oranges) ----------
    static int orangesRotting(int[][] grid) {
        int rows = grid.length, cols = grid[0].length, fresh = 0, minutes = 0;
        Deque<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 2) q.offer(new int[]{r, c});
                else if (grid[r][c] == 1) fresh++;
            }
        while (!q.isEmpty() && fresh > 0) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                int[] cell = q.poll();
                for (int[] d : DIRS) {
                    int nr = cell[0] + d[0], nc = cell[1] + d[1];
                    if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] != 1) continue;
                    grid[nr][nc] = 2; fresh--;
                    q.offer(new int[]{nr, nc});
                }
            }
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }

    // ---------- Cycle detection ----------
    static boolean hasCycleUndirected(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, false);
        boolean[] visited = new boolean[n];
        for (int i = 0; i < n; i++)
            if (!visited[i] && dfsCycle(adj, i, -1, visited)) return true;
        return false;
    }

    static boolean dfsCycle(List<List<Integer>> adj, int u, int parent, boolean[] visited) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (!visited[v]) { if (dfsCycle(adj, v, u, visited)) return true; }
            else if (v != parent) return true; // visited + parent illa = cycle
        }
        return false;
    }

    static boolean hasCycleDirected(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, true);
        int[] color = new int[n]; // 0 white, 1 gray (stack-la), 2 black (done)
        for (int i = 0; i < n; i++) if (color[i] == 0 && dfsColor(adj, i, color)) return true;
        return false;
    }

    static boolean dfsColor(List<List<Integer>> adj, int u, int[] color) {
        color[u] = 1;
        for (int v : adj.get(u)) {
            if (color[v] == 1) return true; // back edge
            if (color[v] == 0 && dfsColor(adj, v, color)) return true;
        }
        color[u] = 2;
        return false;
    }

    // ---------- Topological sort ----------
    static int[] topoKahn(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, true);
        int[] indeg = new int[n];
        for (int[] e : edges) indeg[e[1]]++;
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
        int[] order = new int[n];
        int idx = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
        }
        return idx == n ? order : new int[0]; // idx < n na cycle irukku
    }

    static List<Integer> topoDfs(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, true);
        boolean[] visited = new boolean[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (!visited[i]) topoHelper(adj, i, visited, stack);
        return new ArrayList<>(stack); // stack top-la irundhu order
    }

    static void topoHelper(List<List<Integer>> adj, int u, boolean[] visited, Deque<Integer> stack) {
        visited[u] = true;
        for (int v : adj.get(u)) if (!visited[v]) topoHelper(adj, v, visited, stack);
        stack.push(u); // ellaa children mudinja apram dhaan push
    }

    // ---------- Bipartite ----------
    static boolean isBipartite(int[][] graph) {
        int n = graph.length;
        int[] color = new int[n];
        Arrays.fill(color, -1);
        for (int s = 0; s < n; s++) {
            if (color[s] != -1) continue;
            Deque<Integer> q = new ArrayDeque<>();
            q.offer(s); color[s] = 0;
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : graph[u]) {
                    if (color[v] == -1) { color[v] = 1 - color[u]; q.offer(v); }
                    else if (color[v] == color[u]) return false;
                }
            }
        }
        return true;
    }

    // ---------- Union-Find ----------
    static class DSU {
        int[] parent, rank;
        int components;
        DSU(int n) {
            parent = new int[n]; rank = new int[n]; components = n;
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        int find(int x) {
            if (parent[x] != x) parent[x] = find(parent[x]); // path compression
            return parent[x];
        }
        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false; // already same group = cycle edge
            if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            if (rank[ra] == rank[rb]) rank[ra]++;
            components--;
            return true;
        }
    }

    static int[] redundantConnection(int[][] edges) {
        DSU dsu = new DSU(edges.length + 1);
        for (int[] e : edges) if (!dsu.union(e[0], e[1])) return e;
        return new int[0];
    }

    // ---------- Dijkstra ----------
    static int[] dijkstra(int n, int[][] edges, int src) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[1], y[1]));
        pq.offer(new int[]{src, 0});
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            int u = top[0], d = top[1];
            if (d > dist[u]) continue; // pazhaya entry, skip
            for (int[] nb : adj.get(u)) {
                int v = nb[0], w = nb[1];
                if (d + w < dist[v]) { dist[v] = d + w; pq.offer(new int[]{v, dist[v]}); }
            }
        }
        return dist;
    }

    // ---------- 0-1 BFS ----------
    static int[] zeroOneBfs(int n, int[][] edges, int src) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        Deque<Integer> dq = new ArrayDeque<>();
        dq.offerFirst(src);
        while (!dq.isEmpty()) {
            int u = dq.pollFirst();
            for (int[] nb : adj.get(u)) {
                int v = nb[0], w = nb[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (w == 0) dq.offerFirst(v); else dq.offerLast(v); // 0 weight front-ku
                }
            }
        }
        return dist;
    }

    // ---------- Bellman-Ford ----------
    static int[] bellmanFord(int n, int[][] edges, int src) {
        int INF = Integer.MAX_VALUE;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        for (int i = 0; i < n - 1; i++) {
            for (int[] e : edges) {
                if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
            }
        }
        for (int[] e : edges) // n-th round-la innum kuraindha = negative cycle
            if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) return null;
        return dist;
    }

    // ---------- Floyd-Warshall ----------
    static int[][] floydWarshall(int n, int[][] edges) {
        int INF = 1_000_000_000;
        int[][] d = new int[n][n];
        for (int i = 0; i < n; i++) { Arrays.fill(d[i], INF); d[i][i] = 0; }
        for (int[] e : edges) d[e[0]][e[1]] = Math.min(d[e[0]][e[1]], e[2]);
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
        return d;
    }

    // ---------- MST: Kruskal + Prim ----------
    static int kruskal(int n, int[][] edges) {
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, (x, y) -> Integer.compare(x[2], y[2]));
        DSU dsu = new DSU(n);
        int cost = 0, used = 0;
        for (int[] e : sorted) {
            if (dsu.union(e[0], e[1])) { cost += e[2]; used++; }
            if (used == n - 1) break;
        }
        return used == n - 1 ? cost : -1;
    }

    static int prim(int n, int[][] edges) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) { adj.get(e[0]).add(new int[]{e[1], e[2]}); adj.get(e[1]).add(new int[]{e[0], e[2]}); }
        boolean[] inMst = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[1], y[1]));
        pq.offer(new int[]{0, 0});
        int cost = 0, taken = 0;
        while (!pq.isEmpty() && taken < n) {
            int[] top = pq.poll();
            int u = top[0];
            if (inMst[u]) continue;
            inMst[u] = true; cost += top[1]; taken++;
            for (int[] nb : adj.get(u)) if (!inMst[nb[0]]) pq.offer(new int[]{nb[0], nb[1]});
        }
        return taken == n ? cost : -1;
    }

    // ---------- BFS on states: Word Ladder ----------
    static int ladderLength(String begin, String end, List<String> wordList) {
        Set<String> dict = new HashSet<>(wordList);
        if (!dict.contains(end)) return 0;
        Deque<String> q = new ArrayDeque<>();
        q.offer(begin);
        dict.remove(begin);
        int steps = 1;
        while (!q.isEmpty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                String word = q.poll();
                if (word.equals(end)) return steps;
                char[] ch = word.toCharArray();
                for (int p = 0; p < ch.length; p++) {
                    char old = ch[p];
                    for (char c = 'a'; c <= 'z'; c++) {
                        ch[p] = c;
                        String next = new String(ch);
                        if (dict.remove(next)) q.offer(next); // remove = visited mark
                    }
                    ch[p] = old;
                }
            }
            steps++;
        }
        return 0;
    }

    // ---------- Good to know: Kosaraju SCC + Bridges ----------
    static int kosarajuCount(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, true);
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < n; i++) rev.add(new ArrayList<>());
        for (int[] e : edges) rev.get(e[1]).add(e[0]);
        boolean[] visited = new boolean[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (!visited[i]) topoHelper(adj, i, visited, stack);
        Arrays.fill(visited, false);
        int scc = 0;
        while (!stack.isEmpty()) {
            int u = stack.pop();
            if (!visited[u]) { scc++; dfs(rev, u, visited, new ArrayList<>()); }
        }
        return scc;
    }

    static int timer;
    static List<List<Integer>> bridges(int n, int[][] edges) {
        List<List<Integer>> adj = buildGraph(n, edges, false);
        int[] tin = new int[n], low = new int[n];
        Arrays.fill(tin, -1);
        List<List<Integer>> res = new ArrayList<>();
        timer = 0;
        for (int i = 0; i < n; i++) if (tin[i] == -1) bridgeDfs(adj, i, -1, tin, low, res);
        return res;
    }

    static void bridgeDfs(List<List<Integer>> adj, int u, int parent, int[] tin, int[] low, List<List<Integer>> res) {
        tin[u] = low[u] = timer++;
        for (int v : adj.get(u)) {
            if (v == parent) continue;
            if (tin[v] == -1) {
                bridgeDfs(adj, v, u, tin, low, res);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > tin[u]) res.add(Arrays.asList(u, v)); // v-ku back edge illa = bridge
            } else low[u] = Math.min(low[u], tin[v]);
        }
    }

    // ---------- checks ----------
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    static boolean validTopo(int n, int[][] edges, List<Integer> order) {
        if (order.size() != n) return false;
        int[] pos = new int[n];
        for (int i = 0; i < n; i++) pos[order.get(i)] = i;
        for (int[] e : edges) if (pos[e[0]] > pos[e[1]]) return false;
        return true;
    }

    public static void main(String[] args) {
        int[][] e1 = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {3, 5}};
        List<List<Integer>> g = buildGraph(6, e1, false);
        check(bfs(g, 0).equals(List.of(0, 1, 2, 3, 4, 5)), "BFS level order 0..5");
        List<Integer> rec = new ArrayList<>();
        dfs(g, 0, new boolean[6], rec);
        check(rec.equals(List.of(0, 1, 3, 5, 2, 4)), "DFS recursive order");
        check(dfsIterative(g, 0).equals(rec), "DFS iterative matches recursive");
        check(Arrays.equals(bfsDist(g, 0), new int[]{0, 1, 1, 2, 2, 3}), "BFS unweighted shortest dist");
        check(bfs(buildGraph(1, new int[0][], false), 0).equals(List.of(0)), "single node BFS");
        check(countComponents(5, new int[][]{{0, 1}, {3, 4}}) == 3, "components with isolated node = 3");
        check(countComponents(3, new int[0][]) == 3, "no edges -> n components");

        char[][] grid = {
            {'1', '1', '0', '0', '0'},
            {'1', '1', '0', '0', '0'},
            {'0', '0', '1', '0', '0'},
            {'0', '0', '0', '1', '1'}};
        check(numIslands(grid) == 3, "number of islands = 3");
        check(numIslands(new char[0][0]) == 0, "empty grid islands = 0");
        check(numIslands(new char[][]{{'0'}}) == 0, "all water = 0");

        check(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}) == 4, "rotting oranges = 4");
        check(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}) == -1, "unreachable orange = -1");
        check(orangesRotting(new int[][]{{0, 2}}) == 0, "no fresh = 0");

        check(hasCycleUndirected(3, new int[][]{{0, 1}, {1, 2}, {2, 0}}), "undirected triangle has cycle");
        check(!hasCycleUndirected(4, new int[][]{{0, 1}, {1, 2}, {2, 3}}), "undirected path no cycle");
        check(hasCycleDirected(3, new int[][]{{0, 1}, {1, 2}, {2, 0}}), "directed cycle");
        check(!hasCycleDirected(3, new int[][]{{0, 1}, {0, 2}, {1, 2}}), "directed DAG (diamond-ish) no cycle");

        int[][] dag = {{5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}};
        int[] kahn = topoKahn(6, dag);
        List<Integer> kl = new ArrayList<>();
        for (int x : kahn) kl.add(x);
        check(validTopo(6, dag, kl), "Kahn topo valid " + kl);
        List<Integer> dl = topoDfs(6, dag);
        check(validTopo(6, dag, dl), "DFS topo valid " + dl);
        check(topoKahn(2, new int[][]{{0, 1}, {1, 0}}).length == 0, "Kahn detects cycle -> empty");

        check(isBipartite(new int[][]{{1, 3}, {0, 2}, {1, 3}, {0, 2}}), "square is bipartite");
        check(!isBipartite(new int[][]{{1, 2, 3}, {0, 2}, {0, 1, 3}, {0, 2}}), "triangle not bipartite");

        DSU dsu = new DSU(5);
        dsu.union(0, 1); dsu.union(1, 2); dsu.union(3, 4);
        check(dsu.find(0) == dsu.find(2) && dsu.find(0) != dsu.find(3), "DSU groups");
        check(dsu.components == 2, "DSU components = 2");
        check(!dsu.union(0, 2), "DSU duplicate union returns false");
        check(Arrays.equals(redundantConnection(new int[][]{{1, 2}, {1, 3}, {2, 3}}), new int[]{2, 3}), "redundant connection [2,3]");

        int[][] w = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}};
        check(Arrays.equals(dijkstra(4, w, 0), new int[]{0, 3, 1, 4}), "Dijkstra dist");
        int[] unreach = dijkstra(3, new int[][]{{0, 1, 2}}, 0);
        check(unreach[2] == Integer.MAX_VALUE, "Dijkstra unreachable stays INF");
        check(Arrays.equals(zeroOneBfs(4, new int[][]{{0, 1, 1}, {0, 2, 0}, {2, 1, 0}, {1, 3, 1}}, 0), new int[]{0, 0, 0, 1}), "0-1 BFS");
        check(Arrays.equals(bellmanFord(4, new int[][]{{0, 1, 4}, {0, 2, 5}, {2, 1, -3}, {1, 3, 2}}, 0), new int[]{0, 2, 5, 4}), "Bellman-Ford with negative edge");
        check(bellmanFord(3, new int[][]{{0, 1, 1}, {1, 2, -2}, {2, 1, 1}}, 0) == null, "Bellman-Ford negative cycle -> null");
        int[][] fw = floydWarshall(4, w);
        check(fw[0][3] == 4 && fw[2][3] == 3 && fw[3][0] == 1_000_000_000, "Floyd-Warshall all pairs");

        int[][] mst = {{0, 1, 1}, {1, 2, 2}, {0, 2, 3}, {2, 3, 4}, {1, 3, 5}};
        check(kruskal(4, mst) == 7, "Kruskal MST = 7");
        check(prim(4, mst) == 7, "Prim MST = 7");
        check(kruskal(3, new int[][]{{0, 1, 1}}) == -1, "disconnected -> no MST");

        check(ladderLength("hit", "cog", List.of("hot", "dot", "dog", "lot", "log", "cog")) == 5, "word ladder = 5");
        check(ladderLength("hit", "cog", List.of("hot", "dot", "dog", "lot", "log")) == 0, "word ladder end missing = 0");

        check(kosarajuCount(5, new int[][]{{1, 0}, {0, 2}, {2, 1}, {0, 3}, {3, 4}}) == 3, "Kosaraju SCC = 3");
        List<List<Integer>> br = bridges(4, new int[][]{{0, 1}, {1, 2}, {2, 0}, {1, 3}});
        check(br.size() == 1 && br.get(0).equals(List.of(1, 3)), "bridge = [1,3]");
    }
}
