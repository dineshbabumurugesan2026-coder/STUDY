public class BitManipulationVisualTest {
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    static int countSetBits(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1);   // lowest set bit-a remove pannu
            count++;           // oru 1 bit kaanaama pochu, count pannu
        }
        return count;
    }

    public static void main(String[] args) {
        check(countSetBits(44) == 3, "average case: 44 = 101100 -> 3");
        check(countSetBits(255) == 8, "worst case: 255 all ones -> 8");
        check(countSetBits(64) == 1, "edge case: power of two 64 -> 1");
        check(countSetBits(0) == 0, "edge case: 0 -> 0");
        check(countSetBits(-1) == 32, "negative: -1 -> 32");
        for (int x : new int[]{0, 1, 7, 44, 1023, -8, Integer.MIN_VALUE, Integer.MAX_VALUE})
            check(countSetBits(x) == Integer.bitCount(x), "matches Integer.bitCount(" + x + ")");
    }
}
