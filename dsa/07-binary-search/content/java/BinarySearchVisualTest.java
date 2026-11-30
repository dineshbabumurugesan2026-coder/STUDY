public class BinarySearchVisualTest {
    static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);   // max pile = max speed
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (canFinish(piles, h, mid)) hi = mid; // mid work aagudhu, chinna try pannu
            else lo = mid + 1;                      // mid slow, speed yethanum
        }
        return lo;
    }

    static boolean canFinish(int[] piles, int h, int speed) {
        long hours = 0;                             // long: overflow aagama
        for (int p : piles) hours += (p + speed - 1) / speed;  // ceil(p / speed)
        return hours <= h;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(minEatingSpeed(new int[]{3, 6, 7, 11}, 8) == 4, "scenario 1: normal case -> 4");
        check(minEatingSpeed(new int[]{8, 3, 10, 5}, 4) == 10, "scenario 2: h == n -> max pile 10");
        check(minEatingSpeed(new int[]{4, 2, 3}, 10) == 1, "scenario 3: lots of time -> speed 1");
        check(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6) == 23, "LeetCode example 3 -> 23");
        check(minEatingSpeed(new int[]{1000000000}, 2) == 500000000, "big pile, no overflow -> 500000000");
    }
}
