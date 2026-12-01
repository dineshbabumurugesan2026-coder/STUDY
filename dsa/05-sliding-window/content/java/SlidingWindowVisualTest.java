public class SlidingWindowVisualTest {
    static int longestSubarray(int[] arr, int k) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < arr.length; right++) {
            sum += arr[right];              // right-a expand pannu
            while (left <= right && sum > k) {
                sum -= arr[left];           // invalid, left-a shrink pannu
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(longestSubarray(new int[]{3, 1, 2, 7, 4, 2, 1, 1}, 8) == 4, "scenario 1: expand/shrink -> 4");
        check(longestSubarray(new int[]{2, 1, 9, 1, 1, 1, 2}, 5) == 4, "scenario 2: element > k -> 4");
        check(longestSubarray(new int[]{1, 2, 1, 1, 2}, 10) == 5, "scenario 3: full array fits -> 5");
        check(longestSubarray(new int[]{}, 3) == 0, "empty array -> 0");
        check(longestSubarray(new int[]{5}, 2) == 0, "single element > k -> 0");
    }
}
