import java.util.*;

public class BitManipulationTemplateTest {
    // ---- Template: i-th bit operations ----
    static boolean isSet(int x, int i) { return ((x >> i) & 1) == 1; } // i-th bit 1-a?
    static int setBit(int x, int i)    { return x | (1 << i); }        // i-th bit-a 1 aakku
    static int clearBit(int x, int i)  { return x & ~(1 << i); }       // i-th bit-a 0 aakku
    static int toggleBit(int x, int i) { return x ^ (1 << i); }        // i-th bit-a flip pannu

    // Brian Kernighan: ovvoru loop-um lowest set bit-a remove pannum
    static int countSetBits(int x) {
        int count = 0;
        while (x != 0) {
            x = x & (x - 1);
            count++;
        }
        return count;
    }

    static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    static int lowestSetBit(int x) { return x & -x; }
    static int removeLowestSetBit(int x) { return x & (x - 1); }

    // ---- Variations ----
    static int singleNumber(int[] nums) {
        int xor = 0;
        for (int num : nums) xor ^= num;   // pair ellaam cancel aagum
        return xor;
    }

    static int[] countBits(int n) {
        int[] ans = new int[n + 1];
        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
        return ans;
    }

    static int reverseBits(int n) {
        int result = 0;
        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1);
            n >>>= 1;                       // >>> use pannanum, sign bit copy aaga koodadhu
        }
        return result;
    }

    static int singleNumberII(int[] nums) {
        int ans = 0;
        for (int bit = 0; bit < 32; bit++) {
            int sum = 0;
            for (int num : nums) sum += (num >> bit) & 1;
            if (sum % 3 != 0) ans |= (1 << bit);
        }
        return ans;
    }

    static int[] singleNumberIII(int[] nums) {
        int xor = 0;
        for (int num : nums) xor ^= num;    // xor = a ^ b
        int diff = xor & -xor;              // a, b differ aagura lowest bit
        int a = 0, b = 0;
        for (int num : nums) {
            if ((num & diff) == 0) a ^= num;
            else b ^= num;
        }
        return new int[]{Math.min(a, b), Math.max(a, b)};
    }

    static int getSum(int a, int b) {
        while (b != 0) {
            int carry = (a & b) << 1;
            a = a ^ b;                       // carry illaadha sum
            b = carry;
        }
        return a;
    }

    static List<List<Integer>> subsets(int[] nums) {
        int n = nums.length;
        List<List<Integer>> result = new ArrayList<>();
        for (int mask = 0; mask < (1 << n); mask++) {
            List<Integer> subset = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) subset.add(nums[i]);
            }
            result.add(subset);
        }
        return result;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template
        check(isSet(5, 0) && !isSet(5, 1) && isSet(5, 2), "isSet on 5 (101)");
        check(setBit(5, 1) == 7, "setBit(5,1) -> 7");
        check(clearBit(5, 2) == 1, "clearBit(5,2) -> 1");
        check(toggleBit(5, 0) == 4, "toggleBit(5,0) -> 4");
        check(toggleBit(4, 0) == 5, "toggleBit(4,0) -> 5");
        check(countSetBits(11) == 3, "countSetBits(11 = 1011) -> 3");
        check(countSetBits(0) == 0, "countSetBits(0) -> 0");
        check(countSetBits(-1) == 32, "countSetBits(-1) -> 32");
        check(countSetBits(Integer.MIN_VALUE) == 1, "countSetBits(MIN_VALUE) -> 1");
        check(isPowerOfTwo(1) && isPowerOfTwo(16) && isPowerOfTwo(1 << 30), "power of two true cases");
        check(!isPowerOfTwo(0) && !isPowerOfTwo(6) && !isPowerOfTwo(Integer.MIN_VALUE) && !isPowerOfTwo(-8), "power of two false cases");
        check(lowestSetBit(12) == 4, "lowestSetBit(12 = 1100) -> 4");
        check(removeLowestSetBit(12) == 8, "removeLowestSetBit(12) -> 8");
        check(~5 == -6, "two's complement: ~5 == -6");
        check((-8 >> 1) == -4, "arithmetic shift -8 >> 1 -> -4");
        check((-8 >>> 28) == 15, "logical shift -8 >>> 28 -> 15");
        // variations
        check(singleNumber(new int[]{4, 1, 2, 1, 2}) == 4, "singleNumber normal -> 4");
        check(singleNumber(new int[]{7}) == 7, "singleNumber single element -> 7");
        check(singleNumber(new int[]{-3, 5, 5}) == -3, "singleNumber negative -> -3");
        check(Arrays.equals(countBits(5), new int[]{0, 1, 1, 2, 1, 2}), "countBits(5)");
        check(Arrays.equals(countBits(0), new int[]{0}), "countBits(0)");
        check(reverseBits(43261596) == 964176192, "reverseBits 43261596");
        check(reverseBits(1) == Integer.MIN_VALUE, "reverseBits 1 -> MIN_VALUE");
        check(reverseBits(0) == 0, "reverseBits 0");
        check(singleNumberII(new int[]{2, 2, 3, 2}) == 3, "singleNumberII -> 3");
        check(singleNumberII(new int[]{0, 1, 0, 1, 0, 1, 99}) == 99, "singleNumberII -> 99");
        check(singleNumberII(new int[]{-2, -2, 1, 1, 1, -4, -2}) == -4, "singleNumberII negative -> -4");
        check(Arrays.equals(singleNumberIII(new int[]{1, 2, 1, 3, 2, 5}), new int[]{3, 5}), "singleNumberIII -> [3,5]");
        check(Arrays.equals(singleNumberIII(new int[]{-1, 0}), new int[]{-1, 0}), "singleNumberIII -> [-1,0]");
        check(getSum(1, 2) == 3, "getSum(1,2)");
        check(getSum(-2, 3) == 1, "getSum(-2,3)");
        check(getSum(-5, -7) == -12, "getSum(-5,-7)");
        check(getSum(0, 0) == 0, "getSum(0,0)");
        check(subsets(new int[]{1, 2, 3}).size() == 8, "subsets of 3 -> 8");
        check(subsets(new int[]{1, 2, 3}).get(5).equals(List.of(1, 3)), "mask 5 -> [1,3]");
        check(subsets(new int[]{}).size() == 1 && subsets(new int[]{}).get(0).isEmpty(), "subsets empty -> [[]]");
        check(subsets(new int[]{2, 2}).size() == 4, "subsets duplicates -> 4 (no dedupe)");
    }
}
