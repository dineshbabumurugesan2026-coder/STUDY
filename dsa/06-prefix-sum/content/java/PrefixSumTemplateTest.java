import java.util.*;

public class PrefixSumTemplateTest {
    // ---------- Template: 1D prefix sum (size n + 1) ----------
    static long[] buildPrefix(int[] arr) {
        int n = arr.length;
        long[] pre = new long[n + 1];          // pre[0] = 0, empty prefix
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] + arr[i];      // munnadi sum + current element
        }
        return pre;
    }

    static long rangeSum(long[] pre, int l, int r) {
        return pre[r + 1] - pre[l];            // l..r inclusive
    }

    // ---------- Pivot index (left sum == right sum) ----------
    static int pivotIndex(int[] arr) {
        long total = 0;
        for (int x : arr) total += x;
        long left = 0;
        for (int i = 0; i < arr.length; i++) {
            if (left == total - left - arr[i]) return i;
            left += arr[i];
        }
        return -1;
    }

    // ---------- 2D prefix sum ----------
    static int[][] build2D(int[][] mat) {
        int rows = mat.length, cols = rows == 0 ? 0 : mat[0].length;
        int[][] pre = new int[rows + 1][cols + 1];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                pre[r + 1][c + 1] = mat[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
            }
        }
        return pre;
    }

    static int regionSum(int[][] pre, int r1, int c1, int r2, int c2) {
        return pre[r2 + 1][c2 + 1] - pre[r1][c2 + 1] - pre[r2 + 1][c1] + pre[r1][c1];
    }

    // ---------- Prefix sum + HashMap: count subarrays with sum k ----------
    static int subarraySum(int[] arr, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);                        // empty prefix
        int sum = 0, count = 0;
        for (int x : arr) {
            sum += x;
            count += freq.getOrDefault(sum - k, 0);
            freq.put(sum, freq.getOrDefault(sum, 0) + 1);
        }
        return count;
    }

    // ---------- Subarrays divisible by k ----------
    static int subarraysDivByK(int[] arr, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int sum = 0, count = 0;
        for (int x : arr) {
            sum += x;
            int rem = ((sum % k) + k) % k;     // negative remainder fix
            count += freq.getOrDefault(rem, 0);
            freq.put(rem, freq.getOrDefault(rem, 0) + 1);
        }
        return count;
    }

    // ---------- Continuous subarray sum (length >= 2, multiple of k) ----------
    static boolean checkSubarraySum(int[] arr, int k) {
        Map<Integer, Integer> firstIdx = new HashMap<>();
        firstIdx.put(0, -1);
        int sum = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
            int rem = ((sum % k) + k) % k;
            if (firstIdx.containsKey(rem)) {
                if (i - firstIdx.get(rem) >= 2) return true;
            } else {
                firstIdx.put(rem, i);          // first index mattum save
            }
        }
        return false;
    }

    // ---------- Prefix XOR ----------
    static int[] buildXor(int[] arr) {
        int n = arr.length;
        int[] px = new int[n + 1];
        for (int i = 0; i < n; i++) px[i + 1] = px[i] ^ arr[i];
        return px;
    }

    static int rangeXor(int[] px, int l, int r) {
        return px[r + 1] ^ px[l];
    }

    // ---------- Difference array: range updates ----------
    static int[] corpFlightBookings(int[][] bookings, int n) {
        int[] diff = new int[n + 1];
        for (int[] b : bookings) {
            diff[b[0] - 1] += b[2];            // start-la add
            diff[b[1]] -= b[2];                // end + 1-la cancel
        }
        int[] ans = new int[n];
        int run = 0;
        for (int i = 0; i < n; i++) {
            run += diff[i];
            ans[i] = run;
        }
        return ans;
    }

    // ---------- Prefix & suffix arrays: trapping rain water ----------
    static int trap(int[] height) {
        int n = height.length;
        if (n == 0) return 0;
        int[] leftMax = new int[n], rightMax = new int[n];
        leftMax[0] = height[0];
        for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], height[i]);
        rightMax[n - 1] = height[n - 1];
        for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], height[i]);
        int water = 0;
        for (int i = 0; i < n; i++) water += Math.min(leftMax[i], rightMax[i]) - height[i];
        return water;
    }

    // ---------- Product except self (prefix * suffix) ----------
    static int[] productExceptSelf(int[] arr) {
        int n = arr.length;
        int[] ans = new int[n];
        int left = 1;
        for (int i = 0; i < n; i++) { ans[i] = left; left *= arr[i]; }
        int right = 1;
        for (int i = n - 1; i >= 0; i--) { ans[i] *= right; right *= arr[i]; }
        return ans;
    }

    // ---------- Hard: submatrices that sum to target ----------
    static int numSubmatrixSumTarget(int[][] mat, int target) {
        int rows = mat.length, cols = mat[0].length, count = 0;
        for (int top = 0; top < rows; top++) {
            int[] colSum = new int[cols];
            for (int bottom = top; bottom < rows; bottom++) {
                for (int c = 0; c < cols; c++) colSum[c] += mat[bottom][c];
                count += subarraySum(colSum, target);   // 1D problem-a reuse
            }
        }
        return count;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template
        long[] pre = buildPrefix(new int[]{-2, 0, 3, -5, 2, -1});
        check(rangeSum(pre, 0, 2) == 1, "rangeSum(0,2) -> 1");
        check(rangeSum(pre, 2, 5) == -1, "rangeSum(2,5) -> -1");
        check(rangeSum(pre, 0, 5) == -3, "rangeSum whole array -> -3");
        long[] one = buildPrefix(new int[]{7});
        check(rangeSum(one, 0, 0) == 7, "single element -> 7");
        check(buildPrefix(new int[]{}).length == 1, "empty array -> pre size 1");
        long[] big = buildPrefix(new int[]{Integer.MAX_VALUE, Integer.MAX_VALUE});
        check(rangeSum(big, 0, 1) == 2L * Integer.MAX_VALUE, "overflow safe with long");

        // pivot
        check(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}) == 3, "pivot -> 3");
        check(pivotIndex(new int[]{1, 2, 3}) == -1, "no pivot -> -1");
        check(pivotIndex(new int[]{2, 1, -1}) == 0, "pivot at 0 -> 0");
        check(pivotIndex(new int[]{}) == -1, "empty pivot -> -1");

        // 2D
        int[][] mat = {{3, 0, 1, 4, 2}, {5, 6, 3, 2, 1}, {1, 2, 0, 1, 5}, {4, 1, 0, 1, 7}, {1, 0, 3, 0, 5}};
        int[][] p2 = build2D(mat);
        check(regionSum(p2, 2, 1, 4, 3) == 8, "2D region (2,1)-(4,3) -> 8");
        check(regionSum(p2, 1, 1, 2, 2) == 11, "2D region (1,1)-(2,2) -> 11");
        check(regionSum(p2, 1, 2, 2, 4) == 12, "2D region (1,2)-(2,4) -> 12");
        check(regionSum(p2, 0, 0, 0, 0) == 3, "2D single cell -> 3");

        // subarray sum k
        check(subarraySum(new int[]{1, 1, 1}, 2) == 2, "sum k: [1,1,1],2 -> 2");
        check(subarraySum(new int[]{1, 2, 3}, 3) == 2, "sum k: [1,2,3],3 -> 2");
        check(subarraySum(new int[]{1, -1, 0}, 0) == 3, "sum k with negatives/zero -> 3");
        check(subarraySum(new int[]{0, 0, 0}, 0) == 6, "duplicates zeros -> 6");
        check(subarraySum(new int[]{}, 0) == 0, "empty -> 0");
        check(subarraySum(new int[]{5}, 5) == 1, "single match -> 1");

        // divisible by k
        check(subarraysDivByK(new int[]{4, 5, 0, -2, -3, 1}, 5) == 7, "div by 5 -> 7");
        check(subarraysDivByK(new int[]{5}, 9) == 0, "single not divisible -> 0");
        check(subarraysDivByK(new int[]{-1, 2, 9}, 2) == 2, "negative modulo -> 2");

        // continuous subarray sum
        check(checkSubarraySum(new int[]{23, 2, 4, 6, 7}, 6), "continuous [23,2,4,6,7],6 -> true");
        check(checkSubarraySum(new int[]{23, 2, 6, 4, 7}, 6), "continuous whole array -> true");
        check(!checkSubarraySum(new int[]{23, 2, 6, 4, 7}, 13), "continuous k=13 -> false");
        check(checkSubarraySum(new int[]{0, 0}, 1), "[0,0] -> true");
        check(!checkSubarraySum(new int[]{0}, 1), "length 1 -> false");
        check(checkSubarraySum(new int[]{5, 0, 0}, 3), "[5,0,0] zeros pair -> true");

        // prefix XOR
        int[] px = buildXor(new int[]{1, 3, 4, 8});
        check(rangeXor(px, 0, 1) == 2, "xor(0,1) -> 2");
        check(rangeXor(px, 1, 2) == 7, "xor(1,2) -> 7");
        check(rangeXor(px, 0, 3) == 14, "xor(0,3) -> 14");
        check(rangeXor(px, 3, 3) == 8, "xor single -> 8");

        // difference array
        check(Arrays.equals(corpFlightBookings(new int[][]{{1, 2, 10}, {2, 3, 20}, {2, 5, 25}}, 5),
                new int[]{10, 55, 45, 25, 25}), "flight bookings -> [10,55,45,25,25]");
        check(Arrays.equals(corpFlightBookings(new int[][]{{1, 2, 10}, {2, 2, 15}}, 2),
                new int[]{10, 25}), "flight bookings small -> [10,25]");
        check(Arrays.equals(corpFlightBookings(new int[][]{}, 3), new int[]{0, 0, 0}), "no bookings -> zeros");

        // prefix/suffix
        check(trap(new int[]{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}) == 6, "trap -> 6");
        check(trap(new int[]{4, 2, 0, 3, 2, 5}) == 9, "trap -> 9");
        check(trap(new int[]{}) == 0, "trap empty -> 0");
        check(trap(new int[]{5}) == 0, "trap single -> 0");
        check(Arrays.equals(productExceptSelf(new int[]{1, 2, 3, 4}), new int[]{24, 12, 8, 6}), "product except self");
        check(Arrays.equals(productExceptSelf(new int[]{-1, 1, 0, -3, 3}), new int[]{0, 0, 9, 0, 0}), "product with zero");

        // submatrix target
        check(numSubmatrixSumTarget(new int[][]{{0, 1, 0}, {1, 1, 1}, {0, 1, 0}}, 0) == 4, "submatrix target 0 -> 4");
        check(numSubmatrixSumTarget(new int[][]{{1, -1}, {-1, 1}}, 0) == 5, "submatrix target 0 -> 5");
        check(numSubmatrixSumTarget(new int[][]{{904}}, 0) == 0, "single cell -> 0");
    }
}
