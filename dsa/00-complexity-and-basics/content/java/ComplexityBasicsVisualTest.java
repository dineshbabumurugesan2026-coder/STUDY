public class ComplexityBasicsVisualTest {
    static double myPow(double x, int n) {
        long N = n;                 // int overflow avoid panna long
        if (N < 0) {
            x = 1 / x;              // negative power: 1/x ^ |n|
            N = -N;
        }
        double result = 1;
        while (N > 0) {             // N ovvoru round-um paadhi aagum
            if ((N & 1) == 1)       // last bit 1-a?
                result *= x;        // andha bit-oda power-a serthukko
            x *= x;                 // x, x^2, x^4, x^8 ...
            N >>= 1;                // N = N / 2
        }
        return result;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(myPow(2, 10) == 1024.0, "scenario 1: 2^10 = 1024");
        check(myPow(2, -3) == 0.125, "scenario 2: 2^-3 = 0.125");
        check(myPow(3, 15) == 14348907.0, "scenario 3: 3^15 = 14348907");
        check(myPow(5, 0) == 1.0, "extra: n = 0 -> 1");
        check(myPow(1.0, Integer.MIN_VALUE) == 1.0, "extra: Integer.MIN_VALUE no overflow");
        check(Math.abs(myPow(2.1, 3) - 9.261) < 1e-9, "extra: double base");
    }
}
