import java.util.*;

public class ComplexityBasicsTemplateTest {
    // ---- template ----
    static long sumAll(int[] arr) {
        long sum = 0;
        for (int x : arr) sum += x;
        return sum;
    }

    static int countPairsWithSum(int[] arr, int target) {
        int n = arr.length, count = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if (arr[i] + arr[j] == target) count++;
        return count;
    }

    static int halvingSteps(int n) {
        int steps = 0;
        while (n > 1) { n /= 2; steps++; }
        return steps;
    }

    static double myPow(double x, int n) {
        long e = n;
        if (e < 0) { x = 1 / x; e = -e; }
        double result = 1;
        while (e > 0) {
            if ((e & 1) == 1) result *= x;
            x *= x;
            e >>= 1;
        }
        return result;
    }

    // ---- variations ----
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    static double powRec(double x, long e) {
        if (e == 0) return 1;
        double half = powRec(x, e / 2);
        return (e % 2 == 0) ? half * half : half * half * x;
    }

    static int sumRec(int[] arr, int i) {
        if (i == arr.length) return 0;
        return arr[i] + sumRec(arr, i + 1);
    }

    static void reverse(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int t = arr[left]; arr[left] = arr[right]; arr[right] = t;
            left++; right--;
        }
    }

    static int copiesForAdds(int n) {
        int capacity = 1, size = 0, copies = 0;
        for (int k = 0; k < n; k++) {
            if (size == capacity) { copies += size; capacity *= 2; }
            size++;
        }
        return copies;
    }

    static int mySqrt(int x) {
        long lo = 0, hi = x, ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid * mid <= x) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        return (int) ans;
    }

    static int countPrimes(int n) {
        if (n < 3) return 0;
        boolean[] composite = new boolean[n];
        int count = 0;
        for (int i = 2; i < n; i++) {
            if (composite[i]) continue;
            count++;
            for (long j = (long) i * i; j < n; j += i) composite[(int) j] = true;
        }
        return count;
    }

    static int reverse(int x) {
        int rev = 0;
        while (x != 0) {
            int d = x % 10;
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 || rev < Integer.MIN_VALUE / 10) return 0;
            rev = rev * 10 + d;
        }
        return rev;
    }

    static List<String> fizzBuzz(int n) {
        List<String> res = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) res.add("FizzBuzz");
            else if (i % 3 == 0) res.add("Fizz");
            else if (i % 5 == 0) res.add("Buzz");
            else res.add(String.valueOf(i));
        }
        return res;
    }

    static boolean near(double a, double b) { return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)); }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(sumAll(new int[]{}) == 0, "sumAll empty -> 0");
        check(sumAll(new int[]{Integer.MAX_VALUE, Integer.MAX_VALUE}) == 4294967294L, "sumAll no overflow with long");
        check(countPairsWithSum(new int[]{1, 2, 3, 4, 5}, 6) == 2, "pairs sum 6 -> 2");
        check(countPairsWithSum(new int[]{2, 2, 2}, 4) == 3, "duplicates pairs -> 3");
        check(countPairsWithSum(new int[]{7}, 7) == 0, "single element -> 0 pairs");
        check(halvingSteps(1) == 0 && halvingSteps(8) == 3 && halvingSteps(1_000_000_000) == 29, "halving steps log n");
        check(near(myPow(2.0, 10), 1024.0), "pow 2^10");
        check(near(myPow(2.0, -2), 0.25), "pow negative exponent");
        check(near(myPow(5.0, 0), 1.0), "pow exponent 0");
        check(myPow(1.0, Integer.MIN_VALUE) == 1.0, "pow MIN_VALUE no overflow");
        check(near(myPow(2.1, 3), 9.261), "pow 2.1^3");
        check(fib(0) == 0 && fib(1) == 1 && fib(10) == 55, "fib");
        check(near(powRec(3.0, 5), 243.0), "recursive pow");
        check(sumRec(new int[]{1, 2, 3, 4}, 0) == 10 && sumRec(new int[]{}, 0) == 0, "recursive sum");
        int[] r = {1, 2, 3, 4, 5}; reverse(r);
        check(Arrays.equals(r, new int[]{5, 4, 3, 2, 1}), "in-place reverse");
        int[] e = {}; reverse(e); check(e.length == 0, "reverse empty");
        check(copiesForAdds(1) == 0 && copiesForAdds(9) == 15 && copiesForAdds(1000) < 2000, "amortized copies < 2n");
        check(mySqrt(0) == 0 && mySqrt(1) == 1 && mySqrt(8) == 2 && mySqrt(16) == 4, "sqrt small");
        check(mySqrt(Integer.MAX_VALUE) == 46340, "sqrt max int no overflow");
        check(countPrimes(10) == 4 && countPrimes(0) == 0 && countPrimes(2) == 0 && countPrimes(3) == 1, "count primes");
        check(countPrimes(100) == 25, "count primes below 100");
        check(reverse(123) == 321 && reverse(-123) == -321 && reverse(120) == 21 && reverse(0) == 0, "reverse integer");
        check(reverse(1534236469) == 0 && reverse(Integer.MIN_VALUE) == 0, "reverse overflow -> 0");
        check(fizzBuzz(15).equals(Arrays.asList("1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz")), "fizz buzz 15");
        check(fizzBuzz(0).isEmpty(), "fizz buzz 0 -> empty");

        // built-ins quick checks
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : new int[]{5, 5, 3}) freq.merge(x, 1, Integer::sum);
        check(freq.get(5) == 2 && freq.get(3) == 1, "HashMap merge frequency");
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.addAll(List.of(3, 9, 1));
        check(maxHeap.poll() == 9, "max heap top");
        TreeMap<Integer, Integer> tm = new TreeMap<>(Map.of(10, 1, 20, 2));
        check(tm.floorKey(15) == 10 && tm.ceilingKey(15) == 20, "TreeMap floor/ceiling");
        int[][] intervals = {{3, 4}, {1, 2}, {Integer.MIN_VALUE, 0}};
        Arrays.sort(intervals, (p, q) -> Integer.compare(p[0], q[0]));
        check(intervals[0][0] == Integer.MIN_VALUE && intervals[2][0] == 3, "custom comparator sort");
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1); stack.push(2);
        check(stack.pop() == 2, "ArrayDeque stack LIFO");
    }
}
