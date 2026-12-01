/* Advanced DS & Design: segment tree, BIT, Union-Find, TreeMap, sparse table, monotonic deque, design problems. Easy -> Hard. */
DSAKit.problems([
  {
    no: 1, title: "Range Sum Query - Immutable", source: "LeetCode 303", difficulty: "Easy", pattern: "prefix sum (static range query)", scenario: "Array maaradhu, range sum mattum neraya kekuraanga", companies: "Amazon, Facebook",
    question: "<p>Oru integer array <code>nums</code> kudupaanga. <code>sumRange(left, right)</code> neraya thadava call pannuvaanga; <code>nums[left..right]</code> sum return pannanum. Array update aagadhu. Max 10^4 calls.</p>",
    example: "Input: nums = [-2,0,3,-5,2,-1]; sumRange(0,2), sumRange(2,5), sumRange(0,5)\nOutput: 1, -1, -3\nWhy: -2+0+3 = 1, 3-5+2-1 = -1",
    approach: "<ol><li><b>Brute force:</b> ovvoru query-kum left to right loop, O(n) per query. 10^4 queries x 10^4 n = 10^8, slow.</li><li><b>Idea:</b> array maaradhu, adhanala oru thadava <code>pre[i+1] = pre[i] + nums[i]</code> build pannrom. Idhu advanced DS-ku base: 'static data-na prefix sum podhum, update vandha dhaan segment tree / BIT venum'.</li><li>Query = <code>pre[right+1] - pre[left]</code>. O(1).</li><li><b>Dry run:</b> pre = [0,-2,-2,1,-4,-2,-3]. sumRange(2,5) = pre[6] - pre[2] = -3 - (-2) = -1.</li></ol>",
    code: `static class NumArray {
    int[] pre;
    NumArray(int[] nums) {
        pre = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i]; // running sum
    }
    int sumRange(int left, int right) {
        return pre[right + 1] - pre[left]; // O(1) query
    }
}`,
    time: "Build O(n), query O(1)", space: "O(n)",
    followUp: "Update kooda vandha? Prefix sum-la oru update O(n) aagum, adhanala segment tree / BIT (problem 7) use pannanum.",
  },
  {
    no: 2, title: "Design HashMap", source: "LeetCode 706", difficulty: "Easy", pattern: "design: hashing with chaining", scenario: "Built-in illama basic data structure design pannu", companies: "Amazon, Google, Microsoft",
    question: "<p>Built-in hash table library use pannama <code>MyHashMap</code> design pannanum: <code>put(key, value)</code>, <code>get(key)</code> (illana -1), <code>remove(key)</code>. Keys 0..10^6.</p>",
    example: "Input: put(1,1), put(2,2), get(1), get(3), put(2,1), get(2), remove(2), get(2)\nOutput: 1, -1, 1, -1",
    approach: "<ol><li><b>Brute force:</b> size 10^6+1 array, direct index. Work aagum aana memory waste, interviewer 'real hashmap eppadi?' nu kepaanga.</li><li><b>Optimal:</b> fixed buckets (e.g. 1009, prime) and ovvoru bucket-um oru linked list (chaining). <code>hash = key % SIZE</code>.</li><li>put: bucket-la key irundha value update, illana new node add. get/remove: bucket list walk pannrom.</li><li>Library analogy: rack number = hash, rack-la books chain maadhiri.</li><li>Load factor athigama aana resize (rehash) pannanum nu sollunga, adhu bonus point.</li></ol>",
    code: `static class MyHashMap {
    static class Entry { int key, val; Entry next; Entry(int k, int v, Entry n) { key = k; val = v; next = n; } }
    static final int SIZE = 1009;
    Entry[] buckets = new Entry[SIZE];
    int idx(int key) { return key % SIZE; }
    void put(int key, int value) {
        int i = idx(key);
        for (Entry e = buckets[i]; e != null; e = e.next)
            if (e.key == key) { e.val = value; return; } // already irukku, update
        buckets[i] = new Entry(key, value, buckets[i]); // head-la insert
    }
    int get(int key) {
        for (Entry e = buckets[idx(key)]; e != null; e = e.next)
            if (e.key == key) return e.val;
        return -1;
    }
    void remove(int key) {
        int i = idx(key);
        Entry dummy = new Entry(-1, -1, buckets[i]), prev = dummy;
        while (prev.next != null) {
            if (prev.next.key == key) { prev.next = prev.next.next; break; }
            prev = prev.next;
        }
        buckets[i] = dummy.next;
    }
}`,
    time: "Average O(1), worst O(n / buckets)", space: "O(buckets + keys)",
    followUp: "Collision athigama aana Java 8 HashMap bucket-a red-black tree-a maathum (O(log n) worst). Resize eppo, load factor 0.75 nu explain pannunga.",
  },
  {
    no: 3, title: "Number of Recent Calls", source: "LeetCode 933", difficulty: "Easy", pattern: "queue sliding time window", scenario: "Last X time-la evlo requests (rate limiter base)", companies: "Google, Amazon",
    question: "<p><code>ping(t)</code> call pannuvaanga, t strictly increasing (milliseconds). Ovvoru ping-um <code>[t-3000, t]</code> range-la evlo pings irukku nu return pannanum.</p>",
    example: "Input: ping(1), ping(100), ping(3001), ping(3002)\nOutput: 1, 2, 3, 3\nWhy: 3002-ku range [2,3002], adhanala t=1 out.",
    approach: "<ol><li><b>Brute force:</b> ella timestamps-um list-la vachu ovvoru ping-um full scan, O(n) per call.</li><li><b>Optimal:</b> t increasing, adhanala old timestamps queue front-la dhaan irukkum. New t-a rear-la add pannu, front &lt; t-3000 aa irukkura varaikkum poll pannu. Queue size = answer.</li><li>Bus stop analogy: 3 seconds-ku munnadi vandhavanga bus-la poyitaanga, queue-la irukkuravanga mattum count.</li><li><b>Dry run:</b> ping(3002): queue [1,100,3001,3002], 1 &lt; 2 so poll -> [100,3001,3002], size 3.</li></ol>",
    code: `static class RecentCounter {
    Deque<Integer> q = new ArrayDeque<>();
    int ping(int t) {
        q.offerLast(t);
        while (q.peekFirst() < t - 3000) q.pollFirst(); // window-ku veliya ponadhu remove
        return q.size();
    }
}`,
    time: "Amortized O(1) per ping", space: "O(W) W = window-la irukkura pings",
  },
  {
    no: 4, title: "Logger Rate Limiter", source: "LeetCode 359", difficulty: "Easy", pattern: "HashMap last-seen time", scenario: "Same message 10 seconds-ku oru thadava mattum (rate limiting)", companies: "Google, Amazon, Microsoft",
    question: "<p>Logger-ku <code>(timestamp, message)</code> stream varum (timestamp non-decreasing). Same message last 10 seconds-kulla print aagirundha <code>false</code>, illana print panni <code>true</code>. Adutha allowed time = timestamp + 10.</p>",
    example: "Input: (1,\"foo\"), (2,\"bar\"), (3,\"foo\"), (11,\"foo\")\nOutput: true, true, false, true",
    approach: "<ol><li>HashMap <code>message -&gt; next allowed timestamp</code>.</li><li>Message varum podhu: map-la illa or <code>timestamp &gt;= next</code> na allow, <code>next = timestamp + 10</code> update; illana false.</li><li><b>Dry run:</b> foo@1 -> next[foo]=11. foo@3: 3 &lt; 11, false. foo@11: 11 &gt;= 11, true, next = 21.</li><li>Memory concern: old messages map-la irundhe irukkum. Follow-up-ku queue vachu 10 sec mela aanadha clean pannalaam.</li></ol>",
    code: `static class Logger {
    Map<String, Integer> next = new HashMap<>();
    boolean shouldPrintMessage(int timestamp, String message) {
        Integer allowed = next.get(message);
        if (allowed != null && timestamp < allowed) return false; // innum 10 sec aagala
        next.put(message, timestamp + 10);
        return true;
    }
}`,
    time: "O(1) per call", space: "O(unique messages)",
    followUp: "Multi-threaded-a call pannaa? ConcurrentHashMap + compute() or synchronized. Memory bound pannanum-na queue + set vachu last 10 sec messages mattum vachukkalaam.",
  },
  {
    no: 5, title: "Kth Largest Element in a Stream", source: "LeetCode 703", difficulty: "Easy", pattern: "size-k min heap", scenario: "Stream-la order statistic maintain pannanum", companies: "Amazon, Facebook",
    question: "<p><code>k</code> and initial <code>nums</code> kudupaanga. <code>add(val)</code> ovvoru thadavaiyum stream-la ippo varaikkum vandha numbers-la k-th largest return pannanum.</p>",
    example: "Input: k = 3, nums = [4,5,8,2]; add(3), add(5), add(10), add(9), add(4)\nOutput: 4, 5, 5, 8, 8",
    approach: "<ol><li><b>Brute force:</b> ovvoru add-kum sort, O(n log n).</li><li><b>Optimal:</b> size k min-heap. Heap top = k-th largest. Puthu val vandha offer pannu, size k-a thaandina poll (chinnadha veliya podu).</li><li>Top-k leaderboard analogy: top 3 seats mattum, kadaisi seat-la irukkuravan dhaan answer.</li><li><b>Dry run:</b> heap [4,5,8] (2 poll aachu). add(3) -> [3,4,5,8] -> poll 3 -> top 4. add(5) -> [4,5,5,8] -> poll 4 -> top 5.</li></ol>",
    code: `static class KthLargest {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    int k;
    KthLargest(int k, int[] nums) {
        this.k = k;
        for (int x : nums) add(x);
    }
    int add(int val) {
        heap.offer(val);
        if (heap.size() > k) heap.poll(); // k-ku mela irundha chinnadha remove
        return heap.peek();
    }
}`,
    time: "O(log k) per add", space: "O(k)",
  },
