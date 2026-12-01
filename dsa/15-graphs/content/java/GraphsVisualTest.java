import java.util.*;

public class GraphsVisualTest {
    static int shortestPath(int n, int[][] edges, int src, int target) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);       // undirected: rendu side-um
        }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);             // -1 = innum visit pannala
        Deque<Integer> queue = new ArrayDeque<>();
        dist[src] = 0;
        queue.offer(src);
        while (!queue.isEmpty()) {
            int node = queue.poll();
            if (node == target) return dist[node];
            for (int nb : adj.get(node)) {
                if (dist[nb] == -1) {      // first time paakrom
                    dist[nb] = dist[node] + 1;
                    queue.offer(nb);
                }
            }
        }
        return -1;                         // target-ku path illa
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(shortestPath(6, new int[][]{{0,1},{0,2},{1,3},{2,4},{3,5},{4,5}}, 0, 5) == 3, "scenario 1: connected graph -> 3");
        check(shortestPath(5, new int[][]{{0,1},{1,2},{2,3},{3,4},{4,0}}, 0, 3) == 2, "scenario 2: cycle -> 2");
        check(shortestPath(6, new int[][]{{0,1},{1,2},{2,0},{2,3},{4,5}}, 0, 5) == -1, "scenario 3: disconnected -> -1");
        check(shortestPath(1, new int[][]{}, 0, 0) == 0, "src == target -> 0");
    }
}
