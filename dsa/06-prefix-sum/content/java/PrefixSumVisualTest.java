import java.util.*;

public class PrefixSumVisualTest {
    static int[] rangeSums(int[] arr, int[][] queries) {
        int n = arr.length;
        int[] pre = new int[n + 1];          // pre[0] = 0, size n+1
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] + arr[i];    // running total
        }
        int[] ans = new int[queries.length];
        for (int q = 0; q < queries.length; q++) {
            int l = queries[q][0], r = queries[q][1];
            ans[q] = pre[r + 1] - pre[l];    // O(1) per query
        }
        return ans;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(Arrays.equals(rangeSums(new int[]{3, 1, 4, 1, 5, 9, 2}, new int[][]{{1, 3}, {2, 5}, {0, 6}}), new int[]{6, 19, 25}),
              "scenario 1: normal -> [6, 19, 25]");
        check(Arrays.equals(rangeSums(new int[]{2, -3, 1, 4, -4}, new int[][]{{0, 2}, {1, 4}, {3, 4}}), new int[]{0, -2, 0}),
              "scenario 2: negatives -> [0, -2, 0]");
        check(Arrays.equals(rangeSums(new int[]{5, 5, 5, 5}, new int[][]{{0, 0}, {3, 3}, {0, 3}}), new int[]{5, 5, 20}),
              "scenario 3: boundary -> [5, 5, 20]");
    }
}
