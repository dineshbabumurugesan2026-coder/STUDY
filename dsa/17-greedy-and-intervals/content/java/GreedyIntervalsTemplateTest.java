import java.util.*;

public class GreedyIntervalsTemplateTest {
    // Template: merge overlapping intervals (sort by start)
    static int[][] merge(int[][] intervals) {
        if (intervals.length == 0) return new int[0][];
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); // start vechu sort
        List<int[]> res = new ArrayList<>();
        int[] cur = intervals[0].clone();
        for (int i = 1; i < intervals.length; i++) {
            int[] next = intervals[i];
            if (next[0] <= cur[1]) {               // overlap (touching kooda merge)
                cur[1] = Math.max(cur[1], next[1]); // end-a extend pannu
            } else {
                res.add(cur);                       // gap irukku, close pannu
                cur = next.clone();
            }
        }
        res.add(cur);
        return res.toArray(new int[0][]);
    }

    // Activity selection: max non-overlapping intervals (sort by end)
    static int maxNonOverlapping(int[][] intervals) {
        if (intervals.length == 0) return 0;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1])); // end vechu sort
        int count = 1, lastEnd = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] >= lastEnd) {       // touching ok (LC 435 style)
                count++;
                lastEnd = intervals[i][1];
            }
        }
        return count;
    }

    // Non-overlapping Intervals: min removals = n - max kept
    static int eraseOverlapIntervals(int[][] intervals) {
        return intervals.length - maxNonOverlapping(intervals);
    }

    // Min arrows: touching balloons-a oru arrow burst pannum
    static int findMinArrowShots(int[][] points) {
        if (points.length == 0) return 0;
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 1;
        int arrowAt = points[0][1];
        for (int i = 1; i < points.length; i++) {
            if (points[i][0] > arrowAt) {           // strict: arrow-a thaandi start aagudhu
                arrows++;
                arrowAt = points[i][1];
            }
        }
        return arrows;
    }

    // Insert interval (input already sorted, non-overlapping)
    static int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = intervals.length;
        int start = newInterval[0], end = newInterval[1];
        while (i < n && intervals[i][1] < start) res.add(intervals[i++]);   // left side
        while (i < n && intervals[i][0] <= end) {                           // overlap merge
            start = Math.min(start, intervals[i][0]);
            end = Math.max(end, intervals[i][1]);
            i++;
        }
        res.add(new int[]{start, end});
        while (i < n) res.add(intervals[i++]);                              // right side
        return res.toArray(new int[0][]);
    }

    // Meeting rooms II: sort by start + min-heap of end times
    static int minMeetingRooms(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> ends = new PriorityQueue<>();
        for (int[] m : intervals) {
            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll(); // room free aachu, reuse
            ends.offer(m[1]);
        }
        return ends.size();
    }

    // Meeting rooms II: sweep line (starts and ends separately sorted)
    static int minRoomsSweep(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) { starts[i] = intervals[i][0]; ends[i] = intervals[i][1]; }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int rooms = 0, maxRooms = 0, e = 0;
        for (int s = 0; s < n; s++) {
            while (e < n && ends[e] <= starts[s]) { rooms--; e++; } // mudinja meeting room-a release
            rooms++;
            maxRooms = Math.max(maxRooms, rooms);
        }
        return maxRooms;
    }

    // Jump Game: farthest reach track pannu
    static boolean canJump(int[] nums) {
        int farthest = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > farthest) return false;          // indha index-ku vara mudiyaadhu
            farthest = Math.max(farthest, i + nums[i]);
        }
        return true;
    }

    // Jump Game II: BFS levels maadhiri
    static int jump(int[] nums) {
        int jumps = 0, curEnd = 0, farthest = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == curEnd) {                       // indha level mudinjiduchu, oru jump podu
                jumps++;
                curEnd = farthest;
            }
        }
        return jumps;
    }

    // Gas Station
    static int canCompleteCircuit(int[] gas, int[] cost) {
        int total = 0, tank = 0, start = 0;
        for (int i = 0; i < gas.length; i++) {
            int diff = gas[i] - cost[i];
            total += diff;
            tank += diff;
            if (tank < 0) {                          // start..i edhuvum start aaga mudiyaadhu
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }

    // Partition Labels: last occurrence greedy
    static List<Integer> partitionLabels(String s) {
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        List<Integer> res = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) {                          // indha part close pannalam
                res.add(end - start + 1);
                start = i + 1;
            }
        }
        return res;
    }

    // Assign Cookies: smallest cookie that satisfies smallest greed
    static int findContentChildren(int[] g, int[] s) {
        Arrays.sort(g);
        Arrays.sort(s);
        int child = 0;
        for (int cookie = 0; cookie < s.length && child < g.length; cookie++) {
            if (s[cookie] >= g[child]) child++;
        }
        return child;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // merge
        check(Arrays.deepEquals(merge(new int[][]{{1,3},{2,6},{8,10},{15,18}}), new int[][]{{1,6},{8,10},{15,18}}), "merge normal -> [[1,6],[8,10],[15,18]]");
        check(Arrays.deepEquals(merge(new int[][]{{1,4},{4,5}}), new int[][]{{1,5}}), "merge touching -> [[1,5]]");
        check(Arrays.deepEquals(merge(new int[][]{{1,10},{2,3},{4,5}}), new int[][]{{1,10}}), "merge nested -> [[1,10]]");
        check(Arrays.deepEquals(merge(new int[][]{{5,7},{1,2}}), new int[][]{{1,2},{5,7}}), "merge unsorted no overlap");
        check(merge(new int[][]{}).length == 0, "merge empty -> []");
        check(Arrays.deepEquals(merge(new int[][]{{2,2}}), new int[][]{{2,2}}), "merge single");
        check(Arrays.deepEquals(merge(new int[][]{{1,3},{1,3}}), new int[][]{{1,3}}), "merge duplicates");

        // activity selection / erase
        check(maxNonOverlapping(new int[][]{{1,2},{2,3},{3,4},{1,3}}) == 3, "activity selection -> 3");
        check(eraseOverlapIntervals(new int[][]{{1,2},{2,3},{3,4},{1,3}}) == 1, "non-overlapping erase -> 1");
        check(eraseOverlapIntervals(new int[][]{{1,2},{1,2},{1,2}}) == 2, "erase duplicates -> 2");
        check(eraseOverlapIntervals(new int[][]{}) == 0, "erase empty -> 0");
        check(eraseOverlapIntervals(new int[][]{{1,100},{11,22},{1,11},{2,12}}) == 2, "erase long interval -> 2");

        // arrows
        check(findMinArrowShots(new int[][]{{10,16},{2,8},{1,6},{7,12}}) == 2, "arrows -> 2");
        check(findMinArrowShots(new int[][]{{1,2},{2,3},{3,4},{4,5}}) == 2, "arrows touching -> 2");
        check(findMinArrowShots(new int[][]{{-2147483648,2147483647}}) == 1, "arrows overflow-safe -> 1");

        // insert
        check(Arrays.deepEquals(insert(new int[][]{{1,3},{6,9}}, new int[]{2,5}), new int[][]{{1,5},{6,9}}), "insert -> [[1,5],[6,9]]");
        check(Arrays.deepEquals(insert(new int[][]{{1,2},{3,5},{6,7},{8,10},{12,16}}, new int[]{4,8}), new int[][]{{1,2},{3,10},{12,16}}), "insert multi merge");
        check(Arrays.deepEquals(insert(new int[][]{}, new int[]{5,7}), new int[][]{{5,7}}), "insert into empty");

        // meeting rooms
        check(minMeetingRooms(new int[][]{{0,30},{5,10},{15,20}}) == 2, "rooms heap -> 2");
        check(minRoomsSweep(new int[][]{{0,30},{5,10},{15,20}}) == 2, "rooms sweep -> 2");
        check(minMeetingRooms(new int[][]{{1,5},{5,10}}) == 1, "rooms back-to-back -> 1");
        check(minRoomsSweep(new int[][]{{1,5},{5,10}}) == 1, "sweep back-to-back -> 1");
        check(minMeetingRooms(new int[][]{{1,4},{1,4},{1,4}}) == 3, "rooms duplicates -> 3");
        check(minRoomsSweep(new int[][]{}) == 0, "sweep empty -> 0");

        // jump game
        check(canJump(new int[]{2,3,1,1,4}), "canJump true");
        check(!canJump(new int[]{3,2,1,0,4}), "canJump stuck at 0 -> false");
        check(canJump(new int[]{0}), "canJump single -> true");
        check(jump(new int[]{2,3,1,1,4}) == 2, "jump II -> 2");
        check(jump(new int[]{0}) == 0, "jump II single -> 0");

        // gas station
        check(canCompleteCircuit(new int[]{1,2,3,4,5}, new int[]{3,4,5,1,2}) == 3, "gas station -> 3");
        check(canCompleteCircuit(new int[]{2,3,4}, new int[]{3,4,3}) == -1, "gas station impossible -> -1");

        // partition labels
        check(partitionLabels("ababcbacadefegdehijhklij").equals(List.of(9, 7, 8)), "partition labels -> [9,7,8]");
        check(partitionLabels("a").equals(List.of(1)), "partition single -> [1]");

        // cookies
        check(findContentChildren(new int[]{1,2,3}, new int[]{1,1}) == 1, "cookies -> 1");
        check(findContentChildren(new int[]{1,2}, new int[]{1,2,3}) == 2, "cookies -> 2");
        check(findContentChildren(new int[]{}, new int[]{1}) == 0, "cookies empty -> 0");
    }
}
