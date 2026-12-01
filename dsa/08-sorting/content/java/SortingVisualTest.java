import java.util.Arrays;

public class SortingVisualTest {
    static void mergeSort(int[] arr, int lo, int hi) {
        if (lo >= hi) return;              // 1 element: already sorted
        int mid = lo + (hi - lo) / 2;
        mergeSort(arr, lo, mid);           // left paadhi sort
        mergeSort(arr, mid + 1, hi);       // right paadhi sort
        merge(arr, lo, mid, hi);           // rendu sorted paadhi-a join
    }

    static void merge(int[] arr, int lo, int mid, int hi) {
        int[] tmp = new int[hi - lo + 1];
        int i = lo, j = mid + 1, k = 0;
        while (i <= mid && j <= hi) {
            if (arr[i] <= arr[j]) tmp[k++] = arr[i++]; // <= stable
            else tmp[k++] = arr[j++];
        }
        while (i <= mid) tmp[k++] = arr[i++];  // left meedhi
        while (j <= hi) tmp[k++] = arr[j++];   // right meedhi
        for (k = 0; k < tmp.length; k++) arr[lo + k] = tmp[k];
    }

    static int[] sort(int[] arr) { mergeSort(arr, 0, arr.length - 1); return arr; }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(Arrays.equals(sort(new int[]{38, 27, 43, 3, 9, 82}), new int[]{3, 9, 27, 38, 43, 82}), "scenario 1: random -> [3, 9, 27, 38, 43, 82]");
        check(Arrays.equals(sort(new int[]{1, 2, 3, 4, 5, 6}), new int[]{1, 2, 3, 4, 5, 6}), "scenario 2: already sorted -> same");
        check(Arrays.equals(sort(new int[]{5, 2, 5, 1, 2, 5}), new int[]{1, 2, 2, 5, 5, 5}), "scenario 3: duplicates -> [1, 2, 2, 5, 5, 5]");
        check(sort(new int[]{}).length == 0, "empty array");
        check(Arrays.equals(sort(new int[]{7}), new int[]{7}), "single element");
        check(Arrays.equals(sort(new int[]{-3, 0, -10, 4}), new int[]{-10, -3, 0, 4}), "negatives");
    }
}
