import java.util.*;

public class HeapVisualTest {
    static void check(boolean ok, String what) { if (!ok) throw new AssertionError("FAIL: " + what); System.out.println("PASS: " + what); }

    static int pollAfterInserts(int[] nums) {
        if (nums.length == 0) return -1;           // empty heap
        int[] heap = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            heap[size] = x;                        // last slot-la podu
            int i = size++;
            while (i > 0 && heap[(i - 1) / 2] > heap[i]) {
                swap(heap, i, (i - 1) / 2);        // parent periya, mela yeththu
                i = (i - 1) / 2;
            }
        }
        int min = heap[0];                         // root = minimum
        heap[0] = heap[--size];                    // last element root-ku
        int i = 0;
        while (2 * i + 1 < size) {
            int c = 2 * i + 1;                     // left child
            if (c + 1 < size && heap[c + 1] < heap[c]) c++;
            if (heap[i] <= heap[c]) break;         // heap property ok
            swap(heap, i, c);                      // chinna child mela varum
            i = c;
        }
        return min;
    }
    static void swap(int[] h, int a, int b) { int t = h[a]; h[a] = h[b]; h[b] = t; }

    public static void main(String[] args) {
        check(pollAfterInserts(new int[]{7, 3, 9, 1, 5, 8, 2}) == 1, "random order inserts -> poll 1");
        check(pollAfterInserts(new int[]{9, 8, 7, 6, 5, 4, 3}) == 3, "descending inserts -> poll 3");
        check(pollAfterInserts(new int[]{4, 2, 4, 2, 2, 4, 1}) == 1, "duplicates -> poll 1");
        check(pollAfterInserts(new int[]{}) == -1, "empty -> -1");
        check(pollAfterInserts(new int[]{5}) == 5, "single element");
        // random cross-check with PriorityQueue
        Random rnd = new Random(14);
        for (int t = 0; t < 200; t++) {
            int[] a = new int[1 + rnd.nextInt(30)];
            PriorityQueue<Integer> pq = new PriorityQueue<>();
            for (int k = 0; k < a.length; k++) { a[k] = rnd.nextInt(21) - 10; pq.add(a[k]); }
            if (pollAfterInserts(a) != pq.poll()) check(false, "random vs PriorityQueue #" + t);
        }
        check(true, "200 random arrays match PriorityQueue.poll()");
    }
}
