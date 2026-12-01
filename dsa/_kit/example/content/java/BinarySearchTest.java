public class BinarySearchTest {
    static int binarySearch(int[] arr, int target) {
        int lo = 0, hi = arr.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }

    static int firstIndex(int[] arr, int target) {
        int lo = 0, hi = arr.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] >= target) { if (arr[mid] == target) ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        return ans;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        check(binarySearch(arr, 23) == 5, "scenario 1: target in middle -> 5");
        check(binarySearch(arr, 40) == -1, "scenario 2: target missing -> -1");
        check(binarySearch(arr, 2) == 0, "scenario 3: first element -> 0");
        check(binarySearch(new int[]{}, 1) == -1, "empty array -> -1");
        check(firstIndex(new int[]{1, 2, 2, 2, 3}, 2) == 1, "first occurrence of duplicates -> 1");
    }
}
