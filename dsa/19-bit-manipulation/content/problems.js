/* Bit Manipulation problems: Easy -> Medium -> Hard, every pattern covered. */
DSAKit.problems([
  {
    no: 1, title: "Check / Set / Clear / Toggle the i-th Bit", source: "Classic", difficulty: "Easy", pattern: "bit masks (1 << i)", scenario: "Oru specific bit-a padikka / maatha", mustDo: true, companies: "Zoho, Amazon",
    question: "<p>Oru integer <code>x</code> and bit position <code>i</code> (0 = rightmost) kudupaanga. Naalu operation pannanum: i-th bit set-a nu check, set (1 aakku), clear (0 aakku), toggle (flip).</p>",
    example: "Input: x = 10 (1010), i = 1\ncheck -> true, set -> 10 (1010), clear -> 8 (1000), toggle -> 8 (1000)\nWhy: bit 1 already 1, adhanala set panna maaradhu, clear/toggle panna 0 aagum.",
    approach: "<ol><li>Ellame oru <b>mask</b> vechu dhaan: <code>1 &lt;&lt; i</code> = i-th position-la mattum 1 irukkura number. Light switch board maadhiri, ovvoru switch-um oru bit.</li><li><b>Check:</b> <code>(x &amp; mask) != 0</code>. AND panna matha ella bits-um 0 aagum, i-th bit mattum survive aagum.</li><li><b>Set:</b> <code>x | mask</code>. OR with 1 eppovume 1.</li><li><b>Clear:</b> <code>x &amp; ~mask</code>. <code>~mask</code>-la i-th mattum 0, AND panna adhu 0 aagum.</li><li><b>Toggle:</b> <code>x ^ mask</code>. XOR with 1 = flip.</li><li>Dry run x=1010, i=1: mask=0010. 1010&amp;0010=0010 (true). 1010^0010=1000=8.</li><li>Precedence trap: <code>x &amp; mask == 0</code> nu ezhudhaadheenga, <code>==</code> first evaluate aagum. Eppovume bracket podunga.</li></ol>",
    code: `boolean checkBit(int x, int i) { return (x & (1 << i)) != 0; }
int setBit(int x, int i) { return x | (1 << i); }
int clearBit(int x, int i) { return x & ~(1 << i); }
int toggleBit(int x, int i) { return x ^ (1 << i); }`,
    time: "O(1)", space: "O(1)",
    followUp: "i = 31 aana <code>1 &lt;&lt; 31</code> negative aagum (sign bit). long-ku <code>1L &lt;&lt; i</code> use pannunga.",
  },
  {
    no: 2, title: "Single Number", source: "LeetCode 136", difficulty: "Easy", pattern: "XOR cancel", scenario: "Ellam rendu thadava, onnu mattum oru thadava", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>Non-empty integer array <code>nums</code>. Ovvoru element-um exactly rendu thadava varum, oru element mattum oru thadava. Adha O(n) time, O(1) extra space-la kandupidi.</p>",
    example: "Input: nums = [4,1,2,1,2]\nOutput: 4\nWhy: 1^1 = 0, 2^2 = 0, meedhi 4 mattum.",
    approach: "<ol><li><b>Brute force:</b> HashMap-la frequency count, count 1 irukkuradha return. O(n) time aanaa O(n) space.</li><li><b>XOR properties:</b> <code>a ^ a = 0</code>, <code>a ^ 0 = a</code>, order mukkiyam illa (commutative). So jodi jodi-aa irukkuradhu ellam cancel aagidum, single mattum meedhi.</li><li>Party-la ellarum couple-aa vandhaanga, oruthar mattum single, ellarum couple-aa dance pannitu poyitta meedhi irukkuradhu single dhaan.</li><li>Dry run [4,1,2,1,2]: res 0 -&gt; 4 -&gt; 5 -&gt; 7 -&gt; 6 -&gt; 4. Answer 4.</li><li>Negative numbers-kum work aagum, XOR bit level-la dhaan.</li></ol>",
    code: `int singleNumber(int[] nums) {
    int res = 0;
    for (int x : nums) res ^= x; // jodi ellam cancel aagum
    return res;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Matha ellam 3 thadava vandha? (Single Number II). Rendu single irundha? (Single Number III).",
  },
  {
    no: 3, title: "Number of 1 Bits", source: "LeetCode 191", difficulty: "Easy", pattern: "Brian Kernighan (x & (x-1))", scenario: "Set bits count pannanum", mustDo: true, companies: "Apple, Microsoft, Amazon",
    question: "<p>Oru integer <code>n</code> (Java-la unsigned-aa treat pannanum) kudupaanga. Adhoda binary-la ethana 1 bits irukku (Hamming weight) nu return pannu.</p>",
    example: "Input: n = 11 (1011)\nOutput: 3",
    approach: "<ol><li><b>Simple way:</b> 32 thadava <code>(n &amp; 1)</code> check panni <code>n &gt;&gt;&gt;= 1</code>. Always 32 steps. <code>&gt;&gt;</code> use panna negative number-ku sign bit 1 fill aagi infinite loop varum, adhanala <code>&gt;&gt;&gt;</code> (logical shift).</li><li><b>Brian Kernighan:</b> <code>n &amp; (n - 1)</code> lowest set bit-a remove pannum. n - 1 panna lowest 1 bit 0 aagum, adhuku keezha irukkura 0s ellam 1 aagum; AND panna andha portion full-aa 0.</li><li>Ethana thadava loop odudho adhu dhaan answer: set bits count times mattum.</li><li>Dry run n=1011: 1011&amp;1010=1010 (c=1), 1010&amp;1001=1000 (c=2), 1000&amp;0111=0000 (c=3). Answer 3.</li><li>Negative n-kum work aagum: loop condition <code>n != 0</code>, maximum 32 iterations.</li></ol>",
    code: `int hammingWeight(int n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1); // lowest set bit-a remove pannu
        count++;
    }
    return count;
}`,
    time: "O(number of set bits) <= O(32)", space: "O(1)",
    followUp: "Java built-in <code>Integer.bitCount(n)</code>. Romba calls irundha 8-bit lookup table vechu cache pannalaam.",
  },
  {
    no: 4, title: "Counting Bits", source: "LeetCode 338", difficulty: "Easy", pattern: "bits DP (i >> 1)", scenario: "0..n ellathukum set bits count", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Integer <code>n</code>. 0 la irundhu n varaikkum ovvoru number-kum set bits count-a array-aa return pannu (size n+1). O(n) expected.</p>",
    example: "Input: n = 5\nOutput: [0,1,1,2,1,2]",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum Kernighan. O(n log n).</li><li><b>DP idea:</b> <code>i &gt;&gt; 1</code> = i-oda last bit-a thookuna number, adhu i-a vida chinnadhu so already compute aagirukkum. Last bit <code>i &amp; 1</code>.</li><li>So <code>ans[i] = ans[i &gt;&gt; 1] + (i &amp; 1)</code>.</li><li>Dry run: ans[5] (101) = ans[2] (10) + 1 = 1 + 1 = 2. ans[4] (100) = ans[2] + 0 = 1.</li><li>Innoru form: <code>ans[i] = ans[i &amp; (i-1)] + 1</code> (lowest bit remove panna number + 1).</li></ol>",
    code: `int[] countBits(int n) {
    int[] ans = new int[n + 1];
    for (int i = 1; i <= n; i++) {
        ans[i] = ans[i >> 1] + (i & 1); // half-oda answer + last bit
    }
    return ans;
}`,
    time: "O(n)", space: "O(1) extra (output thavira)",
  },
  {
    no: 5, title: "Power of Two", source: "LeetCode 231", difficulty: "Easy", pattern: "x & (x-1) == 0", scenario: "Exactly oru set bit irukka", mustDo: true, companies: "Amazon, Google",
    question: "<p>Integer <code>n</code>. Adhu 2-oda power-aa (2^k, k &gt;= 0) nu true/false return pannu. Loop / recursion illama try pannu.</p>",
    example: "Input: n = 16\nOutput: true\nInput: n = 6\nOutput: false",
    approach: "<ol><li><b>Brute force:</b> n-a 2-aal divide pannite po, 1 vandha true. O(log n).</li><li><b>Bit idea:</b> 2-oda power-ku binary-la exactly oru 1 bit dhaan: 1, 10, 100, 1000...</li><li><code>n &amp; (n - 1)</code> andha oru bit-a remove pannum, result 0 aagum. Matha number-la innum bits meedhi irukkum.</li><li>Edge case: n &lt;= 0 eppovume false. 0 &amp; -1 = 0 nu wrong true vandhudum, adhanala <code>n &gt; 0</code> check mukkiyam. <code>Integer.MIN_VALUE</code> kooda oru bit mattum dhaan, aanaa negative, so false.</li><li>Dry run 16 = 10000, 15 = 01111, AND = 0 -&gt; true. 6 = 110, 5 = 101, AND = 100 -&gt; false.</li></ol>",
    code: `boolean isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0; // oru bit mattum irukkanum
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 6, title: "Power of Four", source: "LeetCode 342", difficulty: "Easy", pattern: "power of two + bit position mask", scenario: "Single bit even position-la irukkanum", companies: "Two Sigma, Amazon",
    question: "<p>Integer <code>n</code> 4-oda power-aa nu return pannu, loop illama.</p>",
    example: "Input: n = 16\nOutput: true\nInput: n = 8\nOutput: false (2-oda power aanaa 4-oda illa)",
    approach: "<ol><li>4^k = 2^(2k), so first adhu power of two-aa irukkanum: <code>n &gt; 0 &amp;&amp; (n &amp; (n-1)) == 0</code>.</li><li>Apram andha oru bit <b>even position</b>-la (0, 2, 4, ...) irukkanum.</li><li>Mask <code>0x55555555</code> = 0101...0101, even positions-la mattum 1. <code>(n &amp; 0x55555555) != 0</code> na bit even position-la irukku.</li><li>Dry run 16 = 1 at position 4 (even) -&gt; true. 8 = position 3 (odd) -&gt; mask kooda AND = 0 -&gt; false.</li><li>Alternate: power of two and <code>n % 3 == 1</code>.</li></ol>",
    code: `boolean isPowerOfFour(int n) {
    return n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0;
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 7, title: "Reverse Bits", source: "LeetCode 190", difficulty: "Easy", pattern: "bit by bit build (shift in / shift out)", scenario: "32 bits-a reverse pannanum", mustDo: true, companies: "Apple, Amazon",
    question: "<p>32-bit unsigned integer <code>n</code> (Java-la int-aa varum). Adhoda bits-a reverse panni return pannu (bit 0 bit 31 aagum, bit 31 bit 0 aagum).</p>",
    example: "Input: n = 00000010100101000001111010011100 (43261596)\nOutput: 00111001011110000010100101000000 (964176192)",
    approach: "<ol><li>Rendu box maadhiri yosinga: n-la irundhu right side-la bit edukrom, result-la left-la irundhu push pannrom. Stack of plates-a thirupi vekkura maadhiri.</li><li>32 thadava: <code>res = (res &lt;&lt; 1) | (n &amp; 1)</code> apram <code>n &gt;&gt;&gt;= 1</code>.</li><li><code>&gt;&gt;&gt;</code> mukkiyam: negative n-la <code>&gt;&gt;</code> sign bit-a copy pannum. Aanaa exactly 32 iterations panradhaala inga result paadhikkaadhu, irundhaalum <code>&gt;&gt;&gt;</code> dhaan safe habit.</li><li>Dry run 4-bit version n=0011: res 0 -&gt; 1 -&gt; 11 -&gt; 110 -&gt; 1100. Reverse of 0011 = 1100. Correct.</li><li>Loop-a 32 times fixed-aa oda vidanum; n 0 aana udane niruthina leading zeros miss aagum.</li></ol>",
    code: `int reverseBits(int n) {
    int res = 0;
    for (int i = 0; i < 32; i++) {
        res = (res << 1) | (n & 1); // last bit-a res-oda end-la podu
        n >>>= 1;                   // logical shift
    }
    return res;
}`,
    time: "O(32) = O(1)", space: "O(1)",
    followUp: "Romba thadava call pannuna? Byte-by-byte (8 bits) reverse-a cache panni 4 lookups-la mudikkalaam, illa divide and conquer swap (16-16, 8-8, 4-4, 2-2, 1-1 masks).",
  },
  {
    no: 8, title: "Missing Number", source: "LeetCode 268", difficulty: "Easy", pattern: "XOR index with value", scenario: "0..n range-la oru number missing", mustDo: true, companies: "Amazon, Microsoft, Apple",
    question: "<p>Array <code>nums</code>-la n distinct numbers, ellam range [0, n]-la. Oru number mattum missing. Adha O(n) time, O(1) space-la return pannu.</p>",
    example: "Input: nums = [3,0,1]\nOutput: 2",
    approach: "<ol><li><b>Brute force:</b> sort panni gap thedu O(n log n), illa HashSet O(n) space.</li><li><b>Sum formula:</b> n(n+1)/2 - sum. Work aagum aanaa periya n-la overflow risk.</li><li><b>XOR:</b> 0..n ellathayum, array values ellathayum XOR pannu. Irukkura numbers rendu thadava varum (oru thadava index-aa, oru thadava value-aa), cancel aagum. Missing number oru thadava mattum, adhu meedhi.</li><li><code>res = n</code>-la start pannu, apram <code>res ^= i ^ nums[i]</code>.</li><li>Dry run [3,0,1], n=3: res=3; i=0: 3^0^3=0; i=1: 0^1^0=1; i=2: 1^2^1=2. Answer 2.</li></ol>",
    code: `int missingNumber(int[] nums) {
    int n = nums.length;
    int res = n; // n-a index-aa podala, adhanala start-laye
    for (int i = 0; i < n; i++) res ^= i ^ nums[i];
    return res;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 9, title: "Hamming Distance", source: "LeetCode 461", difficulty: "Easy", pattern: "XOR + popcount", scenario: "Rendu number-la ethana bits differ aagudhu", companies: "Facebook, Adobe",
    question: "<p>Rendu integers <code>x</code>, <code>y</code>. Same position-la different bits ethana irukku nu return pannu.</p>",
    example: "Input: x = 1 (0001), y = 4 (0100)\nOutput: 2",
    approach: "<ol><li>XOR = 'different-aa irundha 1'. So <code>x ^ y</code>-la 1 bits ellam differ aagura positions.</li><li>Apram Kernighan vechu count pannu.</li><li>Dry run 0001 ^ 0100 = 0101, rendu 1 bits -&gt; 2.</li></ol>",
    code: `int hammingDistance(int x, int y) {
    int z = x ^ y, count = 0; // differ aagura bits mattum 1
    while (z != 0) { z &= z - 1; count++; }
    return count;
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 10, title: "Minimum Bit Flips to Convert Number", source: "LeetCode 2220", difficulty: "Easy", pattern: "XOR + popcount", scenario: "Start-a goal-aa maathura minimum flips",
    question: "<p><code>start</code>, <code>goal</code> rendu numbers. Oru step-la start-oda oru bit-a flip pannalaam. Goal-aa maatha minimum steps?</p>",
    example: "Input: start = 10 (1010), goal = 7 (0111)\nOutput: 3",
    approach: "<ol><li>Different-aa irukkura ovvoru bit-um exactly oru flip venum, same bits-a thoda vendaam.</li><li>So answer = popcount(start ^ goal). Hamming Distance problem dhaan veshatha maathi vandhirukku.</li><li>1010 ^ 0111 = 1101 -&gt; 3 bits.</li></ol>",
    code: `int minBitFlips(int start, int goal) {
    return Integer.bitCount(start ^ goal);
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 11, title: "Number Complement", source: "LeetCode 476", difficulty: "Easy", pattern: "all-ones mask till highest bit", scenario: "Leading zeros thoda koodaadhu, meaningful bits mattum flip", companies: "Cloudera, Amazon",
    question: "<p>Positive integer <code>num</code>. Adhoda binary-la (leading zeros illama) ella bits-ayum flip panni vara number return pannu.</p>",
    example: "Input: num = 5 (101)\nOutput: 2 (010)",
    approach: "<ol><li><code>~num</code> direct-aa panna 32 bits-um flip aagum, leading zeros ellam 1 aagi negative number varum. Thappu.</li><li>Num-oda highest bit varaikkum ellam 1 irukkura mask venum: 101-ku mask 111.</li><li><code>Integer.highestOneBit(num)</code> = 100, adha <code>&lt;&lt; 1</code> = 1000, -1 = 0111. (int overflow avoid panna long use pannrom.)</li><li>Answer = <code>num ^ mask</code>: 101 ^ 111 = 010 = 2.</li></ol>",
    code: `int findComplement(int num) {
    long mask = ((long) Integer.highestOneBit(num) << 1) - 1; // 111...1 till top bit
    return (int) (num ^ mask);
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 12, title: "Find the Difference", source: "LeetCode 389", difficulty: "Easy", pattern: "XOR cancel on chars", scenario: "XOR strings / chars mela kooda work aagum", companies: "Google, Amazon",
    question: "<p>String <code>s</code>. <code>t</code> = s-a shuffle panni oru extra letter add pannadhu. Andha extra letter-a return pannu.</p>",
    example: "Input: s = \"abcd\", t = \"abcde\"\nOutput: 'e'",
    approach: "<ol><li>Count array (26) vechu pannalaam, aanaa XOR innum simple.</li><li>s, t rendulayum irukkura ella chars-um XOR pannu. Common chars jodi-aa cancel aagum, extra char mattum meedhi.</li><li>Single Number problem dhaan, chars-la.</li></ol>",
    code: `char findTheDifference(String s, String t) {
    int x = 0;
    for (char c : s.toCharArray()) x ^= c;
    for (char c : t.toCharArray()) x ^= c; // common ellam cancel
    return (char) x;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 13, title: "Binary Number with Alternating Bits", source: "LeetCode 693", difficulty: "Easy", pattern: "shift + XOR trick", scenario: "Bit pattern check", companies: "Yahoo",
    question: "<p>Positive integer <code>n</code>. Adhoda binary-la adjacent bits eppovume different-aa (101010 maadhiri) irukka nu check pannu.</p>",
    example: "Input: n = 5 (101)\nOutput: true\nInput: n = 7 (111)\nOutput: false",
    approach: "<ol><li>Simple way: last bit-a previous bit kooda compare panni shift pannu, O(32).</li><li>Trick: alternating-aa irundha <code>x = n ^ (n &gt;&gt; 1)</code> ellam 1s aagum (101 ^ 010 = 111).</li><li>Ellam 1s-aa nu check: <code>x &amp; (x + 1) == 0</code> (111 + 1 = 1000, AND = 0).</li><li>7: 111 ^ 011 = 100, 100 &amp; 101 = 100 != 0 -&gt; false.</li></ol>",
    code: `boolean hasAlternatingBits(int n) {
    int x = n ^ (n >> 1);     // alternating na ellam 1 aagum
    return (x & (x + 1)) == 0; // all ones check
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 14, title: "Single Number II", source: "LeetCode 137", difficulty: "Medium", pattern: "bit counting mod 3 / ones-twos state", scenario: "Ellam 3 thadava, onnu mattum oru thadava", mustDo: true, companies: "Google, Amazon",
    question: "<p>Array-la ovvoru element-um exactly 3 thadava varum, oru element mattum oru thadava. Adha O(n) time, O(1) space-la kandupidi.</p>",
    example: "Input: nums = [0,1,0,1,0,1,99]\nOutput: 99",
    approach: "<ol><li>XOR inga work aagaadhu: a^a^a = a, cancel aagaadhu.</li><li><b>Idea 1 (bit count):</b> ovvoru bit position-kum (0..31) ethana numbers-la adhu 1 nu count pannu. 3 thadava vara numbers contribute pannradhu 3-oda multiple. So <code>count % 3</code> = single number-oda andha bit. O(32n).</li><li><b>Idea 2 (ones/twos):</b> <code>ones</code> = 1 thadava (mod 3) paatha bits, <code>twos</code> = 2 thadava paatha bits. Puthu x varumbodhu: <code>ones = (ones ^ x) &amp; ~twos</code>, <code>twos = (twos ^ x) &amp; ~ones</code>. 3-vadhu thadava vandha rendulayum clear aagidum.</li><li>Dry run ones/twos [2,2,3,2] (2=10, 3=11): x=2: ones=10, twos=00. x=2: ones=00, twos=10. x=3: ones=(00^11)&amp;~10=01, twos=(10^11)&amp;~01=00 (bit1 3 thadava aachu, rendulayum clear). x=2: ones=(01^10)&amp;~00=11, twos=(00^10)&amp;~11=00. Final ones=11=3. Correct.</li><li>Interview-la <b>bit count version</b> explain panna easy; ones/twos O(n) with less constant. Rendum code-la irukku. Negative numbers-kum work aagum, bit 31 kooda count aagum.</li></ol>",
    code: `int singleNumberII(int[] nums) {
    int res = 0;
    for (int bit = 0; bit < 32; bit++) {
        int count = 0;
        for (int x : nums) count += (x >> bit) & 1; // indha bit ethana numbers-la 1
        if (count % 3 != 0) res |= (1 << bit);       // single number-oda bit
    }
    return res;
}
int singleNumberIIStates(int[] nums) {
    int ones = 0, twos = 0;
    for (int x : nums) {
        ones = (ones ^ x) & ~twos; // 1 thadava (mod 3) paatha bits
        twos = (twos ^ x) & ~ones; // 2 thadava paatha bits
    }
    return ones;
}`,
    time: "O(32 · n) = O(n)", space: "O(1)",
    followUp: "Ellam k thadava, single oru thadava na? <code>count % k</code>. Same code, 3-ku badhila k.",
  },
  {
    no: 15, title: "Single Number III", source: "LeetCode 260", difficulty: "Medium", pattern: "XOR + split by lowest set bit (x & -x)", scenario: "Rendu single numbers, matha ellam rendu thadava", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>Array-la exactly rendu elements oru thadava mattum varum, matha ellam rendu thadava. Andha rendu numbers-ayum (any order) O(n) time, O(1) space-la return pannu.</p>",
    example: "Input: nums = [1,2,1,3,2,5]\nOutput: [3,5]",
    approach: "<ol><li>Ellathayum XOR panna <code>xor = a ^ b</code> kidaikkum (jodi ellam cancel). Aanaa a, b-a thaniya eppadi pirikkiradhu?</li><li>a != b, so xor-la kandippa oru 1 bit irukkum: andha position-la a, b different. <code>diff = xor &amp; -xor</code> lowest set bit-a isolate pannum (two's complement: -x = ~x + 1).</li><li>Andha bit 1-aa irukkura numbers oru group, 0-aa irukkura numbers innoru group. a, b different groups-la poyidum; jodi numbers rendum same group-la dhaan pogum (same value, same bit).</li><li>Ovvoru group-ayum thaniya XOR panna a, b kidaikkum. Class-la boys/girls-aa pirichu ovvoru line-layum single-a kandupidikkura maadhiri.</li><li>Dry run: xor = 3 ^ 5 = 011 ^ 101 = 110. diff = 010. Bit1 set: 2,3,2 -&gt; XOR = 3. Bit1 illa: 1,1,5 -&gt; 5. Answer [3,5].</li><li>Edge: xor = Integer.MIN_VALUE aanaalum <code>x &amp; -x</code> correct-aa MIN_VALUE dhaan tharum, work aagum.</li></ol>",
    code: `int[] singleNumberIII(int[] nums) {
    int xor = 0;
    for (int x : nums) xor ^= x;      // a ^ b
    int diff = xor & -xor;            // a, b differ aagura lowest bit
    int a = 0, b = 0;
    for (int x : nums) {
        if ((x & diff) != 0) a ^= x;  // group 1
        else b ^= x;                  // group 2
    }
    return new int[]{a, b};
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 16, title: "Sum of Two Integers", source: "LeetCode 371", difficulty: "Medium", pattern: "XOR = sum without carry, AND<<1 = carry", scenario: "+ / - operator illama add pannanum", mustDo: true, companies: "Facebook, Amazon, Microsoft",
    question: "<p>Rendu integers <code>a</code>, <code>b</code>. <code>+</code>, <code>-</code> use pannaama avanga sum-a return pannu. Negative numbers kooda varum.</p>",
    example: "Input: a = 2, b = 3\nOutput: 5",
    approach: "<ol><li>School-la column addition nyabagam irukka? Ovvoru column-la digit sum and carry. Binary-la: <code>a ^ b</code> = carry illadha sum, <code>(a &amp; b) &lt;&lt; 1</code> = carry (rendum 1 aana adutha column-ku 1 pogum).</li><li>Carry 0 aagura varaikkum repeat: <code>a = a ^ b</code>, <code>b = carry</code>.</li><li>Dry run 2 (010) + 3 (011): sum=001, carry=(010)&lt;&lt;1=100. Next: sum=101, carry=000. Answer 101 = 5.</li><li>Negative numbers: Java int two's complement, overflow wrap aagum, carry left side-la 32 bits thaandi pogum, so loop eventually 0 aagum (max 32 rounds).</li></ol>",
    code: `int getSum(int a, int b) {
    while (b != 0) {
        int carry = (a & b) << 1; // rendum 1 aana carry
        a = a ^ b;                // carry illadha sum
        b = carry;
    }
    return a;
}`,
    time: "O(32) = O(1)", space: "O(1)",
    followUp: "Subtract venum na? <code>a - b = a + (~b + 1)</code>, adhe getSum use pannalaam.",
  },
  {
    no: 17, title: "Subsets (bitmask)", source: "LeetCode 78", difficulty: "Medium", pattern: "mask 0..2^n - 1 enumerate", scenario: "Ella subsets-ayum bitmask vechu generate", mustDo: true, companies: "Amazon, Facebook, Google",
    question: "<p>Distinct integers array <code>nums</code>. Ella possible subsets-ayum (power set) return pannu. Order mukkiyam illa.</p>",
    example: "Input: nums = [1,2,3]\nOutput: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
    approach: "<ol><li>n elements-ku 2^n subsets. Ovvoru element-um 'edu / edukkaadhe' rendu choice, adhu oru bit maadhiri.</li><li>So 0 la irundhu <code>(1 &lt;&lt; n) - 1</code> varaikkum ovvoru number (mask)-um oru subset: mask-la i-th bit 1 na nums[i] include.</li><li>Pizza toppings menu maadhiri: ovvoru topping-kum oru switch, ella switch combinations-um oru order.</li><li>Dry run n=3: mask 5 = 101 -&gt; nums[0], nums[2] = [1,3]. mask 6 = 110 -&gt; [2,3].</li><li>Backtracking kooda pannalaam; bitmask iterative, recursion stack illa. n &lt;= ~20 varaikkum dhaan practical (2^n).</li></ol>",
    code: `List<List<Integer>> subsets(int[] nums) {
    int n = nums.length;
    List<List<Integer>> res = new ArrayList<>();
    for (int mask = 0; mask < (1 << n); mask++) {
        List<Integer> cur = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if ((mask & (1 << i)) != 0) cur.add(nums[i]); // i-th bit on na include
        }
        res.add(cur);
    }
    return res;
}`,
    time: "O(n · 2^n)", space: "O(n · 2^n) output",
    followUp: "Duplicates irundha (Subsets II, LeetCode 90)? Sort panni backtracking-la same level duplicates skip pannanum; illa Set&lt;List&gt; vechu dedupe.",
  },
  {
    no: 18, title: "XOR of All Numbers from L to R", source: "Classic (GFG: Find XOR of numbers from L to R)", difficulty: "Medium", pattern: "prefix XOR 0..n pattern (n % 4)", scenario: "Range XOR in O(1)", companies: "Amazon, Zoho",
    question: "<p>Rendu integers <code>L</code>, <code>R</code> (0 &lt;= L &lt;= R). L ^ (L+1) ^ ... ^ R-a O(1)-la return pannu.</p>",
    example: "Input: L = 4, R = 8\nOutput: 8\nWhy: 4^5^6^7^8 = 8",
    approach: "<ol><li>Brute force loop O(R - L).</li><li>Observe <code>f(n) = 0 ^ 1 ^ ... ^ n</code>: n%4 == 0 -&gt; n, ==1 -&gt; 1, ==2 -&gt; n+1, ==3 -&gt; 0. 4 numbers group-aa cancel aagudhu (4k ^ 4k+1 ^ 4k+2 ^ 4k+3 = 0).</li><li>Prefix sum maadhiri: <code>XOR(L..R) = f(R) ^ f(L-1)</code>, common prefix cancel aagum.</li><li>Dry run L=4, R=8: f(8)=8 (8%4=0), f(3)=0. 8 ^ 0 = 8.</li></ol>",
    code: `int xorTill(int n) {
    if (n < 0) return 0;
    switch (n % 4) {
        case 0: return n;
        case 1: return 1;
        case 2: return n + 1;
        default: return 0;
    }
}
int xorRange(int L, int R) {
    return xorTill(R) ^ xorTill(L - 1); // prefix XOR cancel
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 19, title: "Set Mismatch (Repeating and Missing Number)", source: "LeetCode 645", difficulty: "Medium", pattern: "XOR + split by lowest set bit", scenario: "Onnu repeat, onnu missing: rendu unknowns", companies: "Amazon, Microsoft",
    question: "<p>Array size n, values 1..n irukkanum, aanaa oru number rendu thadava vandhuchu, oru number missing. <code>[repeated, missing]</code> return pannu. O(1) extra space try pannu. (LeetCode-la Easy tag, aanaa XOR approach Medium level, Striver sheet-la idhu must.)</p>",
    example: "Input: nums = [1,2,2,4]\nOutput: [2,3]",
    approach: "<ol><li>Easy way: count array O(n) space. Math way: sum and sum of squares equations, overflow careful-aa (long).</li><li><b>XOR way:</b> nums ellam ^ 1..n ellam = <code>repeat ^ missing</code> (matha ellam jodi). Idhu Single Number III maadhiri dhaan: lowest set bit vechu rendu group, rendu values x, y kidaikkum.</li><li>Endha onnu repeat nu theriyaadhu: array-la x irundha x repeat, illana y repeat.</li><li>Dry run [1,2,2,4]: xor = (1^2^2^4)^(1^2^3^4) = 2^3 = 1. diff=1. Odd group: 1,1,3 -&gt; 3; even group: 2,2,4,2,4 -&gt; 2. Array-la 2 irukku so [2,3].</li></ol>",
    code: `int[] findErrorNums(int[] nums) {
    int n = nums.length, xor = 0;
    for (int i = 0; i < n; i++) xor ^= nums[i] ^ (i + 1); // repeat ^ missing
    int diff = xor & -xor;
    int x = 0, y = 0;
    for (int i = 0; i < n; i++) {
        if ((nums[i] & diff) != 0) x ^= nums[i]; else y ^= nums[i];
        if (((i + 1) & diff) != 0) x ^= (i + 1); else y ^= (i + 1);
    }
    for (int v : nums) if (v == x) return new int[]{x, y}; // x array-la irundha adhu repeat
    return new int[]{y, x};
}`,
    time: "O(n)", space: "O(1)",
  },
