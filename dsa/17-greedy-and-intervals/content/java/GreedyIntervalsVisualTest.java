import java.util.*;

public class GreedyIntervalsVisualTest {
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    // visual.js-la irukkura same Merge Intervals logic
    static int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        int[] cur = intervals[0];
        res.add(cur);
        for (int i = 1; i < intervals.length; i++) {
            int[] next = intervals[i];
            if (next[0] <= cur[1]) {
                // overlap: cur-oda end-a extend pannu
                cur[1] = Math.max(cur[1], next[1]);
            } else {
                // gap irukku: pudhu interval start pannu
                cur = next;
                res.add(cur);
            }
        }
        return res.toArray(new int[res.size()][]);
    }

    public static void main(String[] args) {
        check(Arrays.deepEquals(merge(new int[][]{{8, 10}, {1, 3}, {2, 6}, {15, 18}, {5, 7}}),
                new int[][]{{1, 7}, {8, 10}, {15, 18}}), "overlap chain -> [1,7] [8,10] [15,18]");
        check(Arrays.deepEquals(merge(new int[][]{{6, 7}, {1, 2}, {3, 4}, {9, 12}}),
                new int[][]{{1, 2}, {3, 4}, {6, 7}, {9, 12}}), "no overlaps -> 4 intervals, sorted");
        check(Arrays.deepEquals(merge(new int[][]{{1, 10}, {2, 3}, {4, 8}, {10, 12}, {13, 14}}),
                new int[][]{{1, 12}, {13, 14}}), "swallow + touching -> [1,12] [13,14]");
        check(merge(new int[][]{}).length == 0, "empty input");
        check(Arrays.deepEquals(merge(new int[][]{{5, 5}}), new int[][]{{5, 5}}), "single interval");
    }
}
