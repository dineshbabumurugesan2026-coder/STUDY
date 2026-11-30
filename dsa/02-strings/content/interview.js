/* Strings: interview questions + GeeksforGeeks classics (not the LeetCode staples in problems.js). */
DSAKit.interview({
  intro: "<p>String round-la interviewer paakuradhu: <b>indexing careful-a pannureengala</b>, <b>Java String internals theriyuma</b> (immutability, StringBuilder), <b>frequency / two pointer / sliding window / KMP</b> eppo use pannanum nu solla mudiyudha. Ovvoru question-ku first neengale answer sollunga, apram open panni check pannunga. Kela GFG classics irukku: ellam page-laye explain panni Java solution kooda irukku.</p>",
  questions: [
    {
      q: "Java-la String yen immutable?",
      a: "<p>Moonu main reason:</p><ol><li><b>String pool</b>: <code>\"hello\"</code> literal-a pala variable share pannum. Oruthar change panna ellarukkum maarum, adhanala change panna allow pannala.</li><li><b>Security + HashMap key</b>: file path, URL, class name ellam String. Check panna apram value maara koodadhu. <code>hashCode()</code> oru murai calculate panni cache pannidalam, adhanala HashMap key-a fast.</li><li><b>Thread safe</b>: maaradha object-a lock illama share pannalam.</li></ol><p>Cost: ovvoru 'modification'-um pudhu String create pannum. Adhukku dhaan <code>StringBuilder</code>.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Loop-kulla s += c pannina yen O(n²) aagum?",
      a: "<p>String immutable, adhanala ovvoru <code>+=</code>-um pudhu char array allocate panni pazhaya content-a full-a copy pannum. Length 1, 2, 3 ... n copy → 1+2+...+n = n(n+1)/2 = <b>O(n²)</b>. <code>StringBuilder</code> internal buffer-a double panni grow pannum (amortized O(1) append), adhanala total O(n).</p><pre class=\"kit-code\"><code>StringBuilder sb = new StringBuilder();\nfor (char c : s.toCharArray()) sb.append(c);   // O(n) total\nString res = sb.toString();</code></pre><p>Note: loop illama oru line-la <code>a + b + c</code> ezhudhina compiler adha already optimize pannum. Problem loop-kulla dhaan.</p>",
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "== vs equals(): s1 == s2 eppo true, eppo false?",
      a: "<p><code>==</code> <b>reference</b> compare pannum (same object-a?), <code>equals()</code> <b>content</b> compare pannum.</p><pre class=\"kit-code\"><code>String a = \"hi\", b = \"hi\";\nString c = new String(\"hi\");\na == b        // true  (rendum pool-la same object)\na == c        // false (new = heap-la pudhu object)\na.equals(c)   // true\na == c.intern() // true</code></pre><p>Interview rule: String compare-ku eppavume <code>equals()</code>. Null safe-a venumna <code>Objects.equals(a, b)</code> or <code>\"abc\".equals(s)</code>.</p>",
      level: "Easy",
    },
    {
      q: "String vs StringBuilder vs StringBuffer: enna difference?",
      a: "<p><b>String</b>: immutable, thread safe, pool-la share aagum. <b>StringBuilder</b>: mutable, synchronized illa, fastest, single thread-ku idhu dhaan default. <b>StringBuffer</b>: mutable + ellaa method-um synchronized, adhanala slow; legacy multi-thread code-la mattum. DSA problem-la 99% <code>StringBuilder</code> dhaan.</p>",
      level: "Easy",
    },
    {
      q: "Frequency count-ku int[26] use pannanuma, HashMap use pannanuma?",
      a: "<p>Input lowercase a-z mattum na <code>int[26]</code>: index <code>c - 'a'</code>, O(1) access, boxing illa, cache friendly, space O(26) = O(1). ASCII full-a na <code>int[128]</code> (extended na 256). Unicode / words / periya alphabet na <code>HashMap&lt;Character, Integer&gt;</code>. Interviewer-kitta first kelunga: <i>\"Input lowercase English letters mattum dhaana?\"</i> Adhu oru nalla signal.</p><pre class=\"kit-code\"><code>int[] freq = new int[26];\nfor (char c : s.toCharArray()) freq[c - 'a']++;</code></pre>",
      level: "Easy", askedBy: "Google",
    },
    {
      q: "Anagram check: sorting vs counting, edhu better?",
      a: "<p><b>Sorting</b>: rendu string-um sort panni compare → O(n log n) time, O(n) space (char array). Simple, any charset-ku work aagum. <b>Counting</b>: s-ku ++, t-ku --, ellam 0-a irukkanum → O(n) time, O(1) space (26 size). Length different na first-e false return pannunga. Group Anagrams-la key-a sorted string or <code>\"#1#0#2...\"</code> count signature use pannalam; count signature O(n·k) vs sort O(n·k log k).</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Palindrome check-la non-alphanumeric characters-um case-um ignore pannanum na?",
      a: "<p>Two pointer: <code>left</code> start-la, <code>right</code> end-la. Letter/digit illadha char-a skip pannunga, apram <code>Character.toLowerCase</code> vachu compare. Pudhu cleaned string create pannama in-place panna O(1) space.</p><pre class=\"kit-code\"><code>boolean isPal(String s) {\n    int left = 0, right = s.length() - 1;\n    while (left &lt; right) {\n        while (left &lt; right &amp;&amp; !Character.isLetterOrDigit(s.charAt(left))) left++;\n        while (left &lt; right &amp;&amp; !Character.isLetterOrDigit(s.charAt(right))) right--;\n        if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) return false;\n        left++; right--;\n    }\n    return true;\n}</code></pre><p>Follow-up: \"oru char delete panna allow\" (Valid Palindrome II): mismatch vandha <code>(left+1, right)</code> or <code>(left, right-1)</code> range palindrome-a nu check pannunga, O(n).</p>",
      level: "Easy", askedBy: "Meta",
    },
    {
      q: "Longest palindromic substring-la expand around center: yen 2n-1 centers?",
      a: "<p>Odd length palindrome (\"aba\") oru char-a center-a vachirukkum: n centers. Even length (\"abba\") rendu char-ku naduvula center: n-1 centers. Total 2n-1. Ovvoru center-la irundhu left/right expand panni match aagura varai poga O(n), so total <b>O(n²) time, O(1) space</b>. DP table-um O(n²) time, aana O(n²) space, adhanala expand better. O(n) venumna <b>Manacher's algorithm</b> irukku: name sonnaale podhum, mostly code kekka maattaanga.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "KMP algorithm-la LPS array enna? Yen O(n + m)?",
      a: "<p><code>lps[i]</code> = pattern[0..i]-la <b>proper prefix-um suffix-um same-a irukura longest length</b>. Mismatch aana text pointer-a back pannama, pattern pointer-a <code>j = lps[j-1]</code>-ku jump pannrom: already match aana part-la reuse panna mudiyura prefix-a skip pannrom. Text pointer <code>i</code> back-e pogaadhu, <code>j</code> eththana murai kuraiyudho adhu munnaadi increase aana count-a thaandaadhu. Adhanala total O(n + m).</p><pre class=\"kit-code\"><code>int[] buildLps(String p) {\n    int[] lps = new int[p.length()];\n    int len = 0;\n    for (int i = 1; i &lt; p.length(); ) {\n        if (p.charAt(i) == p.charAt(len)) lps[i++] = ++len;\n        else if (len &gt; 0) len = lps[len - 1];   // fallback, i move aagadhu\n        else lps[i++] = 0;\n    }\n    return lps;\n}</code></pre><p>Example: \"aabaaab\" → lps = [0,1,0,1,2,2,3].</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Rabin-Karp-la spurious hit enna? Collision eppadi handle pannuvom?",
      a: "<p>Rolling hash: window hash-a O(1)-la update pannrom (left char-a remove, right char-a add). Hash match aana <b>string match aagidum nu guarantee illa</b>: different strings same hash kudukkalam (collision) = spurious hit. Adhanala hash match aana char by char verify pannanum. Big prime mod (1e9+7) use panna collision rare, average O(n + m). Worst case (ellam collision) O(n·m). Extra safety-ku double hashing (rendu mod). Multiple patterns / repeated substring (Repeated DNA, longest duplicate substring) problems-la Rabin-Karp KMP-a vida easy.</p>",
      level: "Medium",
    },
    {
      q: "KMP vs Z-algorithm vs Rabin-Karp: edha eppo use pannuveenga?",
      a: "<p><b>KMP</b>: single pattern, guaranteed O(n + m), LPS array Shortest Palindrome / repeated pattern maadhiri problems-ku kooda use aagum. <b>Z-algorithm</b>: <code>pattern + '$' + text</code> concat panni Z array; <code>Z[i] == m</code> na match. Code KMP-a vida konjam easy-a irukkum nu niraiya per feel pannuvaanga, same O(n + m). <b>Rabin-Karp</b>: rolling hash, multiple patterns / substring equality check / 2D matching-ku flexible, aana collision risk. Interview-la oru algo full-a ezhudha theriyanum (KMP or Z), mathadhu concept sonna podhum.</p>",
      level: "Medium",
    },
    {
      q: "Java-la s.indexOf(p) or s.contains(p) complexity enna?",
      a: "<p>Java <code>indexOf</code> naive search: worst case <b>O(n·m)</b> (e.g. text \"aaaa...ab\", pattern \"aa...ab\"). Practical inputs-la fast-a irukkum. Interviewer \"implement strStr\" nu ketta library use pannama naive-a ezhudhi, apram \"O(n + m) venuma? KMP pannalaama?\" nu offer pannunga.</p>",
      level: "Medium",
    },
    {
      q: "s2, s1-oda rotation-a nu eppadi O(n)-la check pannuvom?",
      a: "<p>Trick: <code>s1 + s1</code>-la ella rotation-um substring-a irukkum. \"abcd\" + \"abcd\" = \"abcdabcd\" → \"cdab\" ulla irukku. Length same-a irukkanum nu first check pannunga, illana \"ab\" vs \"a\" thappa true varum.</p><pre class=\"kit-code\"><code>boolean isRotation(String s1, String s2) {\n    return s1.length() == s2.length() &amp;&amp; (s1 + s1).contains(s2);\n}</code></pre><p>Strict O(n) venumna <code>contains</code>-ku badhila KMP use pannunga.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "atoi (String to Integer) implement pannum bodhu enna edge cases?",
      a: "<ol><li>Leading spaces skip pannanum.</li><li>Optional <code>+</code> / <code>-</code> sign (oru murai mattum).</li><li>Digit illadha char vandha stop.</li><li>Empty / spaces mattum / sign mattum → 0.</li><li><b>Overflow</b>: multiply pannradhukku munnaadi check pannunga.</li></ol><pre class=\"kit-code\"><code>if (res &gt; Integer.MAX_VALUE / 10 ||\n   (res == Integer.MAX_VALUE / 10 &amp;&amp; d &gt; 7))\n    return sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE;\nres = res * 10 + d;</code></pre><p>Long use panni ovvoru step-la clamp pannalaam, aana interviewer \"long illama?\" nu kepaanga, adhanala mela irukura check theriyanum.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "s.split(\" \") use panna enna trap irukku?",
      a: "<p>Multiple spaces irundha empty strings varum: <code>\"a  b\".split(\" \")</code> → [\"a\", \"\", \"b\"]. Leading space irundha first element \"\" aagum. Fix: <code>s.trim().split(\"\\\\s+\")</code>. Aana interviewer \"Reverse Words in a String\"-la library illama kepaanga: two pointer vachu right-la irundhu word word-a eduthu StringBuilder-la append pannunga. Adhuvum split regex compile cost irukku, tight loop-la avoid pannunga.</p>",
      level: "Easy",
    },
    {
      q: "substring() complexity enna? O(1)-a?",
      a: "<p>Java 7u6-ku apram <code>substring(i, j)</code> pudhu char array create panni copy pannum: <b>O(j - i)</b> time and space. (Pazhaya Java-la original array-a share pannum, memory leak problem irundhadhu, adhanala maathittaanga.) So loop-kulla substring create panni HashSet-la podradhu O(n·k). Interview-la idha sonna \"internals theriyum\" nu impress aagum. Index pass panni compare pannradhu or rolling hash cheap.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Output predict pannunga: System.out.println(1 + 2 + \"3\" + 4 + 5);",
      a: "<p>Left to right evaluate aagum. <code>1 + 2</code> = 3 (int), apram <code>3 + \"3\"</code> = \"33\" (String aagiduchu), apram \"334\", \"3345\". Answer: <b>3345</b>.</p><p>Innoru trap: <code>String s = \"a\"; s.concat(\"b\"); System.out.println(s);</code> → <b>a</b>. concat pudhu String return pannum, s maaradhu (immutable). <code>s = s.concat(\"b\")</code> nu assign pannanum.</p><p>Innum: <code>'a' + 'b'</code> → 195 (char + char = int), String illa.</p>",
      level: "Easy",
    },
    {
      q: "Unicode / emoji input vandha charAt() vachu reverse panna enna aagum?",
      a: "<p>Java char = 16-bit UTF-16 unit. Emoji maadhiri characters <b>surrogate pair</b> (rendu char) use pannum. charAt-by-charAt reverse panna pair-oda order thirumbi, garbage character varum. Fix: <code>new StringBuilder(s).reverse()</code> surrogate pairs-a handle pannum, or <code>s.codePoints()</code> use pannunga. Interview-la \"input ASCII dhaana?\" nu kelunga: indha question kekuradhe nalla candidate sign.</p>",
      level: "Hard",
    },
    {
      q: "Longest substring without repeating characters: brute force-la irundhu optimal-ku eppadi poveenga?",
      a: "<p><b>Brute</b>: ella substring O(n²) × unique check O(n) = O(n³). <b>Better</b>: ovvoru start-la irundhu set vachu extend, repeat vandha break → O(n²). <b>Optimal</b>: sliding window. <code>last[c]</code> = c kadaisiya paatha index. Repeat vandha <code>left = max(left, last[c] + 1)</code>; max yen na left back-ku poga koodadhu (\"abba\" case).</p><pre class=\"kit-code\"><code>int longest(String s) {\n    int[] last = new int[128];\n    Arrays.fill(last, -1);\n    int left = 0, best = 0;\n    for (int right = 0; right &lt; s.length(); right++) {\n        char c = s.charAt(right);\n        left = Math.max(left, last[c] + 1);   // repeat-a thaandi left-a nagathu\n        last[c] = right;\n        best = Math.max(best, right - left + 1);\n    }\n    return best;\n}</code></pre><p>Follow-up: \"at most k distinct\" → freq map + distinct count vachu shrink.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Minimum Window Substring-la 'formed' / 'need' counter yen venum?",
      a: "<p>Ovvoru step-um 26/128 size freq array-a full-a compare panna O(n·128) aagum. Adhukku badhila <code>need</code> = innum eththana required characters missing nu oru int vachukonga. Right expand: <code>freq[c]-- &gt; 0</code> na need--. <code>need == 0</code> aana window valid; left-a shrink panni minimum update. Left char remove panna <code>++freq[c] &gt; 0</code> na need++. Ippo ovvoru step-um O(1), total O(n + m).</p>",
      level: "Hard", askedBy: "Meta",
    },
    {
      q: "Decode String (\"3[a2[c]]\"): stack vs recursion, edhu choose pannuveenga?",
      a: "<p>Rendume O(output length). <b>Rendu stack</b>: count stack + StringBuilder stack. <code>[</code> vandha current count-um current string-um push panni reset. <code>]</code> vandha pop panni <code>prev + cur × k</code>. <b>Recursion</b>: <code>[</code> paatha recursive call, <code>]</code>-la return; code chinnadhu aana deep nesting-la stack overflow risk. Iterative stack safe nu explain pannunga. Edge: multi-digit count (\"12[a]\") → <code>k = k*10 + d</code>.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Encode and Decode list of strings: delimiter use pannalaama?",
      a: "<p>Simple delimiter (\",\" or \"#\") strings-kulla kooda varalaam, adhanala break aagum. Safe way: <b>length prefix</b>: ovvoru string-ku <code>len + '#' + str</code>. Decode pannumbodhu '#' varai number read panni, adhukku apram exactly len chars edunga. String-kulla '#' irundhaalum problem illa, yena length-a vachu dhaan cut pannrom. HTTP chunked encoding, protobuf idhe idea.</p><pre class=\"kit-code\"><code>String encode(List&lt;String&gt; strs) {\n    StringBuilder sb = new StringBuilder();\n    for (String s : strs) sb.append(s.length()).append('#').append(s);\n    return sb.toString();\n}</code></pre>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Stream-a characters varudhu: ovvoru point-laiyum first non-repeating character sollanum. Eppadi?",
      a: "<p><code>freq[26]</code> + <code>Queue&lt;Character&gt;</code>. Pudhu char vandha freq++ panni queue-la add. Apram queue front-oda freq &gt; 1 na poll pannikitte irunga. Queue front dhaan answer, empty na '#'. Ovvoru char-um queue-la oru murai dhaan add/remove aagum → amortized O(1) per char. LinkedHashMap kooda use pannalaam.</p><pre class=\"kit-code\"><code>String firstNonRepeating(String s) {\n    int[] freq = new int[26];\n    Deque&lt;Character&gt; q = new ArrayDeque&lt;&gt;();\n    StringBuilder sb = new StringBuilder();\n    for (char c : s.toCharArray()) {\n        freq[c - 'a']++;\n        q.offer(c);\n        while (!q.isEmpty() &amp;&amp; freq[q.peek() - 'a'] &gt; 1) q.poll();\n        sb.append(q.isEmpty() ? '#' : q.peek());\n    }\n    return sb.toString();\n}</code></pre>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "String.hashCode() eppadi calculate aagudhu? Yen 31?",
      a: "<p><code>h = s[0]·31^(n-1) + s[1]·31^(n-2) + ... + s[n-1]</code>, int overflow wrap aagum. 31 odd prime: collision kuraiyum, and <code>31 * h = (h &lt;&lt; 5) - h</code> nu JVM fast-a compute pannum. Idhe polynomial hash dhaan Rabin-Karp-oda base. Note: \"Aa\" and \"BB\" same hashCode (2112): collision real, adhanala HashMap equals() kooda check pannum.</p>",
      level: "Medium",
    },
    {
      q: "Search box autocomplete design pannanum: prefix match-ku enna data structure?",
      a: "<p><b>Trie</b>: ovvoru node-la children (26 array or HashMap) + isEnd + optional top-k suggestions cache. Prefix type panna O(prefix length)-la node-ku poyidalam, apram DFS or cached top-k return. Sorted list + binary search kooda work aagum (prefix range kandupidikka), aana insert costly. Scale-la: top-k ovvoru node-la precompute, frequency update offline, sharding by prefix. String topic-la irundhu design-ku pogum bodhu idhu dhaan bridge question.</p>",
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "String problem-la common bugs enna? Submit pannradhukku munnaadi enna check pannuveenga?",
      a: "<ul><li>Empty string \"\" and single char: loop ulla pogaama correct answer varudha?</li><li>Off-by-one: <code>substring(i, j)</code>-la j exclusive; <code>right - left + 1</code> window length.</li><li>Case sensitivity: 'A' vs 'a', <code>c - 'a'</code> uppercase-ku negative index → ArrayIndexOutOfBounds.</li><li>Loop-la <code>+=</code> → StringBuilder.</li><li>Overflow (atoi, multiply strings): long or pre-check.</li><li>Leading zeros (add/multiply strings output-la \"000\" → \"0\").</li></ul><p>Dry run-ku oru normal case, oru empty, oru all-same-char (\"aaaa\") case eduthu podunga.</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Remove Duplicates", source: "GFG: Remove Duplicates", difficulty: "Easy", pattern: "seen array", scenario: "First occurrence mattum vachukanum",
      question: "<p>String <code>s</code> kudupaanga. Ovvoru character-oda <b>first occurrence</b> mattum vachu, mathadhu ellam remove panni, original order maaraama return pannanum.</p>",
      example: "Input: s = \"geEksforGEeks\"\nOutput: \"geEksforG\"\nWhy: 'e','k','s','G','E' repeat aanadhu remove; case sensitive",
      approach: "<ol><li><code>boolean[256] seen</code> vachukonga (ASCII, case sensitive).</li><li>Left to right poreenga; <code>seen[c]</code> false na StringBuilder-la append panni true pannunga.</li><li>Already seen na skip. Order automatic-a preserve aagum.</li><li>HashSet-um work aagum, aana array fast and O(1) space (fixed 256).</li></ol>",
      code: `String removeDups(String s) {
    boolean[] seen = new boolean[256];
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        if (!seen[c]) {          // first time paakurom
            seen[c] = true;
            sb.append(c);
        }
    }
    return sb.toString();
}`,
      time: "O(n)", space: "O(1) extra (256 array) + output",
    },
    {
      no: 2, title: "Non Repeating Character", source: "GFG: Non Repeating Character", difficulty: "Easy", pattern: "frequency array, two pass", scenario: "First unique character",
      question: "<p>Lowercase string-la <b>first non-repeating character</b> return pannanum. Ellam repeat aana <code>'$'</code> return pannanum.</p>",
      example: "Input: s = \"geeksforgeeks\"\nOutput: 'f'\nInput: s = \"racecar\"\nOutput: 'e'\nInput: s = \"aabb\"\nOutput: '$'",
      approach: "<ol><li>Brute: ovvoru char-um mathadhu ellathoda compare → O(n²).</li><li>Optimal: pass 1-la <code>freq[26]</code> count pannunga.</li><li>Pass 2-la string order-laye pōi, <code>freq == 1</code> aana first char return. String order-la check pannradhu mukkiyam, alphabet order-la illa.</li></ol>",
      code: `char nonRepeatingChar(String s) {
    int[] freq = new int[26];
    for (char c : s.toCharArray()) freq[c - 'a']++;
    for (char c : s.toCharArray()) {
        if (freq[c - 'a'] == 1) return c;   // string order-la first unique
    }
    return '$';
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Stream-a vandha? Queue + freq vachu ovvoru step-la answer (interview questions-la paarunga).",
    },
    {
      no: 3, title: "Check if strings are rotations of each other", source: "GFG: Check if strings are rotations of each other or not", difficulty: "Easy", pattern: "s + s trick", scenario: "Rotation check",
      question: "<p>Rendu string <code>s1</code>, <code>s2</code>. s2, s1-oda rotation-a (left or right, any number of places) nu sollanum.</p>",
      example: "Input: s1 = \"abcd\", s2 = \"cdab\"\nOutput: true\nInput: s1 = \"aab\", s2 = \"aba\"\nOutput: true\nInput: s1 = \"abcd\", s2 = \"acbd\"\nOutput: false",
      approach: "<ol><li>Brute: ovvoru rotation-um generate panni compare → O(n²).</li><li>Trick: <code>s1 + s1</code>-la s1-oda ella rotation-um substring-a irukkum.</li><li>Length same-a irukkanum nu first check.</li><li>Guaranteed O(n)-ku KMP vachu search pannrom (library contains worst case O(n²)).</li></ol>",
      code: `boolean areRotations(String s1, String s2) {
    if (s1.length() != s2.length()) return false;
    String text = s1 + s1;
    // KMP: s2-a text-la thedu
    int m = s2.length();
    if (m == 0) return true;
    int[] lps = new int[m];
    for (int i = 1, len = 0; i < m; ) {
        if (s2.charAt(i) == s2.charAt(len)) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < text.length(); ) {
        if (text.charAt(i) == s2.charAt(j)) {
            i++; j++;
            if (j == m) return true;
        } else if (j > 0) j = lps[j - 1];
        else i++;
    }
    return false;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 4, title: "Check if string is rotated by two places", source: "GFG: Check if string is rotated by two places", difficulty: "Easy", pattern: "index arithmetic", scenario: "Fixed rotation check",
      question: "<p><code>s2</code>, <code>s1</code>-a exactly <b>2 places</b> left or right rotate panni kidaikkuma nu sollanum.</p>",
      example: "Input: s1 = \"amazon\", s2 = \"azonam\"\nOutput: true   (left rotate by 2)\nInput: s1 = \"amazon\", s2 = \"onamaz\"\nOutput: true   (right rotate by 2)\nInput: s1 = \"geeksforgeeks\", s2 = \"geeksgeeksfor\"\nOutput: false",
      approach: "<ol><li>Length different na false.</li><li>Left rotate by 2: <code>s2[i] == s1[(i + 2) % n]</code> ella i-kum.</li><li>Right rotate by 2: <code>s2[i] == s1[(i - 2 + n) % n]</code>.</li><li>Pudhu string create pannama index math vachu compare: O(1) extra space.</li><li>n &lt; 2 edge case: modulo handle pannum (n = 1 na rotate panna same string).</li></ol>",
      code: `boolean isRotated(String s1, String s2) {
    int n = s1.length();
    if (n != s2.length()) return false;
    if (n == 0) return true;
    boolean left = true, right = true;
    for (int i = 0; i < n; i++) {
        if (s2.charAt(i) != s1.charAt((i + 2) % n)) left = false;
        if (s2.charAt(i) != s1.charAt(((i - 2) % n + n) % n)) right = false;
    }
    return left || right;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 5, title: "Roman Number to Integer", source: "GFG: Roman Number to Integer", difficulty: "Easy", pattern: "look-ahead parsing", scenario: "String parsing",
      question: "<p>Valid Roman numeral string (I, V, X, L, C, D, M) kudupaanga, adha integer-a convert pannanum.</p>",
      example: "Input: s = \"MCMIV\"\nOutput: 1904   (M=1000, CM=900, IV=4)\nInput: s = \"XLIX\"\nOutput: 49",
      approach: "<ol><li>Ovvoru symbol-ku value map pannunga.</li><li>Rule: current value adutha value-a vida chinnadhu na subtract (IV = 5 - 1), illana add.</li><li>Left to right oru pass: <code>val(i) &lt; val(i+1)</code> na <code>res -= val(i)</code>, illana <code>res += val(i)</code>.</li><li>Dry run \"MCMIV\": +1000, C&lt;M → -100, +1000, I&lt;V → -1, +5 = 1904.</li></ol>",
      code: `int romanToDecimal(String s) {
    int res = 0;
    for (int i = 0; i < s.length(); i++) {
        int cur = val(s.charAt(i));
        if (i + 1 < s.length() && cur < val(s.charAt(i + 1))) res -= cur;   // IV, IX, XC...
        else res += cur;
    }
    return res;
}
int val(char c) {
    switch (c) {
        case 'I': return 1;
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        case 'M': return 1000;
        default: return 0;
    }
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 6, title: "Convert to Roman No", source: "GFG: Convert to Roman No", difficulty: "Easy", pattern: "greedy with table", scenario: "Number to string build",
      question: "<p>Integer <code>n</code> (1 ≤ n ≤ 3999) kudupaanga, adha Roman numeral string-a convert pannanum.</p>",
      example: "Input: n = 1994\nOutput: \"MCMXCIV\"\nInput: n = 58\nOutput: \"LVIII\"",
      approach: "<ol><li>Subtractive pairs-ayum (CM, CD, XC, XL, IX, IV) table-la serthu, periya value-la irundhu chinna value-ku 13 entries.</li><li>Greedy: n &gt;= value irukura varai symbol append panni n -= value.</li><li>Rupee note change kudukura maadhiri: periya note first.</li><li>StringBuilder use pannunga, <code>+=</code> illa.</li></ol>",
      code: `String convertToRoman(int n) {
    int[] vals = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};
    String[] syms = {"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"};
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < vals.length; i++) {
        while (n >= vals[i]) {        // periya note first
            sb.append(syms[i]);
            n -= vals[i];
        }
    }
    return sb.toString();
}`,
      time: "O(1) (max ~15 symbols)", space: "O(1)",
    },
    {
      no: 7, title: "Case-specific Sorting", source: "GFG: Case-specific Sorting", difficulty: "Easy", pattern: "counting sort per group", scenario: "Positions fixed, values sort",
      question: "<p>Upper and lower case letters kalandha string. Uppercase letters-a thanniya sort pannanum, lowercase-a thanniya sort pannanum, aana <b>ovvoru position-oda case maara koodadhu</b> (uppercase irundha idathula uppercase dhaan varanum).</p>",
      example: "Input: s = \"defRTSersUXI\"\nOutput: \"deeIRSfrsTUX\"",
      approach: "<ol><li>Rendu count array: <code>upper[26]</code>, <code>lower[26]</code>.</li><li>Rendaavadhu pass-la position uppercase na upper-la adutha chinna letter edunga, lowercase na lower-la irundhu.</li><li>Counting sort maadhiri, adhanala O(n) (sort pannina O(n log n)).</li></ol>",
      code: `String caseSort(String s) {
    int[] upper = new int[26], lower = new int[26];
    for (char c : s.toCharArray()) {
        if (Character.isUpperCase(c)) upper[c - 'A']++;
        else lower[c - 'a']++;
    }
    StringBuilder sb = new StringBuilder();
    int u = 0, l = 0;   // adutha available letter pointer
    for (char c : s.toCharArray()) {
        if (Character.isUpperCase(c)) {
            while (upper[u] == 0) u++;
            sb.append((char) ('A' + u));
            upper[u]--;
        } else {
            while (lower[l] == 0) l++;
            sb.append((char) ('a' + l));
            lower[l]--;
        }
    }
    return sb.toString();
}`,
      time: "O(n)", space: "O(n) output",
    },
    {
      no: 8, title: "Add Binary Strings", source: "GFG: Add Binary Strings", difficulty: "Medium", pattern: "right to left with carry", scenario: "Big number arithmetic on strings",
      question: "<p>Rendu binary string <code>s1</code>, <code>s2</code> (length 10<sup>6</sup> varaikkum, leading zeros irukkalam). Sum-a binary string-a return pannanum, <b>leading zeros illama</b>.</p>",
      example: "Input: s1 = \"1101\", s2 = \"111\"\nOutput: \"10100\"\nInput: s1 = \"00100\", s2 = \"010\"\nOutput: \"110\"",
      approach: "<ol><li>Integer-a convert panna overflow (10<sup>6</sup> bits!). Adhanala school addition maadhiri.</li><li><code>i</code>, <code>j</code> rendu string-oda end-la. <code>sum = carry + bit(i) + bit(j)</code>; append <code>sum % 2</code>, <code>carry = sum / 2</code>.</li><li>Loop: i &gt;= 0 or j &gt;= 0 or carry &gt; 0.</li><li>StringBuilder-la reverse order-la irukkum: reverse pannunga, apram leading zeros strip; ellam zero na \"0\".</li></ol>",
      code: `String addBinary(String s1, String s2) {
    StringBuilder sb = new StringBuilder();
    int i = s1.length() - 1, j = s2.length() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry > 0) {
        int sum = carry;
        if (i >= 0) sum += s1.charAt(i--) - '0';
        if (j >= 0) sum += s2.charAt(j--) - '0';
        sb.append((char) ('0' + sum % 2));
        carry = sum / 2;
    }
    sb.reverse();
    int k = 0;
    while (k < sb.length() - 1 && sb.charAt(k) == '0') k++;   // leading zeros remove
    return sb.length() == 0 ? "0" : sb.substring(k);
}`,
      time: "O(max(n, m))", space: "O(max(n, m))",
    },
    {
      no: 9, title: "Multiply two strings", source: "GFG: Multiply two strings", difficulty: "Medium", pattern: "grade-school multiplication", scenario: "Big number product with sign",
      question: "<p>Rendu number string <code>s1</code>, <code>s2</code> (negative-a irukkalam, leading zeros irukkalam). Product-a string-a return pannanum. BigInteger use panna koodadhu.</p>",
      example: "Input: s1 = \"0033\", s2 = \"2\"\nOutput: \"66\"\nInput: s1 = \"11\", s2 = \"23\"\nOutput: \"253\"\nInput: s1 = \"-12\", s2 = \"5\"\nOutput: \"-60\"",
      approach: "<ol><li>Sign handle: '-' irundha strip panni negative flag toggle.</li><li><code>res[n + m]</code> int array. Digit i × digit j position <code>i + j + 1</code>-la add aagum; carry <code>i + j</code>-ku pogum.</li><li>Right to left loop panni ovvoru step-la carry update, so array-la overflow illa.</li><li>Leading zeros skip panni string build. Result \"0\" na sign podaadheenga (\"-0\" thappu).</li></ol>",
      code: `String multiplyStrings(String s1, String s2) {
    boolean neg = false;
    if (s1.charAt(0) == '-') { neg = !neg; s1 = s1.substring(1); }
    if (s2.charAt(0) == '-') { neg = !neg; s2 = s2.substring(1); }
    int n = s1.length(), m = s2.length();
    int[] res = new int[n + m];
    for (int i = n - 1; i >= 0; i--) {
        for (int j = m - 1; j >= 0; j--) {
            int mul = (s1.charAt(i) - '0') * (s2.charAt(j) - '0');
            int sum = mul + res[i + j + 1];
            res[i + j + 1] = sum % 10;   // indha position digit
            res[i + j] += sum / 10;      // carry left-ku
        }
    }
    StringBuilder sb = new StringBuilder();
    for (int d : res) {
        if (sb.length() == 0 && d == 0) continue;   // leading zero skip
        sb.append(d);
    }
    if (sb.length() == 0) return "0";
    return neg ? "-" + sb : sb.toString();
}`,
      time: "O(n·m)", space: "O(n + m)",
    },
    {
      no: 10, title: "Column name from a given column number", source: "GFG: Column name from a given column number", difficulty: "Medium", pattern: "base-26 without zero", scenario: "Number to string conversion",
      question: "<p>Excel column number <code>n</code> kudupaanga (1 = A, 26 = Z, 27 = AA, 28 = AB ...). Column name return pannanum.</p>",
      example: "Input: n = 28\nOutput: \"AB\"\nInput: n = 52\nOutput: \"AZ\"\nInput: n = 702\nOutput: \"ZZ\"",
      approach: "<ol><li>Normal base 26 maadhiri thonum, aana idhula 0 digit illa (A..Z = 1..26). Adhu dhaan trap.</li><li>Fix: ovvoru step-la first <code>n--</code> panni 0-based aakkunga, apram <code>n % 26</code> letter, <code>n / 26</code> next.</li><li>Dry run 52: n=51 → 51%26=25 'Z', n=1 → n=0 → 'A' → reverse \"AZ\".</li><li>n-- illama panna 26 → \"A@\" maadhiri garbage varum.</li></ol>",
      code: `String colName(long n) {
    StringBuilder sb = new StringBuilder();
    while (n > 0) {
        n--;                                   // 1-based-a 0-based aakku
        sb.append((char) ('A' + (int) (n % 26)));
        n /= 26;
    }
    return sb.reverse().toString();
}`,
      time: "O(log₍26₎ n)", space: "O(log₍26₎ n)",
    },
    {
      no: 11, title: "Recursively remove all adjacent duplicates", source: "GFG: Recursively remove all adjacent duplicates", difficulty: "Medium", pattern: "repeat until stable", scenario: "Adjacent duplicates removal (full runs)",
      question: "<p>String-la adjacent-a same character irundha <b>andha run full-a</b> remove pannanum. Remove panna apram pudhusa adjacent duplicates vandha adhaiyum remove pannanum, innum remove panna mudiyaadha varai.</p>",
      example: "Input: s = \"geeksforgeek\"\nOutput: \"gksforgk\"\nInput: s = \"abccbccba\"\nOutput: \"\"\nWhy: abccbccba → abbba → aa → \"\"",
      approach: "<ol><li>Oru pass: i-la irundhu same char run-oda end j kandupidi. Run length 1 na keep, &gt;= 2 na full run drop.</li><li>Pass mudinju length maarala na stop, illana again pass.</li><li>Yen simple stack podhaadhu? Stack 'pair'-a cancel pannum, aana inga runs ellaam ore round-la remove aaganum: \"acbbcc\" → \"ac\" (bb, cc rendum ore round). Naive stack \"a\" kudukkum, thappu.</li><li>Ovvoru pass O(n), max O(n) passes → worst O(n²); n ≤ 10<sup>5</sup> practical-a fast-a mudiyum, yena ovvoru pass-um niraiya chars remove pannum.</li></ol>",
      code: `String rremove(String s) {
    while (true) {
        StringBuilder sb = new StringBuilder();
        int n = s.length(), i = 0;
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) j++;   // run end
            if (j - i == 1) sb.append(s.charAt(i));           // single na keep
            i = j;
        }
        if (sb.length() == n) return s;                       // edhuvum maarala
        s = sb.toString();
    }
}`,
      time: "O(n²) worst, usually near O(n)", space: "O(n)",
    },
    {
      no: 12, title: "Longest K unique characters substring", source: "GFG: Longest K unique characters substring", difficulty: "Medium", pattern: "variable sliding window", scenario: "Exactly k distinct characters",
      question: "<p>Lowercase string <code>s</code>, integer <code>k</code>. <b>Exactly k distinct</b> characters irukura longest substring-oda length return pannanum. Illana -1.</p>",
      example: "Input: s = \"aabacbebebe\", k = 3\nOutput: 7   (\"cbebebe\")\nInput: s = \"aaaa\", k = 2\nOutput: -1",
      approach: "<ol><li>Brute: ella substring + distinct count → O(n²).</li><li>Sliding window: right-a expand panni <code>freq[c]++</code>; 0-la irundhu 1 aana <code>distinct++</code>.</li><li><code>distinct &gt; k</code> aana left-a shrink, freq 0 aana distinct--.</li><li><code>distinct == k</code> aana length update. Ovvoru char max 2 murai touch → O(n).</li></ol>",
      code: `int longestKSubstr(String s, int k) {
    int[] freq = new int[26];
    int left = 0, distinct = 0, best = -1;
    for (int right = 0; right < s.length(); right++) {
        if (freq[s.charAt(right) - 'a']++ == 0) distinct++;
        while (distinct > k) {                              // too many, shrink
            if (--freq[s.charAt(left) - 'a'] == 0) distinct--;
            left++;
        }
        if (distinct == k) best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "At most k distinct venumna `distinct <= k` condition-la update pannunga.",
    },
    {
      no: 13, title: "Smallest distinct window", source: "GFG: Smallest distinct window", difficulty: "Medium", pattern: "shrinking sliding window", scenario: "Window must contain all distinct chars",
      question: "<p>String <code>s</code>-la irukura <b>ella distinct characters-um</b> kandippa irukura smallest substring-oda length return pannanum.</p>",
      example: "Input: s = \"aabcbcdbca\"\nOutput: 4   (\"dbca\")\nInput: s = \"aaab\"\nOutput: 2   (\"ab\")",
      approach: "<ol><li>First pass: total distinct count <code>need</code> kandupidi.</li><li>Right expand, freq++ ; pudhu char (0 → 1) na <code>have++</code>.</li><li><code>have == need</code> irukura varai left shrink panni min length update; left char freq 0 aana have--.</li><li>Minimum Window Substring-oda special case: target = string-oda distinct set.</li></ol>",
      code: `int findSubString(String s) {
    int[] seen = new int[256];
    int need = 0;
    for (char c : s.toCharArray()) if (seen[c]++ == 0) need++;
    int[] freq = new int[256];
    int left = 0, have = 0, best = Integer.MAX_VALUE;
    for (int right = 0; right < s.length(); right++) {
        if (freq[s.charAt(right)]++ == 0) have++;
        while (have == need) {                               // valid, shrink try pannu
            best = Math.min(best, right - left + 1);
            if (--freq[s.charAt(left)] == 0) have--;
            left++;
        }
    }
    return s.isEmpty() ? 0 : best;
}`,
      time: "O(n)", space: "O(1) (256 array)",
    },
    {
      no: 14, title: "Permutations of a given string", source: "GFG: Permutations of a given string", difficulty: "Medium", pattern: "backtracking with duplicate skip", scenario: "Unique permutations, sorted order",
      question: "<p>String <code>s</code>-oda ella <b>unique</b> permutations-um lexicographically sorted order-la return pannanum. Duplicate characters irukkalam.</p>",
      example: "Input: s = \"ABC\"\nOutput: [ABC, ACB, BAC, BCA, CAB, CBA]\nInput: s = \"AAB\"\nOutput: [AAB, ABA, BAA]",
      approach: "<ol><li>Chars-a sort pannunga, apram backtracking: ovvoru position-ku unused char choose.</li><li>Duplicate skip rule: <code>chars[i] == chars[i-1]</code> and <code>!used[i-1]</code> na skip; same value-a same position-la rendu murai podaama thadukkum.</li><li>Sorted input + left to right choose → output automatic-a sorted, separate sort venaam.</li><li>HashSet-la potu dedupe pannalaam, aana adhu duplicate work-a pannittu apram throw pannum.</li></ol>",
      code: `List<String> findPermutation(String s) {
    char[] chars = s.toCharArray();
    Arrays.sort(chars);
    List<String> res = new ArrayList<>();
    permute(chars, new boolean[chars.length], new StringBuilder(), res);
    return res;
}
void permute(char[] chars, boolean[] used, StringBuilder cur, List<String> res) {
    if (cur.length() == chars.length) { res.add(cur.toString()); return; }
    for (int i = 0; i < chars.length; i++) {
        if (used[i]) continue;
        if (i > 0 && chars[i] == chars[i - 1] && !used[i - 1]) continue;   // duplicate skip
        used[i] = true;
        cur.append(chars[i]);
        permute(chars, used, cur, res);
        cur.deleteCharAt(cur.length() - 1);   // backtrack
        used[i] = false;
    }
}`,
      time: "O(n · n!)", space: "O(n) recursion + output",
    },
    {
      no: 15, title: "Search Pattern (Rabin-Karp Algorithm)", source: "GFG: Search Pattern (Rabin-Karp Algorithm)", difficulty: "Medium", pattern: "rolling hash", scenario: "All occurrences of pattern",
      question: "<p>Text <code>txt</code>-la pattern <code>pat</code> varra <b>ella starting positions</b>-um (1-based) return pannanum, Rabin-Karp use panni.</p>",
      example: "Input: txt = \"birthdayboy\", pat = \"birth\"\nOutput: [1]\nInput: txt = \"geeksforgeeks\", pat = \"geek\"\nOutput: [1, 9]",
      approach: "<ol><li>Hash = polynomial: <code>h = h * BASE + c</code> mod MOD.</li><li>Pattern hash-um first window hash-um calculate. <code>pw = BASE^(m-1) % MOD</code>.</li><li>Slide: left char contribution remove <code>(h - txt[i-m]·pw)</code>, shift <code>× BASE</code>, right char add. Negative aagaama <code>+ MOD</code>.</li><li>Hash match aana char by char verify (spurious hit avoid). Average O(n + m).</li></ol>",
      code: `List<Integer> search(String pat, String txt) {
    final long MOD = 1_000_000_007L, BASE = 256;
    int n = txt.length(), m = pat.length();
    List<Integer> res = new ArrayList<>();
    if (m == 0 || m > n) return res;
    long ph = 0, th = 0, pw = 1;
    for (int i = 0; i < m - 1; i++) pw = pw * BASE % MOD;
    for (int i = 0; i < m; i++) {
        ph = (ph * BASE + pat.charAt(i)) % MOD;
        th = (th * BASE + txt.charAt(i)) % MOD;
    }
    for (int i = 0; i + m <= n; i++) {
        if (ph == th && txt.regionMatches(i, pat, 0, m)) res.add(i + 1);   // verify
        if (i + m < n) {
            th = (th - txt.charAt(i) * pw % MOD + MOD) % MOD;   // left char remove
            th = (th * BASE + txt.charAt(i + m)) % MOD;         // right char add
        }
    }
    return res;
}`,
      time: "O(n + m) average, O(n·m) worst", space: "O(1) extra",
    },
    {
      no: 16, title: "Search Pattern (Z-algorithm)", source: "GFG: Search Pattern (Z-algorithm)", difficulty: "Medium", pattern: "Z array", scenario: "Linear-time pattern matching without LPS",
      question: "<p>Text-la pattern varra ella starting positions (1-based) Z-algorithm use panni O(n + m)-la kandupidikkanum.</p>",
      example: "Input: txt = \"batmanandrobinarebat\", pat = \"bat\"\nOutput: [1, 18]\nInput: txt = \"abesdu\", pat = \"edu\"\nOutput: []",
      approach: "<ol><li><code>s = pat + '$' + txt</code> ('$' text-la varaadha separator).</li><li><code>Z[i]</code> = i-la start aagura substring s-oda prefix-oda eththana chars match aagudhu.</li><li><code>[l, r]</code> Z-box: already match aana right-most window. i box-kulla irundha <code>Z[i] = min(r - i + 1, Z[i - l])</code>-la start panni apram extend, so re-compare kammi → O(n + m).</li><li><code>Z[i] == m</code> na match; text position = <code>i - m - 1</code> (0-based), +1 for 1-based.</li></ol>",
      code: `List<Integer> zSearch(String txt, String pat) {
    String s = pat + "$" + txt;
    int len = s.length(), m = pat.length();
    int[] z = new int[len];
    List<Integer> res = new ArrayList<>();
    for (int i = 1, l = 0, r = 0; i < len; i++) {
        if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);         // box-la irundhu reuse
        while (i + z[i] < len && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;
        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }        // box extend
        if (z[i] == m && m > 0) res.add(i - m - 1 + 1);
    }
    return res;
}`,
      time: "O(n + m)", space: "O(n + m)",
    },
    {
      no: 17, title: "Longest Prefix Suffix", source: "GFG: Longest Prefix Suffix", difficulty: "Hard", pattern: "KMP LPS array", scenario: "Prefix = suffix length",
      question: "<p>String <code>s</code>-la <b>proper prefix</b>-um (full string illa) <b>suffix</b>-um same-a irukura longest length return pannanum. Overlap aagalam.</p>",
      example: "Input: s = \"abab\"\nOutput: 2   (\"ab\")\nInput: s = \"aaaa\"\nOutput: 3   (\"aaa\", overlap ok)\nInput: s = \"abc\"\nOutput: 0",
      approach: "<ol><li>Brute: ovvoru length L = n-1 .. 1, prefix == suffix check → O(n²).</li><li>Idhu exact-a KMP-oda <code>lps[n-1]</code>.</li><li><code>len</code> = ippo match aana prefix length. Match aana <code>len++</code>, <code>lps[i] = len</code>.</li><li>Mismatch aana <code>len = lps[len - 1]</code>: adutha chinna prefix-suffix candidate-ku jump, i increase pannama. len 0 aana <code>lps[i] = 0, i++</code>.</li><li>Dry run \"aabaaab\": lps = [0,1,0,1,2,2,3] → answer 3 (\"aab\").</li></ol>",
      code: `int lps(String s) {
    int n = s.length();
    if (n == 0) return 0;
    int[] lps = new int[n];
    int len = 0, i = 1;
    while (i < n) {
        if (s.charAt(i) == s.charAt(len)) {
            lps[i++] = ++len;              // match: extend
        } else if (len > 0) {
            len = lps[len - 1];            // fallback, i same
        } else {
            lps[i++] = 0;
        }
    }
    return lps[n - 1];
}`,
      time: "O(n)", space: "O(n)",
      followUp: "Idhe LPS vachu Shortest Palindrome (s + '#' + reverse(s)) and 'string is k-times repeated pattern-a?' (n % (n - lps) == 0) solve pannalaam.",
    },
  ],
});
