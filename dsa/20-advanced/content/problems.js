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
    no: 6, title: "Min Stack", source: "LeetCode 155", difficulty: "Medium", pattern: "augmented stack (extra info per element)", scenario: "Stack-la O(1)-la min venum", mustDo: true, companies: "Amazon, Google, Microsoft, Bloomberg",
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
    no: 16, title: "Time Based Key-Value Store", source: "LeetCode 981", difficulty: "Medium", pattern: "HashMap + TreeMap floor (or binary search)", scenario: "Versioned values: timestamp-ku munnadi latest", mustDo: true, companies: "Google, Amazon, Netflix, Uber",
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
