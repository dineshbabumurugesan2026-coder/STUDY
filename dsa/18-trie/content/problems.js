/* Trie (Prefix Tree) problems: Easy -> Medium -> Hard. Every card: Tanglish question + walkthrough + Java solution. */
DSAKit.problems([
  {
    no: 1, title: "Longest Common Prefix", source: "LeetCode 14", difficulty: "Easy", pattern: "trie single-branch walk", scenario: "Ella words-kum common-a irukkura prefix", companies: "Amazon, Google, Microsoft, Zoho",
    question: "<p>Oru <code>String[] strs</code> kudupaanga (lowercase letters). Ella strings-kum common-a irukkura longest prefix-a return pannanum. Common prefix illana <code>\"\"</code>.</p>",
    example: "Input: strs = [\"flower\",\"flow\",\"flight\"]\nOutput: \"fl\"\nWhy: 'f','l' varaikkum ellarum same; 3rd char-la 'o' vs 'i' split aagudhu.",
    approach: "<ol><li><b>Brute force:</b> first word-oda ovvoru char-ayum mathha ella words kooda compare pannu (vertical scan). Adhu O(S), S = total chars. Idhu interview-ku podhum.</li><li><b>Trie view:</b> ella words-ayum trie-la insert pannu. Common prefix-na root-la irundhu <b>branch aagaama</b> (oru child mattum) poradhu dhaan, adhuvum oru word inga end aaga koodadhu.</li><li>Adhanala ovvoru node-layum <code>kids</code> count vechukrom. <code>kids == 1 &amp;&amp; !end</code> irukka varaikkum keezha irangi char-a append pannrom.</li><li><b>Dry run:</b> flower/flow/flight: root -&gt; f (kids 1) -&gt; l (kids 2: o, i) stop. Answer \"fl\".</li><li>Edge case: empty string irundha answer udane \"\".</li></ol><p>Trie approach useful eppo-na: list fixed, aana pala prefix queries varum podhu (follow-up).</p>",
    code: `String longestCommonPrefix(String[] strs) {
    TrieNode root = new TrieNode();
    for (String s : strs) {
        if (s.isEmpty()) return "";          // empty word irundha common prefix illa
        TrieNode cur = root;
        for (char c : s.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) { cur.next[i] = new TrieNode(); cur.kids++; }
            cur = cur.next[i];
        }
        cur.end = true;
    }
    StringBuilder sb = new StringBuilder();
    TrieNode cur = root;
    while (cur.kids == 1 && !cur.end) {      // oru branch mattum, word inga mudiyala
        for (int i = 0; i < 26; i++) {
            if (cur.next[i] != null) { sb.append((char) ('a' + i)); cur = cur.next[i]; break; }
        }
    }
    return sb.toString();
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; int kids; boolean end; }`,
    time: "O(S) (S = total characters)", space: "O(S) for trie (vertical scan-na O(1))",
    followUp: "Strings list same-a irundhu, query string-um common prefix-um kekkuraanga-na? Trie once build panni ovvoru query-um O(len)-la answer pannalaam.",
  },
  {
    no: 2, title: "Counting Words With a Given Prefix", source: "LeetCode 2185", difficulty: "Easy", pattern: "prefix count (pass counter)", scenario: "Prefix-la start aagura words count", companies: "Amazon",
    question: "<p><code>String[] words</code> and oru <code>pref</code> kudupaanga. <code>pref</code>-la start aagura words evlo-nu return pannanum.</p>",
    example: "Input: words = [\"pay\",\"attention\",\"practice\",\"attend\"], pref = \"at\"\nOutput: 2\nWhy: \"attention\", \"attend\" rendum \"at\"-la start aagudhu.",
    approach: "<ol><li><b>Brute force:</b> ovvoru word-kum <code>startsWith(pref)</code>: O(n * |pref|). Oru query-ku idhu dhaan best.</li><li><b>Trie idea (pala prefix queries vandha):</b> ovvoru node-layum <code>pass</code> counter: indha node vazhiya evlo words pōchu.</li><li>Insert pannum podhu path-la ulla ovvoru node-oda <code>pass++</code>.</li><li>Query: <code>pref</code> path-la walk pannu. Edhavadhu char missing-na 0. Illana last node-oda <code>pass</code> dhaan answer.</li><li><b>Dry run:</b> \"at\" path: a(pass 2) -&gt; t(pass 2). Answer 2.</li></ol>",
    code: `int prefixCount(String[] words, String pref) {
    TrieNode root = new TrieNode();
    for (String w : words) {
        TrieNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
            cur.pass++;                      // indha prefix-a share pannra words count
        }
    }
    TrieNode cur = root;
    for (char c : pref.toCharArray()) {
        cur = cur.next[c - 'a'];
        if (cur == null) return 0;           // prefix-e trie-la illa
    }
    return cur.pass;
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; int pass; }`,
    time: "O(S + |pref|)", space: "O(S)",
    followUp: "Q queries vandha brute force O(Q * n * L); trie-la O(S + Q * L). Idhu dhaan trie use panna reason.",
  },
  {
    no: 3, title: "Check If a Word Occurs As a Prefix of Any Word in a Sentence", source: "LeetCode 1455", difficulty: "Easy", pattern: "store first index in node", scenario: "Prefix match aana first position venum", companies: "Amazon",
    question: "<p>Space-separated <code>sentence</code> and <code>searchWord</code> kudupaanga. <code>searchWord</code> edhavadhu word-oda prefix-a irundha, adhula <b>first</b> word-oda 1-based index return pannanum; illana -1.</p>",
    example: "Input: sentence = \"i love eating burger\", searchWord = \"burg\"\nOutput: 4",
    approach: "<ol><li><b>Brute force:</b> split panni ovvoru word-kum startsWith check: O(total chars). Simple-a idhu podhum.</li><li><b>Trie version:</b> ovvoru node-la <code>first</code> = indha prefix-a mudhal-la thotta word-oda index. Insert pannum podhu <code>first == 0</code>-na mattum set pannrom (later words overwrite panna koodadhu).</li><li>Query: searchWord path walk. Node null-na -1, illana <code>node.first</code>.</li><li><b>Dry run:</b> \"burger\" index 4 insert aagumbodhu b,u,r,g nodes-la first = 4. Query \"burg\" -&gt; 4.</li></ol>",
    code: `int isPrefixOfWord(String sentence, String searchWord) {
    String[] words = sentence.split(" ");
    TrieNode root = new TrieNode();
    for (int idx = 0; idx < words.length; idx++) {
        TrieNode cur = root;
        for (char c : words[idx].toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
            if (cur.first == 0) cur.first = idx + 1;   // first word mattum nyabagam
        }
    }
    TrieNode cur = root;
    for (char c : searchWord.toCharArray()) {
        cur = cur.next[c - 'a'];
        if (cur == null) return -1;
    }
    return cur.first;
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; int first; }`,
    time: "O(S + |searchWord|)", space: "O(S)",
  },
  {
    no: 4, title: "Index Pairs of a String", source: "LeetCode 1065", difficulty: "Easy", pattern: "walk trie from every start index", scenario: "Text-la dictionary words enga ellaam irukku", companies: "Amazon",
    question: "<p><code>text</code> and <code>String[] words</code> kudupaanga. <code>text[i..j]</code> edhavadhu word-a irundha <code>[i, j]</code> pair-a add pannanum. Pairs-a i, apram j order-la sort panni return pannanum.</p>",
    example: "Input: text = \"ababa\", words = [\"aba\",\"ab\"]\nOutput: [[0,1],[0,2],[2,3],[2,4]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru word-kum text-la indexOf loop: O(W * n * L).</li><li><b>Trie:</b> words-a trie-la podu. Apram ovvoru start <code>i</code>-layum trie root-la irundhu text-a walk pannu; node <code>end</code>-a irundha <code>[i, j]</code> add.</li><li>Node null aana udane break: indha start-la innum neelama endha word-um illa.</li><li>i ascending, j ascending-a varradhaala sort theva illa.</li><li><b>Dry run:</b> i=0: a,b (end \"ab\" -&gt; [0,1]), a (end \"aba\" -&gt; [0,2]), b -&gt; null break.</li></ol>",
    code: `int[][] indexPairs(String text, String[] words) {
    TrieNode root = new TrieNode();
    for (String w : words) {
        TrieNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
        }
        cur.end = true;
    }
    List<int[]> res = new ArrayList<>();
    for (int i = 0; i < text.length(); i++) {
        TrieNode cur = root;
        for (int j = i; j < text.length(); j++) {
            cur = cur.next[text.charAt(j) - 'a'];
            if (cur == null) break;          // indha start-la mela edhuvum match aagadhu
            if (cur.end) res.add(new int[]{i, j});
        }
    }
    return res.toArray(new int[0][]);
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }`,
    time: "O(S + n * L) (L = longest word)", space: "O(S)",
  },
  {
    no: 5, title: "Implement Trie (Prefix Tree)", source: "LeetCode 208", difficulty: "Medium", pattern: "basic trie: insert / search / startsWith", scenario: "Trie-oda base template", mustDo: true, companies: "Amazon, Google, Microsoft, Flipkart, Uber",
    question: "<p><code>Trie</code> class design pannanum: <code>insert(word)</code>, <code>search(word)</code> (full word irukka), <code>startsWith(prefix)</code> (indha prefix-la edhavadhu word irukka). Lowercase letters mattum.</p>",
    example: "insert(\"apple\"); search(\"apple\") -> true; search(\"app\") -> false;\nstartsWith(\"app\") -> true; insert(\"app\"); search(\"app\") -> true",
    approach: "<ol><li><b>Brute force:</b> words-a HashSet-la vechaa search O(L), aana startsWith-ku ella words-ayum scan pannanum: O(n * L).</li><li><b>Trie:</b> dictionary maadhiri: first letter page, apram second letter section... Ovvoru node-la <code>next[26]</code> children + <code>end</code> flag.</li><li><b>insert:</b> ovvoru char-ku child illana create panni keezha po; last node-la <code>end = true</code>.</li><li><b>search vs startsWith:</b> rendum same walk. search-ku last node <code>end</code> true-a irukkanum; startsWith-ku node exist aanaa podhum.</li><li><b>Dry run:</b> \"apple\" insert -&gt; a-p-p-l-e, e.end = true. search(\"app\"): walk a-p-p reach aagudhu, aana p.end false -&gt; false. Idhu dhaan end flag mistake.</li></ol>",
    code: `static class Trie {
    static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }
    TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();   // vazhi illana podu
            cur = cur.next[i];
        }
        cur.end = true;                                              // word inga mudiyudhu
    }
    public boolean search(String word) {
        TrieNode node = walk(word);
        return node != null && node.end;
    }
    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }
    TrieNode walk(String s) {
        TrieNode cur = root;
        for (char c : s.toCharArray()) {
            cur = cur.next[c - 'a'];
            if (cur == null) return null;
        }
        return cur;
    }
}`,
    time: "O(L) per operation", space: "O(total chars * 26) worst",
    followUp: "Unicode / big alphabet-na array[26] waste; HashMap&lt;Character, TrieNode&gt; children use pannu. Delete venumna? Next card (Trie II) paarunga.",
  },
  {
    no: 6, title: "Implement Trie II (Prefix Tree)", source: "LeetCode 1804", difficulty: "Medium", pattern: "count words / count prefix / erase", scenario: "Duplicate words, counting and deletion", mustDo: true, companies: "Amazon, Google",
    question: "<p>Trie design: <code>insert(word)</code> (duplicates allowed), <code>countWordsEqualTo(word)</code>, <code>countWordsStartingWith(prefix)</code>, <code>erase(word)</code> (word kandippa irukkum, oru copy remove pannanum).</p>",
    example: "insert(\"apple\"); insert(\"apple\"); countWordsEqualTo(\"apple\") -> 2;\ncountWordsStartingWith(\"app\") -> 2; erase(\"apple\"); countWordsEqualTo(\"apple\") -> 1",
    approach: "<ol><li>Boolean <code>end</code> podhaadhu: duplicates irukku. Adhanala rendu counters: <code>pass</code> (indha node vazhiya pona words) and <code>end</code> (inga mudiyura words).</li><li><b>insert:</b> path-la ovvoru node <code>pass++</code>, last node <code>end++</code>.</li><li><b>countWordsEqualTo:</b> walk panni <code>end</code>; <b>countWordsStartingWith:</b> walk panni <code>pass</code>.</li><li><b>erase:</b> path-la <code>pass--</code>. Edhavadhu node-la pass 0 aanaa, andha full branch-ukku vere word illa: parent-la link-a <code>null</code> panni return (memory free, end count-um koodave pōyidum). Illana last-la <code>end--</code>.</li><li><b>Dry run:</b> apple x2: e.pass=2, e.end=2. erase -&gt; ellam pass 1, e.end 1. Innoru erase -&gt; 'a' node pass 0 aagi root.next['a'] = null.</li></ol>",
    code: `static class Trie {
    static class TrieNode { TrieNode[] next = new TrieNode[26]; int pass, end; }
    TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
            cur.pass++;
        }
        cur.end++;
    }
    public int countWordsEqualTo(String word) {
        TrieNode n = walk(word);
        return n == null ? 0 : n.end;
    }
    public int countWordsStartingWith(String prefix) {
        TrieNode n = walk(prefix);
        return n == null ? 0 : n.pass;
    }
    public void erase(String word) {
        TrieNode cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            TrieNode nx = cur.next[i];
            nx.pass--;
            if (nx.pass == 0) { cur.next[i] = null; return; }   // branch-la vera word illa, cut pannu
            cur = nx;
        }
        cur.end--;
    }
    TrieNode walk(String s) {
        TrieNode cur = root;
        for (char c : s.toCharArray()) {
            cur = cur.next[c - 'a'];
            if (cur == null) return null;
        }
        return cur;
    }
}`,
    time: "O(L) per operation", space: "O(total chars)",
    followUp: "Erase-la word illama irundha? Mudhalla countWordsEqualTo(word) &gt; 0 check panni apram erase pannu, illana counts negative aagum.",
  },
  {
    no: 7, title: "Design Add and Search Words Data Structure", source: "LeetCode 211", difficulty: "Medium", pattern: "wildcard search with DFS", scenario: "'.' = edhu venaalum oru letter", mustDo: true, companies: "Facebook, Amazon, Google, Microsoft",
    question: "<p><code>WordDictionary</code>: <code>addWord(word)</code>, <code>search(word)</code>. Search word-la <code>'.'</code> irukkalaam: adhu endha oru letter-kum match aagum. Full word match-a irukkanum.</p>",
    example: "addWord(\"bad\"); addWord(\"dad\"); addWord(\"mad\");\nsearch(\"pad\") -> false; search(\".ad\") -> true; search(\"b..\") -> true",
    approach: "<ol><li><b>Brute force:</b> ella words-ayum list-la vechu, ovvoru word-kum char by char compare: O(n * L) per search.</li><li><b>Trie + DFS:</b> normal letter-na oru child mattum follow pannrom. <code>'.'</code> vandha ella non-null children-layum try pannrom (branching).</li><li><code>dfs(node, i)</code>: i == length-na <code>node.end</code> return. Letter-na andha child-ku po. Dot-na 26 children loop; edhavadhu oru path true-na true.</li><li><b>Dry run:</b> \".ad\": root-la b, d, m children; b -&gt; a -&gt; d end true. Udane true return.</li><li>Worst case \"...\" maadhiri ellaam dot-na full trie explore: O(26^L), aana L chinnadhu (≤ 25, dots ≤ 2 in LC).</li></ol>",
    code: `static class WordDictionary {
    static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }
    TrieNode root = new TrieNode();

    public void addWord(String word) {
        TrieNode cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
        }
        cur.end = true;
    }
    public boolean search(String word) {
        return dfs(root, word, 0);
    }
    boolean dfs(TrieNode node, String w, int i) {
        if (i == w.length()) return node.end;
        char c = w.charAt(i);
        if (c == '.') {
            for (TrieNode child : node.next)               // dot: ella branch-um try
                if (child != null && dfs(child, w, i + 1)) return true;
            return false;
        }
        TrieNode child = node.next[c - 'a'];
        return child != null && dfs(child, w, i + 1);
    }
}`,
    time: "addWord O(L); search O(L) without dots, O(26^d * L) worst with d dots", space: "O(total chars) + O(L) recursion",
    followUp: "'*' (zero or more chars) support pannanum-na? DFS-la rendu choice: '*'-a skip pannu (i+1, same node) or oru char consume pannu (same i, child node).",
  },
  {
    no: 8, title: "Replace Words", source: "LeetCode 648", difficulty: "Medium", pattern: "shortest prefix (root) lookup", scenario: "Word-oda shortest dictionary prefix kandupidi", mustDo: true, companies: "Uber, Amazon",
    question: "<p><code>dictionary</code>-la roots (e.g. \"cat\") irukku. <code>sentence</code>-la ovvoru word-kum, adhoda prefix-a irukkura <b>shortest</b> root irundha word-a andha root-aala replace pannanum. Illana word appadiye.</p>",
    example: "Input: dictionary = [\"cat\",\"bat\",\"rat\"], sentence = \"the cattle was rattled by the battery\"\nOutput: \"the cat was rat by the bat\"",
    approach: "<ol><li><b>Brute force:</b> ovvoru word-kum ella roots-ayum startsWith check: O(words * roots * L). Or HashSet-la ovvoru prefix-ayum check: O(L^2) per word (substring create cost).</li><li><b>Trie:</b> roots-a insert pannu. Ovvoru sentence word-kum root-la irundhu walk; <b>first</b> <code>end</code> node paatha udane adhu dhaan shortest root, stop.</li><li>Node null aana, root illa: original word.</li><li><b>Dry run:</b> \"cattle\": c -&gt; a -&gt; t (end!) -&gt; \"cat\" return. \"the\": t -&gt; null -&gt; \"the\".</li></ol>",
    code: `String replaceWords(List<String> dictionary, String sentence) {
    TrieNode root = new TrieNode();
    for (String w : dictionary) {
        TrieNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
        }
        cur.end = true;
    }
    StringBuilder sb = new StringBuilder();
    for (String w : sentence.split(" ")) {
        if (sb.length() > 0) sb.append(' ');
        sb.append(shortestRoot(root, w));
    }
    return sb.toString();
}
String shortestRoot(TrieNode root, String w) {
    TrieNode cur = root;
    for (int j = 0; j < w.length(); j++) {
        cur = cur.next[w.charAt(j) - 'a'];
        if (cur == null) return w;                    // root edhuvum illa
        if (cur.end) return w.substring(0, j + 1);    // first end = shortest root
    }
    return w;
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }`,
    time: "O(D + S) (D = dictionary chars, S = sentence chars)", space: "O(D)",
  },
  {
    no: 9, title: "Search Suggestions System", source: "LeetCode 1268", difficulty: "Medium", pattern: "top-k suggestions stored in node", scenario: "Type pannum podhu autocomplete (top 3)", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p><code>products</code> array and <code>searchWord</code> kudupaanga. searchWord-oda ovvoru char type pannina apram, adhu varaikkum ulla prefix-la start aagura products-la lexicographically smallest 3-a suggest pannanum. Ovvoru prefix-kum oru list.</p>",
    example: "Input: products = [\"mobile\",\"mouse\",\"moneypot\",\"monitor\",\"mousepad\"], searchWord = \"mouse\"\nOutput: [[\"mobile\",\"moneypot\",\"monitor\"],[\"mobile\",\"moneypot\",\"monitor\"],[\"mouse\",\"mousepad\"],[\"mouse\",\"mousepad\"],[\"mouse\",\"mousepad\"]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru prefix-kum ella products filter + sort: O(L * n log n).</li><li><b>Sort + binary search</b> (alternate): sort panni prefix-oda lower bound-la irundhu 3 edu. O(n log n + L log n).</li><li><b>Trie:</b> products-a <b>sort panni</b> insert pannu. Path-la ovvoru node-la <code>top</code> list size &lt; 3-na andha product-a add. Sorted order-la insert pannradhaala first 3 dhaan smallest 3.</li><li>Query: searchWord-a walk; ovvoru step node-oda <code>top</code> answer. Node null aana, meedhi ella prefixes-kum empty list.</li><li><b>Dry run:</b> sorted = mobile, moneypot, monitor, mouse, mousepad. 'm','o' nodes top = [mobile, moneypot, monitor]. 'u' node top = [mouse, mousepad].</li></ol>",
    code: `List<List<String>> suggestedProducts(String[] products, String searchWord) {
    Arrays.sort(products);                       // sorted insert = smallest 3 first varum
    TrieNode root = new TrieNode();
    for (String p : products) {
        TrieNode cur = root;
        for (char c : p.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
            if (cur.top.size() < 3) cur.top.add(p);
        }
    }
    List<List<String>> ans = new ArrayList<>();
    TrieNode cur = root;
    for (char c : searchWord.toCharArray()) {
        if (cur != null) cur = cur.next[c - 'a'];
        ans.add(cur == null ? new ArrayList<>() : cur.top);   // dead path-na empty
    }
    return ans;
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; List<String> top = new ArrayList<>(); }`,
    time: "O(n log n * L + S + |searchWord|)", space: "O(S) (top lists: 3 per node)",
    followUp: "Real autocomplete-la lexicographic illa, popularity (frequency) basis-la top 3 venum: Design Search Autocomplete System (card 22) paarunga.",
  },
  /*PART2*/
]);
