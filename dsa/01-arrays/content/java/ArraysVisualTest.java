public class ArraysVisualTest {
    // Kadane's algorithm: visual.js-la irukkra same logic
    static int[] best = new int[2];

    static int maxSubArray(int[] arr) {
        int curSum = 0;
        int maxSum = Integer.MIN_VALUE;
        int start = 0, bestL = 0, bestR = 0;
        for (int i = 0; i < arr.length; i++) {
            if (curSum < 0) {
                curSum = 0;      // negative baggage-a drop pannu
                start = i;       // pudhu subarray inga start
            }
            curSum += arr[i];
            if (curSum > maxSum) {
                maxSum = curSum; // pudhu best kidaichiduchu
                bestL = start; bestR = i;
            }
        }
        best[0] = bestL; best[1] = bestR;
        return maxSum;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) == 6 && best[0] == 3 && best[1] == 6,
              "scenario 1: mixed -> 6, arr[3..6]");
        check(maxSubArray(new int[]{-3, -1, -2, -4}) == -1 && best[0] == 1 && best[1] == 1,
              "scenario 2: all negative -> -1, arr[1..1]");
        check(maxSubArray(new int[]{2, 3, 1, 4}) == 10 && best[0] == 0 && best[1] == 3,
              "scenario 3: all positive -> 10, whole array");
        check(maxSubArray(new int[]{5}) == 5, "single element -> 5");
        check(maxSubArray(new int[]{}) == Integer.MIN_VALUE, "empty -> MIN_VALUE");
    }
}
