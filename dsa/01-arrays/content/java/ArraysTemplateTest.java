import java.util.*;

public class ArraysTemplateTest {
    // ---------- Template: in-place overwrite pointer ----------
    static int keepIf(int[] arr, int bad) {
        int write = 0;                          // adutha nalla element enga podanum
        for (int read = 0; read < arr.length; read++) {
            if (arr[read] != bad) {             // venumna mattum keep pannu
                arr[write++] = arr[read];
            }
        }
        return write;                           // pudhu length
    }

    // ---------- Basics: insert / delete (shift cost O(n)) ----------
    static int insertAt(int[] arr, int size, int idx, int val) {
        for (int i = size; i > idx; i--) arr[i] = arr[i - 1];   // right-ku shift
        arr[idx] = val;
        return size + 1;
    }

    static int deleteAt(int[] arr, int size, int idx) {
        for (int i = idx; i < size - 1; i++) arr[i] = arr[i + 1]; // left-ku shift
        return size - 1;
    }

    // ---------- Overwrite pointer variations ----------
    static void moveZeroes(int[] arr) {
        int write = 0;
        for (int read = 0; read < arr.length; read++)
            if (arr[read] != 0) arr[write++] = arr[read];
        while (write < arr.length) arr[write++] = 0;            // meedhi ellam zero
    }

    static int removeDuplicates(int[] arr) {
        if (arr.length == 0) return 0;
        int write = 1;
        for (int read = 1; read < arr.length; read++)
            if (arr[read] != arr[write - 1]) arr[write++] = arr[read];
        return write;
    }

    // ---------- Kadane ----------
    static int maxSubArray(int[] arr) {
        int cur = arr[0], best = arr[0];
        for (int i = 1; i < arr.length; i++) {
            cur = Math.max(arr[i], cur + arr[i]);   // continue pannu illa pudhusa start pannu
            best = Math.max(best, cur);
        }
        return best;
    }

    static int maxProduct(int[] arr) {
        int maxP = arr[0], minP = arr[0], best = arr[0];
        for (int i = 1; i < arr.length; i++) {
            int x = arr[i];
            if (x < 0) { int t = maxP; maxP = minP; minP = t; } // negative vandha swap
            maxP = Math.max(x, maxP * x);
            minP = Math.min(x, minP * x);
            best = Math.max(best, maxP);
        }
        return best;
    }

    // ---------- Dutch National Flag ----------
    static void sortColors(int[] arr) {
        int lo = 0, mid = 0, hi = arr.length - 1;
        while (mid <= hi) {
            if (arr[mid] == 0) swap(arr, lo++, mid++);
            else if (arr[mid] == 1) mid++;
            else swap(arr, mid, hi--);          // mid-a increment panna koodadhu
        }
    }

    static void swap(int[] arr, int i, int j) { int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }

    // ---------- Boyer-Moore ----------
    static int majorityElement(int[] arr) {
        int cand = 0, count = 0;
        for (int x : arr) {
            if (count == 0) cand = x;
            count += (x == cand) ? 1 : -1;
        }
        return cand;                            // > n/2 guarantee irundha mattum
    }

    static List<Integer> majorityElementII(int[] arr) {
        int c1 = 0, c2 = 1, n1 = 0, n2 = 0;
        for (int x : arr) {
            if (x == c1) n1++;
            else if (x == c2) n2++;
            else if (n1 == 0) { c1 = x; n1 = 1; }
            else if (n2 == 0) { c2 = x; n2 = 1; }
            else { n1--; n2--; }
        }
        n1 = 0; n2 = 0;                         // second pass-la verify
        for (int x : arr) { if (x == c1) n1++; else if (x == c2) n2++; }
        List<Integer> res = new ArrayList<>();
        if (n1 > arr.length / 3) res.add(c1);
        if (n2 > arr.length / 3) res.add(c2);
        return res;
    }

    // ---------- Reversal trick ----------
    static void rotate(int[] arr, int k) {
        int n = arr.length;
        if (n == 0) return;
        k %= n;                                 // k > n aana kooda safe
        reverse(arr, 0, n - 1);
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);
    }

    static void reverse(int[] arr, int i, int j) { while (i < j) swap(arr, i++, j--); }

    // ---------- Next permutation ----------
    static void nextPermutation(int[] arr) {
        int n = arr.length, i = n - 2;
        while (i >= 0 && arr[i] >= arr[i + 1]) i--;    // right-la irundhu first dip
        if (i >= 0) {
            int j = n - 1;
            while (arr[j] <= arr[i]) j--;              // arr[i]-a vida konjam periyadhu
            swap(arr, i, j);
        }
        reverse(arr, i + 1, n - 1);                    // suffix-a ascending aakku
    }

    // ---------- Prefix / suffix products ----------
    static int[] productExceptSelf(int[] arr) {
        int n = arr.length;
        int[] ans = new int[n];
        ans[0] = 1;
        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * arr[i - 1];   // left product
        int right = 1;
        for (int i = n - 1; i >= 0; i--) { ans[i] *= right; right *= arr[i]; }
        return ans;
    }

    // ---------- Cyclic sort / index marking ----------
    static int firstMissingPositive(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            while (arr[i] > 0 && arr[i] <= n && arr[arr[i] - 1] != arr[i])
                swap(arr, i, arr[i] - 1);       // value v-a index v-1-ku anuppu
        }
        for (int i = 0; i < n; i++) if (arr[i] != i + 1) return i + 1;
        return n + 1;
    }

    static List<Integer> findDuplicates(int[] arr) {
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) {
            int idx = Math.abs(arr[i]) - 1;
            if (arr[idx] < 0) res.add(idx + 1); // already negative = munnaadiye paathachu
            else arr[idx] = -arr[idx];          // mark pannu
        }
        return res;
    }

    // ---------- Matrix ----------
    static List<Integer> spiralOrder(int[][] mat) {
        List<Integer> res = new ArrayList<>();
        if (mat.length == 0) return res;
        int top = 0, bottom = mat.length - 1, left = 0, right = mat[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) res.add(mat[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) res.add(mat[r][right]);
            right--;
            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(mat[bottom][c]); bottom--; }
            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(mat[r][left]); left++; }
        }
        return res;
    }

    static void rotateImage(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++)                 // 1. transpose
            for (int j = i + 1; j < n; j++) {
                int t = mat[i][j]; mat[i][j] = mat[j][i]; mat[j][i] = t;
            }
        for (int[] row : mat) reverse(row, 0, n - 1); // 2. ovvoru row reverse
    }

    // ---------- checks ----------
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    static boolean eq(int[] a, int... b) { return Arrays.equals(a, b); }

    public static void main(String[] args) {
        int[] a = {3, 2, 3, 4, 3};
        int len = keepIf(a, 3);
        check(len == 2 && a[0] == 2 && a[1] == 4, "template keepIf removes 3s -> [2,4]");
        check(keepIf(new int[]{}, 1) == 0, "template empty -> 0");
        check(keepIf(new int[]{7, 7}, 7) == 0, "template all removed -> 0");

        int[] buf = new int[6]; buf[0] = 1; buf[1] = 2; buf[2] = 4;
        int size = insertAt(buf, 3, 2, 3);
        check(size == 4 && eq(Arrays.copyOf(buf, 4), 1, 2, 3, 4), "insertAt middle -> [1,2,3,4]");
        size = deleteAt(buf, size, 0);
        check(size == 3 && eq(Arrays.copyOf(buf, 3), 2, 3, 4), "deleteAt 0 -> [2,3,4]");

        int[] z = {0, 1, 0, 3, 12}; moveZeroes(z);
        check(eq(z, 1, 3, 12, 0, 0), "moveZeroes -> [1,3,12,0,0]");
        int[] z1 = {0}; moveZeroes(z1); check(eq(z1, 0), "moveZeroes single zero");

        int[] d = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
        int dl = removeDuplicates(d);
        check(dl == 5 && eq(Arrays.copyOf(d, 5), 0, 1, 2, 3, 4), "removeDuplicates -> 5");
        check(removeDuplicates(new int[]{}) == 0, "removeDuplicates empty -> 0");

        check(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) == 6, "Kadane normal -> 6");
        check(maxSubArray(new int[]{-3, -1, -2}) == -1, "Kadane all negative -> -1");
        check(maxSubArray(new int[]{5}) == 5, "Kadane single -> 5");
        check(maxProduct(new int[]{2, 3, -2, 4}) == 6, "maxProduct -> 6");
        check(maxProduct(new int[]{-2, 3, -4}) == 24, "maxProduct two negatives -> 24");

        int[] col = {2, 0, 2, 1, 1, 0}; sortColors(col);
        check(eq(col, 0, 0, 1, 1, 2, 2), "sortColors -> [0,0,1,1,2,2]");
        int[] col2 = {2, 2, 2}; sortColors(col2); check(eq(col2, 2, 2, 2), "sortColors all same");

        check(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}) == 2, "Boyer-Moore -> 2");
        check(majorityElement(new int[]{9}) == 9, "Boyer-Moore single -> 9");
        List<Integer> m2 = majorityElementII(new int[]{1, 1, 1, 3, 3, 2, 2, 2});
        Collections.sort(m2);
        check(m2.equals(List.of(1, 2)), "majority n/3 -> [1,2]");
        check(majorityElementII(new int[]{0, 0}).equals(List.of(0)), "majority n/3 zeros -> [0]");
        check(majorityElementII(new int[]{}).isEmpty(), "majority n/3 empty -> []");

        int[] r = {1, 2, 3, 4, 5, 6, 7}; rotate(r, 3);
        check(eq(r, 5, 6, 7, 1, 2, 3, 4), "rotate k=3 -> [5,6,7,1,2,3,4]");
        int[] r2 = {1, 2}; rotate(r2, 5); check(eq(r2, 2, 1), "rotate k > n -> [2,1]");
        int[] r3 = {}; rotate(r3, 2); check(r3.length == 0, "rotate empty");

        int[] p = {1, 2, 3}; nextPermutation(p); check(eq(p, 1, 3, 2), "nextPermutation 123 -> 132");
        int[] p2 = {3, 2, 1}; nextPermutation(p2); check(eq(p2, 1, 2, 3), "nextPermutation 321 -> 123");
        int[] p3 = {1, 1, 5}; nextPermutation(p3); check(eq(p3, 1, 5, 1), "nextPermutation dup 115 -> 151");

        check(eq(productExceptSelf(new int[]{1, 2, 3, 4}), 24, 12, 8, 6), "productExceptSelf -> [24,12,8,6]");
        check(eq(productExceptSelf(new int[]{-1, 1, 0, -3, 3}), 0, 0, 9, 0, 0), "productExceptSelf with zero");

        check(firstMissingPositive(new int[]{3, 4, -1, 1}) == 2, "firstMissingPositive -> 2");
        check(firstMissingPositive(new int[]{1, 2, 0}) == 3, "firstMissingPositive -> 3");
        check(firstMissingPositive(new int[]{1, 1}) == 2, "firstMissingPositive duplicates -> 2");
        check(firstMissingPositive(new int[]{}) == 1, "firstMissingPositive empty -> 1");
        List<Integer> dup = findDuplicates(new int[]{4, 3, 2, 7, 8, 2, 3, 1});
        Collections.sort(dup);
        check(dup.equals(List.of(2, 3)), "findDuplicates -> [2,3]");

        check(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}).equals(List.of(1, 2, 3, 6, 9, 8, 7, 4, 5)), "spiral 3x3");
        check(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}).equals(List.of(1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7)), "spiral 3x4");
        check(spiralOrder(new int[][]{{1}, {2}, {3}}).equals(List.of(1, 2, 3)), "spiral single column");
        int[][] img = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}; rotateImage(img);
        check(Arrays.deepEquals(img, new int[][]{{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}), "rotate image 90 clockwise");
    }
}
