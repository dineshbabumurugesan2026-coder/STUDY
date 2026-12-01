import java.util.*;

public class SortingTemplateTest {
    // ===== Template: Merge sort =====
    static void mergeSort(int[] arr, int lo, int hi, int[] tmp) {
        if (lo >= hi) return;                 // 0 or 1 element = already sorted
        int mid = lo + (hi - lo) / 2;
        mergeSort(arr, lo, mid, tmp);         // left half sort pannu
        mergeSort(arr, mid + 1, hi, tmp);     // right half sort pannu
        merge(arr, lo, mid, hi, tmp);         // rendaiyum merge pannu
    }

    static void merge(int[] arr, int lo, int mid, int hi, int[] tmp) {
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (arr[i] <= arr[j]) tmp[k++] = arr[i++];   // <= dhaan stability tharudhu
            else tmp[k++] = arr[j++];
        }
        while (i <= mid) tmp[k++] = arr[i++];
        while (j <= hi) tmp[k++] = arr[j++];
        for (k = lo; k <= hi; k++) arr[k] = tmp[k];
    }

    static int[] sortArray(int[] arr) {
        int n = arr.length;
        mergeSort(arr, 0, n - 1, new int[n]);
        return arr;
    }

    // ===== Template: Quick sort (Lomuto + random pivot) =====
    static final Random RND = new Random(42);

    static void quickSort(int[] arr, int lo, int hi) {
        if (lo >= hi) return;
        int p = partition(arr, lo, hi);
        quickSort(arr, lo, p - 1);
        quickSort(arr, p + 1, hi);
    }

    static int partition(int[] arr, int lo, int hi) {
        int r = lo + RND.nextInt(hi - lo + 1);   // random pivot, sorted input-la O(n^2) avoid
        swap(arr, r, hi);
        int pivot = arr[hi], i = lo;             // i = next small element pogra idam
        for (int j = lo; j < hi; j++) {
            if (arr[j] < pivot) swap(arr, i++, j);
        }
        swap(arr, i, hi);                        // pivot-a correct idathula vai
        return i;
    }

    static void swap(int[] arr, int i, int j) { int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }

    // ===== Hoare partition =====
    static void quickSortHoare(int[] arr, int lo, int hi) {
        if (lo >= hi) return;
        int pivot = arr[lo + (hi - lo) / 2];
        int i = lo - 1, j = hi + 1;
        while (true) {
            do { i++; } while (arr[i] < pivot);
            do { j--; } while (arr[j] > pivot);
            if (i >= j) break;
            swap(arr, i, j);
        }
        quickSortHoare(arr, lo, j);
        quickSortHoare(arr, j + 1, hi);
    }

    // ===== O(n^2) sorts =====
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int pass = 0; pass < n - 1; pass++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - pass; j++) {
                if (arr[j] > arr[j + 1]) { swap(arr, j, j + 1); swapped = true; }
            }
            if (!swapped) break;   // already sorted na early exit, best O(n)
        }
    }

    static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) if (arr[j] < arr[minIdx]) minIdx = j;
            swap(arr, i, minIdx);
        }
    }

    static void insertionSort(int[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
            int key = arr[i], j = i - 1;
            while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }  // periya values-a right-ku shift
            arr[j + 1] = key;
        }
    }

    // ===== Count inversions (merge sort) =====
    static long countInversions(int[] arr) {
        int n = arr.length;
        return countInv(arr, 0, n - 1, new int[n]);
    }

    static long countInv(int[] arr, int lo, int hi, int[] tmp) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long cnt = countInv(arr, lo, mid, tmp) + countInv(arr, mid + 1, hi, tmp);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (arr[i] <= arr[j]) tmp[k++] = arr[i++];
            else { cnt += mid - i + 1; tmp[k++] = arr[j++]; }  // left-la meedhi ellaam arr[j]-a vida periya
        }
        while (i <= mid) tmp[k++] = arr[i++];
        while (j <= hi) tmp[k++] = arr[j++];
        for (k = lo; k <= hi; k++) arr[k] = tmp[k];
        return cnt;
    }

    // ===== Quickselect: k-th largest =====
    static int findKthLargest(int[] arr, int k) {
        int n = arr.length, target = n - k;      // ascending-la index n-k
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int p = partition(arr, lo, hi);
            if (p == target) return arr[p];
            if (p < target) lo = p + 1; else hi = p - 1;
        }
        return arr[lo];
    }

    // ===== Heap sort =====
    static void heapSort(int[] arr) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);   // max-heap build, O(n)
        for (int end = n - 1; end > 0; end--) {
            swap(arr, 0, end);          // max-a last-ku anuppu
            heapify(arr, end, 0);       // meedhi heap-a fix pannu
        }
    }

    static void heapify(int[] arr, int size, int i) {
        while (true) {
            int largest = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < size && arr[l] > arr[largest]) largest = l;
            if (r < size && arr[r] > arr[largest]) largest = r;
            if (largest == i) return;
            swap(arr, i, largest);
            i = largest;
        }
    }

    // ===== Counting sort (values 0..maxVal) =====
    static int[] countingSort(int[] arr, int maxVal) {
        int[] cnt = new int[maxVal + 1];
        for (int x : arr) cnt[x]++;
        int[] out = new int[arr.length];
        int k = 0;
        for (int v = 0; v <= maxVal; v++) while (cnt[v]-- > 0) out[k++] = v;
        return out;
    }

    // ===== Radix sort (LSD, non-negative) =====
    static void radixSort(int[] arr) {
        int n = arr.length;
        if (n == 0) return;
        int max = Arrays.stream(arr).max().getAsInt();
        int[] out = new int[n];
        for (long exp = 1; max / exp > 0; exp *= 10) {
            int[] cnt = new int[10];
            for (int x : arr) cnt[(int) (x / exp % 10)]++;
            for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];        // prefix sum = position
            for (int i = n - 1; i >= 0; i--) out[--cnt[(int) (arr[i] / exp % 10)]] = arr[i]; // reverse = stable
            System.arraycopy(out, 0, arr, 0, n);
        }
    }

    // ===== Bucket sort: sort characters by frequency =====
    static String frequencySort(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
        List<Character>[] bucket = new List[s.length() + 1];   // index = frequency
        for (Map.Entry<Character, Integer> e : freq.entrySet()) {
            int f = e.getValue();
            if (bucket[f] == null) bucket[f] = new ArrayList<>();
            bucket[f].add(e.getKey());
        }
        StringBuilder sb = new StringBuilder();
        for (int f = s.length(); f >= 1; f--) {
            if (bucket[f] == null) continue;
            for (char c : bucket[f]) sb.append(String.valueOf(c).repeat(f));
        }
        return sb.toString();
    }

    // ===== Custom comparator: Largest Number =====
    static String largestNumber(int[] nums) {
        String[] s = new String[nums.length];
        for (int i = 0; i < nums.length; i++) s[i] = String.valueOf(nums[i]);
        Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b));   // "ba" > "ab" na b munnadi
        if (s.length == 0 || s[0].equals("0")) return "0";
        return String.join("", s);
    }

    // ===== Stable sort with comparator =====
    static int[][] sortByAgeStable(int[][] people) {   // {age, id}
        int[][] copy = people.clone();
        Arrays.sort(copy, (a, b) -> Integer.compare(a[0], b[0]));  // object sort = stable (TimSort)
        return copy;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    static boolean sorted(int[] got, int[] orig) {
        int[] exp = orig.clone();
        Arrays.sort(exp);
        return Arrays.equals(got, exp);
    }

    public static void main(String[] args) {
        int[][] inputs = {
            {5, 2, 3, 1}, {}, {7}, {3, 3, 1, 1, 2}, {-4, 0, -1, 9, -4},
            {1, 2, 3, 4, 5, 6}, {6, 5, 4, 3, 2, 1}, {38, 27, 43, 3, 9, 82, 10}
        };
        for (int[] in : inputs) {
            String tag = Arrays.toString(in);
            int[] a;
            a = in.clone(); sortArray(a);                 check(sorted(a, in), "merge sort " + tag);
            a = in.clone(); quickSort(a, 0, a.length - 1); check(sorted(a, in), "quick sort lomuto " + tag);
            a = in.clone(); quickSortHoare(a, 0, a.length - 1); check(sorted(a, in), "quick sort hoare " + tag);
            a = in.clone(); bubbleSort(a);                check(sorted(a, in), "bubble " + tag);
            a = in.clone(); selectionSort(a);             check(sorted(a, in), "selection " + tag);
            a = in.clone(); insertionSort(a);             check(sorted(a, in), "insertion " + tag);
            a = in.clone(); heapSort(a);                  check(sorted(a, in), "heap sort " + tag);
        }
        check(countInversions(new int[]{2, 4, 1, 3, 5}) == 3, "inversions [2,4,1,3,5] -> 3");
        check(countInversions(new int[]{5, 4, 3, 2, 1}) == 10, "inversions reverse -> 10");
        check(countInversions(new int[]{}) == 0, "inversions empty -> 0");
        check(countInversions(new int[]{2, 2, 2}) == 0, "inversions duplicates -> 0");
        check(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) == 5, "kth largest k=2 -> 5");
        check(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4) == 4, "kth largest dup k=4 -> 4");
        check(findKthLargest(new int[]{7}, 1) == 7, "kth largest single -> 7");
        check(Arrays.equals(countingSort(new int[]{4, 2, 2, 8, 3, 3, 1}, 8), new int[]{1, 2, 2, 3, 3, 4, 8}), "counting sort");
        check(countingSort(new int[]{}, 0).length == 0, "counting sort empty");
        int[] r = {170, 45, 75, 90, 802, 24, 2, 66};
        radixSort(r);
        check(Arrays.equals(r, new int[]{2, 24, 45, 66, 75, 90, 170, 802}), "radix sort");
        int[] big = {Integer.MAX_VALUE, 0, 5};
        radixSort(big);
        check(Arrays.equals(big, new int[]{0, 5, Integer.MAX_VALUE}), "radix sort MAX_VALUE no overflow");
        String fs = frequencySort("tree");
        check(fs.equals("eetr") || fs.equals("eert"), "frequency sort tree -> " + fs);
        check(frequencySort("").equals(""), "frequency sort empty");
        check(largestNumber(new int[]{3, 30, 34, 5, 9}).equals("9534330"), "largest number -> 9534330");
        check(largestNumber(new int[]{10, 2}).equals("210"), "largest number -> 210");
        check(largestNumber(new int[]{0, 0}).equals("0"), "largest number all zero -> 0");
        int[][] ppl = sortByAgeStable(new int[][]{{25, 1}, {20, 2}, {25, 3}, {20, 4}});
        check(ppl[0][1] == 2 && ppl[1][1] == 4 && ppl[2][1] == 1 && ppl[3][1] == 3, "stable sort keeps original order on ties");
    }
}
