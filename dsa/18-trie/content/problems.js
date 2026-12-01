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
  {
    no: 10, title: "Longest Word in Dictionary", source: "LeetCode 720", difficulty: "Medium", pattern: "DFS only through end nodes", scenario: "Ovvoru prefix-um word-a irukkanum", companies: "Google, Amazon",
    question: "<p><code>words</code> kudupaanga. Oru word-a, list-la irukkura vera words-la irundhu <b>oru letter oru letter-a</b> build panna mudiyanum (ella prefixes-um list-la irukkanum). Appadi build aagura longest word return pannanum; tie-na lexicographically smallest.</p>",
    example: "Input: words = [\"a\",\"banana\",\"app\",\"appl\",\"ap\",\"apply\",\"apple\"]\nOutput: \"apple\"\nWhy: a, ap, app, appl, apple ellam irukku; \"apply\"-um build aagum aana \"apple\" lexicographically chinnadhu.",
    approach: "<ol><li><b>Brute force:</b> HashSet-la podu, ovvoru word-oda ella prefixes-um set-la irukka check: O(n * L^2).</li><li><b>Trie:</b> ella words insert, end node-la <code>word</code> store pannu.</li><li>Root-la irundhu DFS, aana <b>end node-ku mattum</b> keezha irangu (end illana chain break aagudhu).</li><li>Children-a a..z order-la visit pannradhaala, oru length-a first-a reach pannra word dhaan lexicographically smallest. Adhanala <b>strictly longer</b>-a irundha mattum best update.</li><li><b>Dry run:</b> a -&gt; ap -&gt; app -&gt; appl -&gt; apple (best \"apple\") -&gt; apply (same length, update illa). \"banana\": 'b' end illa, skip.</li></ol>",
    code: `String best;
String longestWord(String[] words) {
    TrieNode root = new TrieNode();
    for (String w : words) {
        TrieNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
        }
        cur.word = w;
    }
    best = "";
    dfs(root);
    return best;
}
void dfs(TrieNode node) {
    for (TrieNode ch : node.next) {                 // a..z order = lexicographic
        if (ch != null && ch.word != null) {        // end node vazhiya mattum po
            if (ch.word.length() > best.length()) best = ch.word;
            dfs(ch);
        }
    }
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; String word; }`,
    time: "O(S)", space: "O(S)",
  },
  {
    no: 11, title: "Map Sum Pairs", source: "LeetCode 677", difficulty: "Medium", pattern: "prefix sum stored in node", scenario: "Prefix-la start aagura keys-oda value sum", companies: "Akuna, Amazon",
    question: "<p><code>MapSum</code>: <code>insert(key, val)</code> (key already irundha val overwrite), <code>sum(prefix)</code> = prefix-la start aagura ella keys-oda val total.</p>",
    example: "insert(\"apple\", 3); sum(\"ap\") -> 3; insert(\"app\", 2); sum(\"ap\") -> 5; insert(\"apple\", 1); sum(\"ap\") -> 3",
    approach: "<ol><li><b>Brute force:</b> HashMap-la vechu sum-ku ella keys scan: O(n * L).</li><li><b>Trie:</b> ovvoru node-la <code>score</code> = indha prefix-la start aagura keys-oda val sum.</li><li>Overwrite tricky: \"apple\" 3 -&gt; 1 aana path-la <code>delta = 1 - 3 = -2</code> add pannanum. Adhanala oru HashMap-la old value vechukrom.</li><li>sum(prefix): walk panni last node <code>score</code>; illana 0.</li><li><b>Dry run:</b> apple(3): a..e score 3. app(2): a,p,p score 5. apple(1): delta -2 -&gt; a,p,p 3, l,e 1. sum(\"ap\") = 3.</li></ol>",
    code: `static class MapSum {
    static class TrieNode { TrieNode[] next = new TrieNode[26]; int score; }
    TrieNode root = new TrieNode();
    Map<String, Integer> vals = new HashMap<>();

    public void insert(String key, int val) {
        int delta = val - vals.getOrDefault(key, 0);  // overwrite-na difference mattum
        vals.put(key, val);
        TrieNode cur = root;
        for (char c : key.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
            cur.score += delta;
        }
    }
    public int sum(String prefix) {
        TrieNode cur = root;
        for (char c : prefix.toCharArray()) {
            cur = cur.next[c - 'a'];
            if (cur == null) return 0;
        }
        return cur.score;
    }
}`,
    time: "O(L) per operation", space: "O(total chars)",
  },
  {
    no: 12, title: "Implement Magic Dictionary", source: "LeetCode 676", difficulty: "Medium", pattern: "DFS with one-mismatch budget", scenario: "Exactly oru char maathi match aaganum", companies: "Google",
    question: "<p><code>buildDict(dictionary)</code>, apram <code>search(searchWord)</code>: searchWord-la <b>exactly oru</b> character maathina dictionary word-a aaguma-nu return pannanum.</p>",
    example: "buildDict([\"hello\",\"leetcode\"]);\nsearch(\"hello\") -> false (zero change); search(\"hhllo\") -> true; search(\"hell\") -> false",
    approach: "<ol><li><b>Brute force:</b> same length dictionary words kooda char-by-char compare, diff == 1 check: O(n * L).</li><li><b>Trie + DFS:</b> state = (node, index, changed). Same char-ku child follow pannu (changed same). <code>changed == false</code>-na vera 25 children-layum try panni changed = true.</li><li>End-la <code>changed &amp;&amp; node.end</code> irukkanum: zero change match accept illa.</li><li><b>Dry run:</b> \"hhllo\": h match, 2nd 'h' child illa -&gt; 'e' child-a change-aa use (changed true), l,l,o match, end true -&gt; true.</li></ol>",
    code: `static class MagicDictionary {
    static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }
    TrieNode root = new TrieNode();

    public void buildDict(String[] dictionary) {
        for (String w : dictionary) {
            TrieNode cur = root;
            for (char c : w.toCharArray()) {
                int i = c - 'a';
                if (cur.next[i] == null) cur.next[i] = new TrieNode();
                cur = cur.next[i];
            }
            cur.end = true;
        }
    }
    public boolean search(String searchWord) {
        return dfs(root, searchWord, 0, false);
    }
    boolean dfs(TrieNode node, String w, int i, boolean changed) {
        if (i == w.length()) return changed && node.end;     // exactly oru change venum
        int c = w.charAt(i) - 'a';
        if (node.next[c] != null && dfs(node.next[c], w, i + 1, changed)) return true;
        if (!changed) {
            for (int k = 0; k < 26; k++)
                if (k != c && node.next[k] != null && dfs(node.next[k], w, i + 1, true)) return true;
        }
        return false;
    }
}`,
    time: "build O(S); search O(26 * L^2) worst", space: "O(S)",
    followUp: "Neighbor-key trick: \"hello\" -&gt; \"*ello\", \"h*llo\"... HashMap&lt;String, count&gt;-la podu; search-la O(L^2). Trie illama-um solve pannalaam.",
  },
  {
    no: 13, title: "Short Encoding of Words", source: "LeetCode 820", difficulty: "Medium", pattern: "reversed-word (suffix) trie", scenario: "Suffix share pannra words", companies: "Google",
    question: "<p><code>words</code>-a oru reference string-a encode pannanum: ovvoru word-um <code>#</code>-la mudiyanum. Oru word innoru word-oda <b>suffix</b>-a irundha thaniya ezhudha theva illa (\"me\" is suffix of \"time\" -&gt; \"time#\"). Shortest encoding length return pannu.</p>",
    example: "Input: words = [\"time\",\"me\",\"bell\"]\nOutput: 10\nWhy: \"time#bell#\" -> \"me\" already \"time\" ulla irukku.",
    approach: "<ol><li><b>Brute force:</b> HashSet-la ellam podu, ovvoru word-oda ovvoru proper suffix-ayum set-la irundhu remove pannu; meedhi words (len + 1) sum. O(n * L^2).</li><li><b>Trie on reversed words:</b> suffix share = reversed-la prefix share. Reverse panni insert pannina, vera word-kulla adangadha words dhaan <b>leaf</b> node-la mudiyum.</li><li>Duplicates-a mudhalla HashSet-aala remove pannu. Ovvoru word-oda end node-a map-la vechu, <code>kids == 0</code> (leaf) aana mattum <code>len + 1</code> add.</li><li><b>Dry run:</b> \"emit\" path e-m-i-t, \"em\" path e-m: m node-ku child irukku -&gt; skip. Leaves: t (4+1), b of \"llеb\" (4+1) = 10.</li></ol>",
    code: `int minimumLengthEncoding(String[] words) {
    TrieNode root = new TrieNode();
    Map<TrieNode, Integer> ends = new HashMap<>();
    for (String w : new HashSet<>(Arrays.asList(words))) {    // duplicates remove
        TrieNode cur = root;
        for (int j = w.length() - 1; j >= 0; j--) {            // reverse-a insert
            int c = w.charAt(j) - 'a';
            if (cur.next[c] == null) { cur.next[c] = new TrieNode(); cur.kids++; }
            cur = cur.next[c];
        }
        ends.put(cur, w.length());
    }
    int ans = 0;
    for (Map.Entry<TrieNode, Integer> e : ends.entrySet())
        if (e.getKey().kids == 0) ans += e.getValue() + 1;     // leaf = thaniya ezhudhanum, +1 for '#'
    return ans;
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; int kids; }`,
    time: "O(S)", space: "O(S)",
  },
  {
    no: 14, title: "Number of Distinct Substrings in a String", source: "LeetCode 1698 (GFG: Count of distinct substrings)", difficulty: "Medium", pattern: "suffix trie node count", scenario: "Distinct substrings count = trie nodes", companies: "Amazon, Microsoft",
    question: "<p>String <code>s</code> kudupaanga. <code>s</code>-oda distinct (non-empty) substrings evlo-nu return pannanum.</p>",
    example: "Input: s = \"aabbaba\"\nOutput: 21",
    approach: "<ol><li><b>Brute force:</b> ella O(n^2) substrings-ayum HashSet-la podu: substring create panna O(n) -&gt; O(n^3) time, memory-um adhigam.</li><li><b>Key insight:</b> ovvoru substring = edhavadhu oru suffix-oda prefix. Ella suffixes-ayum trie-la insert pannina, ovvoru trie node (root thavira) = oru unique substring.</li><li>Adhanala insert pannum podhu <b>pudhu node create aagum bodhu mattum</b> count++.</li><li><b>Dry run:</b> s = \"aba\": suffix \"aba\" -&gt; 3 new nodes; \"ba\" -&gt; 2 new; \"a\" -&gt; already irukku, 0. Total 5 (a, ab, aba, b, ba).</li></ol>",
    code: `int countDistinct(String s) {
    TrieNode root = new TrieNode();
    int count = 0;
    for (int i = 0; i < s.length(); i++) {          // ovvoru suffix s[i..]
        TrieNode cur = root;
        for (int j = i; j < s.length(); j++) {
            int c = s.charAt(j) - 'a';
            if (cur.next[c] == null) { cur.next[c] = new TrieNode(); count++; }  // pudhu substring
            cur = cur.next[c];
        }
    }
    return count;
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; }`,
    time: "O(n^2)", space: "O(n^2) nodes worst",
    followUp: "n = 10^5 maadhiri periya input-ku suffix array + LCP (answer = n(n+1)/2 - sum LCP) or suffix automaton: O(n log n) / O(n).",
  },
  {
    no: 15, title: "Word Break (Trie + DP)", source: "LeetCode 139", difficulty: "Medium", pattern: "trie-driven DP", scenario: "String-a dictionary words-a split pannu", companies: "Amazon, Google, Facebook, Microsoft",
    question: "<p>String <code>s</code> and <code>wordDict</code> kudupaanga. <code>s</code>-a dictionary words sequence-a (words repeat aagalaam) split panna mudiyuma-nu return pannanum.</p>",
    example: "Input: s = \"leetcode\", wordDict = [\"leet\",\"code\"]\nOutput: true",
    approach: "<ol><li><b>Brute force recursion:</b> ovvoru prefix-um word-a-nu try panni meedhi-ku recurse: exponential.</li><li><b>DP:</b> <code>dp[i]</code> = <code>s[i..]</code> break aaguma. <code>dp[n] = true</code>. Normal DP-la ovvoru (i, j)-kum substring + HashSet lookup: O(n^2 * L).</li><li><b>Trie improvement:</b> i-la irundhu trie-la walk pannu. Node null aana udane break (indha i-la longer word illa). <code>node.end &amp;&amp; dp[j+1]</code>-na <code>dp[i] = true</code>. Substring create illa.</li><li><b>Dry run:</b> i=4: c-o-d-e end, dp[8] true -&gt; dp[4] true. i=0: l-e-e-t end, dp[4] true -&gt; dp[0] true.</li></ol>",
    code: `boolean wordBreak(String s, List<String> wordDict) {
    TrieNode root = new TrieNode();
    for (String w : wordDict) {
        TrieNode cur = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
        }
        cur.end = true;
    }
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    dp[n] = true;                                    // empty suffix always ok
    for (int i = n - 1; i >= 0; i--) {
        TrieNode cur = root;
        for (int j = i; j < n && !dp[i]; j++) {
            cur = cur.next[s.charAt(j) - 'a'];
            if (cur == null) break;                  // longer word illa
            if (cur.end && dp[j + 1]) dp[i] = true;
        }
    }
    return dp[0];
}
static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }`,
    time: "O(n * L + D) (L = longest word)", space: "O(D + n)",
    followUp: "Ella sentences-um venum (Word Break II)-na: same trie + memo DFS, ovvoru i-kum list of sentences store pannu.",
  },
  {
    no: 16, title: "Lexicographical Numbers", source: "LeetCode 386", difficulty: "Medium", pattern: "implicit 10-ary trie preorder", scenario: "Trie build pannaama trie order traverse", companies: "Bloomberg, Amazon",
    question: "<p><code>n</code> kudupaanga. 1 to n numbers-a lexicographical (dictionary) order-la return pannanum. O(n) time, O(1) extra space.</p>",
    example: "Input: n = 13\nOutput: [1,10,11,12,13,2,3,4,5,6,7,8,9]",
    approach: "<ol><li><b>Brute force:</b> strings-a convert panni sort: O(n log n).</li><li><b>Insight:</b> numbers oru 10-ary trie maadhiri: 1-oda children 10..19, 10-oda children 100..109. Answer = adhoda preorder DFS.</li><li>Iterative: <code>cur*10 &lt;= n</code>-na child-ku po (<code>cur *= 10</code>). Illana next sibling: last digit 9 or <code>cur+1 &gt; n</code> irukka varaikkum parent-ku po (<code>cur /= 10</code>), apram <code>cur++</code>.</li><li><b>Dry run n=13:</b> 1 -&gt; 10 -&gt; 11 -&gt; 12 -&gt; 13 -&gt; (14 &gt; 13, so 13/10 = 1, then 2) -&gt; 2 -&gt; 3 ... 9.</li></ol>",
    code: `List<Integer> lexicalOrder(int n) {
    List<Integer> ans = new ArrayList<>();
    int cur = 1;
    for (int i = 0; i < n; i++) {
        ans.add(cur);
        if (cur * 10 <= n) cur *= 10;                 // first child-ku irangu
        else {
            while (cur % 10 == 9 || cur + 1 > n) cur /= 10;   // sibling illa, parent-ku po
            cur++;                                     // next sibling
        }
    }
    return ans;
}`,
    time: "O(n)", space: "O(1) extra",
  },
  {
    no: 17, title: "Maximum XOR of Two Numbers in an Array", source: "LeetCode 421", difficulty: "Medium", pattern: "bitwise trie, greedy opposite bit", scenario: "XOR maximize (binary trie)", mustDo: true, companies: "Google, Amazon, Microsoft, Flipkart",
    question: "<p>Non-negative integers <code>nums</code> kudupaanga. <code>nums[i] XOR nums[j]</code>-oda maximum value return pannanum (0 ≤ i ≤ j &lt; n).</p>",
    example: "Input: nums = [3,10,5,25,2,8]\nOutput: 28\nWhy: 5 ^ 25 = 00101 ^ 11001 = 11100 = 28",
    approach: "<ol><li><b>Brute force:</b> ella pairs XOR: O(n^2). n = 2*10^5-ku TLE.</li><li><b>Idea:</b> XOR periyadha irukka <b>high bit</b> first 1 aaganum (greedy: bit 30-oda 1 = keezha ulla ella bits sum-a vida periyadhu).</li><li>Ovvoru number-ayum 31 bits (bit 30 to 0) binary trie-la insert: node-ku rendu children 0/1.</li><li>Query x: ovvoru bit-layum <b>opposite bit</b> child irundha adhu pakkam po, result-la andha bit 1 set. Illana same bit pakkam po.</li><li><b>Dry run x = 5 (00101):</b> bit4: 0, opposite 1 irukku (25) -&gt; res 10000; bit3: 0, opposite 1 (25: 11001) -&gt; 11000; bit2: 1, opposite 0 -&gt; 11100; bit1: 0 opposite 1 illa -&gt; same; bit0: 1, opposite 0 illa -&gt; same. 28.</li></ol>",
    code: `int findMaximumXOR(int[] nums) {
    TrieNode root = new TrieNode();
    for (int x : nums) insert(root, x);
    int best = 0;
    for (int x : nums) best = Math.max(best, query(root, x));
    return best;
}
void insert(TrieNode root, int x) {
    TrieNode cur = root;
    for (int b = 30; b >= 0; b--) {
        int bit = (x >> b) & 1;
        if (cur.next[bit] == null) cur.next[bit] = new TrieNode();
        cur = cur.next[bit];
    }
}
int query(TrieNode root, int x) {
    TrieNode cur = root;
    int res = 0;
    for (int b = 30; b >= 0; b--) {
        int bit = (x >> b) & 1;
        if (cur.next[1 - bit] != null) {             // opposite bit = XOR-la 1
            res |= (1 << b);
            cur = cur.next[1 - bit];
        } else cur = cur.next[bit];
    }
    return res;
}
static class TrieNode { TrieNode[] next = new TrieNode[2]; }`,
    time: "O(n * 31)", space: "O(n * 31)",
    followUp: "Negative numbers irundha? 32 bits (bit 31 sign) edu, sign bit-ku opposite logic careful-a. Or prefix-set + greedy bit-by-bit HashSet approach-um sollalaam.",
  },
  {
    no: 18, title: "Design File System", source: "LeetCode 1166", difficulty: "Medium", pattern: "HashMap-children trie on path tokens", scenario: "Characters illa, words / folders-a trie key", companies: "Amazon, Coinbase",
    question: "<p><code>createPath(path, value)</code>: \"/a/b\" maadhiri path create panni value store; parent path illana or path already irundha false. <code>get(path)</code>: value, illana -1.</p>",
    example: "createPath(\"/leet\", 1) -> true; createPath(\"/leet/code\", 2) -> true;\nget(\"/leet/code\") -> 2; createPath(\"/c/d\", 1) -> false (parent \"/c\" illa)",
    approach: "<ol><li><b>Simple:</b> HashMap&lt;String, Integer&gt; full path -&gt; value; parent check-ku lastIndexOf('/') substring. Idhuvum valid, O(L) per call.</li><li><b>Trie view:</b> folder tree maadhiri: ovvoru node-la <code>Map&lt;String, Dir&gt; kids</code>. Token = folder name, char illa.</li><li>createPath: split(\"/\"), last token thavira ellaa token-um exist aaganum; last token already irundha false; illana pudhu node.</li><li>get: ellaa tokens-um walk, missing-na -1.</li><li><b>Dry run:</b> \"/leet/code\" -&gt; [\"\", \"leet\", \"code\"]; \"leet\" irukku, \"code\" illa -&gt; create, true.</li></ol>",
    code: `static class FileSystem {
    static class Dir { Map<String, Dir> kids = new HashMap<>(); int val = -1; }
    Dir root = new Dir();

    public boolean createPath(String path, int value) {
        String[] parts = path.split("/");            // parts[0] = "" (leading slash)
        Dir cur = root;
        for (int i = 1; i < parts.length - 1; i++) {
            cur = cur.kids.get(parts[i]);
            if (cur == null) return false;           // parent folder illa
        }
        String last = parts[parts.length - 1];
        if (cur.kids.containsKey(last)) return false;  // already irukku
        Dir d = new Dir();
        d.val = value;
        cur.kids.put(last, d);
        return true;
    }
    public int get(String path) {
        String[] parts = path.split("/");
        Dir cur = root;
        for (int i = 1; i < parts.length; i++) {
            cur = cur.kids.get(parts[i]);
            if (cur == null) return -1;
        }
        return cur.val;
    }
}`,
    time: "O(L) per call (L = path length)", space: "O(total path chars)",
    followUp: "Delete folder / list children / in-memory file system (LeetCode 588) design-um same trie idea dhaan.",
  },
  /*PART3*/
]);
