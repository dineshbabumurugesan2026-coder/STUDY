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
  {
    no: 6, title: "Min Stack", source: "LeetCode 155", difficulty: "Medium", pattern: "augmented stack (extra info per element)", scenario: "Stack-la O(1)-la min venum", companies: "Amazon, Google, Microsoft, Bloomberg",
    question: "<p><code>push</code>, <code>pop</code>, <code>top</code>, <code>getMin</code> ellam O(1)-la work aagura stack design pannanum.</p>",
    example: "Input: push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()\nOutput: -3, 0, -2",
    approach: "<ol><li><b>Brute force:</b> getMin-ku full stack scan, O(n).</li><li><b>Idea:</b> ovvoru element push pannum podhu 'indha level varaikkum min enna' nu kooda store pannrom: <code>{val, minSoFar}</code>. Pop pannaa min automatic-a pazhaya value-ku pogum.</li><li>Tiffin box stack analogy: ovvoru box mela oru sticker 'keezha irukkura ellathulayum chinna item idhu' nu.</li><li><b>Dry run:</b> push -2 -> [(-2,-2)], push 0 -> (0,-2), push -3 -> (-3,-3). getMin = -3. pop -> top (0,-2): top 0, getMin -2.</li></ol>",
    code: `static class MinStack {
    Deque<int[]> stack = new ArrayDeque<>(); // {val, min so far}
    void push(int val) {
        int min = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
        stack.push(new int[]{val, min});
    }
    void pop() { stack.pop(); }
    int top() { return stack.peek()[0]; }
    int getMin() { return stack.peek()[1]; }
}`,
    time: "O(1) every op", space: "O(n)",
    followUp: "O(1) extra space-la? 2*val - min encode trick (long use pannanum overflow avoid panna). Max Stack (LC 716) popMax kooda venum-na TreeMap + doubly linked list.",
  },
  {
    no: 7, title: "Range Sum Query - Mutable", source: "LeetCode 307", difficulty: "Medium", pattern: "segment tree (point update + range query)", scenario: "Update-um query-um mix-a varum", mustDo: true, companies: "Google, Amazon, Facebook",
    question: "<p>Array <code>nums</code>; <code>update(index, val)</code> and <code>sumRange(left, right)</code> rendum 3*10^4 thadava varaikkum call aagum. Rendum fast-a venum.</p>",
    example: "Input: nums = [1,3,5]; sumRange(0,2), update(1,2), sumRange(0,2)\nOutput: 9, 8",
    approach: "<ol><li><b>Brute force 1:</b> plain array, update O(1), query O(n). <b>Brute 2:</b> prefix sum, query O(1), update O(n). Rendulayum oru side O(n), total O(n*q) slow.</li><li><b>Segment tree:</b> ovvoru node oru range [l..r]-oda sum vachirukkum. Root = full array, children = left half / right half. Height log n.</li><li><b>update:</b> leaf varaikkum poi value maathu, thirumbi varum podhu parent sum recompute. O(log n).</li><li><b>query:</b> node range full-a query-kulla irundha node sum return; overlap illana 0; partial-na rendu child-kum po. O(log n).</li><li>Array size <code>4 * n</code> allocate pannunga (common mistake!).</li><li><b>Dry run:</b> [1,3,5]: tree[1]=9 (0..2), tree[2]=4 (0..1), tree[3]=5, leaves 1,3. update(1,2): leaf 3 -> 2, tree[2] 4 -> 3, tree[1] 9 -> 8. sumRange(0,2) = tree[1] = 8.</li></ol>",
    code: `static class NumArray {
    int n;
    int[] tree;
    NumArray(int[] nums) {
        n = nums.length;
        tree = new int[4 * Math.max(1, n)]; // 4n size safe
        if (n > 0) build(nums, 1, 0, n - 1);
    }
    void build(int[] a, int node, int l, int r) {
        if (l == r) { tree[node] = a[l]; return; }
        int m = (l + r) / 2;
        build(a, 2 * node, l, m);
        build(a, 2 * node + 1, m + 1, r);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    void update(int index, int val) { update(1, 0, n - 1, index, val); }
    void update(int node, int l, int r, int idx, int val) {
        if (l == r) { tree[node] = val; return; }
        int m = (l + r) / 2;
        if (idx <= m) update(2 * node, l, m, idx, val);
        else update(2 * node + 1, m + 1, r, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1]; // parent recompute
    }
    int sumRange(int left, int right) { return query(1, 0, n - 1, left, right); }
    int query(int node, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;              // overlap illa
        if (ql <= l && r <= qr) return tree[node];   // full overlap
        int m = (l + r) / 2;                         // partial: rendu pakkamum
        return query(2 * node, l, m, ql, qr) + query(2 * node + 1, m + 1, r, ql, qr);
    }
}`,
    time: "Build O(n), update O(log n), query O(log n)", space: "O(4n)",
    followUp: "Same problem Fenwick tree (BIT)-la: update(i, val - old) then prefix(r+1) - prefix(l). Code chinnadhu, constant kammi. Range update venum-na lazy propagation (problem 28).",
  },
  {
    no: 8, title: "Corporate Flight Bookings", source: "LeetCode 1109", difficulty: "Medium", pattern: "difference array (offline range update)", scenario: "Range update neraya, query kadaisila mattum", companies: "Amazon, Goldman Sachs",
    question: "<p>n flights (1..n). <code>bookings[i] = [first, last, seats]</code> na first to last flights ellathukkum seats add pannanum. Kadaisila ovvoru flight-oda total seats array return pannanum.</p>",
    example: "Input: bookings = [[1,2,10],[2,3,20],[2,5,25]], n = 5\nOutput: [10,55,45,25,25]",
    approach: "<ol><li><b>Brute force:</b> ovvoru booking-kum first..last loop, O(n*q).</li><li><b>Difference array:</b> range [l..r]-ku +v na <code>diff[l] += v</code>, <code>diff[r+1] -= v</code>. Kadaisila prefix sum eduthaa ovvoru index value kidaikkum.</li><li>Yen work aagudhu: prefix sum l-la irundhu v add aagi, r+1-la cancel aagudhu.</li><li>Segment tree lazy propagation-oda offline version idhu: ella updates mudinja apram dhaan query-na idhu podhum.</li><li><b>Dry run:</b> diff (0-index): [10,45,-10,-20,0] -> prefix [10,55,45,25,25].</li></ol>",
    code: `int[] corpFlightBookings(int[][] bookings, int n) {
    int[] diff = new int[n + 1];
    for (int[] b : bookings) {
        diff[b[0] - 1] += b[2]; // range start-la add
        diff[b[1]] -= b[2];     // range mudinja apram cancel
    }
    int[] ans = new int[n];
    int run = 0;
    for (int i = 0; i < n; i++) { run += diff[i]; ans[i] = run; }
    return ans;
}`,
    time: "O(n + q)", space: "O(n)",
    followUp: "Updates-um queries-um interleave-a vandha difference array podhaadhu: BIT on difference array or lazy segment tree.",
  },
  {
    no: 9, title: "Number of Provinces", source: "LeetCode 547", difficulty: "Medium", pattern: "Union-Find (count components)", scenario: "Connected groups count pannanum", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>n x n matrix <code>isConnected</code>; <code>isConnected[i][j] = 1</code> na city i and j directly connected. Directly or indirectly connected cities oru province. Total provinces count return pannanum.</p>",
    example: "Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]\nOutput: 2\nWhy: {0,1} and {2}",
    approach: "<ol><li>DFS/BFS kooda podhum, aana Union-Find template-a practice panna best problem.</li><li>Start-la <code>count = n</code> (ovvoru city thani group). <code>parent[i] = i</code>.</li><li>Ovvoru edge (i, j)-kum union: roots different-na merge, <code>count--</code>.</li><li><b>Path compression</b> (find-la parent-a root-ku point pannrom) + <b>union by rank</b> (chinna tree-a periya tree keezha) = almost O(1) (inverse Ackermann).</li><li>Family tree analogy: ovvoru family-kum oru thalaivar (root); rendu per same family-a nu thalaivar compare pannaa podhum.</li><li><b>Dry run:</b> count 3. edge(0,1): roots 0,1 diff -> merge, count 2. city 2 thaniya, answer 2.</li></ol>",
    code: `int findCircleNum(int[][] isConnected) {
    int n = isConnected.length;
    int[] parent = new int[n], rank = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int count = n;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (isConnected[i][j] == 1 && union(parent, rank, i, j)) count--;
    return count;
}
int find(int[] parent, int x) {
    if (parent[x] != x) parent[x] = find(parent, parent[x]); // path compression
    return parent[x];
}
boolean union(int[] parent, int[] rank, int a, int b) {
    int ra = find(parent, a), rb = find(parent, b);
    if (ra == rb) return false;                   // already same group
    if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra;                              // chinna tree periya tree keezha
    if (rank[ra] == rank[rb]) rank[ra]++;
    return true;
}`,
    time: "O(n^2 * α(n))", space: "O(n)",
  },
  {
    no: 10, title: "Redundant Connection", source: "LeetCode 684", difficulty: "Medium", pattern: "Union-Find (cycle detection)", scenario: "Undirected graph-la cycle create pannura edge", companies: "Google, Amazon",
    question: "<p>Tree-la (n nodes, 1..n) oru extra edge add pannirukkaanga. Edges list kudupaanga. Adha remove panna tree aagura edge-a return pannanum; neraya irundha input-la kadaisiya varuradhu.</p>",
    example: "Input: edges = [[1,2],[1,3],[2,3]]\nOutput: [2,3]",
    approach: "<ol><li><b>Brute force:</b> ovvoru edge-a remove panni DFS-la tree-a check, O(n^2).</li><li><b>Union-Find:</b> edges order-la union pannrom. Union pannum podhu rendu end-um already same root-na, indha edge cycle create pannudhu; adhu dhaan answer.</li><li>Order-la process pannradhaala 'kadaisiya varum' condition automatic-a satisfy aagum.</li><li><b>Dry run:</b> [1,2] merge, [1,3] merge, [2,3]: find(2) = find(3) = same root -> return [2,3].</li></ol>",
    code: `int[] findRedundantConnection(int[][] edges) {
    int n = edges.length;
    int[] parent = new int[n + 1];
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int[] e : edges) {
        int ra = find(parent, e[0]), rb = find(parent, e[1]);
        if (ra == rb) return e;   // already connected, cycle!
        parent[ra] = rb;
    }
    return new int[0];
}
int find(int[] p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } // path halving
    return x;
}`,
    time: "O(n * α(n))", space: "O(n)",
    followUp: "Directed version (LC 685 Redundant Connection II): indegree 2 node case-um cycle case-um thaniya handle pannanum.",
  },
  {
    no: 11, title: "Accounts Merge", source: "LeetCode 721", difficulty: "Medium", pattern: "Union-Find on string keys", scenario: "Common item vachu groups merge pannanum", mustDo: true, companies: "Facebook, Google, Amazon, Microsoft",
    question: "<p><code>accounts[i] = [name, email1, email2, ...]</code>. Rendu accounts-la oru common email irundhaa same person. Merge panni, ovvoru person-kum <code>[name, sorted emails...]</code> return pannanum. Same name irundhaalum different person aagalaam.</p>",
    example: "Input: [[\"John\",\"a@m\",\"b@m\"],[\"John\",\"c@m\"],[\"John\",\"b@m\",\"d@m\"]]\nOutput: [[\"John\",\"a@m\",\"b@m\",\"d@m\"],[\"John\",\"c@m\"]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru pair accounts-um compare, O(n^2 * k), slow.</li><li><b>Idea:</b> account index-a DSU node-a vachukkalaam. HashMap <code>email -&gt; first account index</code>. Email already map-la irundhaa current account-a andha account kooda union.</li><li>Apram ovvoru email-um <code>find(owner)</code> root group-ku poradhu; TreeSet-la sorted-a collect.</li><li>Answer: root account-oda name + sorted emails.</li><li><b>Dry run:</b> acc0 a,b own pannudhu. acc1 c own. acc2: b already acc0-ku -> union(2,0); d -> acc2. Groups: root0 {a,b,d}, root1 {c}.</li></ol>",
    code: `List<List<String>> accountsMerge(List<List<String>> accounts) {
    int n = accounts.size();
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    Map<String, Integer> owner = new HashMap<>();
    for (int i = 0; i < n; i++) {
        for (int j = 1; j < accounts.get(i).size(); j++) {
            String email = accounts.get(i).get(j);
            if (owner.containsKey(email)) parent[find(parent, i)] = find(parent, owner.get(email)); // union
            else owner.put(email, i);
        }
    }
    Map<Integer, TreeSet<String>> groups = new HashMap<>();
    for (Map.Entry<String, Integer> e : owner.entrySet())
        groups.computeIfAbsent(find(parent, e.getValue()), k -> new TreeSet<>()).add(e.getKey());
    List<List<String>> res = new ArrayList<>();
    for (Map.Entry<Integer, TreeSet<String>> g : groups.entrySet()) {
        List<String> acc = new ArrayList<>();
        acc.add(accounts.get(g.getKey()).get(0)); // name
        acc.addAll(g.getValue());                 // sorted emails
        res.add(acc);
    }
    return res;
}
int find(int[] p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}`,
    time: "O(E log E) E = total emails (sorting)", space: "O(E)",
    followUp: "Same problem DFS-la: email-email graph build panni components edukkalaam. Interviewer edhu better nu ketta, DSU incremental merges-ku natural nu sollunga.",
  },
  {
    no: 12, title: "Most Stones Removed with Same Row or Column", source: "LeetCode 947", difficulty: "Medium", pattern: "Union-Find (row and column as nodes)", scenario: "Coordinates-a nodes-a maathi union", companies: "Google, Amazon",
    question: "<p>2D plane-la n stones <code>[x, y]</code>. Oru stone-oda same row or same column-la innoru stone irundhaa adha remove pannalaam. Max evlo stones remove pannalaam?</p>",
    example: "Input: stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]\nOutput: 5\nWhy: ellam oru component, 6 - 1 = 5",
    approach: "<ol><li><b>Key insight:</b> oru connected component-la (same row/col vachu connected) ellathaiyum remove panni oru stone mattum vida mudiyum. Answer = <code>n - components</code>.</li><li><b>Brute force:</b> stones-a nodes-a vachu ovvoru pair compare, O(n^2).</li><li><b>Trick:</b> stone (x, y) = row x and column y-a connect pannura edge. Row node = x, column node = y + 10001 (overlap avoid). Union(x, y+10001).</li><li>HashMap parent; new node vandha <code>comps++</code>, successful union-ku <code>comps--</code>.</li><li><b>Dry run:</b> example-la rows 0,1,2 and cols 0,1,2 ellam connect aagudhu -> comps 1 -> 6 - 1 = 5.</li></ol>",
    code: `Map<Integer, Integer> parent = new HashMap<>();
int comps = 0;
int removeStones(int[][] stones) {
    parent.clear();
    comps = 0;
    for (int[] s : stones) union(s[0], s[1] + 10001); // row node, column node
    return stones.length - comps;
}
int find(int x) {
    if (!parent.containsKey(x)) { parent.put(x, x); comps++; } // puthu node
    int p = parent.get(x);
    if (p != x) { p = find(p); parent.put(x, p); }           // path compression
    return p;
}
void union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra != rb) { parent.put(ra, rb); comps--; }
}`,
    time: "O(n * α(n))", space: "O(n)",
  },
  {
    no: 13, title: "Range Minimum Query (Sparse Table)", source: "Classic", difficulty: "Medium", pattern: "sparse table (static RMQ)", scenario: "Static array-la O(1) range min", companies: "Google, Codenation, DE Shaw",
    question: "<p>Static array <code>arr</code> (updates illa) and neraya queries <code>(l, r)</code>. Ovvoru query-kum <code>min(arr[l..r])</code> O(1)-la return pannanum.</p>",
    example: "Input: arr = [5,2,4,7,1,3], queries (0,2), (1,4), (3,5)\nOutput: 2, 1, 1",
    approach: "<ol><li><b>Brute force:</b> ovvoru query O(n). Segment tree O(log n). Updates illana innum fast-a pannalaam.</li><li><b>Sparse table:</b> <code>st[k][i] = min(arr[i .. i + 2^k - 1])</code>. Build: <code>st[k][i] = min(st[k-1][i], st[k-1][i + 2^(k-1)])</code>. O(n log n).</li><li><b>Query:</b> <code>k = log2(r - l + 1)</code>. Rendu overlapping blocks <code>[l, l+2^k-1]</code> and <code>[r-2^k+1, r]</code> full range-a cover pannum. Min idempotent (overlap paravaala), adhanala O(1).</li><li>Sum-ku overlap trick work aagadhu (double count); adhukku prefix sum.</li><li><b>Dry run:</b> (1,4): len 4, k=2: min(st[2][1], st[2][1]) = min(2,4,7,1) = 1.</li></ol>",
    code: `static class SparseTable {
    int[][] st;
    int[] log;
    SparseTable(int[] arr) {
        int n = arr.length;
        log = new int[n + 1];
        for (int i = 2; i <= n; i++) log[i] = log[i / 2] + 1;
        int K = log[Math.max(1, n)] + 1;
        st = new int[K][n];
        st[0] = arr.clone();
        for (int k = 1; k < K; k++)
            for (int i = 0; i + (1 << k) <= n; i++)
                st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]); // rendu half-oda min
    }
    int query(int l, int r) {
        int k = log[r - l + 1];
        return Math.min(st[k][l], st[k][r - (1 << k) + 1]); // overlapping blocks, min-ku ok
    }
}`,
    time: "Build O(n log n), query O(1)", space: "O(n log n)",
    followUp: "Update vandha sparse table full rebuild venum, adhanala segment tree. LCA-um Euler tour + sparse table-la O(1) pannalaam.",
  },
  {
    no: 14, title: "LRU Cache", source: "LeetCode 146", difficulty: "Medium", pattern: "HashMap + doubly linked list", scenario: "Cache eviction: least recently used", mustDo: true, companies: "Amazon, Google, Microsoft, Facebook, Flipkart, Zoho",
    question: "<p>Capacity kudupaanga. <code>get(key)</code> (illana -1) and <code>put(key, value)</code> rendum O(1)-la venum. Capacity full aana, romba naal use aagaadha (least recently used) key-a evict pannanum. get-um use-a count aagum.</p>",
    example: "Input: capacity 2; put(1,1), put(2,2), get(1), put(3,3), get(2), put(4,4), get(1), get(3), get(4)\nOutput: 1, -1, -1, 3, 4\nWhy: put(3) pannum podhu 2 dhaan LRU (1 recent-a get aachu), adhanala 2 evict.",
    approach: "<ol><li><b>Brute force:</b> list-la order maintain panni ovvoru access-kum element-a thedi move pannradhu O(n).</li><li><b>HashMap</b> key -&gt; node: O(1) lookup. <b>Doubly linked list</b>: head pakkam = most recent, tail pakkam = LRU. Node-a O(1)-la remove panni head-ku move pannalaam (prev pointer irukkradhaala).</li><li>Dummy head and tail nodes vachaa null checks illa.</li><li>get: node irundhaa remove + addFront, value return. put: irundhaa update + move; illana new node addFront; size &gt; cap na tail.prev-a remove, map-la irundhum remove.</li><li>Phone-la recent apps list analogy: open panna app munnadi varum, kadaisila irukkradhu close aagum.</li><li><b>Dry run:</b> list after put(1),put(2): [2,1]. get(1) -> [1,2]. put(3): [3,1,2] size 3 &gt; 2, tail 2 evict -> [3,1].</li></ol>",
    code: `static class LRUCache {
    static class DNode { int key, val; DNode prev, next; DNode(int k, int v) { key = k; val = v; } }
    Map<Integer, DNode> map = new HashMap<>();
    DNode head = new DNode(0, 0), tail = new DNode(0, 0); // dummies
    int cap;
    LRUCache(int capacity) { cap = capacity; head.next = tail; tail.prev = head; }
    void remove(DNode d) { d.prev.next = d.next; d.next.prev = d.prev; }
    void addFront(DNode d) { d.next = head.next; d.prev = head; head.next.prev = d; head.next = d; }
    int get(int key) {
        DNode d = map.get(key);
        if (d == null) return -1;
        remove(d); addFront(d); // recent-a use aachu, front-ku move
        return d.val;
    }
    void put(int key, int value) {
        DNode d = map.get(key);
        if (d != null) { d.val = value; remove(d); addFront(d); return; }
        d = new DNode(key, value);
        map.put(key, d); addFront(d);
        if (map.size() > cap) {           // full, LRU = tail.prev evict
            DNode lru = tail.prev;
            remove(lru); map.remove(lru.key);
        }
    }
}`,
    time: "O(1) get / put", space: "O(capacity)",
    followUp: "Java-la LinkedHashMap(cap, 0.75f, true) + removeEldestEntry override panni 5 lines-la pannalaam, aana interview-la own list-a expect pannuvaanga. Thread-safe? lock or segment-wise locking. TTL support-um kekalaam.",
  },
  {
    no: 15, title: "Insert Delete GetRandom O(1)", source: "LeetCode 380", difficulty: "Medium", pattern: "HashMap + ArrayList (swap with last)", scenario: "Random access + O(1) delete", mustDo: true, companies: "Amazon, Google, Facebook, LinkedIn",
    question: "<p><code>RandomizedSet</code>: <code>insert(val)</code> (already irundhaa false), <code>remove(val)</code> (illana false), <code>getRandom()</code> (ovvoru element-um equal probability). Ellam average O(1).</p>",
    example: "Input: insert(1), remove(2), insert(2), getRandom(), remove(1), insert(2), getRandom()\nOutput: true, false, true, 1 or 2, true, false, 2",
    approach: "<ol><li>HashSet mattum: insert/remove O(1), aana random index-la edukka mudiyaadhu.</li><li>ArrayList mattum: random O(1), aana remove O(n).</li><li><b>Combine:</b> list values store pannum, map <code>val -&gt; index</code>.</li><li><b>Remove trick:</b> remove panna vendiya element-oda place-la last element-a podu, map-la adhoda index update, apram last-a remove (O(1)).</li><li><b>Dry run:</b> list [1,2,3], map {1:0,2:1,3:2}. remove(1): last=3 -> list[0]=3, map{3:0}, remove last -> [3,2], map {3:0,2:1}.</li></ol>",
    code: `static class RandomizedSet {
    Map<Integer, Integer> pos = new HashMap<>();
    List<Integer> list = new ArrayList<>();
    Random rnd = new Random();
    boolean insert(int val) {
        if (pos.containsKey(val)) return false;
        pos.put(val, list.size());
        list.add(val);
        return true;
    }
    boolean remove(int val) {
        Integer i = pos.get(val);
        if (i == null) return false;
        int last = list.get(list.size() - 1);
        list.set(i, last);          // last element-a hole-la podu
        pos.put(last, i);
        list.remove(list.size() - 1); // end-la remove O(1)
        pos.remove(val);
        return true;
    }
    int getRandom() { return list.get(rnd.nextInt(list.size())); }
}`,
    time: "O(1) average all ops", space: "O(n)",
    followUp: "Duplicates allowed (LC 381): map val -&gt; Set of indices. pos.put(last, i)-ku munnadi pos.remove(val) pannaa val == last case-la bug varum, order kavanam.",
  },
  {
    no: 16, title: "Time Based Key-Value Store", source: "LeetCode 981", difficulty: "Medium", pattern: "HashMap + TreeMap floor (or binary search)", scenario: "Versioned values: timestamp-ku munnadi latest", companies: "Google, Amazon, Netflix, Uber",
    question: "<p><code>set(key, value, timestamp)</code> and <code>get(key, timestamp)</code>. get-ku <code>timestamp_prev &lt;= timestamp</code> aana largest timestamp_prev-oda value return; illana \"\". set timestamps strictly increasing.</p>",
    example: "Input: set(\"foo\",\"bar\",1), get(\"foo\",1), get(\"foo\",3), set(\"foo\",\"bar2\",4), get(\"foo\",4), get(\"foo\",5)\nOutput: \"bar\", \"bar\", \"bar2\", \"bar2\"",
    approach: "<ol><li><b>Brute force:</b> key-oda list-a linear scan, O(n) per get.</li><li><b>Idea:</b> key -&gt; TreeMap&lt;timestamp, value&gt;. get = <code>floorEntry(timestamp)</code>: timestamp-ku samam or keezha irukkura biggest. O(log n).</li><li>Timestamps increasing-a varudhu, adhanala ArrayList + manual binary search kooda podhum (insert O(1)). Interviewer adha expect pannalaam.</li><li>Git commit history analogy: 'indha time-la code eppadi irundhuchu' = andha time-ku munnadi last commit.</li><li><b>Dry run:</b> foo: {1:bar, 4:bar2}. get(3) -> floor 1 -> bar. get(5) -> floor 4 -> bar2.</li></ol>",
    code: `static class TimeMap {
    Map<String, TreeMap<Integer, String>> store = new HashMap<>();
    void set(String key, String value, int timestamp) {
        store.computeIfAbsent(key, k -> new TreeMap<>()).put(timestamp, value);
    }
    String get(String key, int timestamp) {
        TreeMap<Integer, String> t = store.get(key);
        if (t == null) return "";
        Map.Entry<Integer, String> e = t.floorEntry(timestamp); // <= timestamp-la latest
        return e == null ? "" : e.getValue();
    }
}`,
    time: "set O(log n), get O(log n)", space: "O(total sets)",
  },
  {
    no: 17, title: "Design Hit Counter", source: "LeetCode 362", difficulty: "Medium", pattern: "circular buckets (fixed time window)", scenario: "Last 5 minutes hits count, high traffic", mustDo: true, companies: "Dropbox, Google, Amazon, Microsoft",
    question: "<p><code>hit(timestamp)</code> and <code>getHits(timestamp)</code>; timestamp seconds-la, non-decreasing. getHits last 300 seconds-la (<code>(timestamp-300, timestamp]</code>) hits count return pannanum. Same second-la neraya hits varalaam.</p>",
    example: "Input: hit(1), hit(2), hit(3), getHits(4), hit(300), getHits(300), getHits(301)\nOutput: 3, 4, 3",
    approach: "<ol><li><b>Simple:</b> queue of timestamps (problem 3 maadhiri). Aana ovvoru hit-um oru entry, million hits/sec-ku memory explode aagum.</li><li><b>Scalable:</b> 300 buckets circular array. <code>i = timestamp % 300</code>. <code>times[i] != timestamp</code> na adhu pazhaya cycle, reset: <code>times[i] = timestamp, hits[i] = 1</code>; illana <code>hits[i]++</code>.</li><li>getHits: 300 buckets-um paaru, <code>timestamp - times[i] &lt; 300</code> aanadha mattum add.</li><li>Clock analogy: 300 slots irukkura round clock, oru round mudinja pazhaya slot overwrite.</li><li><b>Dry run:</b> getHits(301): bucket1 time 1, 301-1 = 300 not &lt; 300 -&gt; skip. Others 2,3,300 -&gt; 3.</li></ol>",
    code: `static class HitCounter {
    int[] times = new int[300], hits = new int[300];
    void hit(int timestamp) {
        int i = timestamp % 300;
        if (times[i] != timestamp) { times[i] = timestamp; hits[i] = 1; } // pazhaya round, reset
        else hits[i]++;
    }
    int getHits(int timestamp) {
        int total = 0;
        for (int i = 0; i < 300; i++)
            if (timestamp - times[i] < 300) total += hits[i]; // window-kulla irundha mattum
        return total;
    }
}`,
    time: "hit O(1), getHits O(300) = O(1)", space: "O(300) fixed",
    followUp: "Concurrent hits-ku AtomicInteger arrays or per-bucket lock. Distributed-na ovvoru server local counter, aggregator sum pannum. Window 1 hour, granularity seconds-na buckets 3600.",
  },
  {
    no: 18, title: "Rate Limiter (Token Bucket)", source: "Classic (system design coding round)", difficulty: "Medium", pattern: "lazy refill on access", scenario: "N requests per second allow pannanum, burst kooda handle", companies: "Uber, Stripe, Amazon, Atlassian, Flipkart",
    question: "<p>Rate limiter design pannanum: bucket <code>capacity</code> tokens vachirukkum, <code>refillPerSecond</code> rate-la tokens fill aagum (capacity-ku mela illa). <code>allow(nowMs)</code>: oru token irundhaa eduthuttu true, illana false.</p>",
    example: "Input: capacity 2, refill 1/sec; allow(0), allow(0), allow(0), allow(1000)\nOutput: true, true, false, true\nWhy: 2 tokens burst-la poachu, 1 sec apram 1 token refill.",
    approach: "<ol><li><b>Naive:</b> background thread ovvoru second-um tokens add pannum. Thread cost, many users-ku waste.</li><li><b>Lazy refill:</b> last refill time store pannu. Request vandhaa <code>tokens = min(cap, tokens + elapsed * rate)</code> calculate, apram check. Thread venaam, O(1).</li><li>Alternatives sollunga: fixed window counter (boundary-la 2x burst problem), sliding window log (accurate, memory athigam), sliding window counter (approx), leaky bucket (constant output rate).</li><li>Water tank analogy: tap constant-a thanni fill pannum, ovvoru request oru cup edukkum, tank full-na overflow.</li><li><b>Dry run:</b> t=0 tokens 2 -> 1 -> 0, third false. t=1000: +1 -> 1 -> allow, tokens 0.</li></ol>",
    code: `static class TokenBucket {
    final double capacity, refillPerMs;
    double tokens;
    long last;
    TokenBucket(int capacity, double refillPerSecond, long nowMs) {
        this.capacity = capacity;
        this.refillPerMs = refillPerSecond / 1000.0;
        this.tokens = capacity;
        this.last = nowMs;
    }
    synchronized boolean allow(long nowMs) {
        tokens = Math.min(capacity, tokens + (nowMs - last) * refillPerMs); // lazy refill
        last = nowMs;
        if (tokens >= 1) { tokens -= 1; return true; }
        return false;
    }
}`,
    time: "O(1) per request", space: "O(1) per user (Map<userId, TokenBucket> for many users)",
    followUp: "Distributed rate limiter: Redis-la tokens + timestamp, Lua script vachu atomic update. Per-user / per-API limits, 429 response, Retry-After header.",
  },
  {
    no: 19, title: "Design Twitter", source: "LeetCode 355", difficulty: "Medium", pattern: "HashMap + heap (merge k sorted lists)", scenario: "News feed: k users-oda latest posts merge", companies: "Amazon, Twitter, Microsoft",
    question: "<p><code>postTweet(userId, tweetId)</code>, <code>getNewsFeed(userId)</code> (user + avanga follow pannuravanga tweets-la most recent 10, new to old), <code>follow</code>, <code>unfollow</code>.</p>",
    example: "Input: post(1,5), feed(1), follow(1,2), post(2,6), feed(1), unfollow(1,2), feed(1)\nOutput: [5], [6,5], [5]",
    approach: "<ol><li>Global <code>time</code> counter ovvoru tweet-kum (order theriya).</li><li>user -&gt; list of {time, tweetId} (append, adhanala already time order). user -&gt; Set followees.</li><li><b>Brute force:</b> ella relevant tweets-um collect panni sort, O(T log T).</li><li><b>Optimal:</b> idhu merge k sorted lists. Ovvoru user list-oda last tweet-a max-heap-la podu. Pop panni answer-la add, andha user-oda previous tweet-a push. 10 aana stop. O(F + 10 log F).</li><li><b>Dry run:</b> feed(1) after follow: heap {(t1,6,u2),(t0,5,u1)} -&gt; pop 6, pop 5 -&gt; [6,5].</li></ol>",
    code: `static class Twitter {
    int time = 0;
    Map<Integer, List<int[]>> tweets = new HashMap<>();    // user -> {time, tweetId}
    Map<Integer, Set<Integer>> follows = new HashMap<>();
    void postTweet(int userId, int tweetId) {
        tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[]{time++, tweetId});
    }
    List<Integer> getNewsFeed(int userId) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[0] - a[0]); // {time, tweetId, user, index}
        Set<Integer> users = new HashSet<>(follows.getOrDefault(userId, Collections.emptySet()));
        users.add(userId);
        for (int u : users) {
            List<int[]> t = tweets.get(u);
            if (t != null && !t.isEmpty()) {
                int i = t.size() - 1;
                pq.offer(new int[]{t.get(i)[0], t.get(i)[1], u, i}); // ovvoru user-oda latest
            }
        }
        List<Integer> res = new ArrayList<>();
        while (!pq.isEmpty() && res.size() < 10) {
            int[] top = pq.poll();
            res.add(top[1]);
            int i = top[3] - 1;
            if (i >= 0) {
                int[] nx = tweets.get(top[2]).get(i);
                pq.offer(new int[]{nx[0], nx[1], top[2], i}); // adhe user-oda adutha old tweet
            }
        }
        return res;
    }
    void follow(int followerId, int followeeId) {
        if (followerId != followeeId) follows.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId);
    }
    void unfollow(int followerId, int followeeId) {
        Set<Integer> s = follows.get(followerId);
        if (s != null) s.remove(followeeId);
    }
}`,
    time: "post O(1), feed O(F + 10 log F), follow O(1)", space: "O(users + tweets + edges)",
    followUp: "Real system: fan-out on write (followers feed-la push) vs fan-out on read (idhu). Celebrity users-ku hybrid.",
  },
  {
    no: 20, title: "My Calendar I", source: "LeetCode 729", difficulty: "Medium", pattern: "TreeMap floor / ceiling", scenario: "Interval overlap check online-a", mustDo: true, companies: "Google, Uber, Amazon",
    question: "<p><code>book(start, end)</code> half-open interval <code>[start, end)</code>. Already booked edhoda kooda overlap aana false (book pannaadha), illana book panni true.</p>",
    example: "Input: book(10,20), book(15,25), book(20,30)\nOutput: true, false, true\nWhy: [15,25) overlaps [10,20); [20,30) just touches, ok.",
    approach: "<ol><li><b>Brute force:</b> ella bookings-um list-la vachu ovvondraiyum check: <code>s &lt; e2 &amp;&amp; s2 &lt; e</code> na overlap. O(n) per book, O(n^2) total.</li><li><b>TreeMap start -&gt; end:</b> namma start-ku just munnadi irukkura booking (<code>floorKey(start)</code>) end &gt; start na overlap. Just pinnadi irukkura booking (<code>ceilingKey(start)</code>) start &lt; end na overlap.</li><li>Rendum illana put. O(log n).</li><li>Meeting room booking analogy: munnadi meeting mudinjaacha, adutha meeting namma mudiyradhukku munnadi start aagudha nu mattum paarunga.</li><li><b>Dry run:</b> {10:20}. book(15,25): floor(15)=10, end 20 &gt; 15 -&gt; false. book(20,30): floor 10, 20 &gt; 20? illa; ceiling(20) null -&gt; true.</li></ol>",
    code: `static class MyCalendar {
    TreeMap<Integer, Integer> cal = new TreeMap<>(); // start -> end
    boolean book(int start, int end) {
        Integer prev = cal.floorKey(start);
        if (prev != null && cal.get(prev) > start) return false; // munnadi booking innum mudiyala
        Integer next = cal.ceilingKey(start);
        if (next != null && next < end) return false;            // adutha booking namma kulla start
        cal.put(start, end);
        return true;
    }
}`,
    time: "O(log n) per book", space: "O(n)",
    followUp: "My Calendar II (double booking ok, triple illa) and III (max overlap k): TreeMap-la start +1, end -1 sweep line, or segment tree with lazy propagation.",
  },
  {
    no: 21, title: "Snapshot Array", source: "LeetCode 1146", difficulty: "Medium", pattern: "per-index version history + floor search", scenario: "Copy pannama snapshots (persistent idea)", mustDo: true, companies: "Google, Amazon",
    question: "<p>Length n array (initial 0). <code>set(index, val)</code>, <code>snap()</code> (snap_id return, 0 la irundhu), <code>get(index, snap_id)</code>: andha snapshot edutha podhu index-la irundha value.</p>",
    example: "Input: SnapshotArray(3), set(0,5), snap(), set(0,6), get(0,0)\nOutput: snap() = 0, get = 5",
    approach: "<ol><li><b>Brute force:</b> ovvoru snap()-kum full array copy. O(n) per snap, 5*10^4 snaps-ku memory blast.</li><li><b>Idea:</b> maaruna index-ku mattum history store pannu. Ovvoru index-kum TreeMap <code>snapId -&gt; value</code>. set = current snapId-ku put (same snap-la overwrite).</li><li>get(index, s) = <code>floorEntry(s)</code>: s-ku samam or munnadi last change. Illana 0.</li><li>Git maadhiri: full copy illa, changes (diffs) mattum.</li><li><b>Dry run:</b> set(0,5) -&gt; idx0 {0:5}. snap -&gt; 0, snapId 1. set(0,6) -&gt; {0:5, 1:6}. get(0,0) -&gt; floor(0) = 5.</li></ol>",
    code: `static class SnapshotArray {
    List<TreeMap<Integer, Integer>> hist = new ArrayList<>();
    int snapId = 0;
    SnapshotArray(int length) {
        for (int i = 0; i < length; i++) hist.add(new TreeMap<>());
    }
    void set(int index, int val) { hist.get(index).put(snapId, val); } // current version-la write
    int snap() { return snapId++; }
    int get(int index, int snap_id) {
        Map.Entry<Integer, Integer> e = hist.get(index).floorEntry(snap_id);
        return e == null ? 0 : e.getValue();
    }
}`,
    time: "set O(log s), snap O(1), get O(log s)", space: "O(n + total sets)",
    followUp: "TreeMap badhila ArrayList&lt;int[]&gt; + binary search use pannaa constant kammi (snapIds increasing order-la dhaan varum).",
  },
  {
    no: 22, title: "LFU Cache", source: "LeetCode 460", difficulty: "Hard", pattern: "HashMap + frequency buckets (LinkedHashSet) + minFreq", scenario: "Cache eviction: least frequently used, tie-na LRU", mustDo: true, companies: "Amazon, Google, Microsoft, Uber",
    question: "<p>Capacity kudupaanga. <code>get</code> / <code>put</code> O(1). Full aana least frequently used key evict; same frequency-la tie-na adhula least recently used key evict. get and put rendum frequency-a +1 pannum.</p>",
    example: "Input: cap 2; put(1,1), put(2,2), get(1), put(3,3), get(2), get(3), put(4,4), get(1), get(3), get(4)\nOutput: 1, -1, 3, -1, 3, 4\nWhy: put(3): freq{1:2, 2:1} -&gt; 2 evict. put(4): freq{1:2, 3:2} tie, 1 older -&gt; 1 evict.",
    approach: "<ol><li><b>Brute force:</b> ovvoru eviction-kum ella keys scan panni min freq + oldest, O(n).</li><li><b>Structures:</b> <code>kv: key -&gt; {value, freq}</code>; <code>buckets: freq -&gt; LinkedHashSet of keys</code> (insertion order = LRU order within same freq); <code>minFreq</code>.</li><li><b>touch(key):</b> freq f bucket-la irundhu remove, f+1 bucket-la add. f bucket empty aagi f == minFreq na <code>minFreq++</code>.</li><li><b>put new key:</b> full-na <code>buckets[minFreq]</code>-oda first key evict. Apram new key freq 1, <code>minFreq = 1</code> (puthu key eppovume min).</li><li>Library book analogy: kammiya borrow aana book shelf-la irundhu remove, tie-na romba naal touch aagaadhadhu.</li><li><b>Dry run:</b> after get(1): b{1:[2], 2:[1]}, minFreq 1. put(3): evict first of b[1] = 2. b{1:[3],2:[1]}.</li></ol>",
    code: `static class LFUCache {
    int cap, minFreq = 0;
    Map<Integer, int[]> kv = new HashMap<>();                     // key -> {value, freq}
    Map<Integer, LinkedHashSet<Integer>> buckets = new HashMap<>(); // freq -> keys (LRU order)
    LFUCache(int capacity) { cap = capacity; }
    void touch(int key) {
        int[] e = kv.get(key);
        int f = e[1];
        LinkedHashSet<Integer> set = buckets.get(f);
        set.remove(key);
        if (set.isEmpty()) { buckets.remove(f); if (minFreq == f) minFreq++; } // min bucket kaali
        e[1] = f + 1;
        buckets.computeIfAbsent(f + 1, k -> new LinkedHashSet<>()).add(key);
    }
    int get(int key) {
        if (!kv.containsKey(key)) return -1;
        touch(key);
        return kv.get(key)[0];
    }
    void put(int key, int value) {
        if (cap <= 0) return;
        if (kv.containsKey(key)) { kv.get(key)[0] = value; touch(key); return; }
        if (kv.size() == cap) {
            LinkedHashSet<Integer> set = buckets.get(minFreq);
            int evict = set.iterator().next(); // min freq-la oldest
            set.remove(evict);
            if (set.isEmpty()) buckets.remove(minFreq);
            kv.remove(evict);
        }
        kv.put(key, new int[]{value, 1});
        buckets.computeIfAbsent(1, k -> new LinkedHashSet<>()).add(key);
        minFreq = 1; // puthu key freq 1
    }
}`,
    time: "O(1) get / put", space: "O(capacity)",
    followUp: "capacity 0 edge case marakkaadheenga. LinkedHashSet illama pannunga nu sonna: freq node-ku own doubly linked list (LRU problem maadhiri) + freq lists-oda list.",
  },
  {
    no: 23, title: "Count of Smaller Numbers After Self", source: "LeetCode 315", difficulty: "Hard", pattern: "Fenwick tree (BIT) + coordinate compression", scenario: "Ovvoru element-kum right side-la chinnadhu count", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>Array <code>nums</code>. <code>counts[i]</code> = <code>nums[i]</code>-ku right side-la irukkura strictly smaller elements count. n up to 10^5, values -10^4..10^4.</p>",
    example: "Input: nums = [5,2,6,1]\nOutput: [2,1,1,0]",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum right side scan, O(n^2), 10^10 TLE.</li><li><b>Idea:</b> right to left pogum podhu ippo varaikkum paatha values-a oru frequency structure-la vachukkalaam. 'nums[i]-a vida chinna values evlo' = prefix sum on value axis.</li><li><b>Fenwick tree (BIT):</b> prefix sum + point update rendum O(log n). <code>i &amp; -i</code> = lowest set bit; update-la <code>i += i &amp; -i</code>, query-la <code>i -= i &amp; -i</code>. BIT 1-indexed!</li><li>Values negative / periya range irundha <b>coordinate compression</b>: sorted unique values-la rank (1-based).</li><li><b>Dry run:</b> ranks 1-&gt;1, 2-&gt;2, 5-&gt;3, 6-&gt;4. i=3 (1): query(0)=0, add rank1. i=2 (6): query(3)=1. i=1 (2): query(1)=1. i=0 (5): query(2)=2 (1 and 2). -&gt; [2,1,1,0].</li></ol>",
    code: `List<Integer> countSmaller(int[] nums) {
    int n = nums.length;
    int[] sorted = nums.clone();
    Arrays.sort(sorted);
    int m = 0;
    int[] uniq = new int[n];
    for (int x : sorted) if (m == 0 || uniq[m - 1] != x) uniq[m++] = x; // compression
    int[] bit = new int[m + 1];
    Integer[] res = new Integer[n];
    for (int i = n - 1; i >= 0; i--) {
        int r = Arrays.binarySearch(uniq, 0, m, nums[i]) + 1; // 1-based rank
        res[i] = query(bit, r - 1);                          // strictly smaller count
        for (int j = r; j <= m; j += j & -j) bit[j]++;        // indha value-a add
    }
    return Arrays.asList(res);
}
int query(int[] bit, int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Merge sort-la kooda pannalaam (index array sort panni, right half-la irundhu eththana munnadi ponadhu nu count). Count of inversions idhoda total sum dhaan.",
  },
  {
    no: 24, title: "Reverse Pairs", source: "LeetCode 493", difficulty: "Hard", pattern: "merge sort counting (or BIT)", scenario: "i &lt; j and condition across pairs count (overflow kavanam)", companies: "Google, Amazon",
    question: "<p>Array <code>nums</code>. <code>i &lt; j</code> and <code>nums[i] &gt; 2 * nums[j]</code> aagura pairs count return pannanum. Values full int range, adhanala 2*nums[j] overflow aagum.</p>",
    example: "Input: nums = [1,3,2,3,1]\nOutput: 2\nWhy: (3,1) at (1,4) and (3,1) at (3,4)",
    approach: "<ol><li><b>Brute force:</b> ella pairs, O(n^2).</li><li><b>Merge sort idea:</b> left half and right half rendum sorted-a irukkum podhu, cross pairs-a two pointers-la O(n)-la count pannalaam: ovvoru left i-kum <code>a[i] &gt; 2*a[j]</code> aagura j pointer munnadi mattum dhaan pogum (sorted adhanala).</li><li>Count pannitu apram normal merge.</li><li><b>Overflow:</b> <code>(long) a[i] &gt; 2L * a[j]</code>.</li><li><b>Dry run:</b> split [1,3,2] | [3,1]. Left-kulla pairs 0. Right-kulla [3,1]: 3 &gt; 2 -&gt; 1. Cross: sorted [1,2,3] | [1,3]: i=1: 1 &gt; 2? no; i=2: 2 &gt; 2? no; i=3: 3 &gt; 2 yes (j munnadi pogum), 3 &gt; 6 no -&gt; +1. Total 2.</li></ol>",
    code: `int reversePairs(int[] nums) {
    return sort(nums, 0, nums.length - 1, new int[nums.length]);
}
int sort(int[] a, int lo, int hi, int[] tmp) {
    if (lo >= hi) return 0;
    int mid = (lo + hi) >>> 1;
    int cnt = sort(a, lo, mid, tmp) + sort(a, mid + 1, hi, tmp);
    int j = mid + 1;
    for (int i = lo; i <= mid; i++) {
        while (j <= hi && (long) a[i] > 2L * a[j]) j++; // long: overflow avoid
        cnt += j - (mid + 1);
    }
    int i = lo, k = lo;
    j = mid + 1;
    while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return cnt;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "BIT version: values + 2*values compress panni right to left, count of values &lt; nums[i]/2.0. Same template Count Inversions-ku.",
  },
  {
    no: 25, title: "Count of Range Sum", source: "LeetCode 327", difficulty: "Hard", pattern: "prefix sum + merge sort (or BIT)", scenario: "Subarray sums oru range-kulla evlo", mustDo: true, companies: "Google, Amazon",
    question: "<p>Array <code>nums</code>, <code>lower</code>, <code>upper</code>. Sum <code>[lower, upper]</code>-kulla irukkura subarrays (range sums) count return pannanum. n up to 10^5.</p>",
    example: "Input: nums = [-2,5,-1], lower = -2, upper = 2\nOutput: 3\nWhy: [0,0] = -2, [2,2] = -1, [0,2] = 2",
    approach: "<ol><li><b>Brute force:</b> ella subarrays O(n^2) (prefix sum use pannaalum).</li><li><b>Reframe:</b> pre[] (long, overflow!). Subarray (i, j] sum = <code>pre[j] - pre[i]</code>. Count pairs <code>i &lt; j</code> with <code>lower &lt;= pre[j] - pre[i] &lt;= upper</code>.</li><li><b>Merge sort on pre:</b> left half sorted, right half sorted. Ovvoru left i-kum right-la <code>a</code> = first j with diff &gt;= lower, <code>b</code> = first j with diff &gt; upper. Count += b - a. i increase aaga a, b munnadi mattum pogum (sorted), O(n) per level.</li><li><b>Dry run:</b> pre = [0,-2,3,2]. Pairs: (0,1): -2 ok, (0,3): 2 ok, (2,3): -1 ok, others out -&gt; 3.</li></ol>",
    code: `int countRangeSum(int[] nums, int lower, int upper) {
    int n = nums.length;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    return sort(pre, 0, n, lower, upper, new long[n + 1]);
}
int sort(long[] p, int lo, int hi, int lower, int upper, long[] tmp) {
    if (lo >= hi) return 0;
    int mid = (lo + hi) >>> 1;
    int cnt = sort(p, lo, mid, lower, upper, tmp) + sort(p, mid + 1, hi, lower, upper, tmp);
    int a = mid + 1, b = mid + 1;
    for (int i = lo; i <= mid; i++) {
        while (a <= hi && p[a] - p[i] < lower) a++;  // first valid j
        while (b <= hi && p[b] - p[i] <= upper) b++; // first too-big j
        cnt += b - a;
    }
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) tmp[k++] = p[i] <= p[j] ? p[i++] : p[j++];
    while (i <= mid) tmp[k++] = p[i++];
    while (j <= hi) tmp[k++] = p[j++];
    for (k = lo; k <= hi; k++) p[k] = tmp[k];
    return cnt;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "BIT version: pre values compress, left to right pogum podhu count of earlier pre in [pre[j]-upper, pre[j]-lower] = two prefix queries.",
  },
  {
    no: 26, title: "Range Add + Range Sum (Lazy Propagation)", source: "Classic (segment tree with lazy)", difficulty: "Hard", pattern: "segment tree lazy propagation", scenario: "Range update-um range query-um online-a mix", companies: "Google, Codenation, DE Shaw",
    question: "<p>Array <code>arr</code>. Rendu operations: <code>rangeAdd(l, r, v)</code> (l..r ellathukkum +v) and <code>query(l, r)</code> (sum). Rendum O(log n)-la venum.</p>",
    example: "Input: arr = [1,2,3,4,5]; rangeAdd(1,3,10), query(0,4), query(2,2)\nOutput: 45, 13",
    approach: "<ol><li><b>Plain segment tree:</b> range update = r-l+1 point updates, O(n log n). Slow.</li><li><b>Lazy idea:</b> node range full-a update range-kulla irundha, keezha pogaadha. <code>sum[node] += v * len</code>, <code>lazy[node] += v</code> ('children-ku innum kudukka vendiyadhu') nu note pannitu return.</li><li>Partial overlap-la child-ku pogum podhu munnadi <b>push</b>: lazy-a rendu children-ku apply panni clear.</li><li>Office manager analogy: 'team full-ku bonus' nu team lead-kitta sollitu vidrom; yaaraavadhu individual detail kettaa mattum team lead split panni solluvaar.</li><li><b>Dry run:</b> rangeAdd(1,3,10): full cover aagura nodes [1,1], [2,2], [3,3]; ovvondrum +10, parents recompute -&gt; root sum 15 -&gt; 45. query(2,2): leaf [2,2] sum 3 -&gt; 13.</li></ol>",
    code: `static class LazySegTree {
    int n;
    long[] sum, lazy;
    LazySegTree(int[] arr) {
        n = arr.length;
        sum = new long[4 * Math.max(1, n)];
        lazy = new long[4 * Math.max(1, n)];
        if (n > 0) build(arr, 1, 0, n - 1);
    }
    void build(int[] a, int node, int l, int r) {
        if (l == r) { sum[node] = a[l]; return; }
        int m = (l + r) / 2;
        build(a, 2 * node, l, m);
        build(a, 2 * node + 1, m + 1, r);
        sum[node] = sum[2 * node] + sum[2 * node + 1];
    }
    void apply(int node, int l, int r, long v) {
        sum[node] += v * (r - l + 1); // full range-ku add
        lazy[node] += v;              // children-ku pending
    }
    void push(int node, int l, int r) {
        if (lazy[node] == 0) return;
        int m = (l + r) / 2;
        apply(2 * node, l, m, lazy[node]);
        apply(2 * node + 1, m + 1, r, lazy[node]);
        lazy[node] = 0;
    }
    void rangeAdd(int ql, int qr, long v) { rangeAdd(1, 0, n - 1, ql, qr, v); }
    void rangeAdd(int node, int l, int r, int ql, int qr, long v) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { apply(node, l, r, v); return; } // full cover: lazy-a nirutthu
        push(node, l, r);
        int m = (l + r) / 2;
        rangeAdd(2 * node, l, m, ql, qr, v);
        rangeAdd(2 * node + 1, m + 1, r, ql, qr, v);
        sum[node] = sum[2 * node] + sum[2 * node + 1];
    }
    long query(int ql, int qr) { return query(1, 0, n - 1, ql, qr); }
    long query(int node, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return sum[node];
        push(node, l, r); // keezha pogum munnadi pending-a kudu
        int m = (l + r) / 2;
        return query(2 * node, l, m, ql, qr) + query(2 * node + 1, m + 1, r, ql, qr);
    }
}`,
    time: "O(log n) per op", space: "O(4n)",
    followUp: "Range assign (set) lazy-ku 'assigned' flag venum, add-um assign-um combine order kavanam. My Calendar III, Falling Squares (LC 699) idhe technique.",
  },
  {
    no: 27, title: "Sliding Window Maximum", source: "LeetCode 239", difficulty: "Hard", pattern: "monotonic deque", scenario: "Ovvoru window-kum max O(1) amortized", companies: "Amazon, Google, Microsoft, Zoho",
    question: "<p>Array <code>nums</code> and window size <code>k</code>. Left to right slide aagura ovvoru window-kum max return pannanum. n up to 10^5.</p>",
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]",
    approach: "<ol><li><b>Brute force:</b> ovvoru window-kum k scan, O(n*k). Heap O(n log n).</li><li><b>Monotonic deque:</b> indices store pannum, values decreasing order-la. Front = current window max.</li><li>Puthu i: (a) front index window-ku veliya (<code>&lt;= i-k</code>) na pollFirst. (b) back-la <code>nums[back] &lt;= nums[i]</code> na pollLast: avanga inimel max aaga mudiyaadhu (i periyavan, late-a kooda irukkaan). (c) i-a add.</li><li>Cricket selection analogy: puthu strong player vandhaa avanukku munnadi vandha weak players-ku chance-e illa.</li><li><b>Dry run:</b> i=2: dq [1(3),2(-1)] -&gt; max 3. i=4 (5): front 1 out, pop -1,-3 -&gt; [4(5)] -&gt; 5.</li></ol>",
    code: `int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] res = new int[n - k + 1];
    Deque<Integer> dq = new ArrayDeque<>(); // indices, values decreasing
    for (int i = 0; i < n; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();       // window veliya
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast(); // weak ones out
        dq.offerLast(i);
        if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
    }
    return res;
}`,
    time: "O(n) (ovvoru index max 1 push, 1 pop)", space: "O(k)",
    followUp: "Sliding window min-ku same, comparison flip. Static array range max-ku sparse table (problem 13); dynamic-ku segment tree.",
  },
  {
    no: 28, title: "Shortest Subarray with Sum at Least K", source: "LeetCode 862", difficulty: "Hard", pattern: "monotonic deque on prefix sums", scenario: "Negative numbers irukkum podhu sliding window fail aagum", companies: "Google, Amazon, Goldman Sachs",
    question: "<p>Array <code>nums</code> (negative values irukkalaam) and <code>k</code>. Sum <code>&gt;= k</code> aagura shortest non-empty subarray length; illana -1.</p>",
    example: "Input: nums = [2,-1,2], k = 3\nOutput: 3",
    approach: "<ol><li>Positive-only-na normal sliding window. Negatives irukkradhaala window shrink panna sum increase aagalaam, two pointers fail.</li><li><b>Prefix sums</b> (long): need <code>pre[j] - pre[i] &gt;= k</code> with j - i min.</li><li>Deque of indices with increasing pre. (a) Front-la <code>pre[j] - pre[front] &gt;= k</code> na answer update panni front poll (adhukku inimel better j varaadhu, j increasing). (b) Back-la <code>pre[back] &gt;= pre[j]</code> na poll: j chinna value, late-a irukkaan, eppovume better start.</li><li><b>Dry run:</b> pre [0,2,1,3]. j=2: back pre 2 &gt;= 1 pop. j=3: 3 - pre[0] = 3 &gt;= 3 -&gt; len 3.</li></ol>",
    code: `int shortestSubarray(int[] nums, int k) {
    int n = nums.length;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    Deque<Integer> dq = new ArrayDeque<>();
    int best = n + 1;
    for (int j = 0; j <= n; j++) {
        while (!dq.isEmpty() && pre[j] - pre[dq.peekFirst()] >= k) best = Math.min(best, j - dq.pollFirst()); // valid
        while (!dq.isEmpty() && pre[dq.peekLast()] >= pre[j]) dq.pollLast(); // worse start remove
        dq.offerLast(j);
    }
    return best <= n ? best : -1;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 29, title: "Number of Islands II", source: "LeetCode 305", difficulty: "Hard", pattern: "online Union-Find on grid", scenario: "Land add aaga aaga components count (dynamic connectivity)", companies: "Google, Uber, Amazon",
    question: "<p>m x n grid full water. <code>positions[i] = [r, c]</code> order-la land add pannuvaanga. Ovvoru add apram islands count return pannanum. Same cell rendu thadava varalaam.</p>",
    example: "Input: m = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1]]\nOutput: [1,1,2,3]",
    approach: "<ol><li><b>Brute force:</b> ovvoru add-kum full grid DFS, O(k*m*n).</li><li><b>Online DSU:</b> cell id = <code>r*n + c</code>. parent -1 = water. Add pannum podhu <code>parent[id] = id</code>, <code>count++</code>.</li><li>4 neighbours-la land irundhu root different-na union, <code>count--</code>.</li><li>Duplicate position: count maaradhu, apdiye add pannu (common bug!).</li><li><b>Dry run:</b> (0,0): 1. (0,1): +1 = 2, neighbour (0,0) union -&gt; 1. (1,2): 2 (no land neighbour). (2,1): 3.</li></ol>",
    code: `List<Integer> numIslands2(int m, int n, int[][] positions) {
    int[] parent = new int[m * n];
    Arrays.fill(parent, -1); // -1 = water
    int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    List<Integer> res = new ArrayList<>();
    int count = 0;
    for (int[] p : positions) {
        int id = p[0] * n + p[1];
        if (parent[id] != -1) { res.add(count); continue; } // duplicate land
        parent[id] = id;
        count++;
        for (int[] d : dirs) {
            int r = p[0] + d[0], c = p[1] + d[1];
            if (r < 0 || c < 0 || r >= m || c >= n || parent[r * n + c] == -1) continue;
            int ra = find(parent, id), rb = find(parent, r * n + c);
            if (ra != rb) { parent[ra] = rb; count--; } // rendu island merge
        }
        res.add(count);
    }
    return res;
}
int find(int[] p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}`,
    time: "O(k * α(mn)) + O(mn) init", space: "O(mn)",
    followUp: "Land remove kooda pannaa? DSU delete support pannaadhu: offline reverse order (remove-a add-a maathi) process pannunga, LC 803 Bricks Falling maadhiri.",
  },
  {
    no: 30, title: "The Skyline Problem", source: "LeetCode 218", difficulty: "Hard", pattern: "sweep line + TreeMap (multiset of heights)", scenario: "Active set-la max, delete-um venum", mustDo: true, companies: "Google, Microsoft, Uber, Amazon",
    question: "<p><code>buildings[i] = [left, right, height]</code>. City skyline outline-a key points <code>[x, height]</code> list-a return pannanum (height change aagura points mattum, x sorted, consecutive same height illa).</p>",
    example: "Input: [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]\nOutput: [[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru x-kum ella buildings max, O(n * range).</li><li><b>Sweep line:</b> events: start (x, -h), end (x, +h). Sort by x; same x-la negative first (start before end), starts-la taller first, ends-la shorter first. Idhu duplicate points avoid pannum.</li><li>Active heights multiset venum: max + arbitrary delete. Java-la <code>TreeMap&lt;height, count&gt;</code> (PriorityQueue remove O(n)). Ground 0 eppovume irukkum.</li><li>Ovvoru event apram current max = <code>lastKey()</code>; previous max-la irundhu maarinaa key point add.</li><li><b>Dry run:</b> x=2 add 10 -&gt; max 0-&gt;10, add [2,10]. x=3 add 15 -&gt; [3,15]. x=5 add 12, max 15 same. x=7 remove 15 -&gt; max 12 -&gt; [7,12]. x=9 remove 10, max 12 same. x=12 remove 12 -&gt; 0 -&gt; [12,0].</li></ol>",
    code: `List<List<Integer>> getSkyline(int[][] buildings) {
    List<int[]> ev = new ArrayList<>();
    for (int[] b : buildings) {
        ev.add(new int[]{b[0], -b[2]}); // start: negative height
        ev.add(new int[]{b[1], b[2]});  // end: positive height
    }
    ev.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    TreeMap<Integer, Integer> heights = new TreeMap<>(); // height -> count (multiset)
    heights.put(0, 1);                                   // ground
    int prev = 0;
    List<List<Integer>> res = new ArrayList<>();
    for (int[] e : ev) {
        if (e[1] < 0) heights.merge(-e[1], 1, Integer::sum);
        else {
            int c = heights.get(e[1]);
            if (c == 1) heights.remove(e[1]); else heights.put(e[1], c - 1);
        }
        int cur = heights.lastKey(); // active max height
        if (cur != prev) { res.add(Arrays.asList(e[0], cur)); prev = cur; }
    }
    return res;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Divide and conquer (merge two skylines) approach-um irukku, merge sort maadhiri O(n log n). Segment tree on compressed x with 'max assign' kooda pannalaam.",
  },
]);
