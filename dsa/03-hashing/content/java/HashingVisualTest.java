import java.util.*;

public class HashingVisualTest {
    static int subarraySum(int[] arr, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1); // empty prefix: sum 0 oru thadava
        int sum = 0, count = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += arr[i]; // running prefix sum
            int need = sum - k; // indha prefix munnadi irundha subarray = k
            if (freq.containsKey(need)) {
                count += freq.get(need);
            }
            freq.put(sum, freq.getOrDefault(sum, 0) + 1);
        }
        return count;
    }

    // brute force O(n^2), cross-check pannradhukku
    static int brute(int[] arr, int k) {
        int c = 0;
        for (int i = 0; i < arr.length; i++) {
            int s = 0;
            for (int j = i; j < arr.length; j++) { s += arr[j]; if (s == k) c++; }
        }
        return c;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(subarraySum(new int[]{3, 4, 7, 2, -3, 1, 4, 2}, 7) == 4, "scenario 1: negatives, k=7 -> 4");
        check(subarraySum(new int[]{0, 0, 0}, 0) == 6, "scenario 2: all zeros, k=0 -> 6");
        check(subarraySum(new int[]{1, 2, 3, 4}, 100) == 0, "scenario 3: not found -> 0");
        check(subarraySum(new int[]{}, 0) == 0, "empty array -> 0");
        check(subarraySum(new int[]{5}, 5) == 1, "single element equal k -> 1");
        Random r = new Random(7);
        for (int t = 0; t < 200; t++) {
            int n = r.nextInt(12);
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = r.nextInt(7) - 3;
            int k = r.nextInt(7) - 3;
            if (subarraySum(a, k) != brute(a, k)) check(false, "random vs brute " + Arrays.toString(a) + " k=" + k);
        }
        check(true, "200 random arrays match brute force");
    }
}
