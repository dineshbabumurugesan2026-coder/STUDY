/* Interview questions + GFG problems for Bit Manipulation. */
DSAKit.interview({
  intro: "<p>Bit manipulation questions chinna-va irukkum, aana interviewer unga <b>fundamentals</b>-a check pannuvaanga: shift, XOR, two's complement, precedence bug ellam. Ovvoru question-kum mudhalla neengale answer sollunga (binary-la ezhudhi dry run pannunga), apram open panni check pannunga. Kadaisila GFG classics, LeetCode list-la illadhavai.</p>",
  questions: [
    { q: "Java-la bitwise operators enna enna? Ovvonnum oru line-la sollunga.", a: "<p><code>&amp;</code> AND: rendu bit-um 1 na mattum 1. <code>|</code> OR: edhavadhu onnu 1 na 1. <code>^</code> XOR: bits different na 1. <code>~</code> NOT: ellaa bit-um flip. <code>&lt;&lt;</code> left shift: ×2 maadhiri. <code>&gt;&gt;</code> arithmetic right shift: sign bit copy aagum. <code>&gt;&gt;&gt;</code> logical right shift: left-la 0 dhaan varum.</p><p>Example: 6 = 110, 3 = 011 → <code>6&amp;3 = 010 = 2</code>, <code>6|3 = 111 = 7</code>, <code>6^3 = 101 = 5</code>.</p>", level: "Easy" },
    { q: "<code>&gt;&gt;</code> vs <code>&gt;&gt;&gt;</code> enna difference? Eppo edhu use pannanum?", a: "<p><code>&gt;&gt;</code> sign bit-a copy pannum, adhanala negative number negative-a ve irukkum: <code>-8 &gt;&gt; 1 = -4</code>. <code>&gt;&gt;&gt;</code> left-la 0 fill pannum, so negative number periya positive aagidum: <code>-8 &gt;&gt;&gt; 28 = 15</code>.</p><p>Bits-a unsigned-a paakkanum na (count bits, reverse bits, LeetCode 'unsigned' input) <code>&gt;&gt;&gt;</code> use pannunga. Illana negative input-ku <code>while (n != 0) n &gt;&gt;= 1;</code> infinite loop aagum, yena n -1-la stuck aagum.</p>", level: "Easy", askedBy: "Amazon" },
    { q: "Two's complement-na enna? <code>-x</code> bits-la eppadi irukkum?", a: "<p>Java int 32-bit two's complement. <code>-x = ~x + 1</code>. Example: 5 = <code>0000..0101</code>, ~5 = <code>1111..1010</code>, +1 → <code>1111..1011</code> = -5.</p><p>Range -2<sup>31</sup> to 2<sup>31</sup>-1, adhanala <code>-Integer.MIN_VALUE == Integer.MIN_VALUE</code> (overflow). <code>Math.abs(Integer.MIN_VALUE)</code> kooda negative dhaan varum: idhu oru favourite trick question.</p>", level: "Easy" },
    { q: "i-th bit-a check / set / clear / toggle eppadi pannuvinga?", a: "<pre class=\"kit-code\"><code>boolean isSet = ((n &gt;&gt; i) &amp; 1) == 1;  // check\nn = n | (1 &lt;&lt; i);                    // set\nn = n &amp; ~(1 &lt;&lt; i);                   // clear\nn = n ^ (1 &lt;&lt; i);                    // toggle</code></pre><p>Mask <code>1 &lt;&lt; i</code>-la i-th position-la mattum 1. OR = light switch ON pannradhu, AND with ~mask = OFF, XOR = switch-a press pannradhu (ON-na OFF, OFF-na ON).</p>", level: "Easy" },
    { q: "<code>x &amp; (x - 1)</code> enna pannum? 12-a vachu dry run pannunga.", a: "<p>Lowest set bit-a remove pannum. x - 1 pannumbodhu lowest 1 → 0 aagum, adhukku keela irukkura 0s ellam 1 aagum. AND pannina andha part full-a 0.</p><p>12 = <code>1100</code>, 11 = <code>1011</code>, AND = <code>1000</code> = 8. Lowest 1 (position 2) poiduchu. Idhu Brian Kernighan count, power of two check rendukkum base.</p>", level: "Easy", askedBy: "Microsoft" },
    { q: "<code>x &amp; -x</code> enna kudukkum? Yen?", a: "<p>Lowest set bit <b>mattum</b> isolate pannum. <code>-x = ~x + 1</code>: ~x-la lowest 1-ku keela irukkura 0s ellam 1, +1 panna carry andha position varaikkum poyi adhai 1 aakkum; mela ellaa bits x-oda opposite. AND pannina andha oru bit mattum survive aagum.</p><p>12 = <code>1100</code>, -12 = <code>..10100</code>, AND = <code>0100</code> = 4. Single Number III-la group split panna, Fenwick tree-la idhu dhaan use aagum.</p>", level: "Medium" },
    { q: "Power of two check-la <code>n &gt; 0</code> condition yen venum?", a: "<pre class=\"kit-code\"><code>boolean isPowerOfTwo(int n) {\n    return n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0;\n}</code></pre><p>Power of two-la exactly oru bit dhaan set. Adha remove pannina 0. Aana n = 0 na <code>0 &amp; -1 = 0</code>, wrong-a true varum. <code>Integer.MIN_VALUE</code> (<code>1000..0</code>) kooda oru bit dhaan, adhuvum true varum, aana adhu negative. Adhanala <code>n &gt; 0</code> must.</p>", level: "Easy", askedBy: "Amazon" },
    { q: "Set bits count: 32 times loop vs Brian Kernighan, edhu better?", a: "<p>Simple loop: <code>count += n &amp; 1; n &gt;&gt;&gt;= 1;</code> → eppovum 32 steps (or log n). Kernighan: <code>n &amp;= n - 1; count++;</code> → set bits ethanai irukko avlo steps mattum. 1000000 (7 set bits)-ku 7 steps dhaan.</p><p>Rendume O(1) for fixed 32-bit, aana Kernighan sparse numbers-ku fast. Built-in <code>Integer.bitCount(n)</code> irukku, aana interviewer manual-a ezhudha solluvaanga.</p>", level: "Easy" },
    { q: "XOR properties enna? Single Number (ellaam twice, onnu once) yen XOR-la work aagudhu?", a: "<p><code>a ^ a = 0</code>, <code>a ^ 0 = a</code>, commutative + associative. Adhanala order mukkiyam illa: [4,1,2,1,2] → 4^1^2^1^2 = 4^(1^1)^(2^2) = 4^0^0 = 4.</p><p>Analogy: light switch rendu dhaba press pannina pazhaya state-ku varum. Pair-a vandhavanga cancel, thani-a vandhavan mattum nikkiraan. O(n) time, O(1) space, HashMap venaam.</p>", level: "Easy", askedBy: "Amazon" },
    { q: "XOR swap (<code>a^=b; b^=a; a^=b;</code>) la enna danger irukku?", a: "<p>a, b same <b>variable / same memory</b> na (e.g. <code>arr[i]</code> and <code>arr[j]</code> with i == j), first step-la <code>arr[i] ^= arr[i]</code> = 0, value poiduchu. Answer 0 aagidum.</p><pre class=\"kit-code\"><code>void swap(int[] arr, int i, int j) {\n    if (i == j) return;   // idhu illana value 0 aagidum\n    arr[i] ^= arr[j]; arr[j] ^= arr[i]; arr[i] ^= arr[j];\n}</code></pre><p>Real code-la temp variable dhaan readable and JIT same speed kudukkum. XOR swap interview trick mattum.</p>", level: "Medium" },
    { q: "<code>if (x &amp; 1 == 0)</code> Java-la enna aagum?", a: "<p>Compile error! <code>==</code> precedence <code>&amp;</code>-a vida adhigam. So <code>x &amp; (1 == 0)</code> = int &amp; boolean → error. C/C++-la idhu silent bug (eppovum false). Rule: bitwise expression-a eppovum bracket-la podunga: <code>(x &amp; 1) == 0</code>.</p><p>Adhe maadhiri <code>a + b &lt;&lt; 1</code> = <code>(a + b) &lt;&lt; 1</code>, yena shift-a vida + mudhalla. Doubt irundha bracket podunga.</p>", level: "Easy" },
    { q: "<code>1 &lt;&lt; 31</code>, <code>1 &lt;&lt; 32</code>, <code>1 &lt;&lt; 40</code> Java-la enna value?", a: "<p><code>1 &lt;&lt; 31</code> = <code>Integer.MIN_VALUE</code> (-2147483648), sign bit-la 1 poiduchu. <code>1 &lt;&lt; 32</code> = <b>1</b>! Java int shift amount-a <code>&amp; 31</code> panni dhaan use pannum, so 32 → 0. <code>1 &lt;&lt; 40</code> = <code>1 &lt;&lt; 8</code> = 256.</p><p>32-ku mela bit venum na <code>1L &lt;&lt; 40</code> use pannunga (long shift <code>&amp; 63</code>). Bitmask with n up to 60 items-ku long mask, idhu common bug.</p>", level: "Medium", askedBy: "Google" },
    { q: "Odd / even check-ku <code>n % 2 == 1</code> vs <code>(n &amp; 1) == 1</code>: negative number-ku enna aagum?", a: "<p>Java-la <code>-3 % 2 = -1</code>, so <code>n % 2 == 1</code> negative odd-ku <b>false</b> kudukkum, bug. <code>(-3 &amp; 1) = 1</code>, yena two's complement-la odd number-oda last bit eppovum 1. So <code>(n &amp; 1) != 0</code> safe and fast.</p>", level: "Easy" },
    { q: "Shift vachu ×2, ÷2 pannalaama? <code>-7 &gt;&gt; 1</code> vs <code>-7 / 2</code>?", a: "<p><code>x &lt;&lt; k</code> = x × 2<sup>k</sup> (overflow aagalam). <code>x &gt;&gt; k</code> = floor(x / 2<sup>k</sup>). Positive-ku <code>/</code> maadhiri dhaan, aana negative-ku different: <code>-7 &gt;&gt; 1 = -4</code> (floor), <code>-7 / 2 = -3</code> (zero nokki truncate).</p><p>Binary search-la <code>(lo + hi) &gt;&gt;&gt; 1</code> use panna overflow aana sum kooda correct mid kudukkum, yena unsigned-a paakkum.</p>", level: "Medium" },
    { q: "Bitmask vachu ellaa subsets generate pannunga. Complexity enna? n evlo varaikkum ok?", a: "<pre class=\"kit-code\"><code>List&lt;List&lt;Integer&gt;&gt; subsets(int[] arr) {\n    int n = arr.length;\n    List&lt;List&lt;Integer&gt;&gt; res = new ArrayList&lt;&gt;();\n    for (int mask = 0; mask &lt; (1 &lt;&lt; n); mask++) {\n        List&lt;Integer&gt; cur = new ArrayList&lt;&gt;();\n        for (int i = 0; i &lt; n; i++)\n            if ((mask &amp; (1 &lt;&lt; i)) != 0) cur.add(arr[i]); // i-th bit 1 na eduthuko\n        res.add(cur);\n    }\n    return res;\n}</code></pre><p>Ovvoru mask-um oru subset: bit i = 1 na arr[i] ulla. O(n · 2<sup>n</sup>) time. n ≈ 20 (10<sup>6</sup> masks) varaikkum ok; 30-ku mela ellaam TLE.</p>", level: "Medium", askedBy: "Facebook" },
    { q: "Single Number II (ellaam 3 times, onnu once): XOR yen work aagadhu? Enna pannuvinga?", a: "<p>XOR 3 copies-a cancel pannadhu (a^a^a = a). Idea: ovvoru bit position-layum ethana numbers-la 1 irukku nu count pannunga. 3 copies vandhavanga count-a 3-oda multiple aakkuvaanga. <code>count % 3</code> = 1 na andha bit unique number-la set.</p><pre class=\"kit-code\"><code>int singleNumber(int[] arr) {\n    int ans = 0;\n    for (int b = 0; b &lt; 32; b++) {\n        int cnt = 0;\n        for (int x : arr) cnt += (x &gt;&gt; b) &amp; 1;\n        if (cnt % 3 != 0) ans |= 1 &lt;&lt; b;   // unique-oda bit\n    }\n    return ans;\n}</code></pre><p>O(32n) time, O(1) space. Negative-um work aagum, bit 31 set aana ans negative aagum. Follow-up: ones/twos state machine vachu single pass.</p>", level: "Medium", askedBy: "Google" },
    { q: "Single Number III-la (rendu unique) <code>xor &amp; -xor</code> yen use pannrom? xor = Integer.MIN_VALUE aana problem-a?", a: "<p>Ellaa XOR = a ^ b ≠ 0. Adhula oru set bit-na a, b andha bit-la different. Andha bit-a vachu array-a rendu group-a pirichu ovvoru group-ayum XOR pannina a, b thaniya varum. Pairs same group-la poiduvaanga, cancel aaguvaanga.</p><p><code>xor &amp; -xor</code> lowest set bit edukkum. xor = MIN_VALUE na -xor = MIN_VALUE, AND = MIN_VALUE, adhuvum valid single bit (bit 31). So problem illa, Java-la overflow safe.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Missing Number (0..n-la onnu missing): sum formula vs XOR, edhu safe?", a: "<p>Sum: <code>n(n+1)/2 - sum</code>; periya n-ku int overflow aagalam (long use pannanum). XOR: <code>0^1^..^n ^ arr ellaam</code>, overflow-e illa, pairs cancel aagi missing mattum nikkum.</p><pre class=\"kit-code\"><code>int missingNumber(int[] arr) {\n    int n = arr.length, x = n;\n    for (int i = 0; i &lt; n; i++) x ^= i ^ arr[i];\n    return x;\n}</code></pre>", level: "Easy", askedBy: "Microsoft" },
    { q: "+ operator illama rendu numbers add pannunga. Negative numbers-ku loop end aagumaa?", a: "<p><code>a ^ b</code> = carry illadha sum, <code>(a &amp; b) &lt;&lt; 1</code> = carry. Carry 0 aagura varaikkum repeat.</p><pre class=\"kit-code\"><code>int getSum(int a, int b) {\n    while (b != 0) {\n        int carry = (a &amp; b) &lt;&lt; 1;\n        a = a ^ b;\n        b = carry;\n    }\n    return a;\n}</code></pre><p>Java-la int fixed 32-bit, carry ovvoru round-um left-ku nagarum, 32 rounds-la veliya poiyidum, so negatives-kum terminate aagum. Python maadhiri unlimited int-la mask venum, Java-la venaam.</p>", level: "Medium", askedBy: "Facebook" },
    { q: "Output predict pannunga: <code>~5</code>, <code>-8 &gt;&gt; 1</code>, <code>-1 &gt;&gt;&gt; 28</code>, <code>5 ^ -1</code>?", a: "<p><code>~5 = -6</code> (~x = -x - 1). <code>-8 &gt;&gt; 1 = -4</code> (sign copy). <code>-1 &gt;&gt;&gt; 28 = 15</code> (32 ones-la 28 shift, 4 ones mattum = 1111). <code>5 ^ -1 = ~5 = -6</code> (all-ones-oda XOR = NOT).</p>", level: "Medium" },
    { q: "Gray code enna? Binary → Gray, Gray → Binary eppadi?", a: "<p>Gray code-la adutha adutha numbers-ku <b>oru bit mattum</b> maarum (rotary encoder, Karnaugh map). Binary → Gray: <code>g = n ^ (n &gt;&gt; 1)</code>. Gray → Binary: prefix XOR, top bit-la irundhu keela.</p><pre class=\"kit-code\"><code>int grayToBinary(int g) {\n    int b = 0;\n    while (g != 0) { b ^= g; g &gt;&gt;= 1; }   // ella shifted copy-um XOR\n    return b;\n}</code></pre><p>n = 0..7 gray: 0,1,3,2,6,7,5,4.</p>", level: "Medium" },
    { q: "Bitwise AND of range [left, right] (LeetCode 201) trick enna?", a: "<p>Range-la ovvoru bit-um edhoru number-la 0 aagidum, except left, right-oda <b>common prefix</b>. So rendu perayum equal aagura varaikkum right shift pannunga, shift count count pannunga, apram prefix-a back shift.</p><pre class=\"kit-code\"><code>int rangeBitwiseAnd(int left, int right) {\n    int shift = 0;\n    while (left != right) { left &gt;&gt;= 1; right &gt;&gt;= 1; shift++; }\n    return left &lt;&lt; shift;\n}</code></pre><p>5..7: 101, 110, 111 → common prefix '1', answer 100 = 4. O(32).</p>", level: "Medium" },
    { q: "Built-ins (<code>Integer.bitCount</code>, <code>numberOfTrailingZeros</code>, <code>highestOneBit</code>) interview-la use pannalaama?", a: "<p>Main problem bit manipulation-e na (count set bits), interviewer manual-a ezhudha solluvaanga, adhanala Kernighan theriyanum. Adhu oru helper step mattum na (e.g. DP-la popcount) built-in use pannalaam, aana 'idhu O(1), intrinsic POPCNT instruction-a map aagum' nu sollunga. Mudhalla kettukonga: \"Can I use Integer.bitCount here?\"</p>", level: "Easy" },
    { q: "Bitmask DP eppo use pannuvinga? Example sollunga.", a: "<p>n chinna (≤ 20) and 'edhellam use pannitom' nu state venum na: visited set-a oru int mask-a vachukkalam. Example: TSP, assign n jobs to n people, partition into k equal subsets. State <code>dp[mask][last]</code>, transition: <code>mask | (1 &lt;&lt; next)</code> with <code>(mask &amp; (1 &lt;&lt; next)) == 0</code>.</p><p>TSP: O(2<sup>n</sup> · n<sup>2</sup>) vs brute O(n!). n = 16-ku 1.6×10<sup>7</sup> vs 2×10<sup>13</sup>. Bus conductor ticket punch maadhiri: ovvoru stop-ku oru hole, mask = punched holes.</p>", level: "Hard", askedBy: "Google" },
    { q: "Design: user permissions (read/write/delete/admin) store pannanum. Bits eppadi help pannum?", a: "<p>Ovvoru permission-ku oru bit: READ = 1, WRITE = 2, DELETE = 4, ADMIN = 8. Oru user-oda permissions = oru int. Grant: <code>p |= WRITE</code>, revoke: <code>p &amp;= ~WRITE</code>, check: <code>(p &amp; WRITE) != 0</code>. Ellaam O(1), DB-la oru column. Unix file permission (rwx = 7) idhe idea.</p><p>Trade-off: 32/64 flags-ku mela poona <code>BitSet</code> / <code>EnumSet</code> use pannunga (Java <code>EnumSet</code> ulla bit vector dhaan). Readability-ku named constants must.</p>", level: "Medium" },
    { q: "Reverse Bits function-a million times call pannuvaanga. Eppadi optimize pannuvinga?", a: "<p>32 bit loop ovvoru call-um. Optimize: 256-entry lookup table (ovvoru byte-oda reverse) precompute pannunga. Apram int-a 4 bytes-a pirichu, ovvoru byte-ayum table-la paathu reverse order-la join. 32 steps → 4 lookups.</p><pre class=\"kit-code\"><code>int reverse(int n) {\n    int res = 0;\n    for (int i = 0; i &lt; 4; i++) {\n        res = (res &lt;&lt; 8) | TABLE[n &amp; 0xFF];  // last byte first\n        n &gt;&gt;&gt;= 8;\n    }\n    return res;\n}</code></pre><p>Idhu space vs time trade-off (1 KB table). Divide &amp; conquer mask swap (16, 8, 4, 2, 1) kooda O(log 32) option.</p>", level: "Hard", askedBy: "Apple" },
    { q: "Bit manipulation solution-a interview-la eppadi explain pannuvinga?", a: "<ol><li>Small example-a binary-la board-la ezhudhunga (e.g. 12 = 1100).</li><li>Enna property use pannreenga nu sollunga: \"XOR pairs-a cancel pannum\" / \"n &amp; (n-1) lowest bit-a remove pannum\".</li><li>Dry run 1-2 steps, which bits maarudhu nu kaatunga.</li><li>Edge cases: 0, negative, Integer.MIN_VALUE, all ones (-1), shift ≥ 32.</li><li>Complexity: usually O(32) = O(1) per number, O(1) space.</li></ol>", level: "Easy" },
  ],
  gfg: [
    {
      no: 1, title: "Check whether K-th bit is set or not", source: "GFG: Check whether K-th bit is set or not", difficulty: "Easy", pattern: "check i-th bit", scenario: "Oru specific bit ON-a OFF-a nu paakkanum", mustDo: true,
      question: "<p>Number <code>n</code> and <code>k</code> (0-based, right-la irundhu) kudupaanga. n-oda k-th bit set-a (1) nu sollanum.</p>",
      example: "Input: n = 4, k = 2\nOutput: true\nWhy: 4 = 100, bit 2 = 1",
      approach: "<ol><li>n-a k times right shift pannina k-th bit last position-ku varum.</li><li><code>&amp; 1</code> panni adha mattum edukkurom.</li><li>Alternative: <code>(n &amp; (1 &lt;&lt; k)) != 0</code>. Rendume O(1).</li><li>Dry run: 4 = 100, 4 &gt;&gt; 2 = 1, 1 &amp; 1 = 1 → true.</li></ol>",
      code: `boolean checkKthBit(int n, int k) {
    return ((n >> k) & 1) == 1; // k-th bit-a last-ku kondu vandhu check
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 2, title: "Find first set bit", source: "GFG: Find first set bit", difficulty: "Easy", pattern: "lowest set bit (x & -x)", scenario: "Right-la irundhu mudhal 1 enga irukku",
      question: "<p>Integer <code>n</code>-la right-most set bit-oda position (1-based) return pannanum. n = 0 na 0.</p>",
      example: "Input: n = 18\nOutput: 2\nWhy: 18 = 10010, right-la irundhu 2nd bit dhaan mudhal 1",
      approach: "<ol><li>Brute: bit by bit right shift panni mudhal 1 varum varaikkum count, O(log n).</li><li>Trick: <code>n &amp; -n</code> lowest set bit-a mattum kudukkum (18 → 00010 = 2).</li><li>Andha power-of-two value-oda position = ethana times shift panna 1 aagum + 1.</li></ol>",
      code: `int getFirstSetBit(int n) {
    if (n == 0) return 0;
    int low = n & -n;        // lowest set bit mattum
    int pos = 1;
    while (low > 1) {        // power of two-oda position
        low >>= 1;
        pos++;
    }
    return pos;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 3, title: "Find position of set bit", source: "GFG: Find position of set bit", difficulty: "Easy", pattern: "power of two check", scenario: "Exactly oru bit mattum set-a irukkanum",
      question: "<p><code>n</code>-la <b>exactly oru</b> set bit irundha adhoda position (1-based) return pannanum. Illana (0 or multiple set bits) -1.</p>",
      example: "Input: n = 2\nOutput: 2\nInput: n = 5\nOutput: -1   (101-la rendu set bits)",
      approach: "<ol><li>Oru set bit mattum = power of two. <code>n &gt; 0 &amp;&amp; (n &amp; (n-1)) == 0</code> check.</li><li>Fail aana -1.</li><li>Pass aana n 1 aagura varaikkum right shift panni position count.</li></ol>",
      code: `int findPosition(int n) {
    if (n <= 0 || (n & (n - 1)) != 0) return -1; // power of two illa
    int pos = 1;
    while (n > 1) {
        n >>= 1;
        pos++;
    }
    return pos;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 4, title: "Swap two numbers", source: "GFG: Swap two numbers", difficulty: "Easy", pattern: "XOR properties", scenario: "Extra variable illama swap",
      question: "<p>Rendu numbers <code>a</code>, <code>b</code>-a third variable illama swap panni [a, b] return pannanum.</p>",
      example: "Input: a = 13, b = 9\nOutput: [9, 13]",
      approach: "<ol><li><code>a = a ^ b</code>: ippo a-la rendu perum 'mix' aagi irukku.</li><li><code>b = b ^ a</code> = b ^ a ^ b = original a.</li><li><code>a = a ^ b</code> = (a^b) ^ a = original b.</li><li>Dry run: 13 = 1101, 9 = 1001 → a = 0100 (4), b = 1001^0100 = 1101 (13), a = 0100^1101 = 1001 (9).</li><li>Warning: same memory location (arr[i], arr[i]) na 0 aagidum.</li></ol>",
      code: `int[] swap(int a, int b) {
    a = a ^ b; // mix
    b = a ^ b; // b = original a
    a = a ^ b; // a = original b
    return new int[]{a, b};
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 5, title: "Set the rightmost unset bit", source: "GFG: Set the rightmost unset bit", difficulty: "Easy", pattern: "n | (n + 1)", scenario: "Lowest 0 bit-a 1 aakkanum",
      question: "<p><code>n</code>-oda right-most 0 bit-a 1 aakkanum. Ellaa bits-um already 1 (like 7 = 111) na n-ae return.</p>",
      example: "Input: n = 6\nOutput: 7   (110 → 111)\nInput: n = 15\nOutput: 15  (1111, unset bit illa)",
      approach: "<ol><li>n + 1 pannumbodhu lowest 0 1 aagum, adhukku keela irukkura 1s 0 aagum.</li><li><code>n | (n + 1)</code>: keela irukkura 1s n-la irundhu thirumba varum, lowest 0 mattum pudhusa 1 aagum.</li><li>All ones check: <code>(n &amp; (n + 1)) == 0</code> (n = 0 thavira).</li><li>Dry: 6 = 110, 7 = 111, OR = 111.</li></ol>",
      code: `int setBit(int n) {
    if (n != 0 && (n & (n + 1)) == 0) return n; // ellaam 1 already
    return n | (n + 1);                           // lowest 0-a 1 aakku
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 6, title: "Rightmost different bit", source: "GFG: Rightmost different bit", difficulty: "Easy", pattern: "XOR + lowest set bit", scenario: "Rendu numbers mudhal-la enga differ aagudhu",
      question: "<p><code>m</code>, <code>n</code> kudupaanga. Right-la irundhu mudhal-a different-a irukkura bit-oda position (1-based). Same number na -1.</p>",
      example: "Input: m = 11, n = 9\nOutput: 2\nWhy: 1011 vs 1001, bit 2 dhaan mudhal difference",
      approach: "<ol><li><code>m ^ n</code>: different bits mattum 1 aagum. 1011 ^ 1001 = 0010.</li><li>Adhoda lowest set bit position dhaan answer: <code>x &amp; -x</code> panni position count.</li><li>m == n na XOR 0, -1 return.</li></ol>",
      code: `int posOfRightMostDiffBit(int m, int n) {
    int x = m ^ n;            // differ aagura bits
    if (x == 0) return -1;
    int low = x & -x;         // mudhal difference
    int pos = 1;
    while (low != 1) {
        low >>>= 1;
        pos++;
    }
    return pos;
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 7, title: "Number is sparse or not", source: "GFG: Number is sparse or not", difficulty: "Easy", pattern: "n & (n >> 1)", scenario: "Adjacent set bits irukka nu check",
      question: "<p>Binary-la rendu adjacent 1s illana adhu sparse number. <code>n</code> sparse-a nu sollanum.</p>",
      example: "Input: n = 2  (10)\nOutput: true\nInput: n = 3  (11)\nOutput: false",
      approach: "<ol><li>n-a oru position right shift pannina ovvoru bit-um adhoda left neighbour kooda line up aagum.</li><li>AND 0 illana engeyo rendu adjacent 1s irukku.</li><li>Dry: 6 = 110, 6 &gt;&gt; 1 = 011, AND = 010 ≠ 0 → not sparse.</li></ol>",
      code: `boolean isSparse(int n) {
    return (n & (n >> 1)) == 0; // adjacent 1s illa na 0
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 8, title: "Swap all odd and even bits", source: "GFG: Swap all odd and even bits", difficulty: "Easy", pattern: "masks 0xAAAAAAAA / 0x55555555", scenario: "Bit pairs-a swap pannanum",
      question: "<p>Unsigned int <code>n</code>-la ovvoru even position bit-ayum adhukku adutha odd position bit kooda swap pannanum (bit 0 ↔ bit 1, bit 2 ↔ bit 3, ...).</p>",
      example: "Input: n = 23  (00010111)\nOutput: 43  (00101011)",
      approach: "<ol><li>Even bits mask: <code>0x55555555</code> (0101...), odd bits mask: <code>0xAAAAAAAA</code> (1010...).</li><li>Even bits-a edutthu left shift 1, odd bits-a edutthu right shift 1 (<code>&gt;&gt;&gt;</code>, sign bit problem varakoodadhu).</li><li>Rendaiyum OR. Dance partner swap maadhiri: ovvoru pair-um idam maarum.</li></ol>",
      code: `int swapBits(int n) {
    int even = n & 0x55555555; // bit 0,2,4...
    int odd = n & 0xAAAAAAAA;  // bit 1,3,5...
    return (even << 1) | (odd >>> 1);
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 9, title: "Toggle bits given range", source: "GFG: Toggle bits given range", difficulty: "Easy", pattern: "range mask + XOR", scenario: "Oru range bits-a ellaam flip",
      question: "<p><code>n</code>, <code>l</code>, <code>r</code> (1-based, right-la irundhu) kudupaanga. l to r varaikkum irukkura ellaa bits-ayum toggle pannanum.</p>",
      example: "Input: n = 17, l = 2, r = 3\nOutput: 23\nWhy: 10001 → bits 2,3 flip → 10111",
      approach: "<ol><li>Brute: l to r loop panni ovvoru bit-ayum <code>^ (1 &lt;&lt; i)</code>, O(r - l).</li><li>Better: oru mask-la (r - l + 1) ones, (l - 1) position shift: <code>((1 &lt;&lt; len) - 1) &lt;&lt; (l - 1)</code>.</li><li><code>n ^ mask</code> → range mattum flip. 17: mask = 11 &lt;&lt; 1 = 0110, 10001 ^ 00110 = 10111 = 23.</li><li>len = 32 aana overflow, adhanala long mask.</li></ol>",
      code: `int toggleBits(int n, int l, int r) {
    long ones = (1L << (r - l + 1)) - 1; // len ones
    int mask = (int) (ones << (l - 1));  // correct position-ku move
    return n ^ mask;
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 10, title: "Longest Consecutive 1's", source: "GFG: Longest Consecutive 1's", difficulty: "Easy", pattern: "n & (n << 1)", scenario: "Binary-la longest 1s run",
      question: "<p><code>n</code>-oda binary-la thodarndhu varra 1s-oda maximum length sollanum.</p>",
      example: "Input: n = 14  (1110)\nOutput: 3\nInput: n = 222 (11011110)\nOutput: 4",
      approach: "<ol><li>Brute: bits scan panni current run, max run track, O(32). Adhuvum ok.</li><li>Trick: <code>n = n &amp; (n &lt;&lt; 1)</code> ovvoru 1s run-oda length-ayum 1 kurakkum (run-oda oru end poiyidum).</li><li>n 0 aagura varaikkum ethana steps → longest run length.</li><li>14: 1110 → 1100 → 1000 → 0, 3 steps.</li></ol>",
      code: `int maxConsecutiveOnes(int n) {
    int count = 0;
    while (n != 0) {
        n = n & (n << 1); // ovvoru run-um 1 length kurayum
        count++;
    }
    return count;
}`,
      time: "O(longest run) ≤ O(32)", space: "O(1)",
    },
    {
      no: 11, title: "Gray to Binary equivalent", source: "GFG: Gray to Binary equivalent", difficulty: "Easy", pattern: "prefix XOR", scenario: "Gray code-la irundhu normal binary",
      question: "<p>Gray code number <code>n</code> kudupaanga. Adhoda original binary number (decimal-a) return pannanum.</p>",
      example: "Input: n = 4   (gray 100)\nOutput: 7   (binary 111)\nCheck: 7 ^ (7 >> 1) = 111 ^ 011 = 100",
      approach: "<ol><li>Binary → gray: <code>g = b ^ (b &gt;&gt; 1)</code>. Reverse panna, binary bit i = gray-la bit i-ku mela irukkura ellaa bits-oda XOR.</li><li>So g, g&gt;&gt;1, g&gt;&gt;2, ... ellaathaiyum XOR pannunga.</li><li>Dry: g = 100 → b = 100 ^ 010 ^ 001 = 111 = 7.</li></ol>",
      code: `int grayToBinary(int n) {
    int b = 0;
    while (n != 0) {
        b ^= n;   // ella shifted copy-um XOR
        n >>= 1;
    }
    return b;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 12, title: "Count total set bits", source: "GFG: Count total set bits", difficulty: "Medium", pattern: "per-bit cycle counting", scenario: "1 to n varaikkum ellaa numbers-oda set bits total", mustDo: true, companies: "Amazon, Adobe",
      question: "<p><code>n</code> kudupaanga. 1, 2, ..., n ellaa numbers-layum irukkura set bits-oda total count sollanum. n 10<sup>8</sup> varaikkum.</p>",
      example: "Input: n = 4\nOutput: 5\nWhy: 1(1) + 10(1) + 11(2) + 100(1) = 5",
      approach: "<ol><li>Brute: ovvoru number-kum Kernighan, O(n log n), 10<sup>8</sup>-ku slow.</li><li>Observation: bit i 0..n-la oru pattern-la varum: 2<sup>i</sup> zeros, 2<sup>i</sup> ones, repeat. Cycle length = 2<sup>i+1</sup>.</li><li>Total numbers 0..n = n + 1. Full cycles = (n+1) / cycle, ovvonnum 2<sup>i</sup> ones kudukkum.</li><li>Remaining = (n+1) % cycle; adhula 2<sup>i</sup>-ku mela irukkuradhu mattum ones: <code>max(0, rem - 2^i)</code>.</li><li>n = 4, bit 0: cycle 2, 5/2 = 2 full → 2, rem 1 - 1 = 0 → 2. bit 1: cycle 4, 1 full → 2, rem 1 - 2 → 0 → 2. bit 2: cycle 8, 0 full, rem 5 - 4 = 1. Total 5.</li></ol>",
      code: `long countSetBits(int n) {
    long total = 0, m = (long) n + 1;     // 0..n la m numbers
    for (int i = 0; (1L << i) <= n; i++) {
        long half = 1L << i, cycle = half << 1;
        total += (m / cycle) * half;          // full cycles
        total += Math.max(0, m % cycle - half); // meedhi irukkura ones
    }
    return total;
}`,
      time: "O(log n)", space: "O(1)",
      followUp: "Range [a, b]-ku: count(b) - count(a - 1).",
    },
    {
      no: 13, title: "Two numbers with odd occurrences", source: "GFG: Two numbers with odd occurrences", difficulty: "Medium", pattern: "XOR + split by set bit", scenario: "Rendu odd-count numbers, matha ellaam even count", mustDo: true, companies: "Amazon, Microsoft",
      question: "<p>Array-la ellaa numbers-um even times varum, rendu numbers mattum odd times. Andha rendaiyum <b>decreasing order</b>-la return pannanum, O(1) extra space.</p>",
      example: "Input: arr = [4, 2, 4, 5, 2, 3, 3, 1]\nOutput: [5, 1]",
      approach: "<ol><li>HashMap count O(n) space; aana O(1) space venum.</li><li>Ellaathaiyum XOR: even times vandhavanga cancel, <code>xor = a ^ b</code> (5 ^ 1 = 100).</li><li>a ≠ b, so xor-la oru set bit irukkum; <code>xor &amp; -xor</code> = lowest one (100).</li><li>Andha bit set aana group, set aagadha group nu pirichu XOR. a oru group, b innoru group; matha pairs same group-la cancel.</li><li>Group 1 (bit 2 set): 4,4,5 → 5. Group 2: 2,2,3,3,1 → 1. Bigger first: [5, 1].</li></ol>",
      code: `int[] twoOddNum(int[] arr) {
    int xor = 0;
    for (int x : arr) xor ^= x;      // a ^ b
    int bit = xor & -xor;            // differ aagura oru bit
    int a = 0, b = 0;
    for (int x : arr) {
        if ((x & bit) != 0) a ^= x;  // group 1
        else b ^= x;                 // group 2
    }
    return a > b ? new int[]{a, b} : new int[]{b, a};
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 14, title: "Power Set", source: "GFG: Power Set", difficulty: "Medium", pattern: "bitmask subsets", scenario: "String-oda ellaa non-empty subsequences, sorted", mustDo: true, companies: "Amazon, Snapdeal",
      question: "<p>String <code>s</code> kudupaanga. Adhoda ellaa non-empty subsequences-ayum lexicographically sorted order-la return pannanum.</p>",
      example: "Input: s = \"abc\"\nOutput: [a, ab, abc, ac, b, bc, c]",
      approach: "<ol><li>n characters-ku 2<sup>n</sup> - 1 non-empty subsets. Mask 1 to 2<sup>n</sup>-1.</li><li>Mask-oda bit i = 1 na s.charAt(i) eduthukko (order maintain aagum, adhanala subsequence).</li><li>Ellaam list-la potu sort.</li><li>Mask 5 = 101 → 'a' + 'c' = \"ac\".</li></ol>",
      code: `List<String> AllPossibleStrings(String s) {
    int n = s.length();
    List<String> res = new ArrayList<>();
    for (int mask = 1; mask < (1 << n); mask++) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++)
            if ((mask & (1 << i)) != 0) sb.append(s.charAt(i)); // bit 1 na eduthuko
        res.add(sb.toString());
    }
    Collections.sort(res);
    return res;
}`,
      time: "O(n · 2^n · log(2^n))", space: "O(n · 2^n)",
    },
    {
      no: 15, title: "Copy Set Bits in Range", source: "GFG: Copy Set Bits in Range", difficulty: "Medium", pattern: "range mask + OR", scenario: "Oru number-oda range bits-a innoru number-ku copy",
      question: "<p><code>x</code>, <code>y</code>, <code>l</code>, <code>r</code> kudupaanga. y-la l to r (1-based) range-la set-a irukkura bits-a x-la kooda set pannanum. Updated x return.</p>",
      example: "Input: x = 44, y = 3, l = 1, r = 5\nOutput: 47\nWhy: 101100 | (00011 range-la) = 101111",
      approach: "<ol><li>Range mask: <code>((1 &lt;&lt; (r-l+1)) - 1) &lt;&lt; (l-1)</code>.</li><li><code>y &amp; mask</code> → y-oda range bits mattum.</li><li><code>x | adhu</code> → set bits copy aagum (clear pannadhu illa, set mattum).</li></ol>",
      code: `int setSetBit(int x, int y, int l, int r) {
    long ones = (1L << (r - l + 1)) - 1;
    int mask = (int) (ones << (l - 1));  // l..r range
    return x | (y & mask);               // y-oda range bits x-la set
}`,
      time: "O(1)", space: "O(1)",
    },
    {
      no: 16, title: "Maximum AND Value", source: "GFG: Maximum AND Value", difficulty: "Medium", pattern: "greedy bit by bit from MSB", scenario: "Pair-oda maximum AND", companies: "Amazon",
      question: "<p>Array-la rendu different index pair edutthu <code>arr[i] &amp; arr[j]</code> maximum value sollanum.</p>",
      example: "Input: arr = [4, 8, 12, 16]\nOutput: 8\nWhy: 8 & 12 = 1000 & 1100 = 1000",
      approach: "<ol><li>Brute: ellaa pairs, O(n<sup>2</sup>).</li><li>Greedy: periya bit-la irundhu (bit 30) keela varom. <code>res</code> = ippo varaikkum fix aana bits.</li><li>Candidate = res | (1 &lt;&lt; b). <code>(x &amp; candidate) == candidate</code> nu at least 2 elements irundha andha bit-a fix pannalam (answer-la higher bit eppovum lower bits ellaathaiyum vida mukkiyam).</li><li>[4,8,12,16]: bit 4 (16) → 1 element mattum, skip. bit 3 (8) → 8, 12 → fix, res = 8. bit 2: candidate 12 → 12 mattum, skip. Answer 8.</li></ol>",
      code: `int maxAND(int[] arr) {
    int res = 0;
    for (int b = 30; b >= 0; b--) {
        int cand = res | (1 << b);
        int cnt = 0;
        for (int x : arr)
            if ((x & cand) == cand) cnt++;  // indha pattern ulla numbers
        if (cnt >= 2) res = cand;           // rendu irundha bit fix
    }
    return res;
}`,
      time: "O(31 · n)", space: "O(1)",
    },
    {
      no: 17, title: "Sum of XOR of all pairs", source: "GFG: Sum of XOR of all pairs", difficulty: "Medium", pattern: "per-bit contribution", scenario: "Ellaa pairs-oda XOR sum O(n)-la",
      question: "<p>Array kudupaanga. Ellaa unordered pairs (i &lt; j)-oda <code>arr[i] ^ arr[j]</code> sum sollanum.</p>",
      example: "Input: arr = [7, 3, 5]\nOutput: 12\nWhy: 7^3 = 4, 7^5 = 2, 3^5 = 6 → 12",
      approach: "<ol><li>Brute: ellaa pairs, O(n<sup>2</sup>).</li><li>Bit b-la XOR 1 aaganum na oru number-la 1, innonnu-la 0 irukkanum. ones = c, zeros = n - c → c·(n-c) pairs.</li><li>Ovvoru pair-um 2<sup>b</sup> contribute pannum. Sum = Σ c·(n-c)·2<sup>b</sup>.</li><li>[7,3,5]: bit 0: c=3 → 0. bit 1: 7,3 → c=2, 2·1·2 = 4. bit 2: 7,5 → c=2, 2·1·4 = 8. Total 12.</li><li>Overflow-ku long.</li></ol>",
      code: `long sumXOR(int[] arr) {
    int n = arr.length;
    long sum = 0;
    for (int b = 0; b < 31; b++) {
        long c = 0;
        for (int x : arr) c += (x >> b) & 1;  // bit b set aana count
        sum += c * (n - c) * (1L << b);       // 1-0 pairs ovvonnum 2^b
    }
    return sum;
}`,
      time: "O(31 · n)", space: "O(1)",
    },
    {
      no: 18, title: "Minimum X (xor A)", source: "GFG: Minimum X (xor A)", difficulty: "Medium", pattern: "greedy on bits", scenario: "Set bit count fix, XOR minimize",
      question: "<p><code>a</code>, <code>b</code> kudupaanga. <code>x</code> kandupidikkanum: x-oda set bits count = b-oda set bits count, and <code>x ^ a</code> minimum aaganum.</p>",
      example: "Input: a = 3, b = 5\nOutput: 3\nWhy: b = 101 (2 set bits); x = 3 = 011, 3 ^ 3 = 0",
      approach: "<ol><li>need = bitCount(b). XOR chinnadha irukkanum na a-oda high bits-a x-la match pannanum (periya bits mudhalla, adhu dhaan XOR-a periya level-la kurakkum).</li><li>Step 1: a-oda set bits-a high-la irundhu low-ku, need irukkura varaikkum x-la set.</li><li>Step 2: innum need meedhi irundha, x-la 0-a irukkura lowest bits-a set (low bits cheap cost).</li><li>a = 3 (011), need 2 → bit 1, bit 0 set → x = 3.</li></ol>",
      code: `int minVal(int a, int b) {
    int need = Integer.bitCount(b);
    int x = 0;
    for (int i = 30; i >= 0 && need > 0; i--)
        if (((a >> i) & 1) == 1) { x |= 1 << i; need--; }  // a-oda high bits match
    for (int i = 0; i < 31 && need > 0; i++)
        if (((x >> i) & 1) == 0) { x |= 1 << i; need--; }  // meedhi low bits-la
    return x;
}`,
      time: "O(31)", space: "O(1)",
    },
    {
      no: 19, title: "Maximum subset XOR", source: "GFG: Maximum subset XOR", difficulty: "Hard", pattern: "XOR basis (Gaussian elimination)", scenario: "Edhavadhu subset-oda XOR maximum", companies: "Google",
      question: "<p>Positive integers array kudupaanga. Edhavadhu subset eduthu adhoda XOR maximum aaganum. Andha max value sollanum.</p>",
      example: "Input: arr = [2, 4, 5]\nOutput: 7\nWhy: 2 ^ 5 = 010 ^ 101 = 111",
      approach: "<ol><li>Brute: 2<sup>n</sup> subsets, n = 10<sup>5</sup>-ku impossible.</li><li>XOR basis: ovvoru bit position-kum oru number 'owner' (basis[b], adhoda highest bit b). Pudhu number varum bodhu adhoda highest bit-ku owner irundha avanoda XOR panni bit-a cancel, keela poga. Owner illana idhu dhaan owner.</li><li>Basis-la max 31 numbers; avanga span = ellaa subset XORs.</li><li>Max: res = 0, high bit-la irundhu <code>res ^ basis[b] &gt; res</code> na XOR pannu (greedy, high bit mukkiyam).</li><li>[2,4,5]: 2 → basis[1]=2. 4 → basis[2]=4. 5 → bit 2 owner 4, 5^4 = 1 → basis[0]=1. res: 4 → 4^2=6 → 6^1=7.</li></ol>",
      code: `int maxSubsetXOR(int[] arr) {
    int[] basis = new int[31];
    for (int x : arr) {
        for (int b = 30; b >= 0 && x != 0; b--) {
            if (((x >> b) & 1) == 0) continue;
            if (basis[b] == 0) { basis[b] = x; break; } // pudhu owner
            x ^= basis[b];                               // bit b cancel
        }
    }
    int res = 0;
    for (int b = 30; b >= 0; b--)
        if ((res ^ basis[b]) > res) res ^= basis[b];    // greedy high bit
    return res;
}`,
      time: "O(31 · n)", space: "O(31)",
      followUp: "Query-la 'given value k-oda max XOR with subset' kettaa res = k-la start pannunga.",
    },
  ],
});
