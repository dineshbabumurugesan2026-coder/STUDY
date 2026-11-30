/* Hashing: interview questions (Tanglish) + GeeksforGeeks practice cards (Java 17). */
DSAKit.interview({
  intro: "<p>Hashing round-la interviewer <b>HashMap use pannuvinga-la</b> nu paakka maataanga, <b>adhu ulla eppadi work aagudhu, eppo slow aagum, yen idhu dhaan correct key</b> nu dhaan kepaanga. Ovvoru question-kum mudhalla neengale answer sollunga (sound-a, 30 seconds), apram open panni compare pannunga. Keezha GFG practice cards irukku: README-la irukura LeetCode staples problems section-la irukku, inga avanga illadha GFG classics mattum.</p>",
  questions: [
    {
      q: "HashMap ulla eppadi work aagudhu? put(key, value) pannumbodhu enna nadakkum?",
      a: "<p>Library-la ovvoru book-um oru shelf number-la irukkura maadhiri. Steps:</p><ol><li><code>key.hashCode()</code> call aagum, oru int varum.</li><li>Java adha spread pannum: <code>h ^ (h &gt;&gt;&gt; 16)</code> (high bits-um bucket choose panna use aaganum nu).</li><li>Bucket index = <code>(capacity - 1) &amp; hash</code> (capacity eppovume power of 2, adhanala modulo-ku badhila AND).</li><li>Andha bucket-la already entries irundha, <code>equals()</code> vachu same key irukka nu paakkum: irundha value replace, illana new node add.</li></ol><p>Adhanala <code>get</code> average-a O(1): oru hash calculation + oru bucket check.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Collision-na enna? Java HashMap adha eppadi handle pannudhu?",
      a: "<p>Rendu different keys same bucket index-ku varradhu dhaan collision. Rendu main ways:</p><ul><li><b>Separate chaining</b>: ovvoru bucket-um oru linked list. Java HashMap idhu dhaan use pannudhu.</li><li><b>Open addressing</b>: bucket full-a irundha next free slot thedurom (linear probing, quadratic probing, double hashing). Python dict, Java <code>IdentityHashMap</code> idhu maadhiri.</li></ul><p>Java 8 mudhal oru bucket-la 8-ku mela entries aana (table size &gt;= 64 irundha), andha list oru <b>red-black tree</b>-a maarum (treeify). Adhanala oru bucket-oda worst case O(n)-la irundhu O(log n) aagudhu.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "HashMap get() worst case enna? Yen?",
      a: "<p>Theory-la <b>O(n)</b>: ellaa keys-um same bucket-ku pona (bad hashCode, illa hacker craft panna keys), andha bucket oru long list aagidum. Java 8+ treeify pannradhala practically <b>O(log n)</b>, aana keys <code>Comparable</code> illana tree-um konjam slow.</p><p>Interview-la ippadi sollunga: <i>\"Average O(1), worst O(n), Java 8+ la bucket treeify aagaradhala O(log n).\"</i> Codeforces-la anti-hash tests irukkum, adhanala competitive-la randomised hash use pannuvaanga.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Load factor and rehashing enna? Default values?",
      a: "<p>Load factor = entries / buckets. Java default capacity <b>16</b>, load factor <b>0.75</b>. Size 12-a thaandina (16 × 0.75), table <b>double</b> aagum (32), ellaa entries-um pudhu index-ku move aagum: idhu rehashing.</p><p>Oru rehash O(n), aana doubling-naala amortized-a ovvoru put-um O(1) dhaan (dynamic array maadhiri). Evlo elements varum nu theriyum na <code>new HashMap&lt;&gt;(expected * 4 / 3 + 1)</code> nu kuduthaa rehash-e nadakkadhu.</p><p>Load factor kammi = collision kammi aana memory adhigam; jaasthi = memory kammi aana chains neelam.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "hashCode() override panni equals() override pannalana (or reverse) enna aagum?",
      a: "<p>Contract: <code>a.equals(b)</code> true na <code>a.hashCode() == b.hashCode()</code> kandippa same-a irukkanum.</p><ul><li><b>equals mattum override</b>: rendu equal objects different bucket-ku pogum, <code>map.get(new Point(1,2))</code> null tharum. Set-la duplicates varum.</li><li><b>hashCode mattum override</b>: same bucket-ku varum, aana default equals reference compare pannum, adhanala innum match aagadhu.</li></ul><pre class=\"kit-code\"><code>record Point(int x, int y) {}   // record-ku equals + hashCode auto-va varum\nMap&lt;Point, Integer&gt; map = new HashMap&lt;&gt;();\nmap.put(new Point(1, 2), 5);\nmap.get(new Point(1, 2));       // 5</code></pre>",
      level: "Medium", askedBy: "Zoho",
    },
    {
      q: "Mutable object-a (List, int[]) key-a use panna enna problem?",
      a: "<p><b>int[]</b> key-a pottaa: arrays <code>hashCode</code>/<code>equals</code> override pannala, so content same-a irundhaalum rendu arrays different keys. <code>new int[]{1,2}</code> vachu get panna null dhaan.</p><p><b>List</b> key-a pottu apram adha modify pannaa: hashCode maarum, aana entry pazhaya bucket-la dhaan irukkum. Ippo get-um null, remove-um mudiyadhu: <b>lost entry</b>.</p><p>Fix: immutable key use pannunga: <code>String</code>, <code>List.of(...)</code>, <code>Arrays.toString(arr)</code>, illa <code>record</code>.</p>",
      level: "Medium",
    },
    {
      q: "HashMap vs TreeMap vs LinkedHashMap: eppo edhu?",
      a: "<table><tr><th>Map</th><th>Order</th><th>get/put</th><th>Eppo</th></tr><tr><td>HashMap</td><td>No order</td><td>O(1) avg</td><td>Fast lookup / count mattum podhum</td></tr><tr><td>TreeMap</td><td>Sorted by key</td><td>O(log n)</td><td>floorKey, ceilingKey, range query, sorted output</td></tr><tr><td>LinkedHashMap</td><td>Insertion (or access) order</td><td>O(1) avg</td><td>First non-repeating, LRU cache</td></tr></table><p>Example: \"ovvoru score-kum, adha vida chinna highest score enna?\" na TreeMap-oda <code>floorKey</code> dhaan; HashMap-la adhu O(n) scan.</p>",
      level: "Easy", askedBy: "Flipkart",
    },
    {
      q: "HashMap vs Hashtable vs ConcurrentHashMap?",
      a: "<ul><li><b>HashMap</b>: not thread-safe, oru null key + null values allow.</li><li><b>Hashtable</b>: legacy, ovvoru method-um <code>synchronized</code>, full map lock aagum, slow. Null allow illa.</li><li><b>ConcurrentHashMap</b>: thread-safe, bucket level-la lock / CAS pannum, adhanala parallel reads + writes fast. Null key/value allow illa (null vandha \"illa\"-va \"null value\"-va nu confuse aagum).</li></ul><p>Multi-threaded counter na <code>map.merge(key, 1, Integer::sum)</code> ConcurrentHashMap-la atomic-a nadakkum.</p>",
      level: "Medium", askedBy: "Atlassian",
    },
    {
      q: "Two Sum: sorting + two pointers vs HashMap: edha choose pannuvinga?",
      a: "<p>Indices return pannanum na <b>HashMap</b>: sort pannaa original index maarum. O(n) time, O(n) space.</p><p>Array already sorted-a irundha, illa O(1) extra space venum na <b>two pointers</b>: O(n log n) sort (already sorted na O(n)), O(1) space.</p><p>Interviewer \"memory tight\" sonna two pointers; \"fastest\" sonna HashMap. Rendaiyum trade-off-oda sollunga, adhu dhaan points tharum.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Subarray sum equals K-la HashMap-la mudhalla map.put(0, 1) yen podanum?",
      a: "<p>Prefix sum <code>sum</code> varra podhu, <code>sum - k</code> munnaadi vandhirundha, andha point-ku apram irundhu ippo varaikum subarray sum = k. Aana subarray <b>index 0-la irundhe</b> start aana, <code>sum - k = 0</code> aagum, \"empty prefix\" count pannanum. Adhukku dhaan <code>{0: 1}</code>.</p><p>Dry run: nums = [3], k = 3. sum 0 → 3. Lookup 3 - 3 = 0. Map-la 0 illana answer 0 (thappu). <code>{0:1}</code> irundha answer 1.</p><p>Longest-length version-la idhe reason-ku <code>map.put(0, -1)</code> (index -1).</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Negative numbers irundha sliding window yen fail aagum? Hashing eppadi help pannudhu?",
      a: "<p>Sliding window \"window expand pannaa sum increase, shrink pannaa decrease\" nu assume pannudhu: positive numbers-ku mattum dhaan true. Negative vandha shrink pannaa sum <b>increase</b> aagalam, so left-a move panna decision thappu.</p><p>Prefix sum + HashMap-ku andha assumption venaam: <code>prefix[j] - prefix[i] = k</code> mattum check pannrom. Adhanala negatives, zeros ellaam safe. Cost: O(n) extra space.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Longest subarray with sum K-la map-la first occurrence mattum yen store pannanum?",
      a: "<p>Length = <code>i - map.get(sum - k)</code>. Longest venum na start index <b>evlo left-o avlo nalladhu</b>. Adhanala oru prefix sum first time varra index mattum vachukkanum; repeat aana overwrite pannakoodadhu.</p><pre class=\"kit-code\"><code>if (!map.containsKey(sum)) map.put(sum, i);   // putIfAbsent</code></pre><p>Shortest subarray venum na reverse: latest index-a overwrite pannanum. Count venum na index illa, frequency store pannanum.</p>",
      level: "Medium",
    },
    {
      q: "Canonical key-na enna? Group anagrams-la key-a eppadi choose pannuvinga?",
      a: "<p>\"Equivalent\" items ellaam <b>same key</b>-ku map aaganum: adhu dhaan canonical key. Ration card maadhiri: family-la evlo per irundhaalum oru card number.</p><ul><li><b>Sorted string</b>: \"eat\" → \"aet\". O(L log L) per word.</li><li><b>Count key</b>: 26 counts-a string aakkunga (\"1#0#0#...\"). O(L) per word, long words-ku better.</li></ul><pre class=\"kit-code\"><code>int[] cnt = new int[26];\nfor (char c : s.toCharArray()) cnt[c - 'a']++;\nString key = Arrays.toString(cnt);   // int[] direct-a key aagadhu</code></pre>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Longest consecutive sequence O(n)-la eppadi? Inner while loop irundhum yen O(n)?",
      a: "<p>Ellaa numbers-um HashSet-la podunga. <code>x - 1</code> set-la <b>illana</b> mattum x oru sequence start; appo x, x+1, x+2... count pannrom.</p><p>While loop nested-a theriyum, aana ovvoru number-um <b>oru sequence-la mattum</b>, adhuvum start-la irundhu mattum count aagum. Total inner steps ≤ n, so overall O(n). <code>x-1</code> check illana [1..n]-la O(n²) aagidum.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Array values 0 to n-1 range-la irundha HashMap illama duplicates kandupidikka mudiyuma?",
      a: "<p>Mudiyum. Array-ve hash table-a use pannalam: value <code>v</code>-ku index <code>v</code>-la mark pannunga.</p><pre class=\"kit-code\"><code>List&lt;Integer&gt; dups(int[] arr) {\n    int n = arr.length;\n    List&lt;Integer&gt; res = new ArrayList&lt;&gt;();\n    for (int i = 0; i &lt; n; i++) arr[arr[i] % n] += n;   // count encode\n    for (int i = 0; i &lt; n; i++) if (arr[i] / n &gt;= 2) res.add(i);\n    return res;\n}</code></pre><p>O(n) time, O(1) extra space, aana input modify aagum. Interviewer-kitta \"input change pannalaama?\" nu kelunga. Small fixed alphabet (26 letters) na <code>int[26]</code> map-a vida fast.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Stream-a numbers varudhu, memory-la ellaam vachukka mudiyadhu. Distinct count / frequent items eppadi?",
      a: "<p>Exact answer-ku O(distinct) memory kandippa venum. Approximate podhum na:</p><ul><li><b>Count-Min Sketch</b>: few hash functions × small counter array, frequency estimate (over-count mattum aagum).</li><li><b>HyperLogLog</b>: distinct count, KBs memory-la billions-ku ~2% error.</li><li><b>Bloom filter</b>: \"munnaadi paathirukkoma?\" ku answer, false positive possible, false negative illa.</li></ul><p>Top-k exact venum, distinct kammi na HashMap + size-k min-heap: O(n log k).</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Output enna? Set&lt;String&gt; set = new HashSet&lt;&gt;(); set.add(new String(\"a\")); set.add(\"a\"); size?",
      a: "<p>Answer <b>1</b>. Rendum different objects (<code>==</code> false), aana String <code>equals</code> + <code>hashCode</code> content vachu override pannirukku. Set equals use pannradhala duplicate-a treat pannum.</p><p>Idhe <code>int[]</code> vachu pannaa size <b>2</b>: arrays reference equality dhaan. Idhu dhaan \"array key-a podaadheenga\" nu sollradhoda reason.</p>",
      level: "Easy",
    },
    {
      q: "Common bug: map.get(key) + 1 eppo crash aagum? Clean-a eppadi ezhudhuradhu?",
      a: "<p><code>map.get(key)</code> key illana <code>null</code> tharum, adha int-a unbox pannumbodhu <b>NullPointerException</b>. Innum oru bug: <code>Integer</code> values-a <code>==</code> vachu compare pannaa -128..127 range-ku mela false varum (cache illa). <code>.equals()</code> use pannunga.</p><pre class=\"kit-code\"><code>freq.put(x, freq.getOrDefault(x, 0) + 1);\n// illa\nfreq.merge(x, 1, Integer::sum);\n// group pannanum na\ngroups.computeIfAbsent(key, k -&gt; new ArrayList&lt;&gt;()).add(word);</code></pre>",
      level: "Easy", askedBy: "Zoho",
    },
    {
      q: "Iterate pannumbodhu HashMap-la irundhu remove pannaa enna aagum?",
      a: "<p>For-each loop-la <code>map.remove()</code> pannaa <b>ConcurrentModificationException</b>: iterator fail-fast, modCount maaridichu nu kandupidikkum.</p><pre class=\"kit-code\"><code>map.entrySet().removeIf(e -&gt; e.getValue() == 0);\n// illa explicit iterator\nIterator&lt;Map.Entry&lt;Integer, Integer&gt;&gt; it = map.entrySet().iterator();\nwhile (it.hasNext()) if (it.next().getValue() == 0) it.remove();</code></pre>",
      level: "Easy",
    },
    {
      q: "Count subarrays with XOR = K: sum version-la irundhu enna maarum?",
      a: "<p>Logic same, operator mattum maarum. Prefix XOR <code>x</code>; <code>x ^ y = k</code> na <code>y = x ^ k</code>. So map-la <code>x ^ k</code> evlo murai vandhuchu nu add pannrom. XOR-oda inverse adhuve dhaan, adhanala subtraction illa.</p><pre class=\"kit-code\"><code>Map&lt;Integer, Integer&gt; cnt = new HashMap&lt;&gt;();\ncnt.put(0, 1);\nint x = 0, ans = 0;\nfor (int v : arr) {\n    x ^= v;\n    ans += cnt.getOrDefault(x ^ k, 0);\n    cnt.merge(x, 1, Integer::sum);\n}</code></pre>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Count pairs-la overflow / big answer eppo varum? Edge cases enna check pannanum?",
      a: "<ul><li>Ellaam same value, n = 10<sup>5</sup>: pairs = n(n-1)/2 ≈ 5×10<sup>9</sup>, int overflow. Answer <code>long</code>-a vachukkunga.</li><li>Prefix sum: values 10<sup>9</sup>, n 10<sup>5</sup> na sum long-la dhaan.</li><li>Empty array / single element: 0 pairs.</li><li>Pair-la x + x = target: same element rendu murai count pannakoodadhu, adhanala <b>munnaadi</b> lookup, <b>apram</b> insert.</li><li>Negative mod: Java-la <code>-7 % 3 = -1</code>, <code>((s % k) + k) % k</code> pannanum.</li></ul>",
      level: "Medium",
    },
    {
      q: "Design: Insert, Delete, GetRandom ellaam O(1)-la. Yen HashMap mattum podhaadhu?",
      a: "<p>HashMap insert/delete O(1), aana random element edukka index illa. ArrayList random O(1), aana middle delete O(n). Rendum serthu:</p><ol><li><code>List&lt;Integer&gt; vals</code> + <code>Map&lt;Integer, Integer&gt; pos</code> (value → index).</li><li>Delete: delete aaga vendiya element idathula <b>last element</b>-a podunga, pos update pannunga, last-a remove (O(1)).</li><li>Random: <code>vals.get(rand.nextInt(vals.size()))</code>.</li></ol><p>Duplicates allow pannanum na pos-la <code>Set&lt;Integer&gt;</code> of indices.</p>",
      level: "Hard", askedBy: "Facebook",
    },
    {
      q: "LRU cache-ku HashMap + doubly linked list yen? Java-la shortcut irukka?",
      a: "<p>HashMap: key-la irundhu node-ku O(1). Doubly linked list: recently used order, node-a O(1)-la remove panni head-la podalam (prev pointer irukaradhala). Rendum illama O(1) get + put kidaikkadhu.</p><p>Shortcut: <code>LinkedHashMap</code> access-order mode.</p><pre class=\"kit-code\"><code>class LRU extends LinkedHashMap&lt;Integer, Integer&gt; {\n    int cap;\n    LRU(int cap) { super(16, 0.75f, true); this.cap = cap; }\n    protected boolean removeEldestEntry(Map.Entry&lt;Integer, Integer&gt; e) {\n        return size() &gt; cap;\n    }\n}</code></pre><p>Interview-la mudhalla manual DLL version kepaanga; shortcut-a bonus-a sollunga.</p>",
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "Good hash function-ku enna properties venum? String hashCode eppadi calculate aagudhu?",
      a: "<p>Deterministic (same input → same hash), fast, keys-a buckets-la <b>uniform</b>-a spread pannanum, chinna change-ku hash nallaa maaranum.</p><p>Java String: <code>s[0]·31<sup>n-1</sup> + s[1]·31<sup>n-2</sup> + ... + s[n-1]</code> (int overflow allowed). 31 odd prime, <code>31·h = (h &lt;&lt; 5) - h</code> fast. String immutable-a irukaradhala hash cache aagum, rendaavadhu time O(1).</p><p>Idhe polynomial idea dhaan Rabin-Karp rolling hash.</p>",
      level: "Hard", askedBy: "Microsoft",
    },
    {
      q: "Interview-la \"idhu O(n²) brute force, optimise pannunga\" sonna hashing-ku eppadi yosikkanum?",
      a: "<p>Brute force-la inner loop <b>edha thedudhu</b> nu paarunga. \"Munnaadi paatha values-la X irukka / evlo murai?\" nu question-a maatha mudinja, andha inner loop-a HashMap lookup-a maathalam: O(n²) → O(n).</p><ul><li>Pair sum → complement <code>target - x</code></li><li>Subarray sum → <code>prefix - k</code></li><li>Group / anagram → canonical key</li><li>Exists check → HashSet</li></ul><p>Sollunga: <i>\"Time-a space-ku trade pannrom: O(n) extra memory, aana ovvoru lookup O(1).\"</i></p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Check Equal Arrays", source: "GFG: Check Equal Arrays", difficulty: "Easy", pattern: "frequency map", scenario: "Rendu collections-oda counts compare",
      question: "<p>Rendu arrays <code>a</code>, <code>b</code> kudupaanga. Order pathi kavalai illa, same elements same count-la irundha <code>true</code>.</p>",
      example: "Input: a = [1,2,5,4,0], b = [2,4,5,0,1]\nOutput: true\n\nInput: a = [1,2,5], b = [2,4,15]\nOutput: false",
      approach: "<ol><li>Brute force: sort pannittu compare, O(n log n).</li><li>Optimal: a-oda frequency map build pannunga (+1), b-la ovvoru element-ku -1. Count 0-ku keezha pona, illa key illana false.</li><li>Length different na direct-a false.</li></ol>",
      code: `boolean check(int[] a, int[] b) {
    if (a.length != b.length) return false;
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : a) freq.merge(x, 1, Integer::sum);
    for (int x : b) {
        int c = freq.getOrDefault(x, 0);
        if (c == 0) return false;   // b-la extra copy
        freq.put(x, c - 1);
    }
    return true;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 2, title: "Array Subset", source: "GFG: Array Subset", difficulty: "Easy", pattern: "frequency map", scenario: "Duplicates-oda subset check",
      question: "<p><code>b</code> array <code>a</code>-oda subset-a nu check pannanum. Duplicates irundha, b-la oru value evlo murai varudho avlo murai a-la irukkanum.</p>",
      example: "Input: a = [11,7,1,13,21,3,7,3], b = [11,3,7,1,7]\nOutput: true\n\nInput: a = [10,5,2,23,19], b = [19,5,3]\nOutput: false   (3 illa)",
      approach: "<ol><li>HashSet use pannaa duplicates count miss aagum: a = [1], b = [1,1] thappa true varum.</li><li>Adhanala a-oda frequency map. b-la ovvoru element-ku count-a kammi pannunga; 0 aana false.</li></ol>",
      code: `boolean isSubset(int[] a, int[] b) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : a) freq.merge(x, 1, Integer::sum);
    for (int x : b) {
        int c = freq.getOrDefault(x, 0);
        if (c == 0) return false;
        freq.put(x, c - 1);
    }
    return true;
}`,
      time: "O(n + m)", space: "O(n)", companies: "Amazon, Qualcomm",
    },
    {
      no: 3, title: "Union of Arrays with Duplicates", source: "GFG: Union of Arrays with Duplicates", difficulty: "Easy", pattern: "HashSet existence", scenario: "Distinct elements count",
      question: "<p>Rendu arrays-oda union-la evlo <b>distinct</b> elements irukku nu return pannanum.</p>",
      example: "Input: a = [1,2,3,4,5], b = [1,2,3]\nOutput: 5\n\nInput: a = [85,25,1,32,54,6], b = [85,2]\nOutput: 7",
      approach: "<p>Rendu arrays-um oru HashSet-la podunga, duplicates automatic-a poyidum. Set size dhaan answer. Sorted arrays-a irundha two pointers vachu O(1) extra space-la pannalam (follow-up).</p>",
      code: `int findUnion(int[] a, int[] b) {
    Set<Integer> set = new HashSet<>();
    for (int x : a) set.add(x);
    for (int x : b) set.add(x);
    return set.size();
}`,
      time: "O(n + m)", space: "O(n + m)",
      followUp: "Intersection count venum na? a-va set-la pottu, b-la irukura element set-la irundha count pannittu set-la irundhu remove pannunga (double count aagama).",
    },
    {
      no: 4, title: "Non-Repeating Element", source: "GFG: Non-Repeating Element", difficulty: "Easy", pattern: "frequency map + order", scenario: "Mudhal unique element",
      question: "<p>Array-la oru murai mattum varra <b>mudhal</b> element return pannanum. Illana 0.</p>",
      example: "Input: arr = [-1,2,-1,3,2]\nOutput: 3\n\nInput: arr = [1,1,1]\nOutput: 0",
      approach: "<ol><li>First pass: frequency map.</li><li>Second pass: <b>array order-la</b> paarunga (map order-la illa, HashMap order random), count 1 aana mudhal element dhaan answer.</li></ol>",
      code: `int firstNonRepeating(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : arr) freq.merge(x, 1, Integer::sum);
    for (int x : arr) if (freq.get(x) == 1) return x;   // array order maintain
    return 0;
}`,
      time: "O(n)", space: "O(n)", companies: "Amazon",
    },
    {
      no: 5, title: "Count pairs with given sum", source: "GFG: Count pairs with given sum", difficulty: "Easy", pattern: "complement lookup", scenario: "Index illa, pairs count",
      question: "<p><code>arr[i] + arr[j] == target</code> (i &lt; j) aagura pairs evlo nu count pannanum. Duplicates, negatives irukkalam.</p>",
      example: "Input: arr = [1,5,7,-1,5], target = 6\nOutput: 3   ((1,5), (7,-1), (1,5))\n\nInput: arr = [1,1,1,1], target = 2\nOutput: 6",
      approach: "<ol><li>Brute force rendu loops O(n²).</li><li>Left to right pogumbodhu, <b>munnaadi paatha</b> values-oda count map-la irukkum. <code>target - x</code> evlo murai vandhuchu nu answer-la add pannunga, apram x-a map-la podunga.</li><li>Lookup first, insert apram: illana x + x = target-ku same element-a rendu murai count pannuvom.</li><li>[1,1,1,1]: 0+1+2+3 = 6.</li></ol>",
      code: `long countPairs(int[] arr, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    long count = 0;   // n(n-1)/2 int-a thaandalam
    for (int x : arr) {
        count += seen.getOrDefault(target - x, 0);
        seen.merge(x, 1, Integer::sum);
    }
    return count;
}`,
      time: "O(n)", space: "O(n)", companies: "Amazon, Flipkart", mustDo: true,
    },
    {
      no: 6, title: "Count distinct elements in every window", source: "GFG: Count distinct elements in every window", difficulty: "Easy", pattern: "frequency map + sliding window", scenario: "Window-oda distinct count",
      question: "<p>Size <code>k</code> ovvoru window-kum evlo distinct elements irukku nu list-a return pannanum.</p>",
      example: "Input: arr = [1,2,1,3,4,2,3], k = 4\nOutput: [3,4,4,3]",
      approach: "<ol><li>Brute: ovvoru window-kum pudhu set, O(n·k).</li><li>Optimal: window-oda frequency map vachukkunga. Right element add (+1). Window k-a thaandina left element count -1; 0 aana key-a <b>remove</b> pannanum, illana map size thappu.</li><li>Answer = <code>freq.size()</code>.</li></ol>",
      code: `List<Integer> countDistinct(int[] arr, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    List<Integer> res = new ArrayList<>();
    for (int i = 0; i < arr.length; i++) {
        freq.merge(arr[i], 1, Integer::sum);
        if (i >= k) {
            int out = arr[i - k];
            if (freq.merge(out, -1, Integer::sum) == 0) freq.remove(out);
        }
        if (i >= k - 1) res.add(freq.size());
    }
    return res;
}`,
      time: "O(n)", space: "O(k)", companies: "Amazon, Microsoft", mustDo: true,
    },
    {
      no: 7, title: "Subarray with 0 sum", source: "GFG: Subarray with 0 sum", difficulty: "Medium", pattern: "prefix sum + set", scenario: "Zero-sum subarray irukka illaya",
      question: "<p>Sum 0 aagura oru continuous subarray irundha <code>true</code>.</p>",
      example: "Input: arr = [4,2,-3,1,6]\nOutput: true   ([2,-3,1])\n\nInput: arr = [4,2,0,1,6]\nOutput: true   ([0])",
      approach: "<ol><li>Prefix sum rendu idathula same-a irundha, naduvula irukura subarray sum 0.</li><li>Set-la 0-va mudhalla podunga (start-la irundhe 0 sum aana case).</li><li>[4,2,-3,1]: prefix 4, 6, 3, 4: 4 repeat, so true.</li></ol>",
      code: `boolean findsum(int[] arr) {
    Set<Long> seen = new HashSet<>();
    seen.add(0L);
    long sum = 0;
    for (int x : arr) {
        sum += x;
        if (!seen.add(sum)) return true;   // prefix repeat aachu
    }
    return false;
}`,
      time: "O(n)", space: "O(n)", companies: "Amazon, Paytm", mustDo: true,
    },
    {
      no: 8, title: "Relative Sorting", source: "GFG: Relative Sorting", difficulty: "Medium", pattern: "frequency map (TreeMap)", scenario: "Custom order-la sort",
      question: "<p><code>a1</code>-a <code>a2</code>-la irukura order-la sort pannanum. a2-la illadha elements kadaisila ascending order-la.</p>",
      example: "Input: a1 = [2,1,2,5,7,1,9,3,6,8,8], a2 = [2,1,8,3]\nOutput: [2,2,1,1,8,8,3,5,6,7,9]",
      approach: "<ol><li>a1-oda counts TreeMap-la (sorted keys venum leftover-ku).</li><li>a2 order-la ovvoru value-um count times podunga, map-la irundhu remove.</li><li>Meedhi irukura keys TreeMap-la already sorted, adhai append pannunga.</li></ol>",
      code: `int[] relativeSort(int[] a1, int[] a2) {
    TreeMap<Integer, Integer> freq = new TreeMap<>();
    for (int x : a1) freq.merge(x, 1, Integer::sum);
    int[] res = new int[a1.length];
    int idx = 0;
    for (int x : a2) {
        Integer c = freq.remove(x);
        if (c == null) continue;
        while (c-- > 0) res[idx++] = x;
    }
    for (Map.Entry<Integer, Integer> e : freq.entrySet())   // leftover sorted order
        for (int c = 0; c < e.getValue(); c++) res[idx++] = e.getKey();
    return res;
}`,
      time: "O(n log n)", space: "O(n)", companies: "Amazon, Microsoft",
    },
    {
      no: 9, title: "Sorting Elements of an Array by Frequency", source: "GFG: Sorting Elements of an Array by Frequency", difficulty: "Medium", pattern: "frequency map + comparator", scenario: "Count vachu sort",
      question: "<p>Frequency adhigam irukura elements mudhalla. Same frequency na chinna value mudhalla. Ovvoru element-um count times print aaganum.</p>",
      example: "Input: arr = [5,5,4,6,4]\nOutput: [4,4,5,5,6]\n\nInput: arr = [9,9,9,2,5]\nOutput: [9,9,9,2,5]",
      approach: "<ol><li>Frequency map build.</li><li>Distinct keys-a sort: count descending, tie-la value ascending.</li><li>Ovvoru key-um count times output-la podunga.</li><li>Bucket sort vachu O(n)-la kooda pannalam (index = frequency).</li></ol>",
      code: `List<Integer> sortByFreq(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : arr) freq.merge(x, 1, Integer::sum);
    List<Integer> keys = new ArrayList<>(freq.keySet());
    keys.sort((p, q) -> !freq.get(p).equals(freq.get(q))
            ? freq.get(q) - freq.get(p)    // count desc
            : Integer.compare(p, q));      // tie-na value asc
    List<Integer> res = new ArrayList<>();
    for (int k : keys) for (int c = 0; c < freq.get(k); c++) res.add(k);
    return res;
}`,
      time: "O(n + d log d)", space: "O(n)", companies: "Zoho, Oracle",
    },
    {
      no: 10, title: "Largest subarray with 0 sum", source: "GFG: Largest subarray with 0 sum", difficulty: "Medium", pattern: "prefix sum + first index", scenario: "Longest zero-sum length",
      question: "<p>Sum 0 aagura longest subarray-oda length return pannanum.</p>",
      example: "Input: arr = [15,-2,2,-8,1,7,10,23]\nOutput: 5   ([-2,2,-8,1,7])",
      approach: "<ol><li>Prefix sum-oda <b>first index</b> mattum map-la. Map-la {0: -1} start-la.</li><li>Same prefix thirumba vandha, length = i - first index.</li><li>Dry run: prefix 15 (i=0), 13, 15 (i=2, len 2), 7, 8, 15 (i=5, len 5)... max 5.</li></ol>",
      code: `int maxLen(int[] arr) {
    Map<Long, Integer> first = new HashMap<>();
    first.put(0L, -1);
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        Integer j = first.get(sum);
        if (j != null) best = Math.max(best, i - j);
        else first.put(sum, i);   // first occurrence mattum
    }
    return best;
}`,
      time: "O(n)", space: "O(n)", companies: "Amazon, Microsoft", mustDo: true,
    },
    {
      no: 11, title: "Longest Subarray with Sum K", source: "GFG: Longest Subarray with Sum K", difficulty: "Medium", pattern: "prefix sum + first index", scenario: "Negatives irukkum podhu longest sum K",
      question: "<p>Sum exactly <code>k</code> aagura longest subarray length. Negatives irukkalam, adhanala sliding window work aagadhu.</p>",
      example: "Input: arr = [10,5,2,7,1,-10], k = 15\nOutput: 6\n\nInput: arr = [-5,8,-14,2,4,12], k = -5\nOutput: 5",
      approach: "<ol><li><code>sum - k</code> first index map-la irundha, length = i - adhu.</li><li>Map-la {0: -1} start-la, so starting-la irundhe varra subarray-um count aagum.</li><li>First occurrence mattum store (putIfAbsent), longest venum.</li></ol>",
      code: `int longestSubarray(int[] arr, int k) {
    Map<Long, Integer> first = new HashMap<>();
    first.put(0L, -1);
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        Integer j = first.get(sum - k);
        if (j != null) best = Math.max(best, i - j);
        first.putIfAbsent(sum, i);
    }
    return best;
}`,
      time: "O(n)", space: "O(n)", companies: "Amazon, Google", mustDo: true,
    },
    {
      no: 12, title: "Zero Sum Subarrays", source: "GFG: Zero Sum Subarrays", difficulty: "Medium", pattern: "prefix sum + count map", scenario: "Zero-sum subarrays count",
      question: "<p>Sum 0 aagura subarrays motham evlo nu count pannanum.</p>",
      example: "Input: arr = [0,0,5,5,0,0]\nOutput: 6\n\nInput: arr = [6,-1,-3,4,-2,2,4,6,-12,-7]\nOutput: 4",
      approach: "<ol><li>Oru prefix sum munnaadi c murai vandhirundha, ippo c pudhu zero-sum subarrays end aagudhu.</li><li>Count map-la {0: 1} start. Ovvoru step-la <code>ans += cnt[sum]</code>, apram cnt[sum]++.</li><li>[0,0]: prefix 0 (cnt 1 → ans 1), 0 (cnt 2 → ans 3).</li></ol>",
      code: `long findSubarray(int[] arr) {
    Map<Long, Integer> cnt = new HashMap<>();
    cnt.put(0L, 1);
    long sum = 0, ans = 0;
    for (int x : arr) {
        sum += x;
        ans += cnt.getOrDefault(sum, 0);
        cnt.merge(sum, 1, Integer::sum);
    }
    return ans;
}`,
      time: "O(n)", space: "O(n)", companies: "Microsoft",
    },
    {
      no: 13, title: "Longest subarray with sum divisible by K", source: "GFG: Longest subarray with sum divisible by K", difficulty: "Medium", pattern: "prefix mod + first index", scenario: "Remainder-a key-a use pannradhu",
      question: "<p>Sum <code>k</code>-aala divide aagura longest subarray length.</p>",
      example: "Input: arr = [2,7,6,1,4,5], k = 3\nOutput: 4   ([7,6,1,4] sum 18)",
      approach: "<ol><li>Rendu prefix sums-oda remainder same na, naduvula irukura sum k-aala divisible.</li><li>Key = <code>((sum % k) + k) % k</code>: Java-la negative mod negative-a varum, adha fix pannanum.</li><li>Remainder-oda first index map-la, {0: -1} start.</li></ol>",
      code: `int longestSubarrayDivK(int[] arr, int k) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        int r = (int) (((sum % k) + k) % k);   // negative mod fix
        Integer j = first.get(r);
        if (j != null) best = Math.max(best, i - j);
        else first.put(r, i);
    }
    return best;
}`,
      time: "O(n)", space: "O(min(n, k))", companies: "Amazon",
    },
    {
      no: 14, title: "Count Subarrays with given XOR", source: "GFG: Count Subarrays with given XOR", difficulty: "Medium", pattern: "prefix XOR + count map", scenario: "Sum illa, XOR condition",
      question: "<p>XOR <code>k</code> aagura subarrays evlo nu count pannanum.</p>",
      example: "Input: arr = [4,2,2,6,4], k = 6\nOutput: 4   ([4,2], [4,2,2,6,4], [2,2,6], [6])",
      approach: "<ol><li>Prefix XOR <code>x</code>. Munnaadi prefix <code>y</code> irundhu <code>x ^ y = k</code> na naduvula XOR k. Adhanala <code>y = x ^ k</code>.</li><li>Count map {0: 1} start, <code>ans += cnt[x ^ k]</code>, apram cnt[x]++.</li></ol>",
      code: `long subarrayXor(int[] arr, int k) {
    Map<Integer, Integer> cnt = new HashMap<>();
    cnt.put(0, 1);
    int x = 0;
    long ans = 0;
    for (int v : arr) {
        x ^= v;
        ans += cnt.getOrDefault(x ^ k, 0);
        cnt.merge(x, 1, Integer::sum);
    }
    return ans;
}`,
      time: "O(n)", space: "O(n)", companies: "Amazon, Flipkart", mustDo: true,
    },
    {
      no: 15, title: "Find All Four Sum Numbers", source: "GFG: Find All Four Sum Numbers", difficulty: "Medium", pattern: "complement lookup + dedupe set", scenario: "Unique quadruplets",
      question: "<p>Sum <code>k</code> aagura ellaa <b>unique</b> quadruplets (sorted order-la) return pannanum.</p>",
      example: "Input: arr = [0,0,2,1,1], k = 3\nOutput: [[0,0,1,2]]\n\nInput: arr = [10,2,3,4,5,7,8], k = 23\nOutput: [[2,3,8,10],[2,4,7,10],[3,5,7,8]]",
      approach: "<ol><li>Brute force 4 loops O(n⁴).</li><li>Sort pannunga. i, j fix pannittu, j-ku apram irukura part-la 2-sum-a HashSet vachu: ovvoru <code>m</code>-kum <code>need = k - a[i] - a[j] - a[m]</code> set-la irundha quadruplet kidaichchu.</li><li>Sorted-a irukaradhala quadruplet list automatic-a sorted; <code>Set&lt;List&lt;Integer&gt;&gt;</code> duplicates-a remove pannum (List immutable-a use pannrom, so key safe).</li><li>Sum long-la, overflow avoid.</li></ol>",
      code: `List<List<Integer>> fourSum(int[] arr, int k) {
    int n = arr.length;
    int[] a = arr.clone();
    Arrays.sort(a);
    Set<List<Integer>> uniq = new HashSet<>();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            Set<Long> seen = new HashSet<>();
            for (int m = j + 1; m < n; m++) {
                long need = (long) k - a[i] - a[j] - a[m];
                if (seen.contains(need))
                    uniq.add(List.of(a[i], a[j], (int) need, a[m]));   // need <= a[m] (sorted)
                seen.add((long) a[m]);
            }
        }
    }
    List<List<Integer>> res = new ArrayList<>(uniq);
    res.sort((p, q) -> {
        for (int t = 0; t < 4; t++)
            if (!p.get(t).equals(q.get(t))) return Integer.compare(p.get(t), q.get(t));
        return 0;
    });
    return res;
}`,
      time: "O(n³)", space: "O(n + answers)", companies: "Amazon, Google",
      followUp: "Sort + two pointers vachu kooda O(n³), O(1) extra space; skip-duplicates logic careful-a ezhudhanum.",
    },
    {
      no: 16, title: "Largest rectangular sub-matrix whose sum is 0", source: "GFG: Largest rectangular sub-matrix whose sum is 0", difficulty: "Hard", pattern: "2D to 1D + prefix sum map", scenario: "Matrix-la zero-sum rectangle",
      question: "<p>R × C integer matrix-la sum 0 aagura largest-area rectangle-oda area return pannanum (illana 0). GFG version andha sub-matrix-a return pannum; logic same.</p>",
      example: "Input: mat = [[9,7,16,5],[1,-6,-7,3],[1,8,7,9],[7,-2,0,10]]\nOutput: 6   (rows 1-3, cols 1-2: -6,-7,8,7,-2,0 → sum 0)",
      approach: "<ol><li>Brute force ellaa rectangles O(R²C²) + sum calc: romba slow.</li><li>Rendu columns <code>left</code>, <code>right</code> fix pannunga. Ovvoru row-oda left..right sum-a oru 1D array <code>temp</code>-la vachukkunga (right move aagumbodhu add pannikonde ponga).</li><li>Ippo problem = \"temp-la largest subarray with 0 sum\" (GFG card 10): prefix sum first-index map. Height × width = area.</li><li>Max area update pannunga.</li></ol>",
      code: `int zeroSumSubmat(int[][] mat) {
    int r = mat.length;
    if (r == 0) return 0;
    int c = mat[0].length, best = 0;
    for (int left = 0; left < c; left++) {
        long[] temp = new long[r];
        for (int right = left; right < c; right++) {
            for (int i = 0; i < r; i++) temp[i] += mat[i][right];
            Map<Long, Integer> first = new HashMap<>();
            first.put(0L, -1);
            long sum = 0;
            for (int i = 0; i < r; i++) {
                sum += temp[i];
                Integer j = first.get(sum);
                if (j != null) best = Math.max(best, (i - j) * (right - left + 1));
                else first.put(sum, i);
            }
        }
    }
    return best;
}`,
      time: "O(C² · R)", space: "O(R)", companies: "Amazon",
      followUp: "Rows adhigam, columns kammi na columns-a outer pair-a vachudhu best (inga panna maadhiri). Illana transpose pannunga.",
    },
  ],
});
