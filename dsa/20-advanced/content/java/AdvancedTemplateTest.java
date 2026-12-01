import java.util.*;

public class AdvancedTemplateTest {

    // ===== Template: Segment tree (range sum + point update) =====
    static class SegmentTree {
        int n;
        int[] tree;

        SegmentTree(int[] arr) {
            n = arr.length;
            tree = new int[4 * Math.max(1, n)];      // 4 * n size safe
            if (n > 0) build(arr, 1, 0, n - 1);
        }

        void build(int[] arr, int node, int lo, int hi) {
            if (lo == hi) { tree[node] = arr[lo]; return; }
            int mid = lo + (hi - lo) / 2;
            build(arr, 2 * node, lo, mid);
            build(arr, 2 * node + 1, mid + 1, hi);
            tree[node] = tree[2 * node] + tree[2 * node + 1];
        }

        void update(int idx, int val) { update(1, 0, n - 1, idx, val); }

        void update(int node, int lo, int hi, int idx, int val) {
            if (lo == hi) { tree[node] = val; return; }
            int mid = lo + (hi - lo) / 2;
            if (idx <= mid) update(2 * node, lo, mid, idx, val);
            else update(2 * node + 1, mid + 1, hi, idx, val);
            tree[node] = tree[2 * node] + tree[2 * node + 1];
        }

        int query(int l, int r) { return query(1, 0, n - 1, l, r); }

        int query(int node, int lo, int hi, int l, int r) {
            if (r < lo || hi < l) return 0;            // no overlap
            if (l <= lo && hi <= r) return tree[node]; // full overlap
            int mid = lo + (hi - lo) / 2;              // partial overlap
            return query(2 * node, lo, mid, l, r) + query(2 * node + 1, mid + 1, hi, l, r);
        }
    }

    // ===== Variation: Lazy propagation (range add, range sum) =====
    static class LazySegTree {
        int n;
        long[] tree, lazy;

        LazySegTree(int n) { this.n = n; tree = new long[4 * n]; lazy = new long[4 * n]; }

        void push(int node, int lo, int hi) {
            if (lazy[node] != 0) {
                int mid = lo + (hi - lo) / 2;
                apply(2 * node, lo, mid, lazy[node]);
                apply(2 * node + 1, mid + 1, hi, lazy[node]);
                lazy[node] = 0;
            }
        }

        void apply(int node, int lo, int hi, long v) {
            tree[node] += v * (hi - lo + 1);
            lazy[node] += v;
        }

        void rangeAdd(int l, int r, long v) { rangeAdd(1, 0, n - 1, l, r, v); }

        void rangeAdd(int node, int lo, int hi, int l, int r, long v) {
            if (r < lo || hi < l) return;
            if (l <= lo && hi <= r) { apply(node, lo, hi, v); return; }
            push(node, lo, hi);
            int mid = lo + (hi - lo) / 2;
            rangeAdd(2 * node, lo, mid, l, r, v);
            rangeAdd(2 * node + 1, mid + 1, hi, l, r, v);
            tree[node] = tree[2 * node] + tree[2 * node + 1];
        }

        long query(int l, int r) { return query(1, 0, n - 1, l, r); }

        long query(int node, int lo, int hi, int l, int r) {
            if (r < lo || hi < l) return 0;
            if (l <= lo && hi <= r) return tree[node];
            push(node, lo, hi);
            int mid = lo + (hi - lo) / 2;
            return query(2 * node, lo, mid, l, r) + query(2 * node + 1, mid + 1, hi, l, r);
        }
    }

    // ===== Variation: Fenwick tree (BIT), 1-indexed =====
    static class Fenwick {
        int[] bit;

        Fenwick(int n) { bit = new int[n + 1]; }

        void add(int i, int delta) {               // i is 0-based from caller
            for (i++; i < bit.length; i += i & (-i)) bit[i] += delta;
        }

        int prefix(int i) {                        // sum of [0..i]
            int s = 0;
            for (i++; i > 0; i -= i & (-i)) s += bit[i];
            return s;
        }

        int rangeSum(int l, int r) { return prefix(r) - (l == 0 ? 0 : prefix(l - 1)); }
    }

    // ===== Variation: Union-Find with rank + path compression =====
    static class DSU {
        int[] parent, rank;
        int components;

        DSU(int n) {
            parent = new int[n];
            rank = new int[n];
            components = n;
            for (int i = 0; i < n; i++) parent[i] = i;
        }

        int find(int x) {
            if (parent[x] != x) parent[x] = find(parent[x]);  // path compression
            return parent[x];
        }

        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false;                       // already same group
            if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            if (rank[ra] == rank[rb]) rank[ra]++;
            components--;
            return true;
        }
    }

    // ===== Variation: TreeMap - My Calendar I =====
    static class MyCalendar {
        TreeMap<Integer, Integer> cal = new TreeMap<>();   // start -> end

        boolean book(int start, int end) {
            Integer prev = cal.floorKey(start);
            Integer next = cal.ceilingKey(start);
            if (prev != null && cal.get(prev) > start) return false;
            if (next != null && next < end) return false;
            cal.put(start, end);
            return true;
        }
    }

    // ===== Variation: LRU Cache (HashMap + doubly linked list) =====
    static class LRUCache {
        static class DNode {
            int key, val;
            DNode prev, next;
            DNode(int k, int v) { key = k; val = v; }
        }

        int capacity;
        Map<Integer, DNode> map = new HashMap<>();
        DNode head = new DNode(0, 0), tail = new DNode(0, 0);

        LRUCache(int capacity) {
            this.capacity = capacity;
            head.next = tail;
            tail.prev = head;
        }

        void remove(DNode node) { node.prev.next = node.next; node.next.prev = node.prev; }

        void addFront(DNode node) {
            node.next = head.next; node.prev = head;
            head.next.prev = node; head.next = node;
        }

        int get(int key) {
            DNode node = map.get(key);
            if (node == null) return -1;
            remove(node); addFront(node);       // recently used aachu
            return node.val;
        }

        void put(int key, int value) {
            if (capacity == 0) return;
            DNode node = map.get(key);
            if (node != null) { node.val = value; remove(node); addFront(node); return; }
            if (map.size() == capacity) {       // full: tail.prev dhaan LRU
                DNode lru = tail.prev;
                remove(lru); map.remove(lru.key);
            }
            node = new DNode(key, value);
            map.put(key, node); addFront(node);
        }
    }

    // ===== Variation: LFU Cache =====
    static class LFUCache {
        int capacity, minFreq = 0;
        Map<Integer, Integer> vals = new HashMap<>();
        Map<Integer, Integer> freq = new HashMap<>();
        Map<Integer, LinkedHashSet<Integer>> buckets = new HashMap<>();

        LFUCache(int capacity) { this.capacity = capacity; }

        void touch(int key) {
            int f = freq.get(key);
            buckets.get(f).remove(key);
            if (f == minFreq && buckets.get(f).isEmpty()) minFreq++;
            freq.put(key, f + 1);
            buckets.computeIfAbsent(f + 1, x -> new LinkedHashSet<>()).add(key);
        }

        int get(int key) {
            if (!vals.containsKey(key)) return -1;
            touch(key);
            return vals.get(key);
        }

        void put(int key, int value) {
            if (capacity == 0) return;
            if (vals.containsKey(key)) { vals.put(key, value); touch(key); return; }
            if (vals.size() == capacity) {
                int evict = buckets.get(minFreq).iterator().next();   // min freq-la oldest
                buckets.get(minFreq).remove(evict);
                vals.remove(evict); freq.remove(evict);
            }
            vals.put(key, value); freq.put(key, 1);
            buckets.computeIfAbsent(1, x -> new LinkedHashSet<>()).add(key);
            minFreq = 1;
        }
    }

    // ===== Variation: Hit Counter (last 300 seconds) =====
    static class HitCounter {
        int[] times = new int[300], hits = new int[300];

        void hit(int timestamp) {
            int i = timestamp % 300;
            if (times[i] != timestamp) { times[i] = timestamp; hits[i] = 1; }
            else hits[i]++;
        }

        int getHits(int timestamp) {
            int total = 0;
            for (int i = 0; i < 300; i++)
                if (timestamp - times[i] < 300) total += hits[i];
            return total;
        }
    }

    // ===== Variation: Rate limiter (sliding window log) =====
    static class RateLimiter {
        int limit, windowMs;
        Deque<Integer> log = new ArrayDeque<>();

        RateLimiter(int limit, int windowMs) { this.limit = limit; this.windowMs = windowMs; }

        boolean allow(int now) {
            while (!log.isEmpty() && now - log.peekFirst() >= windowMs) log.pollFirst();
            if (log.size() < limit) { log.addLast(now); return true; }
            return false;
        }
    }

    // ===== Variation: Snapshot Array =====
    static class SnapshotArray {
        List<TreeMap<Integer, Integer>> hist = new ArrayList<>();
        int snapId = 0;

        SnapshotArray(int length) {
            for (int i = 0; i < length; i++) { hist.add(new TreeMap<>()); hist.get(i).put(0, 0); }
        }

        void set(int index, int val) { hist.get(index).put(snapId, val); }

        int snap() { return snapId++; }

        int get(int index, int snap) { return hist.get(index).floorEntry(snap).getValue(); }
    }

    // ===== Variation: Iterator design (Peeking iterator) =====
    static class PeekingIterator implements Iterator<Integer> {
        Iterator<Integer> it;
        Integer nextVal;

        PeekingIterator(Iterator<Integer> it) {
            this.it = it;
            nextVal = it.hasNext() ? it.next() : null;
        }

        Integer peek() { return nextVal; }

        public boolean hasNext() { return nextVal != null; }

        public Integer next() {
            Integer ans = nextVal;
            nextVal = it.hasNext() ? it.next() : null;
            return ans;
        }
    }

    // ===== Variation: Sparse table (range min, static array) =====
    static class SparseTable {
        int[][] st;
        int[] log;

        SparseTable(int[] arr) {
            int n = arr.length;
            log = new int[n + 1];
            for (int i = 2; i <= n; i++) log[i] = log[i / 2] + 1;
            int K = log[Math.max(1, n)] + 1;
            st = new int[K][n];
            for (int i = 0; i < n; i++) st[0][i] = arr[i];
            for (int k = 1; k < K; k++)
                for (int i = 0; i + (1 << k) <= n; i++)
                    st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
        }

        int minQuery(int l, int r) {
            int k = log[r - l + 1];
            return Math.min(st[k][l], st[k][r - (1 << k) + 1]);
        }
    }

    // ===== Variation: Monotonic deque (sliding window max) =====
    static int[] maxSlidingWindow(int[] arr, int k) {
        int n = arr.length;
        if (n == 0 || k == 0) return new int[0];
        int[] ans = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();     // index store, values decreasing
        for (int right = 0; right < n; right++) {
            while (!dq.isEmpty() && dq.peekFirst() <= right - k) dq.pollFirst();
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[right]) dq.pollLast();
            dq.addLast(right);
            if (right >= k - 1) ans[right - k + 1] = arr[dq.peekFirst()];
        }
        return ans;
    }

    // ===== Variation: Count of Range Sum using Fenwick on prefix sums =====
    static int countRangeSum(int[] nums, int lower, int upper) {
        int n = nums.length;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
        long[] sorted = pre.clone();
        Arrays.sort(sorted);
        Fenwick fw = new Fenwick(n + 1);
        int count = 0;
        for (long p : pre) {
            // pre[j] in [p - upper, p - lower] count pannu
            int hiIdx = upperIdx(sorted, p - lower) - 1;
            int loIdx = lowerIdx(sorted, p - upper);
            if (hiIdx >= loIdx) count += fw.rangeSum(loIdx, hiIdx);
            fw.add(lowerIdx(sorted, p), 1);
        }
        return count;
    }

    static int lowerIdx(long[] a, long x) {          // first index with a[i] >= x
        int lo = 0, hi = a.length;
        while (lo < hi) { int mid = lo + (hi - lo) / 2; if (a[mid] < x) lo = mid + 1; else hi = mid; }
        return lo;
    }

    static int upperIdx(long[] a, long x) {          // first index with a[i] > x
        int lo = 0, hi = a.length;
        while (lo < hi) { int mid = lo + (hi - lo) / 2; if (a[mid] <= x) lo = mid + 1; else hi = mid; }
        return lo;
    }

    // ===== Variation: Skyline (sweep + TreeMap as max-heap with counts) =====
    static List<List<Integer>> getSkyline(int[][] buildings) {
        List<int[]> events = new ArrayList<>();
        for (int[] b : buildings) {
            events.add(new int[]{b[0], -b[2]});   // start: negative height
            events.add(new int[]{b[1], b[2]});    // end: positive height
        }
        events.sort((x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        TreeMap<Integer, Integer> heights = new TreeMap<>();
        heights.put(0, 1);
        int prevMax = 0;
        List<List<Integer>> res = new ArrayList<>();
        for (int[] e : events) {
            if (e[1] < 0) heights.merge(-e[1], 1, Integer::sum);
            else if (heights.merge(e[1], -1, Integer::sum) == 0) heights.remove(e[1]);
            int curMax = heights.lastKey();
            if (curMax != prevMax) { res.add(Arrays.asList(e[0], curMax)); prevMax = curMax; }
        }
        return res;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // Segment tree
        SegmentTree seg = new SegmentTree(new int[]{1, 3, 5});
        check(seg.query(0, 2) == 9, "segment tree: sum [0,2] of [1,3,5] -> 9");
        seg.update(1, 2);
        check(seg.query(0, 2) == 8, "segment tree: after update(1,2) sum -> 8");
        check(seg.query(1, 1) == 2, "segment tree: single element range -> 2");
        SegmentTree one = new SegmentTree(new int[]{7});
        check(one.query(0, 0) == 7, "segment tree: single element array -> 7");
        SegmentTree neg = new SegmentTree(new int[]{-2, 0, 3, -5, 2, -1});
        check(neg.query(0, 5) == -3 && neg.query(2, 4) == 0, "segment tree: negatives");

        // Lazy
        LazySegTree lz = new LazySegTree(5);
        lz.rangeAdd(1, 3, 2);
        lz.rangeAdd(0, 4, 1);
        check(lz.query(0, 4) == 11, "lazy: total after two range adds -> 11");
        check(lz.query(2, 2) == 3, "lazy: point after range adds -> 3");
        check(lz.query(4, 4) == 1, "lazy: last index -> 1");

        // Fenwick
        Fenwick fw = new Fenwick(5);
        int[] arr = {2, 1, 5, 1, 3};
        for (int i = 0; i < arr.length; i++) fw.add(i, arr[i]);
        check(fw.prefix(4) == 12, "fenwick: prefix of all -> 12");
        check(fw.rangeSum(1, 3) == 7, "fenwick: range [1,3] -> 7");
        fw.add(2, -5);
        check(fw.rangeSum(0, 2) == 3, "fenwick: after add(2,-5) range [0,2] -> 3");
        check(fw.rangeSum(0, 0) == 2, "fenwick: index 0 (1-indexed shift) -> 2");

        // DSU
        DSU dsu = new DSU(5);
        check(dsu.union(0, 1), "dsu: union 0-1 new");
        check(dsu.union(1, 2), "dsu: union 1-2 new");
        check(!dsu.union(0, 2), "dsu: 0-2 already same -> cycle");
        check(dsu.components == 3, "dsu: components -> 3");
        check(dsu.find(2) == dsu.find(0) && dsu.find(3) != dsu.find(0), "dsu: find roots");

        // Calendar
        MyCalendar cal = new MyCalendar();
        check(cal.book(10, 20), "calendar: book [10,20)");
        check(!cal.book(15, 25), "calendar: overlap [15,25) -> false");
        check(cal.book(20, 30), "calendar: touching [20,30) -> true");
        check(!cal.book(5, 11), "calendar: overlap from left -> false");

        // LRU
        LRUCache lru = new LRUCache(2);
        lru.put(1, 1); lru.put(2, 2);
        check(lru.get(1) == 1, "lru: get 1 -> 1");
        lru.put(3, 3);                         // evicts 2
        check(lru.get(2) == -1, "lru: 2 evicted -> -1");
        lru.put(4, 4);                         // evicts 1
        check(lru.get(1) == -1 && lru.get(3) == 3 && lru.get(4) == 4, "lru: LeetCode 146 sample");
        LRUCache lru1 = new LRUCache(1);
        lru1.put(1, 1); lru1.put(1, 5);
        check(lru1.get(1) == 5, "lru: duplicate key update -> 5");
        LRUCache lru0 = new LRUCache(0);
        lru0.put(1, 1);
        check(lru0.get(1) == -1, "lru: capacity 0 -> -1");

        // LFU
        LFUCache lfu = new LFUCache(2);
        lfu.put(1, 1); lfu.put(2, 2);
        check(lfu.get(1) == 1, "lfu: get 1 -> 1");
        lfu.put(3, 3);                          // evicts 2 (freq 1)
        check(lfu.get(2) == -1 && lfu.get(3) == 3, "lfu: 2 evicted, 3 present");
        lfu.put(4, 4);                          // 1 and 3 freq 2, tie -> LRU = 1
        check(lfu.get(1) == -1 && lfu.get(3) == 3 && lfu.get(4) == 4, "lfu: LeetCode 460 sample");

        // Hit counter
        HitCounter hc = new HitCounter();
        hc.hit(1); hc.hit(2); hc.hit(3);
        check(hc.getHits(4) == 3, "hit counter: at 4 -> 3");
        hc.hit(300);
        check(hc.getHits(300) == 4, "hit counter: at 300 -> 4");
        check(hc.getHits(301) == 3, "hit counter: at 301 -> 3");
        hc.hit(300);
        check(hc.getHits(300) == 5, "hit counter: duplicate timestamp -> 5");

        // Rate limiter
        RateLimiter rl = new RateLimiter(2, 1000);
        check(rl.allow(0) && rl.allow(100), "rate limiter: first two allowed");
        check(!rl.allow(500), "rate limiter: third in window blocked");
        check(rl.allow(1000), "rate limiter: old request expired -> allowed");

        // Snapshot array
        SnapshotArray sa = new SnapshotArray(3);
        sa.set(0, 5);
        check(sa.snap() == 0, "snapshot: first snap id 0");
        sa.set(0, 6);
        check(sa.get(0, 0) == 5, "snapshot: get(0, snap 0) -> 5");
        check(sa.get(1, 0) == 0, "snapshot: untouched index -> 0");

        // Peeking iterator
        PeekingIterator pit = new PeekingIterator(List.of(1, 2, 3).iterator());
        check(pit.next() == 1 && pit.peek() == 2 && pit.next() == 2 && pit.next() == 3 && !pit.hasNext(), "peeking iterator");
        check(!new PeekingIterator(new ArrayList<Integer>().iterator()).hasNext(), "peeking iterator: empty");

        // Sparse table
        SparseTable spt = new SparseTable(new int[]{4, 2, 7, 1, 8, 3});
        check(spt.minQuery(0, 2) == 2, "sparse table: min [0,2] -> 2");
        check(spt.minQuery(2, 5) == 1, "sparse table: min [2,5] -> 1");
        check(spt.minQuery(4, 4) == 8, "sparse table: single -> 8");

        // Monotonic deque
        check(Arrays.equals(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3), new int[]{3, 3, 5, 5, 6, 7}), "monotonic deque: window max");
        check(maxSlidingWindow(new int[]{}, 1).length == 0, "monotonic deque: empty");
        check(Arrays.equals(maxSlidingWindow(new int[]{2, 2, 2}, 2), new int[]{2, 2}), "monotonic deque: duplicates");

        // Count of range sum
        check(countRangeSum(new int[]{-2, 5, -1}, -2, 2) == 3, "count range sum: sample -> 3");
        check(countRangeSum(new int[]{0}, 0, 0) == 1, "count range sum: single -> 1");
        check(countRangeSum(new int[]{}, 0, 0) == 0, "count range sum: empty -> 0");

        // Skyline
        List<List<Integer>> sky = getSkyline(new int[][]{{2, 9, 10}, {3, 7, 15}, {5, 12, 12}, {15, 20, 10}, {19, 24, 8}});
        check(sky.toString().equals("[[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]"), "skyline: LeetCode sample");
        check(getSkyline(new int[][]{{0, 2, 3}, {2, 5, 3}}).toString().equals("[[0, 3], [5, 0]]"), "skyline: same height touching");
    }
}
