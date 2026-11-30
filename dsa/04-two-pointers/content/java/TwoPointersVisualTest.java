import java.util.Arrays;

public class TwoPointersVisualTest {
    static int[] pairSum(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int sum = arr[left] + arr[right];
            if (sum == target) {
                return new int[]{left, right};
            } else if (sum < target) {
                left++;   // sum chinnadhu: periya value venum
            } else {
                right--;  // sum periyadhu: chinna value venum
            }
        }
        return new int[]{-1, -1};
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(Arrays.equals(pairSum(new int[]{1, 3, 4, 6, 8, 11, 15}, 10), new int[]{2, 3}), "scenario 1: pair found -> {2, 3}");
        check(Arrays.equals(pairSum(new int[]{2, 4, 7, 9, 12, 15}, 20), new int[]{-1, -1}), "scenario 2: no pair -> {-1, -1}");
        check(Arrays.equals(pairSum(new int[]{-5, -2, -2, 1, 3, 3, 6}, 6), new int[]{4, 5}), "scenario 3: negatives + duplicates -> {4, 5}");
        check(Arrays.equals(pairSum(new int[]{}, 5), new int[]{-1, -1}), "empty array -> {-1, -1}");
        check(Arrays.equals(pairSum(new int[]{5}, 10), new int[]{-1, -1}), "single element cannot pair with itself");
    }
}
