/* Heap / Priority Queue problems: Easy -> Medium -> Hard, every pattern covered. */
DSAKit.problems([
  {
    no: 1, title: "Kth Largest Element in a Stream", source: "LeetCode 703", difficulty: "Easy", pattern: "size-K min-heap", scenario: "Stream-la numbers varum, ovvoru add-kum kth largest venum", mustDo: true, companies: "Amazon, Facebook",
    question: "<p>Oru class <code>KthLargest(int k, int[] nums)</code> design pannanum. <code>add(val)</code> call pannumbodhu, ippo varaikum vandha ellaa numbers-la <b>k-th largest</b> value-a return pannanum. Numbers stream maadhiri ondonna varum.</p>",
    example: "Input: k = 3, nums = [4,5,8,2]; add(3), add(5), add(10), add(9), add(4)\nOutput: 4, 5, 5, 8, 8\nWhy: add(3) apram [2,3,4,5,8] -> 3rd largest = 4",
    approach: "<ol><li><b>Brute force:</b> ovvoru add-kum full list-a sort panni k-th edukkalaam: O(n log n) per add. Stream-la idhu romba slow.</li><li><b>Idea:</b> top k elements mattum venum. Size k <b>min-heap</b> vechukko. Heap-oda top = andha k perla chinnadhu = k-th largest.</li><li>Pudhu value vandha heap-la podu; size k-a thaandina <code>poll()</code> panni chinnadha thookidu.</li><li><b>Dry run</b> (k=3): heap = {4,5,8}. add(3) -> {3,4,5,8} -> poll 3 -> top 4. add(5) -> {4,5,5,8} -> poll 4 -> top 5. add(10) -> poll 5 -> {5,8,10} top 5.</li><li>Analogy: cricket team-la top 3 batsmen mattum list-la; pudhusa oruthar nalla score panna, list-la kadaisi aala veliya anuppurom.</li></ol>",
    code: `static class KthLargest {
    private final PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    private final int k;
    KthLargest(int k, int[] nums) {
        this.k = k;
        for (int x : nums) add(x);
    }
    int add(int val) {
        minHeap.offer(val);
        if (minHeap.size() > k) minHeap.poll(); // k-a thaandina chinnadha thookidu
        return minHeap.peek();                   // top = k-th largest
    }
}`,
    time: "O(log k) per add", space: "O(k)",
    followUp: "k-th smallest stream-la venumna? Size k max-heap use pannunga, same logic reverse.",
  },
  {
    no: 2, title: "Last Stone Weight", source: "LeetCode 1046", difficulty: "Easy", pattern: "max-heap simulation", scenario: "Ovvoru step-um rendu periya values edukkanum", mustDo: true, companies: "Amazon, Google",
    question: "<p>Stones weights array kudupaanga. Ovvoru turn-um rendu <b>heaviest</b> stones <code>x &lt;= y</code> edukkanum. <code>x == y</code> na rendum azhinjidum; illana <code>y - x</code> weight-oda oru stone thirumba varum. Kadaisila irukura stone weight (illana 0) return pannanum.</p>",
    example: "Input: stones = [2,7,4,1,8,1]\nOutput: 1\nWhy: 8,7 -> 1; 4,2 -> 2; 2,1 -> 1; 1,1 -> 0; meedhi 1",
    approach: "<ol><li><b>Brute force:</b> ovvoru turn-um sort panni top 2 edukkalaam: O(n^2 log n).</li><li><b>Optimal:</b> ellaa stones-um <b>max-heap</b>-la podu. Rendu <code>poll()</code> = rendu periya stones O(log n)-la.</li><li>Difference non-zero na thirumba <code>offer</code>.</li><li><b>Dry run:</b> heap {8,7,4,2,1,1}: 8,7 -> 1 push -> {4,2,1,1,1}; 4,2 -> 2 push -> {2,1,1,1}; 2,1 -> 1 -> {1,1,1}; 1,1 -> 0 -> {1}. Answer 1.</li></ol>",
    code: `int lastStoneWeight(int[] stones) {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    for (int s : stones) maxHeap.offer(s);
    while (maxHeap.size() > 1) {
        int y = maxHeap.poll(), x = maxHeap.poll(); // rendu periya stones
        if (y != x) maxHeap.offer(y - x);
    }
    return maxHeap.isEmpty() ? 0 : maxHeap.peek();
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 3, title: "Relative Ranks", source: "LeetCode 506", difficulty: "Easy", pattern: "max-heap of indices", scenario: "Value order-la process panni original index-ku answer podanum",
    question: "<p>Athletes scores array (ellaam distinct). 1st place-ku \"Gold Medal\", 2nd \"Silver Medal\", 3rd \"Bronze Medal\", matha ellaarukum rank number string. Original order-la answer array return pannanum.</p>",
    example: "Input: score = [10,3,8,9,4]\nOutput: [\"Gold Medal\",\"5\",\"Bronze Medal\",\"Silver Medal\",\"4\"]",
    approach: "<ol><li>Index-a heap-la podu, comparator <code>score[b] - score[a]</code> score-oda periya index first varum.</li><li>Poll panna order = rank 1, 2, 3, ... Andha index position-la medal / rank string podu.</li><li>Key trick: value-a illa <b>index</b>-a store pannradhala original position marakkala.</li></ol>",
    code: `String[] findRelativeRanks(int[] score) {
    int n = score.length;
    PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> Integer.compare(score[b], score[a]));
    for (int i = 0; i < n; i++) pq.offer(i);
    String[] ans = new String[n];
    int rank = 1;
    while (!pq.isEmpty()) {
        int i = pq.poll();
        if (rank == 1) ans[i] = "Gold Medal";
        else if (rank == 2) ans[i] = "Silver Medal";
        else if (rank == 3) ans[i] = "Bronze Medal";
        else ans[i] = String.valueOf(rank);
        rank++;
    }
    return ans;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 4, title: "The K Weakest Rows in a Matrix", source: "LeetCode 1337", difficulty: "Easy", pattern: "size-K max-heap with tie-break", scenario: "Rendu key-la compare (count, index)", companies: "Amazon",
    question: "<p>Binary matrix: ovvoru row-la 1s (soldiers) first, apram 0s. Row weak-na soldiers kammi; tie-na chinna index weak. k weakest row indices weakest-first order-la return pannanum.</p>",
    example: "Input: mat = [[1,1,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,1,0,0,0],[1,1,1,1,1]], k = 3\nOutput: [2,0,3]\nWhy: counts = [2,4,1,2,5]",
    approach: "<ol><li>Ovvoru row-la soldiers count: row sorted (1s munnadi), adhanala binary search-la first 0 position = count.</li><li>Size k <b>max-heap</b> of <code>[count, row]</code>; comparator count desc, tie-la row desc. Heap-la strongest top-la irukkum, k thaandina adha thookidu.</li><li>Kadaisila heap-la k weakest; poll panna strongest first varum, adhanala answer array-a pinnaala irundhu fill pannu.</li></ol>",
    code: `int[] kWeakestRows(int[][] mat, int k) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? b[0] - a[0] : b[1] - a[1]);
    for (int r = 0; r < mat.length; r++) {
        pq.offer(new int[]{countOnes(mat[r]), r});
        if (pq.size() > k) pq.poll(); // strongest-a veliya anuppu
    }
    int[] ans = new int[k];
    for (int i = k - 1; i >= 0; i--) ans[i] = pq.poll()[1];
    return ans;
}
int countOnes(int[] row) {
    int lo = 0, hi = row.length; // first 0 index kandupidi
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (row[mid] == 1) lo = mid + 1; else hi = mid;
    }
    return lo;
}`,
    time: "O(m log n + m log k)", space: "O(k)",
  },
  {
    no: 5, title: "Connect n Ropes with Minimum Cost", source: "LeetCode 1167 / GFG: Minimum Cost of ropes", difficulty: "Easy", pattern: "greedy + min-heap", scenario: "Ovvoru step-um rendu chinna values-a merge pannanum", companies: "Amazon, Flipkart",
    question: "<p>n ropes lengths kudupaanga. Rendu ropes connect panna cost = rendu length sum. Ellaa ropes-um oru rope-a aakka minimum total cost return pannanum.</p>",
    example: "Input: ropes = [4,3,2,6]\nOutput: 29\nWhy: 2+3=5, 4+5=9, 6+9=15 -> 5+9+15 = 29",
    approach: "<ol><li>Greedy: ovvoru merge-oda length apram varra merges-laym thirumba add aagum. Adhanala <b>chinna ropes-a first</b> merge pannanum (Huffman coding maadhiri).</li><li>Min-heap-la ellaam podu; rendu poll, sum-a cost-la add panni thirumba push.</li><li><b>Dry run:</b> {2,3,4,6}: 2+3=5 cost 5 -> {4,5,6}; 4+5=9 cost 14 -> {6,9}; 6+9=15 cost 29.</li><li>Edge: oru rope mattum na cost 0. Sum periya aagalaam, <code>long</code> use pannu.</li></ol>",
    code: `long connectRopes(int[] ropes) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (int r : ropes) pq.offer((long) r);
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
    no: 6, title: "Implement a Min Heap (push, pop, build heap)", source: "Classic", difficulty: "Medium", pattern: "heap internals", scenario: "Library illama heap-a array-la build pannanum", mustDo: true, companies: "Microsoft, Zoho, Amazon",
    question: "<p>PriorityQueue use pannama oru min-heap implement pannunga: <code>push(x)</code>, <code>pop()</code> (min remove panni return), <code>peek()</code>, and oru array-la irundhu <b>O(n)</b>-la build heap.</p>",
    example: "Input: build [5,3,8,1,2]; pop, pop, push(0), pop\nOutput: 1, 2, 0",
    approach: "<ol><li>Heap = complete binary tree, array-la store: index <code>i</code>-oda children <code>2i+1</code>, <code>2i+2</code>, parent <code>(i-1)/2</code>.</li><li><b>push:</b> kadaisila podu, parent-a vida chinnadha irukura varaikum mela swap (sift up). O(log n).</li><li><b>pop:</b> root edu, kadaisi element-a root-la vechu, chinna child kooda swap panni keela irakku (sift down). O(log n).</li><li><b>build heap:</b> last non-leaf <code>n/2 - 1</code>-la irundhu 0 varaikum sift down. Keela levels-la nodes adhigam aana move kammi, adhanala total O(n) (n log n illa).</li><li>Analogy: office hierarchy; pudhu aal promote aagi mela poraaru (sift up), boss retire aana kadaisi aala mela vechu keela irakkurom (sift down).</li></ol>",
    code: `static class MinHeap {
    private int[] heap;
    private int size;
    MinHeap(int capacity) { heap = new int[Math.max(1, capacity)]; }
    MinHeap(int[] arr) { // O(n) build heap
        heap = Arrays.copyOf(arr, Math.max(1, arr.length));
        size = arr.length;
        for (int i = size / 2 - 1; i >= 0; i--) siftDown(i);
    }
    void push(int x) {
        if (size == heap.length) heap = Arrays.copyOf(heap, size * 2);
        heap[size] = x;
        siftUp(size++);
    }
    int peek() {
        if (size == 0) throw new NoSuchElementException();
        return heap[0];
    }
    int pop() {
        int top = peek();
        heap[0] = heap[--size]; // kadaisi element-a root-ku kondu vaa
        siftDown(0);
        return top;
    }
    int size() { return size; }
    private void siftUp(int i) {
        while (i > 0 && heap[(i - 1) / 2] > heap[i]) {
            swap(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }
    private void siftDown(int i) {
        while (true) {
            int l = 2 * i + 1, r = 2 * i + 2, small = i;
            if (l < size && heap[l] < heap[small]) small = l;
            if (r < size && heap[r] < heap[small]) small = r;
            if (small == i) return; // heap property ok
            swap(i, small);
            i = small;
        }
    }
    private void swap(int a, int b) { int t = heap[a]; heap[a] = heap[b]; heap[b] = t; }
}`,
    time: "push/pop O(log n), build O(n)", space: "O(n)",
    followUp: "Heap sort: build max-heap O(n), apram n times root-a end-ku swap panni sift down -> O(n log n), in-place, but stable illa.",
  },
  {
    no: 7, title: "Kth Largest Element in an Array", source: "LeetCode 215", difficulty: "Medium", pattern: "size-K min-heap / quickselect", scenario: "Static array-la k-th largest", mustDo: true, companies: "Amazon, Facebook, Microsoft, Google",
    question: "<p>Integer array <code>nums</code> and <code>k</code>. Sorted order-la k-th largest element return pannanum (distinct illa, duplicates count aagum). Sort pannama try pannunga.</p>",
    example: "Input: nums = [3,2,1,5,6,4], k = 2\nOutput: 5",
    approach: "<ol><li><b>Brute force:</b> sort panni <code>nums[n-k]</code>: O(n log n).</li><li><b>Heap:</b> size k min-heap; ellaa element-um push, size &gt; k na poll. Kadaisila top = answer. O(n log k), k chinnadha irundha sort-a vida fast, and streaming-kum work aagum.</li><li><b>Quickselect:</b> pivot vechu partition; pivot final index <code>n-k</code>-a irundha adhu dhaan answer, illana oru side mattum recurse. Average O(n), worst O(n^2) (random pivot use pannunga).</li><li><b>Dry run (heap, k=2):</b> 3 -> {3}; 2 -> {2,3}; 1 -> poll 1; 5 -> poll 2 -> {3,5}; 6 -> poll 3 -> {5,6}; 4 -> poll 4 -> {5,6}. Top 5.</li></ol>",
    code: `int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int x : nums) {
        minHeap.offer(x);
        if (minHeap.size() > k) minHeap.poll(); // top k mattum vechukko
    }
    return minHeap.peek();
}

// Quickselect version: average O(n)
int findKthLargestQuickSelect(int[] nums, int k) {
    int target = nums.length - k, lo = 0, hi = nums.length - 1;
    Random rnd = new Random();
    while (true) {
        int p = lo + rnd.nextInt(hi - lo + 1);
        int t = nums[p]; nums[p] = nums[hi]; nums[hi] = t; // random pivot-a end-ku
        int store = lo;
        for (int i = lo; i < hi; i++) {
            if (nums[i] < nums[hi]) { t = nums[i]; nums[i] = nums[store]; nums[store] = t; store++; }
        }
        t = nums[store]; nums[store] = nums[hi]; nums[hi] = t;
        if (store == target) return nums[store];
        if (store < target) lo = store + 1; else hi = store - 1;
    }
}`,
    time: "Heap O(n log k); Quickselect avg O(n)", space: "Heap O(k); Quickselect O(1)",
    followUp: "Heap vs sort vs quickselect: stream / k chinnadhu -> heap; one-shot fastest average -> quickselect; sorted output venum -> sort.",
  },
  {
    no: 8, title: "Top K Frequent Elements", source: "LeetCode 347", difficulty: "Medium", pattern: "HashMap + size-K min-heap", scenario: "Frequency-la top K", mustDo: true, companies: "Amazon, Facebook, Google, Uber",
    question: "<p>Integer array <code>nums</code> and <code>k</code>. Most frequent k elements return pannanum (any order). Answer unique-a irukkum. O(n log n)-a vida better venum.</p>",
    example: "Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]",
    approach: "<ol><li>First HashMap-la frequency count: {1:3, 2:2, 3:1}.</li><li><b>Brute force:</b> entries-a freq-la sort: O(n log n).</li><li><b>Heap:</b> size k min-heap, compare by frequency. Ovvoru key push; size &gt; k na least frequent-a poll. O(n log k).</li><li><b>Dry run (k=2):</b> push 1(3) -> push 2(2) -> push 3(1) -> size 3 -> poll 3. Heap = {2,1}.</li><li><b>Bucket sort alternative:</b> bucket[freq] = list of numbers; freq max n, so high freq-la irundhu k collect pannu: O(n).</li></ol>",
    code: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums) freq.merge(x, 1, Integer::sum);
    PriorityQueue<Integer> minHeap = new PriorityQueue<>((a, b) -> Integer.compare(freq.get(a), freq.get(b)));
    for (int key : freq.keySet()) {
        minHeap.offer(key);
        if (minHeap.size() > k) minHeap.poll(); // least frequent-a thookidu
    }
    int[] ans = new int[k];
    for (int i = k - 1; i >= 0; i--) ans[i] = minHeap.poll();
    return ans;
}`,
    time: "O(n log k)", space: "O(n)",
    followUp: "O(n) venumna bucket sort (index = frequency). Stream-la varra data-na heap dhaan safe.",
  },
  {
    no: 9, title: "K Closest Points to Origin", source: "LeetCode 973", difficulty: "Medium", pattern: "size-K max-heap", scenario: "Distance-la k closest", mustDo: true, companies: "Amazon, Facebook, Google",
    question: "<p>2D points array and <code>k</code>. Origin (0,0)-ku closest k points return pannanum (any order). Distance = Euclidean.</p>",
    example: "Input: points = [[1,3],[-2,2]], k = 1\nOutput: [[-2,2]]\nWhy: 1+9 = 10 > 4+4 = 8",
    approach: "<ol><li>sqrt venaam: <code>x*x + y*y</code> compare pannaa podhum (order maaradhu).</li><li>k <b>closest</b> (smallest) venum, adhanala size k <b>max-heap</b>: top = andha k-la farthest. Pudhu point push panni size &gt; k na farthest-a poll.</li><li><b>Dry run:</b> k=1: push [1,3](10) -> push [-2,2](8) -> size 2 -> poll farthest [1,3]. Meedhi [-2,2].</li><li>Rule: k smallest -> max-heap; k largest -> min-heap. Idhu thaan interview-la most common confusion.</li></ol>",
    code: `int[][] kClosest(int[][] points, int k) {
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> Long.compare(dist(b), dist(a)));
    for (int[] p : points) {
        maxHeap.offer(p);
        if (maxHeap.size() > k) maxHeap.poll(); // farthest-a thookidu
    }
    int[][] ans = new int[k][];
    for (int i = 0; i < k; i++) ans[i] = maxHeap.poll();
    return ans;
}
long dist(int[] p) { return (long) p[0] * p[0] + (long) p[1] * p[1]; }`,
    time: "O(n log k)", space: "O(k)",
    followUp: "Quickselect on distance-la average O(n) kooda pannalaam.",
  },
  {
    no: 10, title: "Sort Characters By Frequency", source: "LeetCode 451", difficulty: "Medium", pattern: "max-heap by frequency", scenario: "Frequency order-la full output build pannanum", companies: "Amazon, Bloomberg",
    question: "<p>String <code>s</code>. Characters-a frequency decreasing order-la arrange panni string return pannanum. Same char ellaam onna irukkanum.</p>",
    example: "Input: s = \"tree\"\nOutput: \"eert\" (\"eetr\" um ok)",
    approach: "<ol><li>Count array / HashMap-la frequency.</li><li>Max-heap of chars by count. Poll panni andha char-a count times append pannu.</li><li>Distinct chars max 62 (letters + digits), so heap romba chinnadhu.</li></ol>",
    code: `String frequencySort(String s) {
    Map<Character, Integer> freq = new HashMap<>();
    for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
    PriorityQueue<Character> maxHeap = new PriorityQueue<>((a, b) -> freq.get(b) - freq.get(a));
    maxHeap.addAll(freq.keySet());
    StringBuilder sb = new StringBuilder();
    while (!maxHeap.isEmpty()) {
        char c = maxHeap.poll();
        sb.append(String.valueOf(c).repeat(freq.get(c))); // count times podu
    }
    return sb.toString();
}`,
    time: "O(n + d log d), d = distinct chars", space: "O(n)",
  },
  {
    no: 11, title: "Top K Frequent Words", source: "LeetCode 692", difficulty: "Medium", pattern: "size-K heap with custom comparator", scenario: "Tie-break lexicographic order", companies: "Amazon, Uber, Bloomberg",
    question: "<p>Words array and <code>k</code>. Most frequent k words return pannanum, frequency high-to-low; same frequency-na lexicographically chinnadhu first.</p>",
    example: "Input: words = [\"i\",\"love\",\"leetcode\",\"i\",\"love\",\"coding\"], k = 2\nOutput: [\"i\",\"love\"]\nWhy: i, love rendum 2 times; \"i\" &lt; \"love\"",
    approach: "<ol><li>Frequency map.</li><li>Size k <b>min-heap</b>, aana \"worst\" word top-la irukkanum: freq kammi worst, same freq-na lexicographically <b>periya</b> word worst. So comparator: freq asc, tie-la <code>b.compareTo(a)</code>.</li><li>Size &gt; k na poll. Kadaisila poll panna worst-first varum, adhanala reverse pannu.</li><li>Common mistake: tie-break direction thappa podradhu. Heap-la eppovum \"first thookka vendiyadhu\" top-la irukkanum nu yosinga.</li></ol>",
    code: `List<String> topKFrequent(String[] words, int k) {
    Map<String, Integer> freq = new HashMap<>();
    for (String w : words) freq.merge(w, 1, Integer::sum);
    PriorityQueue<String> pq = new PriorityQueue<>((a, b) ->
        !freq.get(a).equals(freq.get(b)) ? freq.get(a) - freq.get(b) : b.compareTo(a));
    for (String w : freq.keySet()) {
        pq.offer(w);
        if (pq.size() > k) pq.poll(); // worst word-a thookidu
    }
    List<String> ans = new ArrayList<>();
    while (!pq.isEmpty()) ans.add(pq.poll());
    Collections.reverse(ans); // best first
    return ans;
}`,
    time: "O(n log k)", space: "O(n)",
  },
  {
    no: 12, title: "Find K Closest Elements", source: "LeetCode 658", difficulty: "Medium", pattern: "size-K max-heap by distance", scenario: "Oru target value-ku closest k", companies: "Amazon, Google, Facebook",
    question: "<p>Sorted array <code>arr</code>, <code>k</code>, <code>x</code>. x-ku closest k elements ascending order-la return pannanum. Tie-na chinna value prefer.</p>",
    example: "Input: arr = [1,2,3,4,5], k = 4, x = 3\nOutput: [1,2,3,4]\nWhy: 1 and 5 rendum distance 2, chinna 1 win",
    approach: "<ol><li>Max-heap, \"worst\" top-la: distance periyadhu worst; tie-na value periyadhu worst.</li><li>Ellaa element-um push, size &gt; k na poll. Meedhi k-a sort panni return.</li><li><b>Dry run:</b> x=3, k=4: 1(d2),2(d1),3(d0),4(d1) -> 5(d2) push -> worst = 5 (tie with 1, but 5 periyadhu) -> poll 5.</li><li>Array already sorted-nu use panna better: binary search on window start, O(log(n-k) + k). Follow-up-la sollunga.</li></ol>",
    code: `List<Integer> findClosestElements(int[] arr, int k, int x) {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>((a, b) -> {
        int da = Math.abs(a - x), db = Math.abs(b - x);
        return da != db ? db - da : b - a; // worst top-la
    });
    for (int v : arr) {
        maxHeap.offer(v);
        if (maxHeap.size() > k) maxHeap.poll();
    }
    List<Integer> ans = new ArrayList<>(maxHeap);
    Collections.sort(ans);
    return ans;
}`,
    time: "O(n log k)", space: "O(k)",
    followUp: "Sorted array-nu use pannunga: lo=0, hi=n-k; <code>x - arr[mid] &gt; arr[mid+k] - x</code> na lo = mid+1 else hi = mid. O(log n + k).",
  },
  {
    no: 13, title: "Sort a K-Sorted (Nearly Sorted) Array", source: "GFG: Nearly sorted", difficulty: "Medium", pattern: "sliding min-heap of size k+1", scenario: "Ovvoru element-um correct position-la irundhu k distance-kulla", companies: "Amazon, Microsoft, Flipkart",
    question: "<p>Array-la ovvoru element-um adhoda sorted position-la irundhu at most <code>k</code> distance-la irukkum. Array-a efficient-a sort pannanum.</p>",
    example: "Input: arr = [6,5,3,2,8,10,9], k = 3\nOutput: [2,3,5,6,8,9,10]",
    approach: "<ol><li>Normal sort O(n log n). But index 0-la vara vendiya smallest element first k+1 elements-kulla dhaan irukkum.</li><li>Size k+1 min-heap: first k+1 elements podu. Poll = next sorted element. Apram next element push, poll... sliding window maadhiri.</li><li><b>Dry run:</b> heap {6,5,3,2} -> push 8? first poll 2 -> arr[0]=2, push 8 -> poll 3 -> push 10 -> poll 5 -> push 9 -> poll 6 -> meedhi 8,9,10.</li></ol>",
    code: `int[] sortKSorted(int[] arr, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    int idx = 0;
    for (int x : arr) {
        minHeap.offer(x);
        if (minHeap.size() > k) arr[idx++] = minHeap.poll(); // k+1 aana smallest confirm
    }
    while (!minHeap.isEmpty()) arr[idx++] = minHeap.poll();
    return arr;
}`,
    time: "O(n log k)", space: "O(k)",
  },
  {
    no: 14, title: "Kth Smallest Element in a Sorted Matrix", source: "LeetCode 378", difficulty: "Medium", pattern: "K-way merge", scenario: "Sorted rows-a merge panni k-th edukkanum", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p>n x n matrix, ovvoru row and column ascending sorted. Full sorted order-la k-th smallest element return pannanum. O(n^2)-a vida kammi memory venum.</p>",
    example: "Input: matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8\nOutput: 13",
    approach: "<ol><li><b>Brute force:</b> ellaam oru list-la pottu sort: O(n^2 log n).</li><li><b>K-way merge:</b> ovvoru row = oru sorted list. Ovvoru row-oda first element <code>[value, row, col]</code> min-heap-la podu.</li><li>k-1 times poll pannu; poll panna cell-oda same row next column-a push pannu. k-th poll / top = answer.</li><li><b>Dry run (k=8):</b> heap {1,10,12}. Poll 1 push 5; poll 5 push 9; poll 9; poll 10 push 11; poll 11 push 13; poll 12 push 13; poll 13 push 15 (7 polls). Top = 13.</li></ol>",
    code: `int kthSmallest(int[][] matrix, int k) {
    int n = matrix.length;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    for (int r = 0; r < Math.min(n, k); r++) pq.offer(new int[]{matrix[r][0], r, 0});
    for (int i = 0; i < k - 1; i++) {
        int[] cur = pq.poll();
        int r = cur[1], c = cur[2];
        if (c + 1 < n) pq.offer(new int[]{matrix[r][c + 1], r, c + 1}); // same row next
    }
    return pq.peek()[0];
}`,
    time: "O(k log min(n, k))", space: "O(min(n, k))",
    followUp: "Binary search on value range: count(&lt;= mid) staircase walk O(n); total O(n log(max-min)). Idhu memory O(1).",
  },
  {
    no: 15, title: "Find K Pairs with Smallest Sums", source: "LeetCode 373", difficulty: "Medium", pattern: "K-way merge on pairs", scenario: "Rendu sorted arrays-la pairs generate pannanum", companies: "Google, Amazon, LinkedIn",
    question: "<p>Rendu ascending arrays <code>nums1</code>, <code>nums2</code> and <code>k</code>. <code>(u, v)</code> pairs (u nums1-la, v nums2-la) la smallest sum k pairs return pannanum.</p>",
    example: "Input: nums1 = [1,7,11], nums2 = [2,4,6], k = 3\nOutput: [[1,2],[1,4],[1,6]]",
    approach: "<ol><li>Brute force: ellaa n1*n2 pairs, sort: romba slow (10^5 x 10^5).</li><li>Pair matrix imagine pannunga: row i = nums1[i] + nums2[j] for j. Ovvoru row sorted. So idhu K-way merge.</li><li>Ovvoru i-ku <code>(i, 0)</code> heap-la podu (min(k, n1) rows mattum). Poll <code>(i, j)</code>, answer-la add, <code>(i, j+1)</code> push.</li><li><b>Dry run:</b> heap {(0,0)=3,(1,0)=9,(2,0)=13}. Poll 3 push (0,1)=5; poll 5 push (0,2)=7; poll 7. Answer [1,2],[1,4],[1,6].</li></ol>",
    code: `List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) {
    List<List<Integer>> ans = new ArrayList<>();
    if (nums1.length == 0 || nums2.length == 0) return ans;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(nums1[a[0]] + nums2[a[1]], nums1[b[0]] + nums2[b[1]]));
    for (int i = 0; i < Math.min(k, nums1.length); i++) pq.offer(new int[]{i, 0});
    while (k-- > 0 && !pq.isEmpty()) {
        int[] cur = pq.poll();
        ans.add(Arrays.asList(nums1[cur[0]], nums2[cur[1]]));
        if (cur[1] + 1 < nums2.length) pq.offer(new int[]{cur[0], cur[1] + 1}); // same row next
    }
    return ans;
}`,
    time: "O(k log min(k, n1))", space: "O(min(k, n1))",
  },
  {
    no: 16, title: "Task Scheduler", source: "LeetCode 621", difficulty: "Medium", pattern: "greedy + max-heap + cooldown queue", scenario: "Cooldown irukura scheduling", mustDo: true, companies: "Facebook, Amazon, Microsoft",
    question: "<p>CPU tasks (A-Z letters) and cooldown <code>n</code>. Same task rendu thadava run panna naduvula at least n intervals gap venum (idle allowed). Ellaa tasks-um mudikka minimum intervals return pannanum.</p>",
    example: "Input: tasks = [A,A,A,B,B,B], n = 2\nOutput: 8\nWhy: A B idle A B idle A B",
    approach: "<ol><li>Greedy: eppovum <b>adhigam meedhi irukura</b> task-a first run pannu; illana adhu kadaisila idle-a create pannum.</li><li>Max-heap of remaining counts. Cooldown-la irukura tasks-a queue-la <code>[count, readyTime]</code>-a vechu, time readyTime aana heap-ku thirumba anuppu.</li><li>Ovvoru time unit: queue front ready-na heap-ku move; heap non-empty na poll, count-1, meedhi irundha queue-la <code>time + n</code>.</li><li><b>Dry run:</b> heap {3,3}. t1: A run (2 left, ready t4). t2: B run (ready t5). t3: idle. t4: A back -> run... total 8.</li><li><b>Formula (O(n)):</b> <code>max(len, (maxFreq-1)*(n+1) + countOfMaxFreq)</code> = (3-1)*3 + 2 = 8.</li></ol>",
    code: `int leastInterval(char[] tasks, int n) {
    int[] cnt = new int[26];
    for (char t : tasks) cnt[t - 'A']++;
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    for (int c : cnt) if (c > 0) maxHeap.offer(c);
    Deque<int[]> cooldown = new ArrayDeque<>(); // [remaining, readyTime]
    int time = 0;
    while (!maxHeap.isEmpty() || !cooldown.isEmpty()) {
        time++;
        if (!cooldown.isEmpty() && cooldown.peekFirst()[1] == time) maxHeap.offer(cooldown.pollFirst()[0]);
        if (!maxHeap.isEmpty()) {
            int left = maxHeap.poll() - 1;          // most frequent task run
            if (left > 0) cooldown.offerLast(new int[]{left, time + n + 1});
        }
        // heap empty na idle slot
    }
    return time;
}`,
    time: "O(T log 26) = O(T), T = answer", space: "O(26)",
    followUp: "Formula version sollunga: (maxFreq - 1) * (n + 1) + maxCount, tasks.length kooda max.",
  },
  {
    no: 17, title: "Reorganize String", source: "LeetCode 767", difficulty: "Medium", pattern: "greedy max-heap, hold previous", scenario: "Adjacent same characters varakoodadhu", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p>Oru string <code>s</code> kudupaanga. Characters-a rearrange panni <b>rendu adjacent characters same-a illama</b> oru string return pannanum. Mudiyalana <code>\"\"</code> return pannanum.</p>",
    example: "Input: s = \"aab\"\nOutput: \"aba\"\nWhy: 'a' rendu thadava, naduvula 'b' vechaa adjacent same illa. \"aaab\" na \"\" (a romba adhigam)",
    approach: "<ol><li><b>Brute force:</b> ellaa permutations-um try panni check: O(n!). Mudiyaadhu.</li><li><b>Impossible check:</b> oru char count <code>&gt; (n+1)/2</code> na answer illa.</li><li><b>Greedy:</b> eppovum adhigam meedhi irukura char-a podu. Max-heap of <code>[count, char]</code>. Aana just-a pottadha udane thirumba podakoodadhu, adhanala adha <code>prev</code>-la one step hold pannrom.</li><li>Ovvoru step: poll top, append, prev count &gt; 0 na prev-a heap-ku thirumba push, ippo pottadha prev aakku (count-1).</li><li><b>Dry run</b> \"aab\": heap {a:2,b:1}. poll a -> \"a\", prev=a:1. poll b -> \"ab\", prev a:1 push, prev=b:0. poll a -> \"aba\". Done.</li><li>Analogy: class-la same team kids pakkathula ukaara koodadhu; periya team-la irundhu first, apram vera team, apram thirumba periya team.</li></ol>",
    code: `String reorganizeString(String s) {
    int n = s.length();
    int[] cnt = new int[26];
    for (char c : s.toCharArray()) cnt[c - 'a']++;
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> b[0] - a[0]); // [count, char]
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > (n + 1) / 2) return "";       // impossible
        if (cnt[i] > 0) maxHeap.offer(new int[]{cnt[i], i});
    }
    StringBuilder sb = new StringBuilder();
    int[] prev = null;
    while (!maxHeap.isEmpty()) {
        int[] cur = maxHeap.poll();
        sb.append((char) ('a' + cur[1]));
        cur[0]--;
        if (prev != null && prev[0] > 0) maxHeap.offer(prev); // hold mudinjadhu, thirumba podu
        prev = cur;
    }
    return sb.length() == n ? sb.toString() : "";
}`,
    time: "O(n log 26) = O(n)", space: "O(26)",
    followUp: "Rearrange String k Distance Apart (LeetCode 358): prev-a single hold-ku badhila size-k queue-la hold pannunga.",
  },
  {
    no: 18, title: "Design Twitter", source: "LeetCode 355", difficulty: "Medium", pattern: "K-way merge on feeds", scenario: "Pala users-oda sorted tweet lists-la latest 10 venum", mustDo: true, companies: "Amazon, Twitter, Microsoft",
    question: "<p>Simple Twitter design pannanum: <code>postTweet(userId, tweetId)</code>, <code>getNewsFeed(userId)</code> (user + avar follow pannravanga tweets-la latest 10, newest first), <code>follow(a, b)</code>, <code>unfollow(a, b)</code>.</p>",
    example: "post(1,5); feed(1) -> [5]; follow(1,2); post(2,6); feed(1) -> [6,5]; unfollow(1,2); feed(1) -> [5]",
    approach: "<ol><li>Ovvoru tweet-kum global <code>time</code> counter. Ovvoru user-kum tweets list (time order-la already sorted).</li><li><b>Brute force:</b> ellaa followees tweets-um oru list-la potu sort: O(T log T).</li><li><b>Optimal:</b> idhu merge K sorted lists dhaan. Ovvoru followee-oda <b>latest</b> tweet-a max-heap (time-by) la podu. Poll panna adhe user-oda adutha older tweet-a push. 10 vandhaa stop.</li><li>Heap entry: <code>[time, tweetId, userId, indexInList]</code>.</li><li>Analogy: pala newspaper stacks; ovvoru stack top-la latest; ellaa tops-um paathu latest-a eduthu, andha stack-la adutha paper-a top-ku kondu varrom.</li></ol>",
    code: `static class Twitter {
    private int time = 0;
    private final Map<Integer, List<int[]>> tweets = new HashMap<>(); // user -> [time, tweetId]
    private final Map<Integer, Set<Integer>> follows = new HashMap<>();
    void postTweet(int userId, int tweetId) {
        tweets.computeIfAbsent(userId, x -> new ArrayList<>()).add(new int[]{time++, tweetId});
    }
    List<Integer> getNewsFeed(int userId) {
        PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> b[0] - a[0]); // [time, tweetId, user, idx]
        Set<Integer> users = new HashSet<>(follows.getOrDefault(userId, new HashSet<>()));
        users.add(userId);
        for (int u : users) {
            List<int[]> list = tweets.get(u);
            if (list != null && !list.isEmpty()) {
                int i = list.size() - 1;                 // latest tweet
                maxHeap.offer(new int[]{list.get(i)[0], list.get(i)[1], u, i});
            }
        }
        List<Integer> feed = new ArrayList<>();
        while (!maxHeap.isEmpty() && feed.size() < 10) {
            int[] top = maxHeap.poll();
            feed.add(top[1]);
            int i = top[3] - 1;                          // adhe user-oda older tweet
            if (i >= 0) {
                int[] t = tweets.get(top[2]).get(i);
                maxHeap.offer(new int[]{t[0], t[1], top[2], i});
            }
        }
        return feed;
    }
    void follow(int a, int b) { if (a != b) follows.computeIfAbsent(a, x -> new HashSet<>()).add(b); }
    void unfollow(int a, int b) { Set<Integer> s = follows.get(a); if (s != null) s.remove(b); }
}`,
    time: "getNewsFeed O(F + 10 log F), F = followees; post/follow O(1)", space: "O(users + tweets)",
    followUp: "Million followers irukura celebrity-ku push (fan-out on write) vs pull (fan-out on read) trade-off pesunga.",
  },
  {
    no: 19, title: "Ugly Number II", source: "LeetCode 264", difficulty: "Medium", pattern: "min-heap generation + dedupe", scenario: "Smallest-la irundhu numbers generate pannanum", companies: "Amazon, Google",
    question: "<p>Ugly number = prime factors 2, 3, 5 mattum irukura positive number (1 kooda ugly). <code>n</code>-th ugly number return pannanum. <code>1 &lt;= n &lt;= 1690</code>.</p>",
    example: "Input: n = 10\nOutput: 12\nWhy: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12",
    approach: "<ol><li><b>Brute force:</b> 1, 2, 3... ovvonnayum 2,3,5-la divide panni check. n-th ugly romba periya number (2 billion range), romba slow.</li><li><b>Heap idea:</b> min-heap-la 1 podu. n thadava: smallest-a poll, adha x2, x3, x5 panni push. Duplicates (6 = 2x3 = 3x2) varaama HashSet use pannu.</li><li>Overflow avoid panna <code>long</code>.</li><li><b>Dry run:</b> {1} -> poll 1, push 2,3,5. poll 2, push 4,6,10. poll 3, push 9,15 (6 already). poll 4 ... 10-th poll = 12.</li></ol>",
    code: `int nthUglyNumber(int n) {
    PriorityQueue<Long> minHeap = new PriorityQueue<>();
    Set<Long> seen = new HashSet<>();
    minHeap.offer(1L);
    seen.add(1L);
    long cur = 1;
    int[] primes = {2, 3, 5};
    for (int i = 0; i < n; i++) {
        cur = minHeap.poll();                 // i-th smallest ugly
        for (int p : primes) {
            long next = cur * p;
            if (seen.add(next)) minHeap.offer(next); // duplicate skip
        }
    }
    return (int) cur;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Heap illama O(n): moonu pointers (p2, p3, p5) DP. Super Ugly Number (LeetCode 313) k primes-ku heap version nalla fit.",
  },
  {
    no: 20, title: "Furthest Building You Can Reach", source: "LeetCode 1642", difficulty: "Medium", pattern: "min-heap of largest climbs (ladders)", scenario: "Limited resource-a periya cost-ku save pannanum", companies: "Google, Amazon",
    question: "<p><code>heights</code> array, <code>bricks</code> and <code>ladders</code> kudupaanga. Building i-la irundhu i+1 ku poga, adutha building uyarama irundha difference alavu bricks illana oru ladder venum. Evlo dhooram (index) poga mudiyum?</p>",
    example: "Input: heights = [4,2,7,6,9,14,12], bricks = 5, ladders = 1\nOutput: 4\nWhy: 2->7 bricks 5, 6->9 ladder; 9->14 ku resource illa",
    approach: "<ol><li><b>Brute force:</b> ovvoru climb-kum brick-a ladder-a nu ellaa combinations: exponential.</li><li><b>Greedy:</b> ladders-a <b>periya climbs</b>-ku use pannanum. Adhanala ovvoru climb-um min-heap-la podu (ladder use pannradha assume).</li><li>Heap size ladders-a thaandina, heap-la <b>chinna climb</b>-a poll panni bricks-la pay pannu. Bricks negative aana, angeye stop: answer = i.</li><li><b>Dry run:</b> climbs 5 (2->7), 3 (6->9), 5 (9->14). heap {5} ok; heap {3,5} size 2 &gt; 1 -> poll 3, bricks 5-3=2; i=4 (9-bricks 5-3=2; i=5: heap {5,5}gt;14): heap {5,5} -> poll 5, bricks -3 -> stop at index 4.</li><li>Analogy: limited lift passes; periya floors-ku lift, chinna floors-ku stairs.</li></ol>",
    code: `int furthestBuilding(int[] heights, int bricks, int ladders) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>(); // ladders use panna climbs
    for (int i = 0; i < heights.length - 1; i++) {
        int climb = heights[i + 1] - heights[i];
        if (climb <= 0) continue;
        minHeap.offer(climb);
        if (minHeap.size() > ladders) bricks -= minHeap.poll(); // chinna climb-ku bricks
        if (bricks < 0) return i;
    }
    return heights.length - 1;
}`,
    time: "O(n log L)", space: "O(L), L = ladders",
  },
  {
    no: 21, title: "Meeting Rooms II", source: "LeetCode 253", difficulty: "Medium", pattern: "min-heap of end times", scenario: "Intervals overlap-ku evlo resources venum", mustDo: true, companies: "Google, Facebook, Amazon, Microsoft",
    question: "<p>Meetings intervals <code>[start, end]</code> kudupaanga. Ellaa meetings-um nadakka <b>minimum conference rooms</b> evlo venum?</p>",
    example: "Input: intervals = [[0,30],[5,10],[15,20]]\nOutput: 2\nWhy: [0,30] full-a oru room; [5,10] and [15,20] innoru room share pannum",
    approach: "<ol><li><b>Brute force:</b> ovvoru time point-layum evlo meetings active nu count: O(n * range).</li><li><b>Optimal:</b> start time-by sort. Min-heap-la ovvoru room-oda <b>end time</b>.</li><li>Pudhu meeting start &gt;= heap top (earliest free room end) na andha room free: poll (reuse). Apram pudhu end push.</li><li>Answer = heap size kadaisila (max rooms at once).</li><li><b>Dry run:</b> [0,30] -> {30}. [5,10]: 5 &lt; 30 -> {10,30}. [15,20]: 15 &gt;= 10 -> poll, push 20 -> {20,30}. Size 2.</li><li>Analogy: hotel rooms; checkout aana room-a adutha guest-ku kudukkurom.</li></ol>",
    code: `int minMeetingRooms(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> ends = new PriorityQueue<>();
    for (int[] m : intervals) {
        if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll(); // room free, reuse
        ends.offer(m[1]);
    }
    return ends.size();
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Heap illama: starts and ends separate-a sort panni two pointers. Meeting Rooms III (LeetCode 2402) rendu heaps use pannum.",
  },
  {
    no: 22, title: "Single-Threaded CPU", source: "LeetCode 1834", difficulty: "Medium", pattern: "sort by arrival + min-heap of available", scenario: "Time simulate panni available items-la best pick pannanum", companies: "Amazon, Google",
    question: "<p><code>tasks[i] = [enqueueTime, processingTime]</code>. Single CPU: idle-a irundhu task available-a irundha, <b>shortest processing time</b> (tie na chinna index) task-a eduthu full-a mudikkum. Tasks process aagura order (indices) return pannanum.</p>",
    example: "Input: tasks = [[1,2],[2,4],[3,2],[4,1]]\nOutput: [0,2,3,1]\nWhy: t=1 task0 (ends 3); t=3 available {1,2} -> 2 shortest; t=5 {1,3} -> 3; apram 1",
    approach: "<ol><li>Indices-a enqueueTime-by sort pannu (original index maranthudakoodadhu).</li><li>Min-heap key <code>(processingTime, index)</code>.</li><li>Loop: <code>time</code> varaikum vandha tasks ellaam heap-ku push. Heap empty na time-a adutha task enqueueTime-ku jump. Illana poll, answer-la add, <code>time += processing</code>.</li><li><code>time</code> long-a vechukko: sum overflow aagalaam.</li><li><b>Dry run:</b> time=1: push 0 -> run 0, time 3. push 1,2 -> heap {(2,2),(4,1)} -> run 2, time 5. push 3 -> {(1,3),(4,1)} -> run 3, time 6 -> run 1.</li></ol>",
    code: `int[] getOrder(int[][] tasks) {
    int n = tasks.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (a, b) -> Integer.compare(tasks[a][0], tasks[b][0]));
    PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) ->
        tasks[a][1] != tasks[b][1] ? Integer.compare(tasks[a][1], tasks[b][1]) : Integer.compare(a, b));
    int[] ans = new int[n];
    long time = 0;
    int i = 0, k = 0;
    while (k < n) {
        if (pq.isEmpty() && time < tasks[idx[i]][0]) time = tasks[idx[i]][0]; // CPU idle, jump
        while (i < n && tasks[idx[i]][0] <= time) pq.offer(idx[i++]);        // vandha tasks
        int t = pq.poll();
        ans[k++] = t;
        time += tasks[t][1];
    }
    return ans;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 23, title: "Maximum Subsequence Score", source: "LeetCode 2542", difficulty: "Medium", pattern: "sort by one key + size-K min-heap on other", scenario: "Sum x min maadhiri rendu dimension optimize pannanum", companies: "Google, Amazon",
    question: "<p><code>nums1</code>, <code>nums2</code> (same length n) and <code>k</code>. k indices choose pannanum. Score = (chosen nums1 values sum) x (chosen nums2 values-la minimum). Maximum score return pannanum.</p>",
    example: "Input: nums1 = [1,3,3,2], nums2 = [2,1,3,4], k = 3\nOutput: 12\nWhy: indices 0,2,3 -> (1+3+2) x min(2,3,4) = 6 x 2 = 12",
    approach: "<ol><li><b>Brute force:</b> ellaa k-subsets: C(n,k). Romba slow.</li><li><b>Idea:</b> nums2 descending-a sort. Index i process pannumbodhu, nums2[i] dhaan minimum (munnaadi vandha ellaam periya).</li><li>Appo i varaikum irukura nums1 values-la <b>top k sum</b> venum: size-k min-heap + running sum. Size k thaandina chinnadha poll, sum-la kurai.</li><li>Heap size == k aana <code>sum * nums2[i]</code> check.</li><li><b>Dry run:</b> sorted pairs (nums2,nums1): (4,2),(3,3),(2,1),(1,3). After 3: heap {2,3,1}, sum 6, x2 = 12. Next (1,3): push 3, poll 1, sum 8, x1 = 8. Max 12.</li><li>Sum <code>long</code>-a vechukko.</li></ol>",
    code: `long maxScore(int[] nums1, int[] nums2, int k) {
    int n = nums1.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (a, b) -> Integer.compare(nums2[b], nums2[a])); // nums2 descending
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    long sum = 0, best = 0;
    for (int id : idx) {
        minHeap.offer(nums1[id]);
        sum += nums1[id];
        if (minHeap.size() > k) sum -= minHeap.poll();      // chinna nums1 thookidu
        if (minHeap.size() == k) best = Math.max(best, sum * nums2[id]); // nums2[id] = min
    }
    return best;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Same pattern: Minimum Cost to Hire K Workers (Hard, keela irukku), Maximum Performance of a Team (LeetCode 1383).",
  },
  {
    no: 24, title: "Network Delay Time (Dijkstra with heap)", source: "LeetCode 743", difficulty: "Medium", pattern: "Dijkstra: min-heap of (dist, node)", scenario: "Weighted graph-la shortest path, heap-oda", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>n nodes (1..n), directed weighted edges <code>times[i] = [u, v, w]</code>. Node <code>k</code>-la irundhu signal anuppina, ellaa nodes-kum reach aaga minimum time? Ellaa node-kum poga mudiyalana -1.</p>",
    example: "Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2\nOutput: 2\nWhy: 2->1 (1), 2->3 (1), 3->4 (2); max = 2",
    approach: "<ol><li><b>Brute force:</b> Bellman-Ford O(V*E), illana ellaa paths DFS: exponential.</li><li><b>Dijkstra:</b> min-heap-la <code>[dist, node]</code>. Eppovum chinna distance node-a first finalize pannrom; weights non-negative adhanala adhu final.</li><li>Poll panna node-ku already better dist irundha skip (stale entry). Illana neighbours relax panni push.</li><li>Answer = max of dist; yaaravadhu INF na -1.</li><li><b>Dry run:</b> heap {(0,2)} -> poll 2: push (1,1),(1,3). poll 1. poll 3: push (2,4). poll 4. dist = [1,0,1,2] -> max 2.</li><li>Analogy: thanni oothina, pakkathula irukura idam first nanaiyum; heap adha order-la tharum.</li></ol>",
    code: `int networkDelayTime(int[][] times, int n, int k) {
    List<List<int[]>> g = new ArrayList<>();
    for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
    for (int[] t : times) g.get(t[0]).add(new int[]{t[1], t[2]});
    int[] dist = new int[n + 1];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[k] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0])); // [dist, node]
    pq.offer(new int[]{0, k});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int d = cur[0], u = cur[1];
        if (d > dist[u]) continue;                 // stale entry skip
        for (int[] e : g.get(u)) {
            if (d + e[1] < dist[e[0]]) {
                dist[e[0]] = d + e[1];
                pq.offer(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == Integer.MAX_VALUE) return -1;
        ans = Math.max(ans, dist[i]);
    }
    return ans;
}`,
    time: "O((V + E) log V)", space: "O(V + E)",
    followUp: "Negative weights irundha Dijkstra fail aagum: Bellman-Ford. Path with Minimum Effort (LeetCode 1631) same template.",
  },
  {
    no: 25, title: "Find Median from Data Stream", source: "LeetCode 295", difficulty: "Hard", pattern: "two heaps (max-heap low half, min-heap high half)", scenario: "Stream-la running median venum", mustDo: true, companies: "Amazon, Google, Microsoft, Facebook, Uber",
    question: "<p><code>MedianFinder</code> class: <code>addNum(num)</code> stream-la number add pannum, <code>findMedian()</code> ippo varaikum irukura numbers-oda median return pannum (even count na naduvula rendu-oda average).</p>",
    example: "addNum(1), addNum(2), findMedian() -> 1.5, addNum(3), findMedian() -> 2.0",
    approach: "<ol><li><b>Brute force:</b> sorted list maintain panni insert: O(n) per add (shift). Illana ovvoru findMedian-kum sort: O(n log n).</li><li><b>Two heaps:</b> <code>low</code> = max-heap (chinna half), <code>high</code> = min-heap (periya half). low top and high top dhaan naduvula irukura rendu values.</li><li><b>Invariant:</b> low size == high size, illana low oru element adhigam. Ellaa low values &lt;= ellaa high values.</li><li>Add: first low-la podu, low top-a high-ku move (order correct aagum), high size adhigam aana high top-a low-ku thirumba move.</li><li><b>Dry run:</b> add 1: low {1}. add 2: low {2,1} -> 2 high-ku -> low {1}, high {2}: median (1+2)/2 = 1.5. add 3: low {3,1} -> 3 high-ku -> high {2,3} bigger -> 2 low-ku -> low {2,1}, high {3}: median 2.</li><li>Analogy: class-la uyaram order; kuttai pasanga oru line (uyaramaanavan munnaadi), uyaramaana pasanga innoru line (kuttaiyaanavan munnaadi); rendu line front-la median.</li></ol>",
    code: `static class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // max-heap
    private final PriorityQueue<Integer> high = new PriorityQueue<>();                         // min-heap
    void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());                 // low-oda periya value high-ku
        if (high.size() > low.size()) low.offer(high.poll()); // size balance
    }
    double findMedian() {
        if (low.size() > high.size()) return low.peek();
        return ((long) low.peek() + high.peek()) / 2.0;       // overflow safe
    }
}`,
    time: "addNum O(log n), findMedian O(1)", space: "O(n)",
    followUp: "Ellaa numbers 0..100 range-la irundha? Count array 101 size, O(100) median. 99% range-la irundha count array + outside-ku counters.",
  },
  {
    no: 26, title: "Merge k Sorted Lists", source: "LeetCode 23", difficulty: "Hard", pattern: "K-way merge (min-heap of heads)", scenario: "K sorted lists-a onna merge pannanum", mustDo: true, companies: "Amazon, Google, Microsoft, Facebook, Flipkart",
    question: "<p>k sorted linked lists array-a kudupaanga. Ellaathayum onna merge panni oru sorted linked list return pannanum.</p>",
    example: "Input: lists = [[1,4,5],[1,3,4],[2,6]]\nOutput: [1,1,2,3,4,4,5,6]",
    approach: "<ol><li><b>Brute force:</b> ellaa values-um array-la potu sort, list build: O(N log N). Illana list-a ondonna merge: O(N * k).</li><li><b>Optimal:</b> ovvoru list-oda <b>head</b>-a min-heap-la podu (size k). Poll = global smallest. Adha result-la attach panni, adhoda <code>next</code>-a heap-la push.</li><li>Dummy node use panna head handle easy.</li><li><b>Dry run:</b> heap {1a,1b,2}. poll 1a push 4a. poll 1b push 3b. poll 2 push 6. poll 3 push 4b. poll 4a push 5 ... -> 1,1,2,3,4,4,5,6.</li><li>Edge: empty array, null lists skip pannanum.</li><li>Analogy: k queues bus stop-la; ovvoru queue front-la irukuravangala mattum paathu, chinna token number-a first anuppurom.</li></ol>",
    code: `ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
    for (ListNode head : lists) if (head != null) pq.offer(head); // null skip
    ListNode dummy = new ListNode(0), tail = dummy;
    while (!pq.isEmpty()) {
        ListNode node = pq.poll();             // global smallest
        tail.next = node;
        tail = node;
        if (node.next != null) pq.offer(node.next); // adhe list-oda adutha node
    }
    return dummy.next;
}`,
    time: "O(N log k), N = total nodes", space: "O(k)",
    followUp: "Heap illama divide and conquer: lists-a pair-pair-a merge (merge sort maadhiri), adhuvum O(N log k), extra space O(1) iterative-a.",
  },
  {
    no: 27, title: "Sliding Window Maximum (heap version)", source: "LeetCode 239", difficulty: "Hard", pattern: "max-heap with lazy deletion by index", scenario: "Window move aagumbodhu max venum, pazhaya elements expire aagum", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p><code>nums</code> array and window size <code>k</code>. Window left-la irundhu right-ku ovvoru step-a move aagum. Ovvoru window-oda <b>maximum</b> return pannanum.</p>",
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]",
    approach: "<ol><li><b>Brute force:</b> ovvoru window-kum k elements scan: O(n*k).</li><li><b>Heap:</b> max-heap of <code>[value, index]</code>. Window max = heap top, aana top window-ku veliya (index &lt;= i-k) irundha adha <b>lazy-a</b> poll pannrom; ulla irukura top varaikum.</li><li>Middle-la irukura expired elements-a remove panna vendaam; top-la vandha mattum thookuvom. Idhu dhaan lazy deletion.</li><li><b>Dry run</b> k=3: i=2 heap {3@1,1@0,-1@2} -> 3. i=3 push -3, top 3@1 valid -> 3. i=4 push 5 -> 5. i=5 -> 5. i=6 push 6 -> 6. i=7 push 7 -> 7.</li><li>Optimal O(n): monotonic deque (Sliding Window topic). Interview-la heap solution sonna, \"deque-la O(n) pannalaam\" nu sollunga.</li></ol>",
    code: `int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] ans = new int[n - k + 1];
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> b[0] != a[0] ? Integer.compare(b[0], a[0]) : Integer.compare(b[1], a[1]));
    for (int i = 0; i < n; i++) {
        maxHeap.offer(new int[]{nums[i], i});
        if (i >= k - 1) {
            while (maxHeap.peek()[1] <= i - k) maxHeap.poll(); // window veliya irukura top thookidu
            ans[i - k + 1] = maxHeap.peek()[0];
        }
    }
    return ans;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Monotonic decreasing deque-la O(n) time, O(k) space.",
  },
  {
    no: 28, title: "IPO", source: "LeetCode 502", difficulty: "Hard", pattern: "two heaps: locked (min capital) + available (max profit)", scenario: "Resource unlock aaga aaga best option pick pannanum", mustDo: true, companies: "Amazon, Google",
    question: "<p>n projects: <code>profits[i]</code>, <code>capital[i]</code> (start panna venum minimum capital). Starting capital <code>w</code>, at most <code>k</code> projects. Project mudinjaa profit capital-la add aagum. Final maximum capital return pannanum.</p>",
    example: "Input: k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]\nOutput: 4\nWhy: w=0 -> project 0 (profit 1), w=1 -> project 2 (profit 3), w=4",
    approach: "<ol><li><b>Brute force:</b> ovvoru round-um ellaa projects scan panni affordable-la max profit: O(k*n).</li><li><b>Two heaps:</b> <code>locked</code> = min-heap by capital (innum afford panna mudiyaadhavai). <code>available</code> = max-heap of profits.</li><li>Ovvoru round: locked top capital &lt;= w varaikum available-ku move. Available empty na stop. Illana max profit edu, <code>w += profit</code>.</li><li><b>Dry run:</b> w=0: unlock (0,1) -> avail {1}. take 1, w=1. unlock (1,2),(1,3) -> avail {3,2}. take 3, w=4. k mudinjadhu.</li><li>Analogy: savings increase aaga aaga periya business ideas unlock aagum; unlock aanadhula best profit idea-va first pannrom.</li></ol>",
    code: `int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {
    int n = profits.length;
    PriorityQueue<int[]> locked = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0])); // [capital, profit]
    PriorityQueue<Integer> available = new PriorityQueue<>(Collections.reverseOrder());
    for (int i = 0; i < n; i++) locked.offer(new int[]{capital[i], profits[i]});
    while (k-- > 0) {
        while (!locked.isEmpty() && locked.peek()[0] <= w) available.offer(locked.poll()[1]); // unlock
        if (available.isEmpty()) break;          // edhuvum afford panna mudiyaadhu
        w += available.poll();                   // best profit
    }
    return w;
}`,
    time: "O(n log n + k log n)", space: "O(n)",
  },
  {
    no: 29, title: "Sliding Window Median", source: "LeetCode 480", difficulty: "Hard", pattern: "two heaps + removal on window slide", scenario: "Two heaps-la element-a remove kooda pannanum", companies: "Google, Amazon, Facebook",
    question: "<p><code>nums</code> and window size <code>k</code>. Ovvoru window-oda median-a double array-a return pannanum.</p>",
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [1,-1,-1,3,5,6]",
    approach: "<ol><li><b>Brute force:</b> ovvoru window-um sort: O(n * k log k).</li><li><b>Two heaps</b> (Median from Data Stream maadhiri): <code>low</code> max-heap, <code>high</code> min-heap. Window slide aagumbodhu outgoing element-a adhu irukura heap-la irundhu remove pannanum, apram rebalance.</li><li>Outgoing <code>&lt;= low.peek()</code> na low-la irukku, illana high-la.</li><li><code>PriorityQueue.remove(Object)</code> O(k). Simple-a explain panna idhu podhum; follow-up-la lazy deletion (HashMap of to-delete counts) sollunga, adhu O(log k).</li><li>Median-ku <code>long</code> cast: <code>Integer.MAX_VALUE</code> rendu add panna overflow.</li><li><b>Dry run:</b> [1,3,-1] -> low {1,-1}, high {3} -> 1. Remove 1, add -3 -> low {-1,-3}, high {3} -> -1.</li></ol>",
    code: `double[] medianSlidingWindow(int[] nums, int k) {
    PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
    PriorityQueue<Integer> high = new PriorityQueue<>();
    double[] ans = new double[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        low.offer(nums[i]);
        high.offer(low.poll());
        if (high.size() > low.size()) low.offer(high.poll());
        if (i >= k) {                                  // window veliya pona element remove
            int out = nums[i - k];
            if (out <= low.peek()) low.remove(out); else high.remove(out);
            while (low.size() > high.size() + 1) high.offer(low.poll());   // rebalance
            while (high.size() > low.size()) low.offer(high.poll());
        }
        if (i >= k - 1) {
            ans[i - k + 1] = (k % 2 == 1) ? low.peek() : ((long) low.peek() + high.peek()) / 2.0;
        }
    }
    return ans;
}`,
    time: "O(n * k) with remove(Object); O(n log k) with lazy deletion", space: "O(k)",
    followUp: "Lazy deletion: delete panna vendiya values HashMap-la count; top-la vandha mattum poll. Illana TreeMap/TreeSet of indices use pannalaam.",
  },
  {
    no: 30, title: "Smallest Range Covering Elements from K Lists", source: "LeetCode 632", difficulty: "Hard", pattern: "K-way merge + track current max", scenario: "Ovvoru list-la irundhum oru element irukura chinna window", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>k sorted integer lists. Ovvoru list-la irundhum at least oru number irukura <b>smallest range [a, b]</b> return pannanum. Same length na chinna <code>a</code>.</p>",
    example: "Input: nums = [[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]\nOutput: [20,24]\nWhy: 24 (list1), 20 (list2), 22 (list3) ellaam [20,24] kulla",
    approach: "<ol><li><b>Brute force:</b> ellaa (a,b) pairs check: romba slow.</li><li><b>Idea:</b> ovvoru list-la irundhum oru pointer. Heap-la k elements (oru list-ku onnu). Range = [heap min, current max].</li><li>Range-a chinnadhakka <b>min</b>-a mattum dhaan move panna mudiyum (max-a kurachaa list miss aagum). Adhanala min-a poll, adhe list-oda adutha element push, max update.</li><li>Edhavadhu oru list mudinjaa stop (appram ellaa list-um cover panna mudiyaadhu).</li><li><b>Dry run:</b> start {4,0,5} max 5 -> range [0,5]. poll 0 push 9 -> [4,9]. poll 4 push 10 -> [5,10]. poll 5 push 18 -> [9,18] ... eventually {20,24,22} -> [20,24] size 4 = best.</li></ol>",
    code: `int[] smallestRange(List<List<Integer>> nums) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0])); // [val, row, col]
    int max = Integer.MIN_VALUE;
    for (int r = 0; r < nums.size(); r++) {
        int v = nums.get(r).get(0);
        pq.offer(new int[]{v, r, 0});
        max = Math.max(max, v);
    }
    int start = 0, end = Integer.MAX_VALUE;
    while (true) {
        int[] cur = pq.poll();                       // current min
        if ((long) max - cur[0] < (long) end - start) { start = cur[0]; end = max; }
        int r = cur[1], c = cur[2] + 1;
        if (c == nums.get(r).size()) break;          // oru list mudinjadhu
        int v = nums.get(r).get(c);
        pq.offer(new int[]{v, r, c});
        max = Math.max(max, v);
    }
    return new int[]{start, end};
}`,
    time: "O(N log k), N = total elements", space: "O(k)",
  },
  {
    no: 31, title: "Minimum Cost to Hire K Workers", source: "LeetCode 857", difficulty: "Hard", pattern: "sort by ratio + max-heap of quality", scenario: "Oru key fix panni, matha key-la top-k sum minimize pannanum", companies: "Google, Amazon",
    question: "<p>n workers: <code>quality[i]</code>, <code>wage[i]</code> (minimum expected). Exactly k workers hire pannanum. Rules: ovvoruthar pay-um avanga quality-ku proportional, and pay &gt;= avanga minimum wage. Minimum total cost return pannanum.</p>",
    example: "Input: quality = [10,20,5], wage = [70,50,30], k = 2\nOutput: 105.0\nWhy: worker 0 and 2: ratio 7 -> pay 70 + 35 = 105",
    approach: "<ol><li><b>Key insight:</b> group-la ellaarukkum same rate (per quality). Rate = group-la max <code>wage/quality</code> ratio irukanum (illana avan minimum wage kidaikaadhu). Cost = rate x sum(quality).</li><li>Workers-a ratio ascending sort. Index i-a <b>captain</b> (max ratio) aa eduthaa, munnaadi irukuravangala-la <b>smallest quality k</b> venum.</li><li>Max-heap of quality + running sum; size k thaandina periya quality-a poll.</li><li><b>Dry run:</b> ratios: w2=6 (q5), w0=7 (q10), w1=2.5 (q20) -> sorted: w1 2.5, w2 6, w0 7. i=w2: heap {20,5} sum 25 x 6 = 150. i=w0: push 10, poll 20 -> sum 15 x 7 = 105. Min 105.</li></ol>",
    code: `double mincostToHireWorkers(int[] quality, int[] wage, int k) {
    int n = quality.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (a, b) -> Double.compare((double) wage[a] / quality[a], (double) wage[b] / quality[b]));
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); // qualities
    long sumQ = 0;
    double best = Double.MAX_VALUE;
    for (int id : idx) {
        maxHeap.offer(quality[id]);
        sumQ += quality[id];
        if (maxHeap.size() > k) sumQ -= maxHeap.poll();   // periya quality thookidu
        if (maxHeap.size() == k) best = Math.min(best, sumQ * ((double) wage[id] / quality[id]));
    }
    return best;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 32, title: "Minimum Number of Refueling Stops", source: "LeetCode 871", difficulty: "Hard", pattern: "greedy max-heap of passed options (retroactive choice)", scenario: "Pass panna options-la best-a late-a choose pannanum", companies: "Google, Amazon",
    question: "<p>Car <code>target</code> miles poganum, starting fuel <code>startFuel</code> (1 mile = 1 litre). <code>stations[i] = [position, fuel]</code> sorted. Minimum evlo stops-la target reach pannalaam? Mudiyalana -1.</p>",
    example: "Input: target = 100, startFuel = 10, stations = [[10,60],[20,30],[30,30],[60,40]]\nOutput: 2\nWhy: 10-la 60 eduthu (70 reach), 60-la 40 eduthu 110 -> target",
    approach: "<ol><li><b>DP:</b> dp[i] = i stops-la max reach: O(n^2).</li><li><b>Greedy heap:</b> drive pannumbodhu pass panna stations fuel-a max-heap-la vechukko (\"edukka mudinjadhu\"). Fuel theerndhaa, pass panna stations-la <b>periya fuel</b>-a <b>pinnaadi poi</b> eduthadha assume pannu: stops++.</li><li>Heap empty and innum reach aagala na -1.</li><li><b>Dry run:</b> reach=10. station 10 reachable -> heap {60}. 20 &gt; 10 -> poll 60, reach 70, stops 1. 20,30,60 reachable -> heap {30,30,40}. 100 &gt; 70 -> poll 40, reach 110, stops 2. Done.</li><li>Analogy: highway-la petrol bunks paathukitte po; tank kaali aana, \"andha periya bunk-la potirukkalaam\" nu adha count pannikko.</li></ol>",
    code: `int minRefuelStops(int target, int startFuel, int[][] stations) {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    long reach = startFuel;
    int stops = 0, i = 0, n = stations.length;
    while (reach < target) {
        while (i < n && stations[i][0] <= reach) maxHeap.offer(stations[i++][1]); // pass panna stations
        if (maxHeap.isEmpty()) return -1;      // fuel illa, station illa
        reach += maxHeap.poll();               // best station-la fuel potta maadhiri
        stops++;
    }
    return stops;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 33, title: "Trapping Rain Water II", source: "LeetCode 407", difficulty: "Hard", pattern: "min-heap boundary BFS", scenario: "2D grid-la water level boundary-la irundhu ulla poganum", companies: "Google, Amazon, Microsoft",
    question: "<p><code>m x n</code> height map. Mazhai pinnaadi evlo water trap aagum (total volume) return pannanum.</p>",
    example: "Input: heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]\nOutput: 4",
    approach: "<ol><li>1D version-la left max and right max podhum; 2D-la oru cell-oda water level = adha surround pannra <b>boundary-la lowest wall</b>.</li><li><b>Idea:</b> ellaa border cells-um min-heap-la podu (visited). Eppovum <b>lowest</b> boundary cell-a poll; adhu dhaan water leak aagura point.</li><li>Adhoda unvisited neighbour height &lt; current level na <code>level - height</code> water. Neighbour-a <code>max(level, height)</code> height-oda heap-la push (pudhu boundary).</li><li>Why min first: lowest wall-a vida water uyara mudiyaadhu; adhanala adhu decide pannra level correct.</li><li><b>Dry run</b> (small idea): border min 1; inner cell 1 (row1,col2) surrounding lowest wall 3 -> 2 water; cells 2 -> 1 each -> total 4.</li><li>Analogy: swimming pool-la suthi wall; lowest wall height varaikum dhaan thanni nikkum.</li></ol>",
    code: `int trapRainWater(int[][] heightMap) {
    int m = heightMap.length;
    if (m < 3 || heightMap[0].length < 3) return 0;
    int n = heightMap[0].length;
    boolean[][] seen = new boolean[m][n];
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0])); // [height, r, c]
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (r == 0 || c == 0 || r == m - 1 || c == n - 1) {   // border cells
                pq.offer(new int[]{heightMap[r][c], r, c});
                seen[r][c] = true;
            }
        }
    }
    int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    int water = 0;
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();                      // lowest boundary
        for (int[] d : dirs) {
            int nr = cur[1] + d[0], nc = cur[2] + d[1];
            if (nr < 0 || nc < 0 || nr >= m || nc >= n || seen[nr][nc]) continue;
            seen[nr][nc] = true;
            water += Math.max(0, cur[0] - heightMap[nr][nc]);  // level-ku keela na water
            pq.offer(new int[]{Math.max(cur[0], heightMap[nr][nc]), nr, nc});
        }
    }
    return water;
}`,
    time: "O(m n log(m n))", space: "O(m n)",
    followUp: "Swim in Rising Water (LeetCode 778) same min-heap BFS template.",
  },
]);
