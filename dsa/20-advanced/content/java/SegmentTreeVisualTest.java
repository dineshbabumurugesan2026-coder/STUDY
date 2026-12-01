public class SegmentTreeVisualTest {
    static int[] tree; // size 4 * n, node 1 = root

    static void build(int[] arr, int node, int lo, int hi) {
        if (lo == hi) { tree[node] = arr[lo]; return; } // leaf
        int mid = (lo + hi) / 2;
        build(arr, 2 * node, lo, mid);                  // left child
        build(arr, 2 * node + 1, mid + 1, hi);          // right child
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    static int query(int node, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;            // outside: overlap illa
        if (l <= lo && hi <= r) return tree[node]; // full cover: direct answer
        int mid = (lo + hi) / 2;                   // partial overlap: split
        int leftSum = query(2 * node, lo, mid, l, r);
        int rightSum = query(2 * node + 1, mid + 1, hi, l, r);
        return leftSum + rightSum;
    }

    static int rangeSum(int[] arr, int l, int r) {
        tree = new int[4 * arr.length];
        build(arr, 1, 0, arr.length - 1);
        return query(1, 0, arr.length - 1, l, r);
    }

    static int brute(int[] arr, int l, int r) { int s = 0; for (int i = l; i <= r; i++) s += arr[i]; return s; }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        int[] a = {5, 8, 6, 3, 2, 7, 2, 6};
        check(rangeSum(a, 1, 6) == 28, "scenario 1: split query [1..6] -> 28");
        check(rangeSum(new int[]{2, 4, 1, 7, 3, 5}, 0, 5) == 22, "scenario 2: whole array [0..5] -> 22");
        check(rangeSum(a, 5, 5) == 7, "scenario 3: single element [5..5] -> 7");
        check(tree[1] == 39, "root holds full sum 39");
        for (int l = 0; l < a.length; l++)
            for (int r = l; r < a.length; r++)
                check(rangeSum(a, l, r) == brute(a, l, r), "all ranges match brute force [" + l + ".." + r + "]");
    }
}
