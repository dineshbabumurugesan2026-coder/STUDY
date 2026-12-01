/* Interview questions + GFG problems: Advanced DS & Design (segment tree, BIT, DSU, TreeMap, LRU/LFU, design). */
DSAKit.interview({
  intro: `<p>Senior / top-tier round-la (Google, Uber, DE Shaw, Codenation) indha topic varum. Code mattum podhadhu: <b>yen indha structure</b>, <b>complexity enna</b>, <b>edge case enna</b> nu sollanum. Design-a-data-structure questions (LRU, rate limiter, getMin stack) ellaa company-layum common. Ovvoru question-kum mudhalla neengale answer sollunga, apram open panni check pannunga.</p>`,
  questions: [
    {
      q: "Segment tree-ku array size yen 4 * n allocate pannrom? 2 * n podhadha?",
      a: `<p>Segment tree oru almost-complete binary tree. n power of 2-a irundha 2n - 1 nodes podhum. Aana n = 5, 6 maadhiri irundha tree height <code>ceil(log2 n)</code> aagum, last level-la gaps varum, index <code>2*i+2</code> 2n-a thaandidum.</p>
<p>Safe upper bound: <code>2 * 2^ceil(log2 n) &lt; 4n</code>. Adhanala <code>new int[4 * n]</code>. 2n vechaa ArrayIndexOutOfBounds varum (recursive 1-indexed build-la). Iterative bottom-up segment tree (size 2n) vera style, adhula 2n podhum.</p>`,
      level: "Easy",
    },
    {
      q: "Segment tree vs Fenwick tree (BIT): eppo edhu use pannuvenga?",
      a: `<p><b>BIT</b>: code chinnadhu (10 lines), memory n + 1, constant factor kammi. Aana operation <b>invertible</b>-a irukkanum (sum, xor): range [l, r] = prefix(r) - prefix(l-1). Min / max / gcd-ku range query direct-a mudiyadhu, yena min-a "subtract" panna mudiyadhu.</p>
<p><b>Segment tree</b>: edhu associative operation-um (min, max, gcd, lcm, custom merge) support pannum, lazy propagation vachu range update + range query kooda. Code periyadhu, memory 4n.</p>
<p>Interview line: "Sum with point updates na BIT pick pannuven, simple. Min / max or range assign update venum na segment tree."</p>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "BIT-la i & -i enna pannudhu? i = 12 vachu dry run pannunga.",
      a: `<p><code>i &amp; -i</code> = i-oda <b>lowest set bit</b>. 12 = 1100, -12 two's complement = ...0100, AND = 0100 = 4. Adhanala tree[12] range (8, 12] = 4 elements-oda sum vechirukkum.</p>
<p>Query(12): 12 → 12 - 4 = 8 → 8 - 8 = 0 stop. tree[12] + tree[8] = prefix sum of 1..12. Rendu step mattum, O(log n).</p>
<p>Update(5): 5 → 5 + 1 = 6 → 6 + 2 = 8 → 8 + 8 = 16 ... n varaikkum. 5-a cover panra ovvoru node-um update aagudhu.</p>
<pre class="kit-code"><code>int sum(int i) { int s = 0; for (; i &gt; 0; i -= i &amp; -i) s += bit[i]; return s; }
void add(int i, int d) { for (; i &lt;= n; i += i &amp; -i) bit[i] += d; }</code></pre>`,
      level: "Medium",
    },
    {
      q: "Fenwick tree yen 1-indexed? 0-index use panna enna aagum?",
      a: `<p>i = 0 vandha <code>0 &amp; -0 = 0</code>. Update loop-la <code>i += 0</code>, infinite loop! Query loop-la <code>i &gt; 0</code> condition-la udane stop aagum, index 0 count aagadhu.</p>
<p>Fix: input index-a <code>i + 1</code> panni BIT-la podunga. Most common bug idhu dhaan: array 0-indexed, BIT 1-indexed, convert panna marandhudradhu. BIT array size <code>n + 1</code>.</p>`,
      level: "Easy",
    },
    {
      q: "Updates illa, range sum query mattum na segment tree venumaa?",
      a: `<p>Venaam! Static array-ku <b>prefix sum</b> podhum: build O(n), query O(1). Segment tree query O(log n), adhu slower and over-engineering.</p>
<p>Static range <b>min</b> na sparse table O(1) query. Updates varumbodhu mattum dhaan BIT / segment tree. Interviewer idha test pannuvaanga: "simplest correct tool" pick pannreengala nu.</p>`,
      level: "Easy",
    },
    {
      q: "Lazy propagation enna? Eppo venum?",
      a: `<p>Range update "[l, r] ellaathukum +5" na, normal segment tree-la ovvoru leaf-um update pannanum, O(n) per update. Lazy-la, node-oda range full-a [l, r]-kulla irundha, andha node-la mattum value update panni <code>lazy[node] += 5</code> nu oru "pending note" vechuttu return. Children-a apram yaaravadhu touch pannumbodhu dhaan note-a keezha push pannrom.</p>
<p>Analogy: class teacher "ellaarukum 5 marks extra" nu register-la oru note ezhudhuraanga, ovvoru answer sheet-um thirutha maattaanga. Yaaravadhu marks kekumbodhu dhaan add pannuvaanga.</p>
<pre class="kit-code"><code>void push(int node, int l, int r) {
    if (lazy[node] != 0) {
        int mid = (l + r) / 2;
        apply(2 * node, l, mid, lazy[node]);
        apply(2 * node + 1, mid + 1, r, lazy[node]);
        lazy[node] = 0;
    }
}</code></pre>
<p>Range update + range query rendum O(log n).</p>`,
      level: "Hard",
    },
    {
      q: "Sparse table enna? Segment tree-a vida eppo better?",
      a: `<p><code>sp[k][i]</code> = min of <code>arr[i .. i + 2^k - 1]</code>. Build O(n log n). Query [l, r]: <code>k = log2(r - l + 1)</code>, answer = <code>min(sp[k][l], sp[k][r - 2^k + 1])</code>. Rendu block overlap aagalaam, min-ku adhu problem illa (<b>idempotent</b>: min(x, x) = x). Adhanala query <b>O(1)</b>.</p>
<p>Limits: updates support illa (static mattum), sum-ku O(1) trick work aagadhu (overlap double count aagum). Neraya queries, zero updates, min / max / gcd na sparse table best. LCA-kum use pannuvaanga.</p>`,
      level: "Medium",
    },
    {
      q: "DSU (Union-Find) complexity α(n) nu solraanga. Adhu enna?",
      a: `<p>Path compression + union by rank / size rendum use panna, m operations-ku total <b>O(m · α(n))</b>. α = inverse Ackermann function. n = universe-la irukura atoms count (10<sup>80</sup>) aanaalum α(n) ≤ 4. Practically per operation <b>constant</b>.</p>
<p>Interview-la sollunga: "Amortized near O(1), formally inverse Ackermann." Proof kekka maattaanga, aana "amortized" word mukkiyam: oru single find first time O(log n) aagalam, apram path flatten aagidum.</p>
<pre class="kit-code"><code>int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]); // path compression
    return parent[x];
}
boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;                       // already same set
    if (rank[ra] &lt; rank[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra;                                  // chinna tree-a periya tree-kku keezha
    if (rank[ra] == rank[rb]) rank[ra]++;
    return true;
}</code></pre>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Path compression mattum, illa union by rank mattum use panna complexity enna?",
      a: `<p><b>Rank mattum</b>: tree height max log n, adhanala find O(log n) worst case.</p>
<p><b>Path compression mattum</b>: amortized O(log n) per operation (m ops-ku O(m log n)). Practice-la nalla fast dhaan.</p>
<p><b>Rendum illa</b>: union order 1-2, 2-3, 3-4... na linked list maadhiri chain aagum, find O(n). Rendum serndhaa dhaan α(n). Recursive find-la deep chain irundha StackOverflow varalaam, adhanala iterative find safe.</p>`,
      level: "Medium",
    },
    {
      q: "Directed graph-la cycle detect panna DSU use pannalaama?",
      a: `<p>Illa. DSU undirected connectivity mattum paakum. Directed graph-la A → B, C → B, A → C: DSU A, B, C ellaam same set nu solli "cycle" nu thappa sollum, aana actual-a directed cycle illa.</p>
<p>Directed cycle-ku DFS with recursion stack (white/gray/black colors) illa Kahn's topological sort (processed count &lt; n na cycle). Undirected-ku DSU perfect: edge (u, v)-la <code>find(u) == find(v)</code> na cycle.</p>`,
      level: "Medium",
    },
    {
      q: "DSU-la union-a undo (rollback) panna mudiyuma? Delete edge?",
      a: `<p>Normal DSU delete support pannadhu. Rollback venum na (offline dynamic connectivity, divide and conquer on queries): <b>path compression use pannakoodadhu</b>, union by rank / size mattum. Ovvoru union-um stack-la (child root, old rank) push pannunga; undo = pop panni <code>parent[child] = child</code>, rank restore. Find O(log n).</p>
<p>Delete edges reverse-la paakra trick: queries-a reverse order-la process panni deletes-a "adds" aakkidunga (offline). GFG / Codeforces-la common.</p>`,
      level: "Hard",
    },
    {
      q: "LRU cache internals: yen HashMap + doubly linked list? Singly linked list podhadha?",
      a: `<p>Rendu operation-um O(1) venum: <code>get(key)</code> and <code>put(key, value)</code>.</p>
<ul><li><b>HashMap&lt;key, Node&gt;</b>: key-oda node-a O(1)-la kandupidikka.</li>
<li><b>Doubly linked list</b>: recent use order. Head pakkam = most recent, tail pakkam = least recent. Node-a middle-la irundhu remove panna <code>prev</code> pointer venum. Singly list-la prev kandupidikka O(n) traverse pannanum.</li></ul>
<p>get: map-la node edu, list-la irundhu remove panni head-la podu. put: irundha value update + move to head; illana new node head-la; size &gt; capacity na tail-oda prev-a remove panni map-la irundhum delete. <b>Node-la key store pannanum</b>, illana evict pannumbodhu map-la edha delete panradhu nu theriyaadhu: common bug!</p>
<p>Java shortcut (interviewer allow panna):</p>
<pre class="kit-code"><code>class LRU&lt;K, V&gt; extends LinkedHashMap&lt;K, V&gt; {
    final int cap;
    LRU(int cap) { super(16, 0.75f, true); this.cap = cap; } // true = access order
    protected boolean removeEldestEntry(Map.Entry&lt;K, V&gt; e) { return size() &gt; cap; }
}</code></pre>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "LRU cache-a multi-threaded server-la use panna enna problem? Eppadi fix pannuvenga?",
      a: `<p>get kooda list-a modify pannudhu (move to head), adhanala read-um write dhaan. Rendu thread ore nerathula pointers-a maathina list corrupt aagum.</p>
<ul><li>Simple: <code>synchronized</code> get/put or one <code>ReentrantLock</code>. Correct, aana high contention-la slow.</li>
<li>Scale: cache-a <b>N shards</b>-a split pannunga (key.hashCode() % N), ovvoru shard-kum separate lock + separate LRU. ConcurrentHashMap idea idhu dhaan.</li>
<li>Production: Caffeine library maadhiri approximate LRU (buffers + batch reorder), strict LRU order thevai illa.</li></ul>
<p>Interview-la trade-off sollunga: strict LRU vs throughput.</p>`,
      level: "Hard", askedBy: "Microsoft",
    },
    {
      q: "LFU cache O(1)-la eppadi? LRU-la irundhu enna extra?",
      a: `<p>LFU = least <b>frequently</b> used-a evict pannu; tie na adhula least recent. Structure:</p>
<ul><li><code>Map&lt;key, Node&gt;</code> (value + freq)</li>
<li><code>Map&lt;freq, LinkedHashSet&lt;key&gt;&gt;</code>: ovvoru freq-kum oru LRU order list</li>
<li><code>minFreq</code> variable</li></ul>
<p>get: key-oda freq f-la irundhu remove, f + 1 list-la add. f list empty aagi <code>f == minFreq</code> na minFreq++. put new key: full na <code>minFreq</code> list-oda first key evict, apram new key freq 1, <b>minFreq = 1</b>. Ellaam O(1). minFreq reset-a marakkuradhu dhaan common bug.</p>`,
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Consistent hashing basics sollunga. Normal hash % N-la enna problem?",
      a: `<p><code>server = hash(key) % N</code>. N = 4 irundhu oru server add panni N = 5 aana, almost ellaa keys-um vera server-ku move aagum, cache full-a miss, DB mela storm.</p>
<p>Consistent hashing: servers-um keys-um oru <b>ring</b> (0 to 2<sup>32</sup>) mela hash pannrom. Key-ku clockwise-la mudhal-la varra server dhaan owner. Server add / remove aana, adhoda pakkathu range keys mattum move aagum (around K/N).</p>
<p>Uneven load fix: <b>virtual nodes</b>: ovvoru server-um ring-la 100-200 points. Java-la ring = <code>TreeMap&lt;Integer, String&gt;</code>, lookup = <code>ceilingEntry(h)</code>, null na <code>firstEntry()</code> (wrap around). O(log V).</p>
<pre class="kit-code"><code>String serverFor(TreeMap&lt;Integer, String&gt; ring, String key) {
    Map.Entry&lt;Integer, String&gt; e = ring.ceilingEntry(key.hashCode());
    return (e == null ? ring.firstEntry() : e).getValue();
}</code></pre>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Rate limiter design pannunga: per user, per second-ku 10 requests.",
      a: `<p>Options:</p>
<ul><li><b>Fixed window counter</b>: second-ku oru counter. Simple, aana boundary-la burst: 0.99s-la 10, 1.01s-la 10 = 20 in 20ms.</li>
<li><b>Sliding window log</b>: user-ku timestamps Deque; old ones (now - 1s) pop; size &lt; limit na allow. Exact, memory O(limit).</li>
<li><b>Token bucket</b>: bucket capacity C, rate r tokens/sec. Request-ku oru token. Burst allow pannum, memory O(1). Industry favourite.</li></ul>
<pre class="kit-code"><code>class TokenBucket {
    final double cap, rate; double tokens; long last;
    TokenBucket(double cap, double rate) { this.cap = cap; this.rate = rate; tokens = cap; last = System.nanoTime(); }
    synchronized boolean allow() {
        long now = System.nanoTime();
        tokens = Math.min(cap, tokens + (now - last) / 1e9 * rate); // refill
        last = now;
        if (tokens &gt;= 1) { tokens -= 1; return true; }
        return false;
    }
}</code></pre>
<p>Distributed na counters Redis-la (INCR + EXPIRE or Lua script), user id key. Map&lt;userId, TokenBucket&gt;.</p>`,
      level: "Medium", askedBy: "Uber",
    },
    {
      q: "Design Hit Counter: last 300 seconds hits count. Memory bounded-a eppadi?",
      a: `<p>Queue of timestamps approach: hit = add, getHits = front-la 300s munnaadi irukuradha pop. Aana 1 second-la 1 million hits na queue huge.</p>
<p>Better: <b>circular buffer</b> size 300. <code>times[t % 300]</code>, <code>hits[t % 300]</code>. hit(t): slot-oda time t illana reset (time = t, hits = 1), irundha hits++. getHits(t): ellaa slot-um paaru, <code>t - times[i] &lt; 300</code> na add. Memory O(300) fixed, hit O(1), getHits O(300) = O(1).</p>`,
      level: "Medium",
    },
    {
      q: "TreeMap floor / ceiling / higher / lower enna difference? Complexity?",
      a: `<p>TreeMap = Red-Black tree (balanced BST), keys sorted. Ellaa operation O(log n).</p>
<ul><li><code>floorKey(x)</code>: ≤ x-la periya key</li><li><code>ceilingKey(x)</code>: ≥ x-la chinna key</li>
<li><code>lowerKey(x)</code>: strictly &lt; x</li><li><code>higherKey(x)</code>: strictly &gt; x</li></ul>
<p>Illana <code>null</code> return: Integer-a int-ku unbox panna NullPointerException, common bug. HashMap O(1) aana order illa; "nearest key", "sorted iterate", "range count" venum na TreeMap. Cinema seat booking: "5-kku pakkathula free seat?" = ceiling.</p>`,
      level: "Easy",
    },
    {
      q: "My Calendar I: TreeMap vachu overlap eppadi check pannuvenga? [10,20), [15,25) dry run.",
      a: `<p>TreeMap&lt;start, end&gt;. New booking [s, e):</p>
<ul><li><code>prev = floorEntry(s)</code>: prev.end &gt; s na overlap.</li><li><code>next = ceilingEntry(s)</code>: next.start &lt; e na overlap.</li></ul>
<p>Dry run: book(10, 20): map empty, add {10=20}. book(15, 25): floor(15) = 10→20, 20 &gt; 15, overlap, false. book(20, 30): floor(20) = 10→20, 20 &gt; 20? illa. ceiling(20) = null. Add. Half-open interval [s, e) nala 20-la end, 20-la start ok.</p>
<pre class="kit-code"><code>boolean book(TreeMap&lt;Integer, Integer&gt; cal, int s, int e) {
    Map.Entry&lt;Integer, Integer&gt; p = cal.floorEntry(s), q = cal.ceilingEntry(s);
    if ((p != null &amp;&amp; p.getValue() &gt; s) || (q != null &amp;&amp; q.getKey() &lt; e)) return false;
    cal.put(s, e);
    return true;
}</code></pre>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Stack-la getMin() O(1)-la eppadi? Extra space illama pannalaama?",
      a: `<p><b>Approach 1</b>: rendu stacks, main + minStack. push x: <code>x &lt;= minStack.peek()</code> na minStack-layum push (<b>&lt;=</b>, duplicates-ku). pop: popped == minStack.peek() na adhayum pop. O(n) extra.</p>
<p><b>Approach 2 (O(1) extra)</b>: oru <code>min</code> variable. push x &lt; min na stack-la <code>2*x - min</code> (encoded, idhu x-a vida chinnadhu) push panni min = x. pop-la top &lt; min na idhu encoded, old min = <code>2*min - top</code> restore. <b>long</b> use pannunga, illana 2*x overflow.</p>
<p>Dry run push 5, 3: min 5, stack [5]. push 3: 3 &lt; 5, push 2*3-5 = 1, min = 3. pop: top 1 &lt; 3, encoded, return min 3, min = 2*3 - 1 = 5. Correct!</p>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Insert, delete, getRandom ellaam O(1): eppadi design?",
      a: `<p>ArrayList (random index-ku) + HashMap&lt;value, index&gt;. Delete x: x-oda index i edu, last element-a i-la copy pannu, map-la last-oda index-a i-nu update pannu, list-la last remove (O(1)). Middle-la remove panna O(n) shift aagum, adhanala dhaan <b>swap with last</b> trick.</p>
<p>getRandom: <code>list.get(rand.nextInt(list.size()))</code>. Duplicates allow na Map&lt;value, Set&lt;index&gt;&gt; (LeetCode 381). Bug: x last element-aave irundha order of updates mukkiyam: map update apram remove.</p>`,
      level: "Medium", askedBy: "Facebook",
    },
    {
      q: "Snapshot Array design: ovvoru snap-kum full copy edutha enna aagum? Better?",
      a: `<p>Full copy: snap O(n), memory O(n · snaps), 50k × 50k = TLE / MLE.</p>
<p>Better: ovvoru index-kum <code>TreeMap&lt;snapId, value&gt;</code>. set(i, v) = <code>maps[i].put(curSnap, v)</code>. snap() = curSnap++ return old. get(i, id) = <code>maps[i].floorEntry(id)</code> value (null na 0). Change aana values mattum store. set O(log), get O(log), memory O(total sets). Git-la commit maadhiri: maaruna file mattum dhaan new version.</p>`,
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Count inversions BIT vachu eppadi? Values 10^9 varaikkum na?",
      a: `<p>Right to left traverse. arr[i]-ku, ippo varaikkum paatha (right side) elements-la <b>arr[i]-a vida chinnadhu</b> ethana = <code>query(arr[i] - 1)</code>. Apram <code>add(arr[i], 1)</code>. Total sum = inversions. O(n log n).</p>
<p>Values 10<sup>9</sup> / negatives na BIT size 10<sup>9</sup> podamudiyadhu: <b>coordinate compression</b>. Sort panni unique values-ku rank 1..k kudunga, rank-a BIT-la use pannunga. Answer n²/2 varaikkum pogum, <b>long</b> use pannunga.</p>`,
      level: "Hard", askedBy: "Microsoft",
    },
    {
      q: "Segment tree query-la common bugs enna?",
      a: `<ul><li>No overlap case-la <b>identity</b> return pannanum: sum-ku 0, min-ku <code>Integer.MAX_VALUE</code>, max-ku MIN_VALUE, gcd-ku 0. Min-ku 0 return panna answer thappu.</li>
<li>Partial overlap-la rendu side-um recurse pannanum; full overlap condition <code>ql &lt;= l &amp;&amp; r &lt;= qr</code>.</li>
<li>Update-la leaf maathittu, return aagumbodhu parent-a recompute marakkakoodadhu.</li>
<li>Array size 4n, children index <code>2*node</code>, <code>2*node+1</code> (1-indexed root).</li>
<li>Sum overflow: long tree.</li></ul>`,
      level: "Medium",
    },
    {
      q: "Kruskal vs Prim: MST-ku edhu eppo?",
      a: `<p><b>Kruskal</b>: edges-a weight-wise sort, DSU vachu cycle create pannaadha edge-a add. O(E log E). Sparse graph, edge list input na best.</p>
<p><b>Prim</b>: oru node-la start, PriorityQueue-la min edge to new node. O(E log V). Dense graph / adjacency list na nalladhu.</p>
<p>Rendum greedy, cut property dhaan proof. Graph disconnected na Kruskal minimum spanning <b>forest</b> kudukum; edges count n - 1 illana "no MST".</p>`,
      level: "Medium",
    },
    {
      q: "Autocomplete (top 3 suggestions) design: Trie vs sorted list + binary search?",
      a: `<p><b>Sorted list + binary search</b>: prefix-oda lower bound kandupidichu next 3 words check. Simple, O(log n + 3·L). Static dictionary-ku super.</p>
<p><b>Trie</b>: ovvoru char-um oru node, node-la top-k suggestions cache pannalam. Query O(L). Insert-um frequent na Trie better. Memory adhigam.</p>
<p>Scale-la: Trie per shard, top-k precomputed by popularity, typing debounce. Trade-off-a sollunga.</p>`,
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Output predict pannunga: DSU n = 5, union(0,1), union(2,3), union(1,3). find(0) == find(2)? Ethana sets?",
      a: `<p>union(0,1): {0,1}. union(2,3): {2,3}. union(1,3): 1-oda root, 3-oda root join aagum: {0,1,2,3}. Adhanala <code>find(0) == find(2)</code> = <b>true</b>. Sets = {0,1,2,3}, {4} = <b>2</b>.</p>
<p>Components count track panna: start <code>count = n</code>, successful union (roots different) ovvonnukum <code>count--</code>. Inga 5 → 4 → 3 → 2.</p>`,
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Special Stack", source: "GFG: Special Stack", difficulty: "Easy", pattern: "design: getMin O(1)", scenario: "Stack-la min-a O(1)-la track panradhu",
      companies: "Amazon, Microsoft, Flipkart", mustDo: true,
      question: `<p>Oru stack design pannanum: <code>push</code>, <code>pop</code>, <code>getMin</code> moonum O(1). Extra space O(1) try pannunga (min-kku second stack illama). Empty stack-la pop / getMin na -1.</p>`,
      example: "push(5), push(3), getMin() -> 3\npop() -> 3, getMin() -> 5",
      approach: `<ol><li>Brute force: getMin-ku stack full-a scan, O(n). Slow.</li>
<li>Two stacks (min stack) O(1) time, aana O(n) extra.</li>
<li>Optimal: <code>min</code> variable mattum. Push x &lt; min na stack-la <code>2x - min</code> (encoded value, idhu new min-a vida chinnadhu) push panni <code>min = x</code>.</li>
<li>Pop-la <code>top &lt; min</code> na adhu encoded: real popped value = min, old min = <code>2*min - top</code>.</li>
<li>Dry run: push 5 → [5], min 5. push 3 → 2*3-5 = 1 push, min 3. pop → top 1 &lt; 3, return 3, min = 6 - 1 = 5.</li>
<li><code>long</code> use pannunga, 2x overflow aagalam.</li></ol>`,
      code: `static class SpecialStack {
    Deque<Long> st = new ArrayDeque<>();
    long min;

    void push(int x) {
        if (st.isEmpty()) { st.push((long) x); min = x; }
        else if (x < min) { st.push(2L * x - min); min = x; } // encoded value
        else st.push((long) x);
    }

    int pop() {
        if (st.isEmpty()) return -1;
        long top = st.pop();
        if (top < min) {              // encoded: popped value dhaan current min
            int res = (int) min;
            min = 2 * min - top;      // old min restore
            return res;
        }
        return (int) top;
    }

    int getMin() {
        return st.isEmpty() ? -1 : (int) min;
    }
}`,
      time: "O(1) per operation", space: "O(1) extra (stack thavira)",
      followUp: "getMax kooda O(1)-la venum na? Same encoding trick max-kku, illana pair stack.",
    },
    {
      no: 2, title: "Get min at pop", source: "GFG: Get min at pop", difficulty: "Easy", pattern: "prefix min stack", scenario: "Ovvoru pop-layum min sollanum",
      question: `<p>Array elements-a order-la stack-la push pannunga. Apram stack empty aagura varaikkum pop pannumbodhu, ovvoru pop-kku munnaadi stack-la irukura minimum-a return pannanum.</p>`,
      example: "Input: arr = [1, 6, 43, 1, 2, 0, 5]\nOutput: [0, 0, 1, 1, 1, 1, 1]",
      approach: `<ol><li>Brute force: ovvoru pop-kum remaining stack scan, O(n²).</li>
<li>Optimal: push pannumbodhe element-a illa, <b>ippo varaikkum min</b>-a push pannunga: <code>min(x, top)</code>.</li>
<li>Pop pannumbodhu top dhaan adhu varaikkum irukura elements-oda min. Dry run [1, 6, 0]: push 1, 1, 0. Pop: 0, 1, 1.</li></ol>`,
      code: `int[] getMinAtPop(int[] arr) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int x : arr) {
        int m = st.isEmpty() ? x : Math.min(x, st.peek()); // prefix min
        st.push(m);
    }
    int[] res = new int[arr.length];
    int i = 0;
    while (!st.isEmpty()) res[i++] = st.pop();
    return res;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 3, title: "Implement two stacks in an array", source: "GFG: Implement two stacks in an array", difficulty: "Easy", pattern: "design: space efficient", scenario: "Oru array-la rendu stack, space waste illama",
      companies: "Amazon, Microsoft",
      question: `<p>Size <code>n</code> oru array-la rendu stacks implement pannanum: <code>push1, push2, pop1, pop2</code>. Array-la edhavadhu free space irukura varaikkum push fail aagakoodadhu. Empty pop na -1.</p>`,
      example: "push1(2), push1(3), push2(4), pop1() -> 3, pop2() -> 4, pop2() -> -1",
      approach: `<ol><li>Naive: array-a paadhi paadhi-a split. Stack1 full aana, stack2 empty-a irundhaalum push fail: space waste.</li>
<li>Optimal: stack1 left-la irundhu valarum (<code>top1 = -1</code>), stack2 right-la irundhu (<code>top2 = n</code>). Rendum meet aagura varaikkum space use pannalam.</li>
<li>Full condition: <code>top1 + 1 == top2</code>. Bus-la rendu pakkam door irundhu passengers middle nokki varra maadhiri.</li></ol>`,
      code: `static class TwoStacks {
    int[] arr;
    int top1, top2;

    TwoStacks(int n) { arr = new int[n]; top1 = -1; top2 = n; }

    void push1(int x) { if (top1 + 1 < top2) arr[++top1] = x; }   // gap irundha mattum
    void push2(int x) { if (top1 + 1 < top2) arr[--top2] = x; }
    int pop1() { return top1 >= 0 ? arr[top1--] : -1; }
    int pop2() { return top2 < arr.length ? arr[top2++] : -1; }
}`,
      time: "O(1) per operation", space: "O(n) total, waste illa",
      followUp: "k stacks in one array? Free list + next[] + top[] arrays vachu (GFG: k Stacks in a single array).",
    },
    {
      no: 4, title: "Disjoint set (Union-Find)", source: "GFG: Disjoint set (Union-Find)", difficulty: "Easy", pattern: "DSU basics", scenario: "Find + union, path compression",
      mustDo: true,
      question: `<p><code>par[]</code> array kudupaanga (1-indexed, aarambathula <code>par[i] = i</code>). Rendu function: <code>find(par, x)</code> = x-oda root (set representative); <code>unionSet(par, x, z)</code> = x and z-oda sets-a merge pannu.</p>`,
      example: "N = 5, UNION(1, 3), FIND(3) -> 3, UNION(1, 5), FIND(3) -> 5",
      approach: `<ol><li>find: parent chain follow panni root (par[r] == r) varaikkum pogu.</li>
<li>Path compression: root kandupidicha apram, path-la irukura ellaa node-um direct-a root-ku point pannunga. Next time O(1).</li>
<li>unionSet: rendu roots edu, same illana <code>par[rootX] = rootZ</code>.</li>
<li>Iterative find vechaa deep chain-la StackOverflow varaadhu.</li></ol>`,
      code: `int find(int[] par, int x) {
    int root = x;
    while (par[root] != root) root = par[root];
    while (par[x] != root) {          // path compression
        int next = par[x];
        par[x] = root;
        x = next;
    }
    return root;
}

void unionSet(int[] par, int x, int z) {
    int a = find(par, x), b = find(par, z);
    if (a != b) par[a] = b;           // x-oda root z-oda root-ku keezha
}`,
      time: "Amortized O(log n), rank kooda serthaa O(α(n))", space: "O(1) extra",
    },
    {
      no: 5, title: "Sum of Query II", source: "GFG: Sum of Query II", difficulty: "Easy", pattern: "Fenwick tree (BIT)", scenario: "Range sum queries",
      question: `<p>Array <code>arr</code> (size n) and q queries. Ovvoru query <code>(l, r)</code> 1-based; <code>arr[l..r]</code> sum return pannanum. Queries flat array-a varum: <code>[l1, r1, l2, r2, ...]</code>.</p>`,
      example: "Input: arr = [1, 2, 3, 4], queries = [1, 4, 2, 3]\nOutput: [10, 5]",
      approach: `<ol><li>Brute force: ovvoru query-kum loop, O(n · q).</li>
<li>Updates illadhadhaala prefix sum podhum (O(1) query). Inga BIT practice pannrom, yena "apram point update varum" nu interviewer follow-up kekkalaam.</li>
<li>Build: ovvoru <code>arr[i]</code>-a <code>add(i + 1, arr[i])</code> (BIT 1-indexed).</li>
<li>Query = <code>sum(r) - sum(l - 1)</code>. l, r already 1-based, so direct-a use.</li></ol>`,
      code: `List<Long> querySum(int n, int[] arr, int q, int[] queries) {
    long[] bit = new long[n + 1];
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j <= n; j += j & -j) bit[j] += arr[i]; // add(i+1, arr[i])
    List<Long> res = new ArrayList<>();
    for (int k = 0; k < q; k++) {
        int l = queries[2 * k], r = queries[2 * k + 1];
        res.add(prefix(bit, r) - prefix(bit, l - 1));
    }
    return res;
}

long prefix(long[] bit, int i) {
    long s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];   // lowest set bit remove
    return s;
}`,
      time: "O((n + q) log n)", space: "O(n)",
      followUp: "Point update (arr[i] = v) varum na: add(i + 1, v - arr[i]) panni arr[i] = v update.",
    },
    {
      no: 6, title: "Detect Cycle using DSU", source: "GFG: Detect Cycle using DSU", difficulty: "Medium", pattern: "DSU cycle detection", scenario: "Undirected graph cycle",
      companies: "Amazon, Samsung", mustDo: true,
      question: `<p>Undirected graph, V vertices, adjacency list <code>adj</code>. Cycle irundha 1, illana 0 return pannanum. DSU use pannanum.</p>`,
      example: "Input: V = 5, edges = 0-1, 1-2, 2-0, 3-4\nOutput: 1   (0-1-2 cycle)",
      approach: `<ol><li>Ovvoru undirected edge-um adj-la rendu murai varum (u→v, v→u). <code>u &lt; v</code> na mattum process, illana ore edge-a rendu murai paathu thappa cycle sollum.</li>
<li>Self loop (u == v) na direct-a cycle.</li>
<li>Edge (u, v): <code>find(u) == find(v)</code> na already connected, idhu extra path = cycle. Illana union.</li>
<li>Dry run: 0-1 union, 1-2 union, 2-0: find(0) == find(2), cycle!</li></ol>`,
      code: `int detectCycle(int V, List<List<Integer>> adj) {
    int[] parent = new int[V];
    for (int i = 0; i < V; i++) parent[i] = i;
    for (int u = 0; u < V; u++) {
        for (int v : adj.get(u)) {
            if (u > v) continue;                 // ore edge rendu murai count aaga koodadhu
            if (u == v) return 1;                // self loop
            int a = root(parent, u), b = root(parent, v);
            if (a == b) return 1;                // already same set = cycle
            parent[a] = b;
        }
    }
    return 0;
}

int root(int[] p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } // path halving
    return x;
}`,
      time: "O(E · α(V))", space: "O(V)",
      followUp: "Directed graph-ku DSU work aagadhu; DFS with recursion stack venum.",
    },
    {
      no: 7, title: "Smallest greater elements in whole array", source: "GFG: Smallest greater elements in whole array", difficulty: "Medium", pattern: "TreeSet higher()", scenario: "Ordered set floor / ceiling trick",
      question: `<p>Ovvoru element-kum, <b>whole array</b>-la adha vida strictly periya elements-la smallest-a replace pannanum. Appadi illana <code>-10000000</code>.</p>`,
      example: "Input: arr = [13, 6, 7, 12]\nOutput: [-10000000, 7, 12, 13]",
      approach: `<ol><li>Brute force: ovvoru element-kum full scan, O(n²).</li>
<li>Optimal: ellaa elements-um <code>TreeSet</code>-la podunga. <code>set.higher(x)</code> = strictly greater-la smallest, O(log n).</li>
<li>Duplicates: TreeSet unique mattum vechukkum, aana higher() strictly greater dhaan kekudhu, so problem illa.</li>
<li>Alternative: sort panni upper bound binary search, same O(n log n).</li></ol>`,
      code: `int[] greaterElement(int[] arr) {
    TreeSet<Integer> set = new TreeSet<>();
    for (int x : arr) set.add(x);
    int[] res = new int[arr.length];
    for (int i = 0; i < arr.length; i++) {
        Integer h = set.higher(arr[i]);          // strictly greater-la chinnadhu
        res[i] = (h == null) ? -10000000 : h;    // null-a unbox panna NPE, check pannu
    }
    return res;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 8, title: "Range Minimum Query", source: "GFG: Range Minimum Query", difficulty: "Medium", pattern: "segment tree", scenario: "Range min, build + query",
      companies: "Google, Amazon", mustDo: true,
      question: `<p>Array kudupaanga. <code>constructST(arr, n)</code> segment tree build pannanum, <code>RMQ(st, n, a, b)</code> = <code>arr[a..b]</code>-la minimum (0-based, inclusive).</p>`,
      example: "Input: arr = [1, 2, 3, 4, 5], queries (0, 4), (1, 2)\nOutput: 1 2",
      approach: `<ol><li>Brute force: ovvoru query O(n).</li>
<li>Segment tree: node = range [l, r]-oda min. Root 1, children 2*node, 2*node+1. Size 4n.</li>
<li>Query: no overlap na identity <code>Integer.MAX_VALUE</code>; full overlap na node value; partial na rendu side recurse, min edu.</li>
<li>Updates illa na sparse table O(1) query kooda option; updates vandha segment tree dhaan.</li></ol>`,
      code: `int[] constructST(int[] arr, int n) {
    int[] st = new int[4 * n];
    build(st, arr, 1, 0, n - 1);
    return st;
}

void build(int[] st, int[] arr, int node, int l, int r) {
    if (l == r) { st[node] = arr[l]; return; }
    int mid = (l + r) / 2;
    build(st, arr, 2 * node, l, mid);
    build(st, arr, 2 * node + 1, mid + 1, r);
    st[node] = Math.min(st[2 * node], st[2 * node + 1]);
}

int RMQ(int[] st, int n, int a, int b) {
    return query(st, 1, 0, n - 1, a, b);
}

int query(int[] st, int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return Integer.MAX_VALUE;     // no overlap: identity
    if (ql <= l && r <= qr) return st[node];            // full overlap
    int mid = (l + r) / 2;
    return Math.min(query(st, 2 * node, l, mid, ql, qr),
                    query(st, 2 * node + 1, mid + 1, r, ql, qr));
}`,
      time: "Build O(n), query O(log n)", space: "O(4n)",
      followUp: "Point update support? update(node, l, r, idx, val): leaf maathi, return path-la min recompute, O(log n).",
    },
    {
      no: 9, title: "Range LCM Queries", source: "GFG: Range LCM Queries", difficulty: "Medium", pattern: "segment tree custom merge", scenario: "BIT-la mudiyaadha operation (lcm)",
      question: `<p>Array-la rendu type operations: <code>update(i, v)</code> (arr[i] = v) and <code>query(l, r)</code> = arr[l..r]-oda LCM. Values chinnadhu, answer long-la fit aagum nu assume.</p>`,
      example: "Input: arr = [5, 7, 5, 2, 10, 12, 11, 17, 14, 1, 44]\nquery(2, 5) -> 60, update(4, 3)... ",
      approach: `<ol><li>LCM associative, aana invertible illa: prefix LCM-la irundhu "subtract" panna mudiyadhu. Adhanala BIT illa, segment tree.</li>
<li>Merge = <code>lcm(a, b) = a / gcd(a, b) * b</code> (divide first, overflow kammi).</li>
<li>Identity = 1 (lcm(x, 1) = x), no overlap-la 1 return.</li>
<li>Update: leaf maathi, mela pogumbodhu ovvoru parent-um recompute.</li></ol>`,
      code: `long[] tree;
int n;

void init(int[] arr) {
    n = arr.length;
    tree = new long[4 * n];
    build(arr, 1, 0, n - 1);
}

void build(int[] arr, int node, int l, int r) {
    if (l == r) { tree[node] = arr[l]; return; }
    int mid = (l + r) / 2;
    build(arr, 2 * node, l, mid);
    build(arr, 2 * node + 1, mid + 1, r);
    tree[node] = lcm(tree[2 * node], tree[2 * node + 1]);
}

void update(int idx, int val) { update(1, 0, n - 1, idx, val); }

void update(int node, int l, int r, int idx, int val) {
    if (l == r) { tree[node] = val; return; }
    int mid = (l + r) / 2;
    if (idx <= mid) update(2 * node, l, mid, idx, val);
    else update(2 * node + 1, mid + 1, r, idx, val);
    tree[node] = lcm(tree[2 * node], tree[2 * node + 1]); // parent recompute
}

long query(int ql, int qr) { return query(1, 0, n - 1, ql, qr); }

long query(int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 1;                  // lcm identity
    if (ql <= l && r <= qr) return tree[node];
    int mid = (l + r) / 2;
    return lcm(query(2 * node, l, mid, ql, qr), query(2 * node + 1, mid + 1, r, ql, qr));
}

long gcd(long a, long b) { return b == 0 ? a : gcd(b, a % b); }
long lcm(long a, long b) { return a / gcd(a, b) * b; }`,
      time: "Build O(n log V), query / update O(log n · log V)", space: "O(4n)",
    },
    {
      no: 10, title: "Minimum Spanning Tree", source: "GFG: Minimum Spanning Tree", difficulty: "Medium", pattern: "Kruskal + DSU", scenario: "Greedy edges + DSU cycle check",
      companies: "Amazon, Flipkart, Samsung", mustDo: true,
      question: `<p>Weighted undirected connected graph, V vertices. <code>adj.get(u)</code>-la <code>{v, w}</code> pairs. MST-oda total weight return pannanum.</p>`,
      example: "Input: V = 3, edges = (0,1,5), (1,2,3), (0,2,1)\nOutput: 4   (edges 0-2 and 1-2)",
      approach: `<ol><li>Kruskal: ellaa edges-um weight ascending sort.</li>
<li>Chinna edge-la irundhu: rendu ends vera vera set-la irundha (DSU find different) edge-a edu, union. Same set na cycle aagum, skip.</li>
<li>V - 1 edges eduthaachu na stop.</li>
<li>Dry run: (0,2,1) take, (1,2,3) take, (0,1,5) skip (0, 1 already connected). Total 4.</li>
<li>Adjacency list-la ovvoru edge rendu murai, <code>u &lt; v</code> mattum edunga.</li></ol>`,
      code: `int spanningTree(int V, int E, List<List<int[]>> adj) {
    List<int[]> edges = new ArrayList<>();
    for (int u = 0; u < V; u++)
        for (int[] e : adj.get(u))
            if (u < e[0]) edges.add(new int[]{e[1], u, e[0]}); // {w, u, v}
    edges.sort((a, b) -> Integer.compare(a[0], b[0]));
    int[] parent = new int[V], rank = new int[V];
    for (int i = 0; i < V; i++) parent[i] = i;
    int total = 0, used = 0;
    for (int[] e : edges) {
        int a = find(parent, e[1]), b = find(parent, e[2]);
        if (a == b) continue;                       // cycle aagum, skip
        if (rank[a] < rank[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        if (rank[a] == rank[b]) rank[a]++;
        total += e[0];
        if (++used == V - 1) break;
    }
    return total;
}

int find(int[] p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}`,
      time: "O(E log E)", space: "O(V + E)",
      followUp: "Dense graph na Prim with PriorityQueue O(E log V). Disconnected na used &lt; V - 1, MST illa.",
    },
    {
      no: 11, title: "Count Inversions", source: "GFG: Count Inversions", difficulty: "Medium", pattern: "BIT + coordinate compression", scenario: "Order statistics with Fenwick tree",
      companies: "Amazon, Microsoft, Flipkart, Adobe", mustDo: true,
      question: `<p><code>i &lt; j</code> and <code>arr[i] &gt; arr[j]</code> aana pairs count = inversions. Array sorted-a irukka evlo dooram nu kaatum. n 10<sup>5</sup>, values 10<sup>18</sup> varaikkum.</p>`,
      example: "Input: arr = [2, 4, 1, 3, 5]\nOutput: 3   (2,1), (4,1), (4,3)",
      approach: `<ol><li>Brute force: ellaa pairs O(n²).</li>
<li>Merge sort count (classic) O(n log n). Inga BIT approach:</li>
<li>Coordinate compression: values-a sort panni rank 1..m kudu (periya values / negatives handle).</li>
<li>Right to left: arr[i]-oda rank r. Right side-la already paatha elements-la r-a vida chinnadhu = <code>sum(r - 1)</code>; add to answer. Apram <code>add(r, 1)</code>.</li>
<li>Dry run [2,4,1,3,5]: 5 → 0, 3 → 0, 1 → 0, 4 → {1,3} = 2, 2 → {1} = 1. Total 3.</li>
<li>Answer n²/2 varaikkum, long.</li></ol>`,
      code: `long inversionCount(long[] arr) {
    int n = arr.length;
    long[] sorted = arr.clone();
    Arrays.sort(sorted);
    int m = 0;                                   // unique values compress
    for (int i = 0; i < n; i++) if (i == 0 || sorted[i] != sorted[i - 1]) sorted[m++] = sorted[i];
    int[] bit = new int[m + 1];
    long inv = 0;
    for (int i = n - 1; i >= 0; i--) {
        int r = Arrays.binarySearch(sorted, 0, m, arr[i]) + 1;   // rank 1..m
        for (int j = r - 1; j > 0; j -= j & -j) inv += bit[j];   // right-la chinnadhu
        for (int j = r; j <= m; j += j & -j) bit[j]++;           // idha add pannu
    }
    return inv;
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "Equal elements inversion illa: strictly smaller mattum count pannrom (sum(r - 1)), adhanala correct.",
    },
    {
      no: 12, title: "Number Of Islands", source: "GFG: Number Of Islands", difficulty: "Medium", pattern: "online DSU", scenario: "Grid-la land add aaga aaga components count",
      companies: "Google, Amazon",
      question: `<p>rows x cols grid, mudhalla ellaam water. <code>operators</code>-la ovvoru <code>[r, c]</code>-um andha cell-a land aakkum. Ovvoru operation-kum apram ethana islands irukku nu list return pannanum.</p>`,
      example: "Input: rows = 4, cols = 5, operators = [[1,1],[0,1],[3,3],[3,4]]\nOutput: [1, 1, 2, 2]",
      approach: `<ol><li>Brute force: ovvoru operation-kum full grid DFS, O(q · rows · cols).</li>
<li>DSU: cell id = <code>r * cols + c</code>. Already land na count maaradhu (duplicate operator!).</li>
<li>New land: <code>count++</code>. 4 neighbours-la land irundhu, roots different na union, <code>count--</code>.</li>
<li>Dry run: (1,1) count 1. (0,1) count 2, neighbour (1,1) union → 1. (3,3) → 2. (3,4) → 3, union with (3,3) → 2.</li></ol>`,
      code: `List<Integer> numOfIslands(int rows, int cols, int[][] operators) {
    int[] parent = new int[rows * cols];
    boolean[] land = new boolean[rows * cols];
    int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    List<Integer> res = new ArrayList<>();
    int count = 0;
    for (int[] op : operators) {
        int id = op[0] * cols + op[1];
        if (land[id]) { res.add(count); continue; }  // already land, maatram illa
        land[id] = true;
        parent[id] = id;
        count++;
        for (int[] d : dirs) {
            int nr = op[0] + d[0], nc = op[1] + d[1];
            if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
            int nid = nr * cols + nc;
            if (!land[nid]) continue;
            int a = find(parent, id), b = find(parent, nid);
            if (a != b) { parent[a] = b; count--; }     // rendu island join
        }
        res.add(count);
    }
    return res;
}

int find(int[] p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;
}`,
      time: "O(rows · cols + q · α)", space: "O(rows · cols)",
    },
    {
      no: 13, title: "Queries for number of distinct elements in a subarray", source: "GFG: Queries for number of distinct elements in a subarray", difficulty: "Hard", pattern: "offline queries + BIT", scenario: "Range-la distinct count, queries sort panni",
      companies: "Codenation, DE Shaw",
      question: `<p>Array and q queries <code>[l, r]</code> (0-based). Ovvoru query-kum <code>arr[l..r]</code>-la ethana distinct values nu sollanum. n, q 10<sup>5</sup>.</p>`,
      example: "Input: arr = [1, 1, 2, 1, 3], queries = [[0,4],[1,3],[2,4]]\nOutput: [3, 2, 3]",
      approach: `<ol><li>Brute force: ovvoru query-kum HashSet, O(n · q). TLE.</li>
<li>Offline trick: queries-a <b>r</b> wise sort. Left to right pogumbodhu, ovvoru value-oda <b>last occurrence</b> position-la mattum 1 vechukko BIT-la.</li>
<li>arr[i] munnaadi position p-la vandhirundha: <code>add(p, -1)</code>, apram <code>add(i, +1)</code>.</li>
<li>i == r aana queries-ku answer = <code>sum(l..r)</code>: [l, r]-la ovvoru distinct value-um exactly once (adhoda latest position) count aagum.</li>
<li>Dry run i = 3 (arr = 1,1,2,1): positions-la 1 irukuradhu 2 and 3 mattum. Query [1,3] = 2.</li></ol>`,
      code: `int[] distinctQueries(int[] arr, int[][] queries) {
    int n = arr.length, q = queries.length;
    Integer[] order = new Integer[q];
    for (int i = 0; i < q; i++) order[i] = i;
    Arrays.sort(order, (a, b) -> Integer.compare(queries[a][1], queries[b][1])); // r wise
    int[] bit = new int[n + 1];
    Map<Integer, Integer> last = new HashMap<>();
    int[] ans = new int[q];
    int k = 0;
    for (int i = 0; i < n && k < q; i++) {
        Integer prev = last.get(arr[i]);
        if (prev != null) add(bit, prev + 1, -1);   // old occurrence remove
        add(bit, i + 1, 1);                         // latest occurrence mark
        last.put(arr[i], i);
        while (k < q && queries[order[k]][1] == i) {
            int l = queries[order[k]][0];
            ans[order[k]] = sum(bit, i + 1) - sum(bit, l);
            k++;
        }
    }
    return ans;
}

void add(int[] bit, int i, int d) { for (; i < bit.length; i += i & -i) bit[i] += d; }
int sum(int[] bit, int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; }`,
      time: "O((n + q) log n + q log q)", space: "O(n + q)",
      followUp: "Online-a venum na (queries sort panna mudiyaadhu) persistent segment tree, O(log n) per query.",
    },
  ],
});
