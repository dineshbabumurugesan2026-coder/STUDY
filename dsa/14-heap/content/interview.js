/* Heap / Priority Queue: interview questions + GeeksforGeeks problem cards (Tanglish, Java 17). */
DSAKit.interview({
  intro: "<p>Heap interview-la code ezhudhuradhu easy dhaan, aana <b>yen min-heap, yen size k, yen O(n log k)</b> nu clear-a sollanum. Hospital emergency ward maadhiri yosinga: varisai order illa, yaaru most critical-o avanga first. Ovvoru question-kum neenga answer sollittu, apram open panni check pannunga. Kadaisila GFG classics irukku, LeetCode staples problems section-la irukku.</p>",
  questions: [
    {
      q: "Heap-na enna? Binary heap-a array-la eppadi store pannrom?",
      a: "<p>Heap oru <b>complete binary tree</b>, adhula ovvoru parent-um child-a vida chinna (min-heap) or periya (max-heap). Complete tree adhanala gaps illama array-la level order-a vachidalam.</p><p>Index <code>i</code>-ku: left child <code>2i+1</code>, right child <code>2i+2</code>, parent <code>(i-1)/2</code>. Pointer onnum venam, adhanala cache-friendly-um kooda.</p>",
      level: "Easy",
    },
    {
      q: "Heap fully sorted-a irukkuma? BST-kum heap-kum enna difference?",
      a: "<p>Illa. Heap-la <b>parent vs child</b> order mattum guarantee; siblings-ku naduvula order illa. Adhanala root mattum dhaan min/max nu sure-a sollalam.</p><p>BST-la left &lt; root &lt; right, inorder pannina sorted varum, search O(log n) (balanced-a irundha). Heap-la arbitrary search O(n), aana min/max peek O(1). \"Always best-a edu\" na heap, \"range / ordered search\" na BST (TreeMap).</p>",
      level: "Easy",
    },
    {
      q: "Insert, poll, peek, remove(Object) - ovvonnum complexity enna? Yen?",
      a: "<p><code>peek()</code> O(1): root dhaan answer. <code>offer()</code> O(log n): kadaisila pottu parent-oda compare panni mela <b>sift up</b>, height log n. <code>poll()</code> O(log n): last element-a root-ku kondu vandhu keezha <b>sift down</b>.</p><p><code>remove(Object)</code> Java PriorityQueue-la <b>O(n)</b>, yena element enga irukku nu linear-a thedanum. Adhanala adikkadi arbitrary delete venum na lazy deletion or TreeMap use pannunga.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Build heap O(n) nu solraanga, n times insert panna O(n log n) aache? Eppadi O(n)?",
      a: "<p>Bottom-up heapify: last non-leaf <code>n/2 - 1</code>-la irundhu index 0 varaikkum sift down pannrom. Paadhi nodes leaf, avanga 0 work. Adhukku mela n/4 nodes max 1 level, n/8 nodes max 2 levels...</p><p>Total = n/4·1 + n/8·2 + n/16·3 + ... = n · Σ h/2<sup>h+1</sup> ≤ n. Adhanala <b>O(n)</b>. Insert one-by-one pannina ovvonnum log n varaikkum mela pogalam, adhu O(n log n).</p><pre class=\"kit-code\"><code>void buildHeap(int[] arr) {\n    int n = arr.length;\n    for (int i = n / 2 - 1; i &gt;= 0; i--) siftDown(arr, n, i);\n}</code></pre>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Java-la max-heap eppadi create pannuvinga? Custom comparator?",
      a: "<p>Java <code>PriorityQueue</code> default-a <b>min-heap</b>. Max-heap-ku reverse comparator kudunga.</p><pre class=\"kit-code\"><code>PriorityQueue&lt;Integer&gt; maxHeap = new PriorityQueue&lt;&gt;(Collections.reverseOrder());\n// int[] {dist, x, y} - dist chinnadhu first\nPriorityQueue&lt;int[]&gt; pq = new PriorityQueue&lt;&gt;((p, q) -&gt; Integer.compare(p[0], q[0]));\n// tie-breaker kooda: freq desc, apram word asc\nPriorityQueue&lt;String&gt; w = new PriorityQueue&lt;&gt;((a, b) -&gt; f.get(a) != f.get(b).intValue() ? f.get(b) - f.get(a) : a.compareTo(b));</code></pre>",
      level: "Easy",
    },
    {
      q: "Comparator-la (a, b) -> b - a ezhudhuna enna bug varum?",
      a: "<p><b>Integer overflow.</b> a = Integer.MIN_VALUE, b = 1 na <code>b - a</code> overflow aagi negative aagidum, order thappa varum. Test cases-la -2<sup>31</sup> irundha heap wrong answer kudukkum.</p><p>Safe way: <code>Integer.compare(b, a)</code> or <code>Collections.reverseOrder()</code>. Interview-la idha sonna nalla impression varum.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Top K largest-ku yen MIN-heap use pannrom, max-heap illa?",
      a: "<p>Size k min-heap vachukonga. Root = ippo irukura k periya values-la <b>chinnadhu</b>, adhaavadhu \"gatekeeper\". Pudhu value root-a vida periya na root-a thookittu pudhusa podrom.</p><p>Heap size k-a thaandaadhu, adhanala ovvoru op O(log k), total <b>O(n log k)</b>, space O(k). Max-heap-la ellaa n-um pottu k times poll pannina O(n + k log n) time, aana O(n) space; stream-la work aagadhu. Cricket team selection maadhiri: 11 per team-la weakest player-a vida better aalu vandha weakest out.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Kth largest-ku heap vs sorting vs quickselect, edhu eppo?",
      a: "<p><b>Sort</b>: O(n log n), simple, array modify aagum. <b>Heap size k</b>: O(n log k), O(k) space, stream / huge data-ku best. <b>Quickselect</b>: average O(n), worst O(n²) (random pivot vachu avoid pannalam), in-place, aana stream-ku work aagadhu, array order maarum.</p><p>Interview-la: \"Offline + single query na quickselect, streaming or k chinnadhu na heap, multiple queries na sort once\" nu sollunga.</p>",
      level: "Medium", askedBy: "Facebook",
    },
    {
      q: "Merge K sorted lists-la heap yen? Brute force-oda compare pannunga.",
      a: "<p>Brute force: ellaam oru list-la pottu sort, O(N log N). Or pair-by-pair merge, O(N·k).</p><p>Heap: ovvoru list-oda head-a heap-la podrom (size k). Min-a eduthu output-la podrom, adhe list-oda next-a push pannrom. Ovvoru element-kum O(log k), total <b>O(N log k)</b>. Divide and conquer pairwise merge-um O(N log k) dhaan, O(1) extra space (recursion stack thavira). Heap version-a streaming / external merge sort-ku use pannalam.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Running median-ku two heaps eppadi work aagudhu?",
      a: "<p>Left paadhi <b>max-heap</b> (chinna values), right paadhi <b>min-heap</b> (periya values). Invariant: left.size == right.size or left.size == right.size + 1, and left.peek() ≤ right.peek().</p><pre class=\"kit-code\"><code>void add(int x) {\n    left.offer(x);                 // first left-la podu\n    right.offer(left.poll());      // left-oda max-a right-ku anuppu\n    if (right.size() &gt; left.size()) left.offer(right.poll()); // balance\n}\ndouble median() {\n    return left.size() &gt; right.size() ? left.peek() : (left.peek() + (long) right.peek()) / 2.0;\n}</code></pre><p>add O(log n), median O(1). Sum-ku <code>long</code> cast, illana overflow.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Running median follow-up: values ellaam 0..100 range-la irundha? 99% 0..100 la irundha?",
      a: "<p>0..100 mattum na heap venam: <code>int[] count = new int[101]</code> vachu, median-ku count array-a walk pannunga, O(101) = O(1).</p><p>99% range-la irundha: 0..100 bucket counts + range-ku veliya irukuradhukku chinna sorted structures (or two counters below / above). Median almost always bucket-la dhaan vizhum. Idhu classic Google follow-up.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Sliding window median-la heap-la irundhu element remove panna eppadi? (Lazy deletion)",
      a: "<p><code>PriorityQueue.remove(x)</code> O(k), slow. Lazy deletion: remove panna vendiya value-a <code>Map&lt;Integer,Integer&gt; delayed</code>-la count pannrom, heap-la apdiye vidrom. Adhu top-ku vandha podhu mattum poll panni throw pannrom.</p><pre class=\"kit-code\"><code>void prune(PriorityQueue&lt;Integer&gt; pq) {\n    while (!pq.isEmpty() &amp;&amp; delayed.getOrDefault(pq.peek(), 0) &gt; 0) {\n        delayed.merge(pq.poll(), -1, Integer::sum);\n    }\n}</code></pre><p>Size count-a separate-a maintain pannanum, yena heap.size() la dead elements-um irukku. Alternative: TreeMap / two TreeSets with index, O(log k) remove.</p>",
      level: "Hard",
    },
    {
      q: "Dijkstra-la decrease-key Java PriorityQueue-la illa. Enna pannuvinga?",
      a: "<p>Pudhu (dist, node) pair-a duplicate-a push pannrom. Poll pannumbodhu <code>if (d &gt; dist[u]) continue;</code> nu stale entry-a skip pannrom. Idhuvum lazy deletion dhaan.</p><p>Heap size O(E) varaikkum pogalam, aana log E ≤ 2 log V, adhanala complexity O(E log V) same dhaan.</p>",
      level: "Medium", askedBy: "Uber",
    },
    {
      q: "Top K Frequent-ku heap illama O(n)-la panna mudiyuma?",
      a: "<p>Mudiyum: <b>bucket sort</b>. Frequency max n dhaan, adhanala <code>List&lt;Integer&gt;[] bucket = new List[n + 1]</code>, bucket[f]-la andha freq-oda numbers. Pinnadi irundhu k elements collect pannunga. O(n) time, O(n) space.</p><p>Heap O(n log k). Interviewer \"better than n log n?\" nu kettaa bucket sort or quickselect sollunga.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Dry run: min-heap-la 5, 3, 8, 1 insert pannina final array enna?",
      a: "<p>5 → [5]. 3 → [5,3], 3 &lt; 5 swap → [3,5]. 8 → [3,5,8], parent 3 chinnadhu, no swap. 1 → [3,5,8,1], index 3 parent index 1 (5) → swap → [3,1,8,5], index 1 parent 0 (3) → swap → <b>[1,3,8,5]</b>.</p><p>Notice: array sorted illa (8 before 5), aana heap property correct.</p>",
      level: "Easy",
    },
    {
      q: "Dry run: [1,3,8,5] min-heap-la poll() pannina?",
      a: "<p>Return 1. Last element 5-a root-ku: [5,3,8]. Children 3, 8-la chinnadhu 3, 5 &gt; 3 swap → [3,5,8]. Index 1-ku child illa, stop. Final <b>[3,5,8]</b>.</p><p>Common bug: sift down-la <b>chinna child</b>-oda swap pannanum, first child-oda illa. Illana heap property break aagum.</p>",
      level: "Easy",
    },
    {
      q: "PriorityQueue-a for-each loop or toString() pannina sorted order varuma?",
      a: "<p>Varaadhu! Iterator internal array order-la dhaan kudukkum, adhu heap order. Sorted output venum na <code>while (!pq.isEmpty()) list.add(pq.poll());</code>. Interview debugging-la idhu romba common confusion.</p><p>Kooda: PriorityQueue-la <code>null</code> poda mudiyadhu (NPE), and adhu thread-safe illa (<code>PriorityBlockingQueue</code> use pannunga).</p>",
      level: "Easy",
    },
    {
      q: "Heap-la irukura object-oda priority field-a maathina enna aagum?",
      a: "<p>Heap-ku theriyaadhu! Re-heapify aagaadhu, adhanala order corrupt aagum, poll() thappaana element tharum. Fix: first <code>remove(obj)</code> (O(n)), field update, apram <code>offer(obj)</code>. Or immutable entries + lazy deletion (pudhu entry push, pazhaiya entry stale nu skip).</p>",
      level: "Medium",
    },
    {
      q: "Heap sort stable-a? Yen practical-a quicksort/mergesort-a vida konjam slow?",
      a: "<p>Stable illa: swap root-oda last-a, equal elements order maarum. Time O(n log n) always (worst-um kooda), space O(1) in-place.</p><p>Practical-a slow yena: parent-child jump (i → 2i+1) cache-unfriendly, comparisons-um adhigam. Adhanala Java <code>Arrays.sort</code> primitives-ku dual-pivot quicksort, objects-ku TimSort. Introsort (C++) quicksort worst case-la heap sort-ku switch aagum.</p>",
      level: "Medium",
    },
    {
      q: "Task Scheduler / Reorganize String maadhiri greedy + heap-la yen max-heap?",
      a: "<p>Greedy rule: \"ippo adhigam meedhi irukura task-a mudhalla pannu\", illana kadaisila adhe task mattum meedhi irundhu idle adhigam aagum. Max-heap-la freq vachu, ovvoru round-la top-a eduthu use pannrom, cooldown mudinja apram thirumba push.</p><p>Reorganize String-la previous char-a oru step hold panni apram push pannrom, adjacent same varaama irukka.</p>",
      level: "Medium", askedBy: "Facebook",
    },
    {
      q: "K-th smallest in a sorted matrix: heap vs binary search on answer?",
      a: "<p>Heap (K-way merge rows): first column push, k times poll + same row next push. O(k log n). k chinnadhu na super.</p><p>Binary search on value range [min, max]: count ≤ mid in O(n) staircase walk, O(n log(max-min)). k periya (n² pakkathula) na idhu better, space O(1).</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Edge cases heap problems-la enna enna check pannanum?",
      a: "<ul><li>Empty heap-la <code>peek()</code> null tharum, <code>poll()</code> null; <code>element()/remove()</code> exception. Unboxing null → NPE.</li><li>k = 0, k &gt; n, k == n.</li><li>Duplicates: top-k distinct-a illa normal-a? Clarify.</li><li>Negative numbers + comparator subtraction overflow.</li><li>Median sum overflow → <code>long</code>.</li><li>Ties: comparator-la tie-breaker sollunga (word lexicographic, index etc).</li></ul>",
      level: "Medium",
    },
    {
      q: "Stream-la 1 billion numbers, memory-la fit aagaadhu. Top 100 frequent words eppadi?",
      a: "<p>Exact: hash partition pannunga (word hash % 1000 → 1000 files), same word same file-ku pogum. Ovvoru file-la HashMap count + size-100 min-heap. Apram 1000 heaps-a merge panni final top 100.</p><p>Approximate + one pass: Count-Min Sketch + size-100 heap, or Misra-Gries / Space-Saving algorithm. Distributed-a na MapReduce: map = count, reduce = local top-k, final = global top-k.</p>",
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "Design: Twitter feed-la latest 10 tweets eppadi heap vachu?",
      a: "<p>Ovvoru user-um tweets list (latest first, time stamp kooda). Feed = followees-oda lists-a <b>K-way merge</b>: ovvoru followee-oda latest tweet-a max-heap (time) la podu, 10 times poll + adhe user-oda next tweet push. O(F + 10 log F).</p><p>Real system-la fan-out-on-write (pre-computed feed) vs fan-out-on-read (indha merge) trade-off sollunga; celebrities-ku read-time merge.</p>",
      level: "Hard", askedBy: "Twitter",
    },
    {
      q: "Heap-la k-th smallest-a remove pannama O(k log k)-la eppadi kandupidippinga? (Given already a min-heap array)",
      a: "<p>Second <b>auxiliary min-heap</b> of indices: root index push. k-1 times: poll index i, adhoda children 2i+1, 2i+2 push. Kth poll dhaan answer. Aux heap size max k+1, adhanala O(k log k), original heap touch aagaadhu.</p><p>Idhu \"Maximum Sum Combination\", \"K pairs with smallest sum\" maadhiri frontier-expansion problems-oda base idea.</p>",
      level: "Hard",
    },
    {
      q: "Interview-la heap solution-a 30 seconds-la eppadi explain pannuvinga?",
      a: "<p>\"Brute force sort pannina O(n log n). Aana enakku top k mattum dhaan venum, adhanala size k min-heap maintain pannren. Root k-th largest; pudhu element root-a vida periya na replace. Ovvoru op O(log k), total O(n log k), space O(k). Stream-la kooda work aagum. Edge cases: k > n, duplicates, negatives.\"</p><p>Pattern name (size-K heap / K-way merge / two heaps / greedy + heap) first-la sonna interviewer-ku neenga pattern-a recognize pannreenga nu theriyum.</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Does array represent Heap", source: "GFG: Does array represent Heap", difficulty: "Easy", pattern: "heap property check", scenario: "Array-a heap-a paakuradhu",
      question: "<p>Oru <code>int[] arr</code> kudupaanga. Adhu oru valid <b>max-heap</b>-a (level order array) nu check pannanum.</p>",
      example: "Input: arr = [90, 15, 10, 7, 12, 2]\nOutput: true\nInput: arr = [9, 15, 10, 7, 12, 11]\nOutput: false   (15 > parent 9)",
      approach: "<ol><li>Ovvoru non-leaf index <code>i</code> (0 to n/2 - 1)-kum left <code>2i+1</code>, right <code>2i+2</code> check pannunga.</li><li>Child parent-a vida periya na false.</li><li>Leaves-ku child illa, check venam. Ellaam pass aana true.</li></ol>",
      code: `boolean isMaxHeap(int[] arr) {
    int n = arr.length;
    for (int i = 0; i <= n / 2 - 1; i++) {
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[l] > arr[i]) return false; // left child periya
        if (r < n && arr[r] > arr[i]) return false; // right child periya
    }
    return true;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 2, title: "Binary Heap Operations", source: "GFG: Binary Heap Operations", difficulty: "Easy", pattern: "heap implementation", scenario: "Min-heap-a scratch-la implement pannuradhu",
      question: "<p>Array vachu oru min-heap implement pannanum: <code>insertKey(x)</code>, <code>deleteKey(i)</code> (index i-la irukura element remove), <code>extractMin()</code> (empty na -1).</p>",
      example: "insertKey(4), insertKey(2), extractMin() -> 2, insertKey(6), deleteKey(0), extractMin() -> -1? \nTrace: [4] -> [2,4] -> extract 2 -> [4] -> [4,6] -> delete index 0 -> [6] -> extractMin -> 6",
      approach: "<ol><li><b>insert</b>: end-la pottu parent-a vida chinnadhu irukura varaikkum mela swap (sift up).</li><li><b>extractMin</b>: root-a save, last-a root-ku, size--, sift down (chinna child-oda swap).</li><li><b>deleteKey(i)</b>: arr[i]-a Integer.MIN_VALUE aakki sift up (root-ku varum), apram extractMin. Idhu decrease-key trick.</li></ol>",
      code: `static class MinHeap {
    int[] harr; int size, cap;
    MinHeap(int cap) { this.cap = cap; harr = new int[cap]; }
    int parent(int i) { return (i - 1) / 2; }
    void insertKey(int x) {
        if (size == cap) return;
        int i = size++;
        harr[i] = x;
        while (i > 0 && harr[parent(i)] > harr[i]) { // parent periya na mela po
            int t = harr[i]; harr[i] = harr[parent(i)]; harr[parent(i)] = t;
            i = parent(i);
        }
    }
    void decreaseKey(int i, int val) {
        harr[i] = val;
        while (i > 0 && harr[parent(i)] > harr[i]) {
            int t = harr[i]; harr[i] = harr[parent(i)]; harr[parent(i)] = t;
            i = parent(i);
        }
    }
    int extractMin() {
        if (size == 0) return -1;
        int root = harr[0];
        harr[0] = harr[--size]; // last-a root-ku
        heapify(0);
        return root;
    }
    void deleteKey(int i) {
        if (i >= size) return;
        decreaseKey(i, Integer.MIN_VALUE); // root-ku kondu vaa
        extractMin();
    }
    void heapify(int i) {
        while (true) {
            int l = 2 * i + 1, r = 2 * i + 2, small = i;
            if (l < size && harr[l] < harr[small]) small = l;
            if (r < size && harr[r] < harr[small]) small = r;
            if (small == i) return;
            int t = harr[i]; harr[i] = harr[small]; harr[small] = t;
            i = small;
        }
    }
}`,
      time: "O(log n) per op", space: "O(capacity)",
    },
    {
      no: 3, title: "Merge two binary Max heaps", source: "GFG: Merge two binary Max heaps", difficulty: "Easy", pattern: "build heap O(n)", scenario: "Rendu heap-a combine pannuradhu",
      question: "<p>Rendu max-heap arrays <code>a</code> (size n), <code>b</code> (size m). Rendaiyum merge panni oru valid max-heap array return pannanum.</p>",
      example: "Input: a = [10, 5, 6, 2], b = [12, 7, 9]\nOutput: [12, 10, 9, 2, 5, 7, 6]  (any valid max-heap accepted)",
      approach: "<ol><li>Brute: ellaam oru PriorityQueue-la offer, O((n+m) log(n+m)).</li><li>Better: rendu arrays-a concat panni <b>bottom-up build heap</b>: last non-leaf-la irundhu 0 varaikkum sift down. O(n+m).</li></ol>",
      code: `int[] mergeHeaps(int[] a, int[] b) {
    int n = a.length + b.length;
    int[] arr = new int[n];
    System.arraycopy(a, 0, arr, 0, a.length);
    System.arraycopy(b, 0, arr, a.length, b.length);
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(arr, n, i); // bottom-up build
    return arr;
}
void siftDown(int[] arr, int n, int i) {
    while (true) {
        int l = 2 * i + 1, r = 2 * i + 2, big = i;
        if (l < n && arr[l] > arr[big]) big = l;
        if (r < n && arr[r] > arr[big]) big = r;
        if (big == i) return;
        int t = arr[i]; arr[i] = arr[big]; arr[big] = t;
        i = big;
    }
}`,
      time: "O(n + m)", space: "O(n + m)",
    },
    {
      no: 4, title: "Convert Min Heap to Max Heap", source: "GFG: Convert Min Heap to Max Heap", difficulty: "Easy", pattern: "build heap O(n)", scenario: "Heap type maathuradhu",
      question: "<p>Min-heap array kudupaanga. Adhe array-a in-place max-heap-a maathanum.</p>",
      example: "Input: arr = [3, 5, 9, 6, 8, 20, 10, 12, 18, 9]\nOutput: [20, 18, 10, 12, 9, 9, 3, 5, 6, 8]",
      approach: "<ol><li>Min-heap order max-heap-ku useless, adhanala normal unsorted array maadhiri treat pannunga.</li><li>n/2 - 1 la irundhu 0 varaikkum max sift down. Build heap O(n).</li><li>Trap: \"heap-a reverse pannalam\" nu sollaadheenga, adhu work aagaadhu.</li></ol>",
      code: `void convertMinToMaxHeap(int n, int[] arr) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        int j = i;
        while (true) { // max sift down
            int l = 2 * j + 1, r = 2 * j + 2, big = j;
            if (l < n && arr[l] > arr[big]) big = l;
            if (r < n && arr[r] > arr[big]) big = r;
            if (big == j) break;
            int t = arr[j]; arr[j] = arr[big]; arr[big] = t;
            j = big;
        }
    }
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 5, title: "Minimum Cost of ropes", source: "GFG: Minimum Cost of ropes", difficulty: "Easy", pattern: "greedy + min-heap", scenario: "Always rendu chinnadha combine pannuradhu",
      question: "<p>n ropes lengths kudupaanga. Rendu ropes-a join panna cost = rendu lengths sum. Ellaa ropes-aiyum oru rope aakka minimum total cost enna?</p>",
      example: "Input: arr = [4, 3, 2, 6]\nOutput: 29\nWhy: 2+3=5, 4+5=9, 6+9=15 -> 5+9+15 = 29",
      approach: "<ol><li>Join panna rope adutha join-la thirumba count aagum, adhanala periya rope-a late-a, chinnadha first join pannanum (Huffman idea).</li><li>Min-heap-la ellaam podu. Size > 1 irukkura varaikkum rendu poll, sum-a cost-la add, sum-a push.</li><li>Cost <code>long</code>, periya input-la overflow aagum.</li></ol>",
      code: `long minCost(long[] arr) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (long x : arr) pq.offer(x);
    long cost = 0;
    while (pq.size() > 1) {
        long a = pq.poll(), b = pq.poll(); // rendu chinna ropes
        cost += a + b;
        pq.offer(a + b);
    }
    return cost;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 6, title: "Sum of elements between k1'th and k2'th smallest elements", source: "GFG: Sum of elements between k1'th and k2'th smallest elements", difficulty: "Easy", pattern: "k-th smallest via heap", scenario: "Rendu order statistics naduvula",
      question: "<p>Distinct numbers array, k1, k2 kudupaanga. k1-th smallest-kum k2-th smallest-kum <b>naduvula</b> (exclusive) irukura elements sum return pannanum.</p>",
      example: "Input: arr = [20, 8, 22, 4, 12, 10, 14], k1 = 3, k2 = 6\nOutput: 26\nWhy: sorted = 4 8 10 12 14 20 22, 3rd = 10, 6th = 20, naduvula 12 + 14 = 26",
      approach: "<ol><li>Sort pannina O(n log n), easy.</li><li>Heap: min-heap build O(n), k1 times poll (k1-th varaikkum throw), apram next (k2 - k1 - 1) polls-a sum pannunga.</li><li>Total O(n + k2 log n).</li></ol>",
      code: `long sumBetweenTwoKth(long[] arr, long k1, long k2) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (long x : arr) pq.offer(x);
    for (long i = 0; i < k1; i++) pq.poll(); // k1-th varaikkum skip
    long sum = 0;
    for (long i = k1 + 1; i < k2; i++) sum += pq.poll(); // naduvula irukuradhu
    return sum;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 7, title: "Heap Sort", source: "GFG: Heap Sort", difficulty: "Medium", pattern: "in-place heap", scenario: "Heap vachu sort pannuradhu",
      question: "<p>Array-a heap sort vachu ascending order-la in-place sort pannanum.</p>",
      example: "Input: arr = [4, 1, 3, 9, 7]\nOutput: [1, 3, 4, 7, 9]",
      approach: "<ol><li>Build max-heap O(n).</li><li>end = n-1 la irundhu 1 varaikkum: root (max)-a arr[end]-oda swap, heap size end aakki root-a sift down.</li><li>Ovvoru step-um max correct place-ku pogum, back-la irundhu sorted part valarum. O(n log n), O(1) space, stable illa.</li></ol>",
      code: `void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int end = n - 1; end > 0; end--) {
        int t = arr[0]; arr[0] = arr[end]; arr[end] = t; // max-a back-ku
        heapify(arr, end, 0);                             // meedhi heap fix
    }
}
void heapify(int[] arr, int n, int i) {
    while (true) {
        int l = 2 * i + 1, r = 2 * i + 2, big = i;
        if (l < n && arr[l] > arr[big]) big = l;
        if (r < n && arr[r] > arr[big]) big = r;
        if (big == i) return;
        int t = arr[i]; arr[i] = arr[big]; arr[big] = t;
        i = big;
    }
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 8, title: "Nearly sorted", source: "GFG: Nearly sorted", difficulty: "Medium", pattern: "size-K heap", scenario: "Ovvoru element-um k distance-kulla irukkum",
      question: "<p>Array-la ovvoru element-um adhoda sorted position-la irundhu max <code>k</code> distance-la irukku (k-sorted). Efficient-a sort pannanum.</p>",
      example: "Input: arr = [6, 5, 3, 2, 8, 10, 9], k = 3\nOutput: [2, 3, 5, 6, 8, 9, 10]",
      approach: "<ol><li>Normal sort O(n log n), k info waste.</li><li>Index 0-la correct-a vara vendiya element first k+1 elements-kulla dhaan irukkum. Adhanala size k+1 min-heap.</li><li>Ovvoru pudhu element push panni, size k+1 aana poll panni output position-la podu. Kadaisila meedhi ellaam poll.</li></ol>",
      code: `void nearlySorted(int[] arr, int k) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    int idx = 0;
    for (int x : arr) {
        pq.offer(x);
        if (pq.size() > k) arr[idx++] = pq.poll(); // window-la min dhaan next
    }
    while (!pq.isEmpty()) arr[idx++] = pq.poll();
}`,
      time: "O(n log k)", space: "O(k)",
    },
    {
      no: 9, title: "Is Binary Tree Heap", source: "GFG: Is Binary Tree Heap", difficulty: "Medium", pattern: "complete tree + heap property", scenario: "Tree form-la heap check",
      question: "<p>Binary tree root kudupaanga. Adhu valid <b>max-heap</b>-a nu check: (1) complete binary tree, (2) ovvoru node-um children-a vida ≥.</p>",
      example: "Input:      97\n          /    \\\n        46      37\n       /  \\    /\n      12   3  7\nOutput: true",
      approach: "<ol><li>Level order BFS. Oru null child paathaa apram, innoru non-null child vandha complete illa → false.</li><li>Ovvoru child-um parent-a vida periya na false.</li><li>Rendum pass aana true. Recursion-la index-based check (index &lt; count) kooda pannalam.</li></ol>",
      code: `boolean isHeap(TreeNode root) {
    if (root == null) return true;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    boolean seenNull = false;
    while (!q.isEmpty()) {
        TreeNode cur = q.poll();
        for (TreeNode child : new TreeNode[]{cur.left, cur.right}) {
            if (child == null) { seenNull = true; continue; }
            if (seenNull) return false;           // gap irukku, complete illa
            if (child.val > cur.val) return false; // heap property break
            q.offer(child);
        }
    }
    return true;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 10, title: "Merge k Sorted Arrays", source: "GFG: Merge k Sorted Arrays", difficulty: "Medium", pattern: "K-way merge", scenario: "K sorted arrays-a onna merge",
      question: "<p>k x k matrix, ovvoru row-um sorted. Ellaa elements-aiyum oru sorted list-a return pannanum.</p>",
      example: "Input: arr = [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [1,2,3,4,5,6,7,8,9]",
      approach: "<ol><li>Brute: ellaam copy panni sort, O(N log N), N = k².</li><li>Min-heap-la ovvoru row-oda first element {value, row, col} push.</li><li>Poll pannina min output-la; adhe row-la next column irundha push. Heap size max k, adhanala O(N log k).</li></ol>",
      code: `ArrayList<Integer> mergeKArrays(int[][] arr, int k) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
    for (int r = 0; r < arr.length; r++)
        if (arr[r].length > 0) pq.offer(new int[]{arr[r][0], r, 0});
    ArrayList<Integer> res = new ArrayList<>();
    while (!pq.isEmpty()) {
        int[] top = pq.poll();
        res.add(top[0]);
        int r = top[1], c = top[2] + 1;
        if (c < arr[r].length) pq.offer(new int[]{arr[r][c], r, c}); // adhe row next
    }
    return res;
}`,
      time: "O(N log k)", space: "O(k) heap + output",
    },
    {
      no: 11, title: "Minimum sum", source: "GFG: Minimum sum", difficulty: "Medium", pattern: "greedy + min-heap", scenario: "Digits-a alternate-a distribute pannuradhu",
      question: "<p>Digits array (0-9) kudupaanga. Ellaa digits-aiyum use panni rendu numbers form pannanum, avanga sum minimum aaganum. Sum-a string-a return (leading zeros illama). Array romba periya, so number long-la fit aagaadhu.</p>",
      example: "Input: arr = [6, 8, 4, 5, 2, 3]\nOutput: \"604\"\nWhy: 246 + 358 = 604",
      approach: "<ol><li>Chinna digits higher place-la vara vendum. Min-heap (or sort)-la irundhu poll panni alternate-a first / second number-ku podunga.</li><li>Rendu numbers-um almost same length aagum, adhanala sum minimum.</li><li>Big numbers adhanala string addition (right-la irundhu carry). Leading zeros strip, empty na \"0\".</li></ol>",
      code: `String minSum(int[] arr) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int d : arr) pq.offer(d);
    StringBuilder a = new StringBuilder(), b = new StringBuilder();
    boolean turn = true;
    while (!pq.isEmpty()) { // chinna digit first, alternate-a
        if (turn) a.append(pq.poll()); else b.append(pq.poll());
        turn = !turn;
    }
    StringBuilder res = new StringBuilder();
    int i = a.length() - 1, j = b.length() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry > 0) {
        int s = carry;
        if (i >= 0) s += a.charAt(i--) - '0';
        if (j >= 0) s += b.charAt(j--) - '0';
        res.append(s % 10);
        carry = s / 10;
    }
    while (res.length() > 1 && res.charAt(res.length() - 1) == '0') res.setLength(res.length() - 1);
    String out = res.reverse().toString();
    return out.isEmpty() ? "0" : out;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 12, title: "K-th Largest Sum Contiguous Subarray", source: "GFG: K-th Largest Sum Contiguous Subarray", difficulty: "Medium", pattern: "size-K heap", scenario: "Subarray sums-la k-th largest",
      question: "<p>Array, k kudupaanga. Ellaa contiguous subarrays-oda sums-la k-th largest sum return pannanum.</p>",
      example: "Input: arr = [3, 2, 1], k = 2\nOutput: 5\nWhy: sums = 6, 5, 3, 3, 2, 1 -> 2nd largest = 5",
      approach: "<ol><li>n(n+1)/2 subarray sums irukku. Ellaam store panni sort pannina O(n² log n) time, O(n²) space.</li><li>Better: size k min-heap. Ovvoru start i-kum running sum extend pannunga, ovvoru sum push, size k thaandina poll.</li><li>Kadaisila root = k-th largest. Space O(k).</li></ol>",
      code: `int kthLargest(int[] arr, int k) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += arr[j];
            pq.offer(sum);
            if (pq.size() > k) pq.poll(); // k periya sums mattum vachuko
        }
    }
    return pq.peek();
}`,
      time: "O(n² log k)", space: "O(k)",
    },
    {
      no: 13, title: "Maximum Sum Combination", source: "GFG: Maximum Sum Combination", difficulty: "Medium", pattern: "frontier expansion heap", scenario: "Rendu arrays-la top K pair sums",
      question: "<p>Rendu arrays A, B (size n), k kudupaanga. A[i] + B[j] combinations-la top k maximum sums-a descending order-la return pannanum.</p>",
      example: "Input: A = [3, 2], B = [1, 4], k = 2\nOutput: [7, 6]\nWhy: 3+4 = 7, 2+4 = 6",
      approach: "<ol><li>Brute: n² sums generate + sort, O(n² log n).</li><li>Rendaiyum descending sort. Max sum A[0]+B[0] sure. Max-heap-la {sum, i, j} push, visited set-la (i,j).</li><li>k times: poll, answer-la add, (i+1, j) and (i, j+1) visit aagala na push. Grid-la frontier expand aagura maadhiri. O(n log n + k log k).</li></ol>",
      code: `List<Integer> maxCombinations(int k, int[] A, int[] B) {
    int n = A.length;
    Integer[] a = new Integer[n], b = new Integer[n];
    for (int i = 0; i < n; i++) { a[i] = A[i]; b[i] = B[i]; }
    Arrays.sort(a, Collections.reverseOrder());
    Arrays.sort(b, Collections.reverseOrder());
    PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(y[0], x[0]));
    Set<Long> seen = new HashSet<>();
    pq.offer(new int[]{a[0] + b[0], 0, 0});
    seen.add(0L);
    List<Integer> res = new ArrayList<>();
    while (res.size() < k && !pq.isEmpty()) {
        int[] t = pq.poll();
        res.add(t[0]);
        int i = t[1], j = t[2];
        if (i + 1 < n && seen.add((long) (i + 1) * n + j)) pq.offer(new int[]{a[i + 1] + b[j], i + 1, j});
        if (j + 1 < n && seen.add((long) i * n + j + 1)) pq.offer(new int[]{a[i] + b[j + 1], i, j + 1});
    }
    return res;
}`,
      time: "O(n log n + k log k)", space: "O(k)",
    },
    {
      no: 14, title: "Maximum distinct elements after removing k elements", source: "GFG: Maximum distinct elements after removing k elements", difficulty: "Medium", pattern: "greedy + min-heap on frequency", scenario: "Duplicates-a first remove pannuradhu",
      question: "<p>Array-la irundhu exactly k elements remove pannanum. Meedhi irukura array-la maximum distinct count enna?</p>",
      example: "Input: arr = [5, 7, 5, 5, 1, 2, 2], k = 3\nOutput: 4\nWhy: two 5s and one 2 remove -> [5, 7, 1, 2]",
      approach: "<ol><li>Distinct-a kaapaathanum na duplicate copies-a dhaan first remove pannanum.</li><li>Freq &gt; 1 irukura values-oda freq-a heap-la podunga. Ovvoru remove-um poll panni freq-1 aakki, innum &gt; 1 na thirumba push.</li><li>Duplicates ellaam mudinjum k meedhi irundha, distinct values-a dhaan remove pannanum: answer -= k.</li></ol>",
      code: `int maxDistinctNum(int[] arr, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : arr) freq.merge(x, 1, Integer::sum);
    PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
    for (int f : freq.values()) if (f > 1) pq.offer(f);
    int distinct = freq.size();
    while (k > 0 && !pq.isEmpty()) {
        int f = pq.poll() - 1; // oru duplicate copy remove
        k--;
        if (f > 1) pq.offer(f);
    }
    return Math.max(0, distinct - k); // k meedhi na distinct-a remove
}`,
      time: "O(n + k log n)", space: "O(n)",
      followUp: "Heap illama: extra = Σ(f-1). k ≤ extra na answer distinct, illana distinct - (k - extra). O(n).",
    },
    {
      no: 15, title: "Job Sequencing Problem", source: "GFG: Job Sequencing Problem", difficulty: "Medium", pattern: "greedy + min-heap", scenario: "Deadline scheduling, best jobs mattum vachukoradhu",
      question: "<p>Ovvoru job-kum deadline, profit; ovvoru job-um 1 unit time. Deadline-kulla mudicha mattum profit. Max jobs count and max profit return pannanum ([count, profit]).</p>",
      example: "Input: deadline = [4, 1, 1, 1], profit = [20, 10, 40, 30]\nOutput: [2, 60]\nWhy: job with 40 at slot 1, job with 20 at slot 2..4",
      approach: "<ol><li>Classic: profit desc sort + latest free slot (DSU), O(n log n).</li><li>Heap way: deadline asc sort. Min-heap of chosen profits. Ovvoru job push; heap size &gt; deadline aana slot illa, adhanala chinna profit job-a poll panni drop.</li><li>Kadaisila heap size = count, heap sum = profit.</li></ol>",
      code: `ArrayList<Integer> jobSequencing(int[] deadline, int[] profit) {
    int n = deadline.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (x, y) -> Integer.compare(deadline[x], deadline[y]));
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int i : idx) {
        pq.offer(profit[i]);
        if (pq.size() > deadline[i]) pq.poll(); // slot illa, kammi profit drop
    }
    int count = pq.size(), total = 0;
    while (!pq.isEmpty()) total += pq.poll();
    return new ArrayList<>(List.of(count, total));
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 16, title: "Huffman Encoding", source: "GFG: Huffman Encoding", difficulty: "Hard", pattern: "greedy + min-heap tree build", scenario: "Optimal prefix codes",
      question: "<p>String S-oda distinct characters and avanga frequencies f[] kudupaanga. Huffman tree build panni, preorder traversal-la ovvoru leaf-oda code (left = 0, right = 1) list return pannanum. Equal freq-la munnaadi create aana node chinnadhu.</p>",
      example: "Input: S = \"abcdef\", f = [5, 9, 12, 13, 16, 45]\nOutput: [0, 100, 101, 1100, 1101, 111]",
      approach: "<ol><li>Ovvoru char-um leaf node, min-heap-la (freq, created order).</li><li>Rendu chinna nodes poll, avanga sum-oda pudhu parent (first = left, second = right), push. Rope cost maadhiri dhaan.</li><li>Oru node meedhi aana adhu root. Preorder DFS: left-ku \"0\", right-ku \"1\" append, leaf-la code save. Single char na code \"0\".</li></ol>",
      code: `static class HNode {
    int freq, order; HNode left, right;
    HNode(int f, int o, HNode l, HNode r) { freq = f; order = o; left = l; right = r; }
}
ArrayList<String> huffmanCodes(String S, int[] f, int N) {
    PriorityQueue<HNode> pq = new PriorityQueue<>((a, b) -> a.freq != b.freq ? Integer.compare(a.freq, b.freq) : Integer.compare(a.order, b.order));
    int order = 0;
    for (int i = 0; i < N; i++) pq.offer(new HNode(f[i], order++, null, null));
    while (pq.size() > 1) {
        HNode a = pq.poll(), b = pq.poll(); // rendu chinna freq
        pq.offer(new HNode(a.freq + b.freq, order++, a, b));
    }
    ArrayList<String> res = new ArrayList<>();
    HNode root = pq.poll();
    if (root.left == null) { res.add("0"); return res; } // single char
    dfs(root, "", res);
    return res;
}
void dfs(HNode node, String code, ArrayList<String> res) {
    if (node.left == null && node.right == null) { res.add(code); return; }
    dfs(node.left, code + "0", res);
    dfs(node.right, code + "1", res);
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "Huffman yen optimal? Exchange argument: rendu least-frequent chars deepest level-la siblings-a irukkura optimal tree eppovum irukku.",
    },
  ],
});
