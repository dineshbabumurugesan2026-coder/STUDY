/* Trie (Prefix Tree): interview questions + GFG problem cards. Tanglish text, Java code. */
DSAKit.interview({
  intro: "<p>Trie questions-la interviewer code mattum paakka maataanga: <b>yen HashSet podhaadhu</b>, <b>node-la enna store pannanum</b>, <b>memory evlo aagum</b> nu kekpaanga. Ovvoru question-kum mudhalla neengale answer sollunga, apram open panni check pannunga. Kadaisila GFG classic problems irukku, ellaam Java-la.</p>",
  questions: [
    { q: "Trie-na enna? Oru line-la explain pannunga.", a: "<p>Trie oru tree, ovvoru edge-um oru character, root-la irundhu oru path = oru prefix. Common prefix irukura words ellaam same path share pannum. Dictionary-la 'ca' page-ku pona 'cat', 'car', 'cap' ellaam pakkathula irukkura maadhiri dhaan.</p><pre class=\"kit-code\"><code>class TrieNode {\n    TrieNode[] ch = new TrieNode[26]; // 'a'..'z'\n    boolean end;                       // inga oru word mudiyudha?\n}</code></pre>", level: "Easy" },
    { q: "Insert, search, startsWith time complexity enna? n words irundhaalum yen O(L)?", a: "<p>Ovvoru operation-um word-oda length L-ku mattum dhaan nadakkum: ovvoru character-ku oru child jump, O(1). Dictionary-la 10 lakh words irundhaalum 'apple' search panna 5 step dhaan. Adhanala time O(L), n-a depend pannadhu. Build panna mothama O(sum of lengths).</p>", level: "Easy" },
    { q: "End-of-word flag illama enna bug varum?", a: "<p>\"apple\" mattum insert panni <code>search(\"app\")</code> pannina, a-p-p path irukku, adhanala flag illana true return aagum, adhu thappu. Path irukkuradhu = prefix irukku; <code>end == true</code> = full word irukku. startsWith-ku flag check venaam, search-ku kandippa venum.</p><pre class=\"kit-code\"><code>boolean search(String w) {\n    TrieNode node = walk(w);\n    return node != null &amp;&amp; node.end; // end check marakkadheenga\n}</code></pre>", level: "Easy", askedBy: "Amazon" },
    { q: "Children-ku array[26] use pannanuma, HashMap use pannanuma?", a: "<p><b>array[26]</b>: lookup super fast, cache friendly, aana ovvoru node-um 26 references (~100+ bytes) eduthukkum, mostly null. <b>HashMap&lt;Character, TrieNode&gt;</b>: irukura children-ku mattum memory, Unicode / big alphabet-ku correct choice, aana hashing overhead konjam slow. Lowercase only-na array; alphabet periya / sparse-na HashMap. Interview-la idha trade-off-a sollunga.</p>", level: "Medium", askedBy: "Google" },
    { q: "Trie vs HashSet: rendum O(L) lookup dhaane, yen Trie?", a: "<p>Exact word lookup mattum-na HashSet podhum, simpler. Aana <b>prefix questions</b>-ku (\"'pro' la start aagura ellaa words\", \"evlo words indha prefix-la\", autocomplete, longest common prefix) HashSet-la ellaa words-um scan pannanum, O(n·L). Trie-la prefix node-ku O(L)-la poyi, andha subtree mattum paakalam. Sorted order-la words kooda free-a kidaikkum (child 0..25 order-la DFS).</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Trie vs sorted array + binary search: prefix search-ku edhu better?", a: "<p>Sorted array-la prefix range-a binary search panni kandupidikkalam: O(L·log n). Memory kammi, static dictionary-ku nalla option. Aana insert O(n) (shift pannanum). Trie-la insert/search rendum O(L), dynamic data-ku better, aana memory adhigam. Read-heavy static list-na sorted array; frequent insert + prefix query-na Trie.</p>", level: "Medium" },
    { q: "Trie space complexity enna? Worst case eppo varum?", a: "<p>Worst case O(N·L·26) array version-la: N words, length L, edhuvum prefix share pannala (e.g., ovvoru word-um vera first letter). Best case ellaa words-um long common prefix share pannum, nodes romba kammi. Nodes count = distinct prefixes count. HashMap children use pannina O(total characters).</p>", level: "Medium" },
    { q: "Prefix-la evlo words start aagudhu nu O(L)-la eppadi sollalaam?", a: "<p>Ovvoru node-la <code>prefixCount</code> vechukkonga. Insert pannum podhu path-la ovvoru node-layum <code>prefixCount++</code>. Query-la prefix node-ku poyi adha return pannunga. DFS panni count panna O(subtree), idhu O(L).</p><pre class=\"kit-code\"><code>void insert(String w) {\n    TrieNode cur = root;\n    for (char c : w.toCharArray()) {\n        int i = c - 'a';\n        if (cur.ch[i] == null) cur.ch[i] = new TrieNode();\n        cur = cur.ch[i];\n        cur.prefixCount++;   // indha prefix-la innoru word\n    }\n    cur.endCount++;          // duplicates-um count aagum\n}</code></pre>", level: "Medium", askedBy: "Amazon" },
    { q: "Trie-la oru word-a delete eppadi pannuvinga?", a: "<p>Rendu case: (1) word vera word-oda prefix (\"app\" delete, \"apple\" irukku) -&gt; <code>end = false</code> mattum pannunga, node-a thodaadheenga. (2) Word-oda tail nodes vera yaarum use pannala -&gt; recursion-la bottom-up varum podhu, <code>end == false</code> and children illa-na andha node-a null aakkunga. Count version-la <code>prefixCount--</code> panni 0 aana child-a cut pannalam, simple.</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Same word rendu murai insert pannina enna aagum? Delete pannina?", a: "<p>Boolean flag version-la rendaavadhu insert edhuvum maathadhu, set maadhiri. Delete oru murai pannina word poyidum. Frequency venum-na <code>endCount</code> int vechukkonga: insert-la ++, delete-la --, <code>endCount &gt; 0</code> na word irukku. Idhu interviewer follow-up-a kekka chance adhigam.</p>", level: "Medium" },
    { q: "Wildcard '.' search (any one character) eppadi handle pannuvinga?", a: "<p>Normal character-na adhoda child-ku mattum pogalam. '.' vandha <b>ellaa non-null children-kum</b> DFS pannanum, edhaavadhu oru path true-na true. Worst case \"....\" maadhiri pattern-ku O(26^L) aagalam, aana practical-a nodes kammi.</p><pre class=\"kit-code\"><code>boolean dfs(TrieNode node, String p, int i) {\n    if (node == null) return false;\n    if (i == p.length()) return node.end;\n    char c = p.charAt(i);\n    if (c != '.') return dfs(node.ch[c - 'a'], p, i + 1);\n    for (TrieNode nx : node.ch)\n        if (dfs(nx, p, i + 1)) return true;  // ellaa branch-um try\n    return false;\n}</code></pre>", level: "Medium", askedBy: "Facebook" },
    { q: "Autocomplete (top 3 suggestions) design pannunga. Search box-la type pannum podhu.", a: "<p>Basic: prefix node-ku poyi DFS panni lexicographic order-la mudhal 3 words. Fast-a venum-na ovvoru node-layum <b>top-k list</b> precompute panni store pannunga (insert-la update), query O(L). Popularity-based-na node-la (word, frequency) heap / sorted list. Scale-la: trie-a shard pannuvom (first letter / prefix wise), hot prefixes cache, offline-a rebuild. Ithu Google / Amazon design round-la common.</p>", level: "Hard", askedBy: "Google, Amazon" },
    { q: "Maximum XOR of two numbers-ku yen bitwise trie? Greedy yen correct?", a: "<p>Numbers-a 31 bits MSB-la irundhu binary trie-la insert pannrom. Query-la ovvoru bit-layum <b>opposite bit</b> child irundha adhukku pogrom, adhu andha bit-a 1 aakkum. High bit 1 aana adhu keezh irukura ellaa bits sum-a vida periyadhu (2^b &gt; 2^b - 1), adhanala greedy safe. Time O(n·32), brute force O(n²).</p><pre class=\"kit-code\"><code>int query(Node root, int x) {\n    Node cur = root; int res = 0;\n    for (int b = 30; b &gt;= 0; b--) {\n        int bit = (x &gt;&gt; b) &amp; 1;\n        if (cur.ch[1 - bit] != null) { res |= 1 &lt;&lt; b; cur = cur.ch[1 - bit]; }\n        else cur = cur.ch[bit];\n    }\n    return res;\n}</code></pre>", level: "Hard", askedBy: "Google" },
    { q: "Bitwise trie-la numbers negative-a irundha?", a: "<p>Java int-la negative-oda sign bit 31 = 1. Bit 31-la irundhu start pannina sign bit kooda compare aagum, aana unsigned maadhiri treat aagum, so \"maximum\" signed answer thappa varalam. Simple fix: ellaa numbers-kum <code>x ^ Integer.MIN_VALUE</code> (sign bit flip) panni offset pannunga, illa <code>long</code> use pannunga. Interview-la constraints-la non-negative-a nu mudhalla kekkunga.</p>", level: "Hard" },
    { q: "Word Search II-la yen ovvoru word-kum separate DFS pannakoodadhu?", a: "<p>k words-kum thaniya board DFS pannina O(k · m·n · 4^L). Trie-la ellaa words-aiyum podunga, oru DFS-la board-a walk pannum podhe trie-layum walk pannunga. Current path trie-la illana udane prune. Ovvoru cell-la irundhu oru DFS mattum, ellaa words-um oru shot-la. Found aana word-a node-la irundhu remove pannunga (duplicate avoid + innum prune).</p>", level: "Hard", askedBy: "Amazon, Microsoft" },
    { q: "Dry run: \"car\", \"cat\", \"cart\" insert pannina evlo nodes create aagum (root thavira)?", a: "<p>\"car\": c, a, r -&gt; 3 nodes. \"cat\": c, a already irukku, t new -&gt; 1 node (total 4). \"cart\": c-a-r irukku, t (r-oda child) new -&gt; 1 node (total 5). Answer <b>5</b>. end flag: r, t (cat), t (cart) mooonu nodes-la true. Nodes count = distinct non-empty prefixes count.</p>", level: "Easy" },
    { q: "Output predict pannunga: insert(\"apple\"); search(\"app\"); startsWith(\"app\"); insert(\"app\"); search(\"app\");", a: "<p><code>false</code> (path irukku, aana p-la end flag illa), <code>true</code> (prefix path irukku), apram \"app\" insert pannina p node-la end = true, adhanala <code>true</code>. Indha sequence LeetCode-la direct-a varum.</p>", level: "Easy" },
    { q: "Trie code-la common bugs enna enna?", a: "<ul><li><code>c - 'a'</code> pannama <code>c</code> direct index (ArrayIndexOutOfBounds).</li><li>Uppercase / digits vandha 26 size podhaadhu: input range mudhalla kelunga.</li><li>Search-la end flag check marandhudradhu.</li><li>Walk pannum podhu null child check pannama NullPointerException.</li><li>Root node-la end = true vechu empty string-a word-a count pannradhu.</li><li>DFS collect-la StringBuilder-la backtrack (deleteCharAt) marakkuradhu.</li></ul>", level: "Easy" },
    { q: "Empty string insert / search pannina enna aagum?", a: "<p>Loop run aagadhu, <code>cur = root</code>. Insert pannina <code>root.end = true</code>. Apram <code>search(\"\")</code> true. Idhu design decision: interviewer-kitta \"empty string valid word-a?\" nu kelunga. Count-based questions-la (distinct substrings) empty string count aagudha nu kooda check pannunga.</p>", level: "Easy" },
    { q: "Longest common prefix-ku Trie use pannalaama? Vertical scanning vida better-a?", a: "<p>Ellaa words-um insert panni root-la irundhu walk pannunga: node-ku <b>exactly oru child</b> irundhu adhu word end illana continue. Single query-ku vertical scanning (column by column) simpler, O(S) time O(1) space. Same set-ku <b>many</b> LCP queries / new words add aagum-na Trie worth. Interview-la rendaiyum sollunga.</p>", level: "Medium" },
    { q: "Suffix trie-na enna? Edhukku use aagum?", a: "<p>String-oda ellaa suffixes-aiyum trie-la insert pannina, ovvoru substring-um oru root path. Use: distinct substrings count (nodes count), substring search O(m). Aana space O(n²), periya string-ku suffix array / suffix automaton dhaan practical. Interview-la \"O(n²) nodes, adhanala n chinnadha irundha mattum\" nu sollunga.</p>", level: "Hard" },
    { q: "Compressed trie (radix tree) enna? Eppo use pannuvaanga?", a: "<p>Oru child mattum irukura chain nodes-a oru edge-la merge pannuvom, edge-la full string label. \"inter\", \"internet\" -&gt; root-&gt;\"inter\"-&gt;\"net\". Nodes count kammi, memory save. Real world: IP routing tables, Linux kernel radix tree, HTTP routers. Interview-la code ezhudha solla maataanga, concept mattum.</p>", level: "Hard" },
    { q: "Trie eppo use pannakoodadhu?", a: "<p>(1) Exact lookup mattum venum, prefix illa -&gt; HashSet. (2) Memory tight, words romba, prefix share kammi (random strings / UUIDs) -&gt; trie nodes explode aagum. (3) Range / sorted queries on numbers -&gt; TreeMap. Trie-oda power prefix sharing dhaan; adhu illana cost mattum dhaan.</p>", level: "Medium" },
    { q: "Concurrent trie (multi-threaded autocomplete service) eppadi safe-a vechuppeenga?", a: "<p>Read-heavy-na <b>copy-on-write</b>: background-la pudhu trie build panni, oru volatile reference swap. Readers lock illama read pannalam. Frequent writes-na node-level locks illa <code>ConcurrentHashMap</code> children. Simple answer: <code>ReadWriteLock</code> whole trie mela. Design round-la idhu follow-up.</p>", level: "Hard", askedBy: "Atlassian" },
    { q: "Interview-la Trie solution-a 30 seconds-la eppadi explain pannuvinga?", a: "<p>\"Ellaa words-um prefix share pannradhaala oru prefix tree build pannren. Ovvoru node-la 26 children array and end flag. Insert, search, startsWith ellaam word length L-ku O(L), dictionary size-a depend pannadhu. Space worst case O(total chars × 26). Prefix count venum-na node-la counter vechukkuren.\" Apram oru chinna example dry run kaattunga.</p>", level: "Easy" },
  ],
  gfg: [
    {
      no: 1, title: "Prefix match with other strings", source: "GFG: Prefix match with other strings", difficulty: "Easy", pattern: "prefix count", scenario: "Prefix-la evlo words start aagudhu",
      question: "<p>Strings array <code>arr</code>, oru number <code>k</code>, oru string <code>str</code> kudupaanga. <code>str</code>-oda mudhal k characters-um same-a irukura evlo strings arr-la irukku nu sollanum. Lowercase mattum.</p>",
      example: "Input: arr = [\"abba\",\"abbb\",\"abbc\",\"abbd\",\"abaa\",\"abca\"], k = 3, str = \"abbg\"\nOutput: 4\nWhy: \"abb\" prefix-la abba, abbb, abbc, abbd",
      approach: "<ol><li>Brute force: ovvoru string-um k chars compare, O(n·k). Single query-ku idhuve podhum.</li><li>Trie way: ovvoru string-oda mudhal k chars mattum insert pannrom, path-la ovvoru node-la <code>cnt++</code>.</li><li>k-a vida chinna string skip, avanga match aaga mudiyadhu.</li><li>Query: str-oda k chars walk pannrom; null vandha 0, illana last node-oda <code>cnt</code> dhaan answer.</li><li>Many queries vandha trie build oru murai, ovvoru query O(k) dhaan.</li></ol>",
      code: `static class TNode { TNode[] ch = new TNode[26]; int cnt; }
int klengthpref(String[] arr, int n, int k, String str) {
    if (str.length() < k) return 0;
    TNode root = new TNode();
    for (String w : arr) {
        if (w.length() < k) continue;          // chinna string match aagadhu
        TNode cur = root;
        for (int i = 0; i < k; i++) {
            int c = w.charAt(i) - 'a';
            if (cur.ch[c] == null) cur.ch[c] = new TNode();
            cur = cur.ch[c];
            cur.cnt++;                          // indha prefix-la innoru word
        }
    }
    TNode cur = root;
    for (int i = 0; i < k; i++) {
        cur = cur.ch[str.charAt(i) - 'a'];
        if (cur == null) return 0;              // path illa, yaarum match illa
    }
    return cur.cnt;
}`,
      time: "O(n·k)", space: "O(n·k·26)",
    },
    {
      no: 2, title: "Longest Common Prefix in an Array", source: "GFG: Longest Common Prefix in an Array", difficulty: "Easy", pattern: "single-child walk", scenario: "Ellaa words-um share pannra prefix",
      question: "<p>Strings array kudupaanga. Ellaa strings-kum common-a irukura longest prefix return pannanum. Common prefix illana \"-1\" (GFG style).</p>",
      example: "Input: arr = [\"geeksforgeeks\",\"geeks\",\"geek\",\"geezer\"]\nOutput: \"gee\"",
      approach: "<ol><li>Ellaa words-um trie-la insert, ovvoru node-la evlo children (<code>kids</code>) nu count pannrom.</li><li>Root-la irundhu walk: node-ku <b>exactly oru child</b> and adhu word end illana, andha char common, append panni keezh pogrom.</li><li>Rendu children vandha words pirinjiduchu; end flag vandha oru word mudinjiduchu. Rendulayum stop.</li><li>Empty string irundha answer udane empty.</li></ol>",
      code: `static class LNode { LNode[] ch = new LNode[26]; int kids; boolean end; }
String longestCommonPrefix(String[] arr) {
    if (arr.length == 0) return "-1";
    LNode root = new LNode();
    for (String w : arr) {
        if (w.isEmpty()) return "-1";
        LNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) { cur.ch[i] = new LNode(); cur.kids++; }
            cur = cur.ch[i];
        }
        cur.end = true;
    }
    StringBuilder sb = new StringBuilder();
    LNode cur = root;
    while (cur.kids == 1 && !cur.end) {         // oru vazhi mattum irukka varaikkum
        for (int i = 0; i < 26; i++) {
            if (cur.ch[i] != null) { sb.append((char) ('a' + i)); cur = cur.ch[i]; break; }
        }
    }
    return sb.length() == 0 ? "-1" : sb.toString();
}`,
      time: "O(total chars)", space: "O(total chars·26)",
      followUp: "Oru query mattum-na vertical scanning O(1) extra space-la pannalam; trie many queries-ku.",
    },
    {
      no: 3, title: "Unique rows in boolean matrix", source: "GFG: Unique rows in boolean matrix", difficulty: "Easy", pattern: "binary trie", scenario: "Bits sequence-a trie-la store",
      question: "<p>0/1 matrix (r rows, c columns) kudupaanga. Unique rows-a mattum, mudhal thadava vandha order-la return pannanum.</p>",
      example: "Input: [[1,1,0,1],[1,0,0,1],[1,1,0,1]]\nOutput: [[1,1,0,1],[1,0,0,1]]",
      approach: "<ol><li>Brute force: ovvoru row-um munnadi irukura ellaa rows-oda compare, O(r²·c).</li><li>Ovvoru row-um oru 'word', alphabet {0,1}. Binary trie-la insert pannrom, depth = c.</li><li>Last node-la <code>end</code> already true-na duplicate, skip. Illana end = true panni result-la add.</li><li>HashSet&lt;String&gt; kooda O(r·c), aana trie string build illama nadakkum.</li></ol>",
      code: `static class BNode { BNode[] ch = new BNode[2]; boolean end; }
List<List<Integer>> uniqueRow(int[][] a, int r, int c) {
    BNode root = new BNode();
    List<List<Integer>> res = new ArrayList<>();
    for (int i = 0; i < r; i++) {
        BNode cur = root;
        for (int j = 0; j < c; j++) {
            int b = a[i][j];
            if (cur.ch[b] == null) cur.ch[b] = new BNode();
            cur = cur.ch[b];
        }
        if (!cur.end) {                         // mudhal thadava indha row
            cur.end = true;
            List<Integer> row = new ArrayList<>();
            for (int j = 0; j < c; j++) row.add(a[i][j]);
            res.add(row);
        }
    }
    return res;
}`,
      time: "O(r·c)", space: "O(r·c)",
    },
    {
      no: 4, title: "Trie Delete", source: "GFG: Trie | (Delete)", difficulty: "Medium", pattern: "recursive delete", scenario: "Word-a remove panni unused nodes cut pannradhu",
      question: "<p>Trie-la irundhu oru key-a delete pannanum. Vera words-oda prefix-a irukura nodes-a thodakoodadhu; yaarum use pannadha nodes mattum remove aaganum. Key irundhu delete aanaa true return.</p>",
      example: "Insert: \"the\", \"there\", \"a\"\ndelete(\"the\") -> true, search(\"the\") = false, search(\"there\") = true\ndelete(\"there\") -> e, r, e, h, t nodes ellaam remove",
      approach: "<ol><li>Recursion depth d-la key-oda d-th char child-ku pogrom.</li><li>d == key length aana, <code>end</code> true-na adha false aakkrom (found = true).</li><li>Thirumbi varum podhu (bottom-up): node end illa, children-um illa-na adhu useless, null return panni parent link-a cut pannrom.</li><li>\"the\" delete-la e node-ku \"there\" child (r) irukku, adhanala end flag mattum maarum.</li></ol>",
      code: `static class DNode { DNode[] ch = new DNode[26]; boolean end; }
boolean found;
void insert(DNode root, String w) {
    DNode cur = root;
    for (char c : w.toCharArray()) {
        int i = c - 'a';
        if (cur.ch[i] == null) cur.ch[i] = new DNode();
        cur = cur.ch[i];
    }
    cur.end = true;
}
boolean deleteKey(DNode root, String key) {
    found = false;
    remove(root, key, 0);
    return found;
}
DNode remove(DNode node, String key, int d) {
    if (node == null) return null;              // key trie-la illa
    if (d == key.length()) {
        if (node.end) { node.end = false; found = true; }
    } else {
        int i = key.charAt(d) - 'a';
        node.ch[i] = remove(node.ch[i], key, d + 1);
    }
    if (d > 0 && !node.end && isEmpty(node)) return null; // useless node, cut
    return node;
}
boolean isEmpty(DNode node) {
    for (DNode x : node.ch) if (x != null) return false;
    return true;
}`,
      time: "O(L·26)", space: "O(L) recursion",
      followUp: "prefixCount vechirundha recursion illama iterative-a count-- panni 0 aana child-a cut pannalam.",
    },
    {
      no: 5, title: "Count of distinct substrings", source: "GFG: Count of distinct substrings", difficulty: "Medium", pattern: "suffix trie", scenario: "Ellaa substrings-um oru trie path",
      question: "<p>String <code>s</code> (lowercase) kudupaanga. Distinct substrings evlo nu sollanum, empty string-um count pannanum.</p>",
      example: "Input: s = \"ab\"\nOutput: 4\nWhy: \"\", \"a\", \"b\", \"ab\"",
      approach: "<ol><li>Brute force: ellaa O(n²) substrings-um HashSet-la, string build O(n), mothama O(n³) time, O(n³) memory.</li><li>Observation: ovvoru substring = edhaavadhu oru suffix-oda prefix.</li><li>Ovvoru index i-la irundhu suffix-a trie-la insert pannrom. Pudhu node create aana adhu oru pudhu distinct substring, <code>count++</code>.</li><li>Answer = nodes count + 1 (empty string).</li><li>\"aaa\": suffixes aaa, aa, a. Mudhal insert 3 nodes, apram ellaam already irukku. 3 + 1 = 4.</li></ol>",
      code: `static class SNode { SNode[] ch = new SNode[26]; }
int countDistinctSubstring(String s) {
    SNode root = new SNode();
    int count = 0;
    for (int i = 0; i < s.length(); i++) {      // ovvoru suffix start
        SNode cur = root;
        for (int j = i; j < s.length(); j++) {
            int c = s.charAt(j) - 'a';
            if (cur.ch[c] == null) { cur.ch[c] = new SNode(); count++; } // pudhu substring
            cur = cur.ch[c];
        }
    }
    return count + 1;                           // empty string-um serthu
}`,
      time: "O(n²)", space: "O(n²·26)",
      followUp: "n = 10^5 maadhiri periya input-ku suffix array + LCP (n(n+1)/2 - sum LCP) or suffix automaton.",
    },
    {
      no: 6, title: "Shortest Unique prefix for every word", source: "GFG: Shortest Unique prefix for every word", difficulty: "Medium", pattern: "prefix count", scenario: "Prefix count 1 aagura point",
      question: "<p>Words array kudupaanga (edhuvum vera word-oda prefix illa). Ovvoru word-kum, adha mattum unique-a identify pannra shortest prefix return pannanum.</p>",
      example: "Input: arr = [\"zebra\",\"dog\",\"duck\",\"dove\"]\nOutput: [\"z\",\"dog\",\"du\",\"dov\"]",
      approach: "<ol><li>Ellaa words-um insert, path-la ovvoru node-la <code>cnt++</code> (indha prefix evlo words share pannudhu).</li><li>Ovvoru word-kum root-la irundhu walk, char append pannrom; node <code>cnt == 1</code> aana andha prefix indha word-ku mattum, stop.</li><li>dog / dove: d cnt 3, do cnt 2, dog cnt 1 -&gt; \"dog\".</li></ol>",
      code: `static class PNode { PNode[] ch = new PNode[26]; int cnt; }
String[] findPrefixes(String[] arr, int n) {
    PNode root = new PNode();
    for (String w : arr) {
        PNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) cur.ch[i] = new PNode();
            cur = cur.ch[i];
            cur.cnt++;
        }
    }
    String[] res = new String[n];
    for (int k = 0; k < n; k++) {
        StringBuilder sb = new StringBuilder();
        PNode cur = root;
        for (char c : arr[k].toCharArray()) {
            sb.append(c);
            cur = cur.ch[c - 'a'];
            if (cur.cnt == 1) break;            // ini indha word mattum
        }
        res[k] = sb.toString();
    }
    return res;
}`,
      time: "O(total chars)", space: "O(total chars·26)",
    },
    {
      no: 7, title: "Most frequent word in an array of strings", source: "GFG: Most frequent word in an array of strings", difficulty: "Medium", pattern: "end count", scenario: "Word frequency trie node-la",
      question: "<p>Words array kudupaanga. Adhigama vara word return pannanum. Tie aana, <b>first occurrence kadaisila</b> irukura word-a return pannanum.</p>",
      example: "Input: [\"geeks\",\"for\",\"geeks\",\"a\",\"portal\",\"to\",\"learn\",\"can\",\"be\",\"computer\",\"science\",\"zoom\",\"yup\",\"fire\",\"in\",\"be\",\"data\",\"geeks\"]\nOutput: \"geeks\" (3 times)",
      approach: "<ol><li>HashMap&lt;String,Integer&gt; kooda work aagum; trie version-la end node-la <code>cnt</code> and <code>first</code> index store pannrom.</li><li>Insert pannum podhu end node-la cnt++, first == -1 na first = i.</li><li>Ovvoru word-oda end node-a <code>ends[i]</code>-la vechu, kadaisila max cnt, tie-na periya first edukkrom.</li></ol>",
      code: `static class FNode { FNode[] ch = new FNode[26]; int cnt; int first = -1; }
String mostFrequentWord(String[] arr, int n) {
    FNode root = new FNode();
    FNode[] ends = new FNode[n];
    for (int i = 0; i < n; i++) {
        FNode cur = root;
        for (char c : arr[i].toCharArray()) {
            int k = c - 'a';
            if (cur.ch[k] == null) cur.ch[k] = new FNode();
            cur = cur.ch[k];
        }
        cur.cnt++;
        if (cur.first == -1) cur.first = i;     // mudhal thadava vandha index
        ends[i] = cur;
    }
    String ans = "";
    int bestCnt = 0, bestFirst = -1;
    for (int i = 0; i < n; i++) {
        FNode e = ends[i];
        if (e.cnt > bestCnt || (e.cnt == bestCnt && e.first > bestFirst)) {
            bestCnt = e.cnt; bestFirst = e.first; ans = arr[i];
        }
    }
    return ans;
}`,
      time: "O(total chars)", space: "O(total chars·26)",
    },
    {
      no: 8, title: "Longest Valid Word with All Prefixes", source: "GFG: Longest Valid Word with All Prefixes", difficulty: "Medium", pattern: "DFS through end nodes", scenario: "Ovvoru prefix-um word-a irukkanum",
      question: "<p>Words array kudupaanga. Oru word-oda <b>ellaa prefixes-um</b> array-la irukkanum. Appadi irukura longest word return pannanum; tie-na lexicographically smallest; illana \"\".</p>",
      example: "Input: [\"p\",\"pr\",\"pro\",\"probl\",\"problem\",\"pros\",\"process\",\"processor\"]\nOutput: \"pros\"\nWhy: p, pr, pro, pros ellaam irukku; \"problem\"-ku \"prob\" illa",
      approach: "<ol><li>Ellaa words-um insert, end node-la <code>word</code> store pannrom.</li><li>Root-la irundhu DFS, aana <b>word end aana child-ku mattum</b> pogrom: appo path-la ovvoru prefix-um valid word.</li><li>Children-a 'a'..'z' order-la visit pannradhaala, strictly periya length vandha mattum update pannina tie-la smallest automatic-a stay aagum.</li></ol>",
      code: `static class VNode { VNode[] ch = new VNode[26]; String word; }
String best;
String longestValidWord(String[] words) {
    VNode root = new VNode();
    for (String w : words) {
        VNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) cur.ch[i] = new VNode();
            cur = cur.ch[i];
        }
        cur.word = w;
    }
    best = "";
    dfs(root);
    return best;
}
void dfs(VNode node) {
    for (int i = 0; i < 26; i++) {
        VNode nx = node.ch[i];
        if (nx != null && nx.word != null) {    // valid word node-ku mattum
            if (nx.word.length() > best.length()) best = nx.word;
            dfs(nx);
        }
    }
}`,
      time: "O(total chars)", space: "O(total chars·26)",
    },
    {
      no: 9, title: "Word Break (Trie)", source: "GFG: Word Break (Trie)", difficulty: "Medium", pattern: "trie + DP", scenario: "Dictionary words-a join panni string build",
      question: "<p>String <code>A</code> and dictionary <code>B</code> kudupaanga. A-va dictionary words-a (repeat allowed) vechu split panna mudiyuma? 1 / 0 return.</p>",
      example: "Input: A = \"ilike\", B = [\"i\",\"like\",\"sam\",\"sung\",\"samsung\"]\nOutput: 1   (\"i\" + \"like\")",
      approach: "<ol><li>Normal DP: <code>dp[i]</code> = A[i..] split aagumaa. Ovvoru j-kum substring(i, j) HashSet-la check, substring build O(n) -&gt; O(n³).</li><li>Trie trick: i-la irundhu trie-la char by char walk; null aana udane break (indha prefix-la word-e illa).</li><li>Walk-la end node vandhu <code>dp[j + 1]</code> true-na <code>dp[i] = true</code>.</li><li>Right-la irundhu left fill pannrom, answer <code>dp[0]</code>.</li></ol>",
      code: `static class WNode { WNode[] ch = new WNode[26]; boolean end; }
int wordBreak(String A, String[] B) {
    WNode root = new WNode();
    for (String w : B) {
        WNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) cur.ch[i] = new WNode();
            cur = cur.ch[i];
        }
        cur.end = true;
    }
    int n = A.length();
    boolean[] dp = new boolean[n + 1];
    dp[n] = true;                               // empty suffix always ok
    for (int i = n - 1; i >= 0; i--) {
        WNode cur = root;
        for (int j = i; j < n; j++) {
            cur = cur.ch[A.charAt(j) - 'a'];
            if (cur == null) break;             // prefix-e illa, stop
            if (cur.end && dp[j + 1]) { dp[i] = true; break; }
        }
    }
    return dp[0] ? 1 : 0;
}`,
      time: "O(n² + total dict chars)", space: "O(n + dict chars·26)",
      followUp: "Ellaa possible sentences-um venum-na (Word Break II) same trie walk + backtracking.",
    },
    {
      no: 10, title: "Auto-complete feature using Trie", source: "GFG: Auto-complete feature using Trie", difficulty: "Medium", pattern: "prefix node + DFS collect", scenario: "Prefix kuduthaa ellaa suggestions-um",
      question: "<p>Dictionary words and oru prefix kudupaanga. Andha prefix-la start aagura ellaa words-um lexicographic order-la return pannanum.</p>",
      example: "Input: dict = [\"hello\",\"dog\",\"hell\",\"cat\",\"a\",\"hel\",\"help\",\"helps\",\"helping\"], prefix = \"hel\"\nOutput: [\"hel\",\"hell\",\"hello\",\"help\",\"helping\",\"helps\"]",
      approach: "<ol><li>Insert ellaam. Prefix-oda last node-ku O(L)-la pogrom; null-na empty list.</li><li>Andha node-la irundhu DFS: node.end-na current string add, apram child 0..25 order-la pogrom, adhanala output sorted-a varum.</li><li>StringBuilder-la append panni, return aagum podhu <code>deleteCharAt</code> (backtrack).</li></ol>",
      code: `static class ANode { ANode[] ch = new ANode[26]; boolean end; }
List<String> autoComplete(String[] dict, String prefix) {
    ANode root = new ANode();
    for (String w : dict) {
        ANode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) cur.ch[i] = new ANode();
            cur = cur.ch[i];
        }
        cur.end = true;
    }
    List<String> res = new ArrayList<>();
    ANode cur = root;
    for (char c : prefix.toCharArray()) {
        cur = cur.ch[c - 'a'];
        if (cur == null) return res;            // prefix-la edhuvum illa
    }
    collect(cur, new StringBuilder(prefix), res);
    return res;
}
void collect(ANode node, StringBuilder sb, List<String> res) {
    if (node.end) res.add(sb.toString());
    for (int i = 0; i < 26; i++) {
        if (node.ch[i] == null) continue;
        sb.append((char) ('a' + i));
        collect(node.ch[i], sb, res);
        sb.deleteCharAt(sb.length() - 1);       // backtrack
    }
}`,
      time: "O(L + size of subtree)", space: "O(total chars·26)",
      followUp: "Top 3 mattum venum-na res.size() == 3 aana DFS stop, illa node-la top-3 precompute.",
    },
    {
      no: 11, title: "CamelCase Pattern Matching", source: "GFG: CamelCase Pattern Matching", difficulty: "Medium", pattern: "trie on uppercase letters", scenario: "Word-oda oru part mattum key-a",
      question: "<p>CamelCase words dictionary and uppercase pattern kudupaanga. Word-oda uppercase letters sequence pattern-la start aagudhaa? Match aagura ellaa words-um sorted order-la return.</p>",
      example: "Input: dict = [\"WelcomeToGeeksForGeeks\",\"WelcomeToTheGeeks\",\"WelcomeToTheGeeksForGeeks\",\"WelcomeToGeeks\"], pattern = \"WTG\"\nOutput: [\"WelcomeToGeeks\",\"WelcomeToGeeksForGeeks\"]",
      approach: "<ol><li>Ovvoru word-um uppercase letters mattum vechu trie-la insert (lowercase skip). End node-la word list-la add.</li><li>Pattern-oda node-ku walk; null-na match illa.</li><li>Andha node-oda subtree-la irukura ellaa words-um match (pattern prefix-a irundha podhum).</li><li>Collect panni sort pannrom.</li></ol>",
      code: `static class CNode { CNode[] ch = new CNode[26]; List<String> words = new ArrayList<>(); }
List<String> camelMatch(String[] dict, String pattern) {
    CNode root = new CNode();
    for (String w : dict) {
        CNode cur = root;
        for (char c : w.toCharArray()) {
            if (!Character.isUpperCase(c)) continue;   // capital mattum key
            int i = c - 'A';
            if (cur.ch[i] == null) cur.ch[i] = new CNode();
            cur = cur.ch[i];
        }
        cur.words.add(w);
    }
    List<String> res = new ArrayList<>();
    CNode cur = root;
    for (char c : pattern.toCharArray()) {
        cur = cur.ch[c - 'A'];
        if (cur == null) return res;
    }
    gather(cur, res);
    Collections.sort(res);
    return res;
}
void gather(CNode node, List<String> res) {
    res.addAll(node.words);
    for (CNode nx : node.ch) if (nx != null) gather(nx, res);
}`,
      time: "O(total chars + k log k)", space: "O(total chars)",
    },
    {
      no: 12, title: "Minimum XOR value pair", source: "GFG: Minimum XOR value pair", difficulty: "Medium", pattern: "bitwise trie (same bit greedy)", scenario: "XOR minimum: same bits-a match pannu",
      question: "<p>Non-negative integers array. Ellaa pairs-layum minimum <code>arr[i] ^ arr[j]</code> (i != j) return pannanum.</p>",
      example: "Input: arr = [9,5,3]\nOutput: 6\nWhy: 5 ^ 3 = 6, 9 ^ 5 = 12, 9 ^ 3 = 10",
      approach: "<ol><li>Brute force O(n²).</li><li>Sort pannina adjacent pair-la dhaan min XOR varum, O(n log n): idhu oru valid answer.</li><li>Trie way: max XOR-ku opposite, ovvoru bit-layum <b>same bit</b> child irundha adhukku pogrom (XOR bit 0). Illana opposite, res-la andha bit 1.</li><li>Ovvoru number-um insert panradhukku munnadi existing numbers kooda query. Time O(n·31).</li></ol>",
      code: `static class XNode { XNode[] ch = new XNode[2]; }
int minxorpair(int[] arr) {
    int n = arr.length;
    XNode root = new XNode();
    insert(root, arr[0]);
    int ans = Integer.MAX_VALUE;
    for (int i = 1; i < n; i++) {
        ans = Math.min(ans, query(root, arr[i]));  // munnadi vandhavanga kooda
        insert(root, arr[i]);
    }
    return ans;
}
void insert(XNode root, int x) {
    XNode cur = root;
    for (int b = 30; b >= 0; b--) {
        int bit = (x >> b) & 1;
        if (cur.ch[bit] == null) cur.ch[bit] = new XNode();
        cur = cur.ch[bit];
    }
}
int query(XNode root, int x) {
    XNode cur = root;
    int res = 0;
    for (int b = 30; b >= 0; b--) {
        int bit = (x >> b) & 1;
        if (cur.ch[bit] != null) cur = cur.ch[bit];      // same bit, XOR 0
        else { res |= 1 << b; cur = cur.ch[1 - bit]; }
    }
    return res;
}`,
      time: "O(n·31)", space: "O(n·31)",
    },
    {
      no: 13, title: "Maximum XOR subarray", source: "GFG: Maximum XOR subarray", difficulty: "Hard", pattern: "prefix XOR + bitwise trie", scenario: "Subarray XOR = rendu prefix XOR-oda XOR",
      question: "<p>Non-negative integers array. Edhaavadhu oru contiguous subarray-oda XOR maximum evlo?</p>",
      example: "Input: arr = [1,2,3,4]\nOutput: 7\nWhy: [3,4] -> 3 ^ 4 = 7",
      approach: "<ol><li>Brute force: ellaa subarrays O(n²).</li><li><code>xor(l..r) = pre[r] ^ pre[l-1]</code>. Adhanala question = \"rendu prefix XOR values-oda max XOR\".</li><li>Trie-la mudhalla 0 insert (full prefix subarray-ku). Ovvoru step-layum pre update, trie-la max XOR query (opposite bit greedy), apram pre insert.</li><li>[1,2,3,4]: pre = 1,3,0,4. pre=4 vandhapo trie-la 3 irukku, 4 ^ 3 = 7.</li></ol>",
      code: `static class MNode { MNode[] ch = new MNode[2]; }
int maxSubarrayXOR(int[] arr) {
    MNode root = new MNode();
    insert(root, 0);                            // empty prefix
    int pre = 0, ans = 0;
    for (int x : arr) {
        pre ^= x;
        ans = Math.max(ans, query(root, pre));
        insert(root, pre);
    }
    return ans;
}
void insert(MNode root, int x) {
    MNode cur = root;
    for (int b = 30; b >= 0; b--) {
        int bit = (x >> b) & 1;
        if (cur.ch[bit] == null) cur.ch[bit] = new MNode();
        cur = cur.ch[bit];
    }
}
int query(MNode root, int x) {
    MNode cur = root;
    int res = 0;
    for (int b = 30; b >= 0; b--) {
        int bit = (x >> b) & 1;
        if (cur.ch[1 - bit] != null) { res |= 1 << b; cur = cur.ch[1 - bit]; } // opposite bit best
        else cur = cur.ch[bit];
    }
    return res;
}`,
      time: "O(n·31)", space: "O(n·31)",
      followUp: "Subarray length &lt;= k constraint vandha trie node-la count vechu sliding window-la remove pannanum.",
    },
    {
      no: 14, title: "Phone directory", source: "GFG: Phone directory", difficulty: "Hard", pattern: "prefix walk + DFS per prefix", scenario: "Type pannum podhe ovvoru prefix-kum contacts",
      question: "<p>n contacts and query string <code>s</code>. <code>s</code>-oda ovvoru prefix-kum (s[0..i]) andha prefix-la start aagura <b>distinct</b> contacts sorted order-la return pannanum; edhuvum illana [\"0\"].</p>",
      example: "Input: contact = [\"geeikistest\",\"geeksforgeeks\",\"geeksfortest\"], s = \"geeips\"\nOutput:\ng   -> [geeikistest, geeksforgeeks, geeksfortest]\nge  -> same 3\ngee -> same 3\ngeei -> [geeikistest]\ngeeip -> [0]\ngeeips -> [0]",
      approach: "<ol><li>Brute force: ovvoru prefix-kum ellaa contacts scan + sort, O(|s|·n·L·log n).</li><li>Ellaa contacts trie-la insert; duplicate contacts same end node-ku varum, adhanala distinct automatic.</li><li>s-a char by char walk; <code>cur</code> prefix node-a hold pannum, adhanala adutha prefix-ku root-la irundhu thirumba walk venaam.</li><li><code>cur</code> null aana adhukku apram ella prefix-kum [\"0\"].</li><li>Illana subtree DFS (a..z order) = sorted distinct contacts.</li></ol>",
      code: `static class PhNode { PhNode[] ch = new PhNode[26]; boolean end; }
List<List<String>> displayContacts(int n, String[] contact, String s) {
    PhNode root = new PhNode();
    for (String w : contact) {
        PhNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) cur.ch[i] = new PhNode();
            cur = cur.ch[i];
        }
        cur.end = true;                         // duplicate contact same node
    }
    List<List<String>> res = new ArrayList<>();
    PhNode cur = root;
    StringBuilder pre = new StringBuilder();
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        pre.append(c);
        if (cur != null) cur = cur.ch[c - 'a']; // previous prefix node-la irundhu oru step
        List<String> list = new ArrayList<>();
        if (cur == null) list.add("0");
        else dfs(cur, new StringBuilder(pre), list);
        res.add(list);
    }
    return res;
}
void dfs(PhNode node, StringBuilder sb, List<String> list) {
    if (node.end) list.add(sb.toString());
    for (int i = 0; i < 26; i++) {
        if (node.ch[i] == null) continue;
        sb.append((char) ('a' + i));
        dfs(node.ch[i], sb, list);
        sb.deleteCharAt(sb.length() - 1);
    }
}`,
      time: "O(total chars + |s|·output size)", space: "O(total chars·26)",
      followUp: "Output periya-na node-la sorted word list precompute pannalam (memory adhigam, query fast).",
    },
  ],
});
