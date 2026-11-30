import java.util.*;

public class HeapTemplateTest {
    static int kthLargest(int[] arr, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : arr) {
            minHeap.offer(x);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }

    static class MinHeap {
        int[] heap; int size = 0;
        MinHeap(int cap) { heap = new int[cap]; }

        void push(int val) {
            heap[size] = val;
            int i = size++;
            while (i > 0 && heap[(i - 1) / 2] > heap[i]) {
                swap(i, (i - 1) / 2);
                i = (i - 1) / 2;
            }
        }

        int pop() {
            int top = heap[0];
            heap[0] = heap[--size];
            siftDown(0);
            return top;
        }

        int peek() { return heap[0]; }

        void siftDown(int i) {
            while (true) {
                int small = i, l = 2 * i + 1, r = 2 * i + 2;
                if (l < size && heap[l] < heap[small]) small = l;
                if (r < size && heap[r] < heap[small]) small = r;
                if (small == i) return;
                swap(i, small);
                i = small;
            }
        }

        static MinHeap build(int[] arr) {
            MinHeap h = new MinHeap(Math.max(1, arr.length));
            h.heap = arr.clone(); h.size = arr.length;
            for (int i = arr.length / 2 - 1; i >= 0; i--) h.siftDown(i);
            return h;
        }

        void swap(int a, int b) { int t = heap[a]; heap[a] = heap[b]; heap[b] = t; }
    }

    static int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) freq.merge(x, 1, Integer::sum);
        PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[1] - b[1]);
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            minHeap.offer(new int[]{e.getKey(), e.getValue()});
            if (minHeap.size() > k) minHeap.poll();
        }
        int[] res = new int[minHeap.size()];
        for (int i = res.length - 1; i >= 0; i--) res[i] = minHeap.poll()[0];
        return res;
    }

    static List<Integer> mergeKSorted(int[][] lists) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int r = 0; r < lists.length; r++)
            if (lists[r].length > 0) pq.offer(new int[]{lists[r][0], r, 0});
        List<Integer> res = new ArrayList<>();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            res.add(cur[0]);
            int r = cur[1], c = cur[2] + 1;
            if (c < lists[r].length) pq.offer(new int[]{lists[r][c], r, c});
        }
        return res;
    }

    static class MedianFinder {
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();

        void addNum(int num) {
            low.offer(num);
            high.offer(low.poll());
            if (high.size() > low.size()) low.offer(high.poll());
        }

        double findMedian() {
            if (low.size() > high.size()) return low.peek();
            return ((long) low.peek() + high.peek()) / 2.0;
        }
    }

    static int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) maxHeap.offer(s);
        while (maxHeap.size() > 1) {
            int y = maxHeap.poll(), x = maxHeap.poll();
            if (y != x) maxHeap.offer(y - x);
        }
        return maxHeap.isEmpty() ? 0 : maxHeap.peek();
    }

    static int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {
        int n = profits.length;
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> capital[a] - capital[b]);
        PriorityQueue<Integer> best = new PriorityQueue<>(Collections.reverseOrder());
        int i = 0;
        while (k-- > 0) {
            while (i < n && capital[idx[i]] <= w) best.offer(profits[idx[i++]]);
            if (best.isEmpty()) break;
            w += best.poll();
        }
        return w;
    }

    static class LazyMinHeap {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        Map<Integer, Integer> toDelete = new HashMap<>();
        int size = 0;

        void add(int x) { pq.offer(x); size++; }
        void remove(int x) { toDelete.merge(x, 1, Integer::sum); size--; }
        int peek() { clean(); return pq.peek(); }
        int poll() { clean(); size--; return pq.poll(); }

        void clean() {
            while (!pq.isEmpty() && toDelete.getOrDefault(pq.peek(), 0) > 0) {
                toDelete.merge(pq.poll(), -1, Integer::sum);
            }
        }
    }

    static int quickSelectKthLargest(int[] arr, int k) {
        int target = arr.length - k, lo = 0, hi = arr.length - 1;
        Random rnd = new Random(7);
        while (lo < hi) {
            int p = lo + rnd.nextInt(hi - lo + 1);
            int t = arr[p]; arr[p] = arr[hi]; arr[hi] = t;
            int store = lo;
            for (int i = lo; i < hi; i++)
                if (arr[i] < arr[hi]) { t = arr[i]; arr[i] = arr[store]; arr[store] = t; store++; }
            t = arr[store]; arr[store] = arr[hi]; arr[hi] = t;
            if (store == target) break;
            if (store < target) lo = store + 1; else hi = store - 1;
        }
        return arr[target];
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template 1
        check(kthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) == 5, "kthLargest normal -> 5");
        check(kthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4) == 4, "kthLargest duplicates -> 4");
        check(kthLargest(new int[]{7}, 1) == 7, "kthLargest single -> 7");
        check(kthLargest(new int[]{-1, -5, -3}, 3) == -5, "kthLargest negatives, k == n -> -5");

        // template 2: array heap
        MinHeap h = new MinHeap(10);
        for (int x : new int[]{5, 3, 8, 1, 9, 2}) h.push(x);
        check(h.peek() == 1, "MinHeap peek -> 1");
        StringBuilder sb = new StringBuilder();
        while (h.size > 0) sb.append(h.pop()).append(' ');
        check(sb.toString().trim().equals("1 2 3 5 8 9"), "MinHeap pops sorted -> 1 2 3 5 8 9");
        MinHeap b = MinHeap.build(new int[]{9, 4, 7, 1, -2, 6, 5});
        sb = new StringBuilder();
        while (b.size > 0) sb.append(b.pop()).append(' ');
        check(sb.toString().trim().equals("-2 1 4 5 6 7 9"), "build heap O(n) then pop sorted");
        MinHeap d = MinHeap.build(new int[]{2, 2, 2});
        check(d.pop() == 2 && d.pop() == 2 && d.pop() == 2 && d.size == 0, "build heap duplicates");
        check(MinHeap.build(new int[]{}).size == 0, "build heap empty");

        // size-K
        int[] tk = topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2);
        check(Arrays.equals(tk, new int[]{1, 2}), "topKFrequent -> [1,2]");
        check(Arrays.equals(topKFrequent(new int[]{4}, 1), new int[]{4}), "topKFrequent single -> [4]");

        // k-way merge
        check(mergeKSorted(new int[][]{{1, 4, 5}, {1, 3, 4}, {2, 6}}).equals(List.of(1, 1, 2, 3, 4, 4, 5, 6)), "mergeKSorted normal");
        check(mergeKSorted(new int[][]{{}, {}}).isEmpty(), "mergeKSorted all empty");
        check(mergeKSorted(new int[][]{}).isEmpty(), "mergeKSorted no lists");

        // two heaps
        MedianFinder mf = new MedianFinder();
        mf.addNum(1); check(mf.findMedian() == 1.0, "median [1] -> 1.0");
        mf.addNum(2); check(mf.findMedian() == 1.5, "median [1,2] -> 1.5");
        mf.addNum(3); check(mf.findMedian() == 2.0, "median [1,2,3] -> 2.0");
        MedianFinder big = new MedianFinder();
        big.addNum(Integer.MAX_VALUE); big.addNum(Integer.MAX_VALUE);
        check(big.findMedian() == (double) Integer.MAX_VALUE, "median no overflow");

        // greedy
        check(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}) == 1, "lastStoneWeight -> 1");
        check(lastStoneWeight(new int[]{3, 3}) == 0, "lastStoneWeight equal -> 0");
        check(lastStoneWeight(new int[]{5}) == 5, "lastStoneWeight single -> 5");
        check(findMaximizedCapital(2, 0, new int[]{1, 2, 3}, new int[]{0, 1, 1}) == 4, "IPO -> 4");
        check(findMaximizedCapital(3, 0, new int[]{1, 2, 3}, new int[]{0, 1, 2}) == 6, "IPO -> 6");
        check(findMaximizedCapital(1, 0, new int[]{5}, new int[]{1}) == 0, "IPO cannot afford -> 0");

        // lazy deletion
        LazyMinHeap lz = new LazyMinHeap();
        for (int x : new int[]{5, 1, 3, 1}) lz.add(x);
        lz.remove(1);
        check(lz.peek() == 1 && lz.size == 3, "lazy: one duplicate 1 removed, other stays");
        lz.remove(1);
        check(lz.peek() == 3 && lz.size == 2, "lazy: both 1s gone -> peek 3");
        check(lz.poll() == 3 && lz.poll() == 5 && lz.size == 0, "lazy poll order 3, 5");

        // quickselect
        check(quickSelectKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) == 5, "quickselect -> 5");
        check(quickSelectKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4) == 4, "quickselect duplicates -> 4");
        check(quickSelectKthLargest(new int[]{9}, 1) == 9, "quickselect single -> 9");
    }
}
