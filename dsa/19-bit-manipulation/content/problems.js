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
  {
    no: 20, title: "Bitwise AND of Numbers Range", source: "LeetCode 201", difficulty: "Medium", pattern: "common prefix of left and right", scenario: "Range AND = common binary prefix", companies: "Amazon, Microsoft",
    question: "<p><code>left</code>, <code>right</code> (0 &lt;= left &lt;= right &lt;= 2^31 - 1). Range-la irukkura ella numbers-oda bitwise AND return pannu.</p>",
    example: "Input: left = 5, right = 7\nOutput: 4\nWhy: 101 & 110 & 111 = 100",
    approach: "<ol><li>Brute force loop: range 2 billion varaikkum pogum, TLE. Plus <code>i++</code> overflow risk.</li><li>Key insight: left-la irundhu right varaikkum count pannumbodhu, common prefix-ku apram ulla ovvoru bit position-um edho oru number-la 0 aagidum. So AND = common prefix, meedhi 0s.</li><li>Rendu numbers-ayum equal aagura varaikkum right shift pannu, shift count note pannu, apram prefix-a thirumba left shift.</li><li>Dry run 5 (101), 7 (111): shift1: 10, 11. shift2: 1, 1 equal. 1 &lt;&lt; 2 = 100 = 4.</li><li>Alternate: <code>while (right &gt; left) right &amp;= right - 1;</code> (Kernighan) return right.</li></ol>",
    code: `int rangeBitwiseAnd(int left, int right) {
    int shift = 0;
    while (left != right) { // common prefix varaikkum shift
        left >>= 1;
        right >>= 1;
        shift++;
    }
    return left << shift;
}`,
    time: "O(32) = O(1)", space: "O(1)",
  },
  {
    no: 21, title: "Gray Code", source: "LeetCode 89", difficulty: "Medium", pattern: "i ^ (i >> 1)", scenario: "Adjacent values-la oru bit mattum change", companies: "Amazon, Google",
    question: "<p>Integer <code>n</code>. 2^n numbers-oda sequence return pannu: 0-la start, ovvoru adjacent pair-um (first and last kooda) exactly oru bit dhaan differ aaganum, ella values-um [0, 2^n - 1]-la oru thadava.</p>",
    example: "Input: n = 2\nOutput: [0,1,3,2]\nWhy: 00, 01, 11, 10",
    approach: "<ol><li>Backtracking-la oru bit flip panni unvisited thedalaam, aanaa formula irukku.</li><li>i-th Gray code = <code>i ^ (i &gt;&gt; 1)</code>. i-la irundhu i+1-ku pogumbodhu binary-la trailing 1s ellam flip aagum; XOR with shifted version andha changes-a oru bit-aa compress pannum.</li><li>Mirror method kooda: n-1 sequence-a reverse panni top bit add pannu.</li><li>Dry run n=2: i=0 -&gt; 0, i=1 -&gt; 1^0=1, i=2 -&gt; 10^01=11=3, i=3 -&gt; 11^01=10=2. [0,1,3,2].</li></ol>",
    code: `List<Integer> grayCode(int n) {
    List<Integer> res = new ArrayList<>();
    for (int i = 0; i < (1 << n); i++) res.add(i ^ (i >> 1)); // binary -> gray
    return res;
}`,
    time: "O(2^n)", space: "O(1) extra",
  },
  {
    no: 22, title: "Total Hamming Distance", source: "LeetCode 477", difficulty: "Medium", pattern: "per-bit contribution (ones × zeros)", scenario: "Ella pairs mela bit sum", companies: "Facebook, Amazon",
    question: "<p>Array <code>nums</code>. Ella pairs (i &lt; j)-oda Hamming distance sum-a return pannu. n up to 10^4.</p>",
    example: "Input: nums = [4,14,2]\nOutput: 6\nWhy: HD(4,14)=2, HD(4,2)=2, HD(14,2)=2",
    approach: "<ol><li>Brute force: ella pairs O(n^2 · 32), 10^4-ku slow.</li><li>Per-bit yosi: oru bit position-la <code>ones</code> numbers 1, <code>zeros = n - ones</code> numbers 0. Andha position oru pair-ku 1 contribute pannum only if oru 1, oru 0. So pairs = <code>ones × zeros</code>.</li><li>32 positions-kum add pannu. Contribution technique: 'pairs count pannaadhe, ovvoru bit evlo kodukkudhu nu paaru'.</li><li>Dry run [4 (0100), 14 (1110), 2 (0010)]: bit1: ones=2 (14,2) zeros=1 -&gt; 2. bit2: ones=2 (4,14) -&gt; 2. bit3: ones=1 -&gt; 1·2=2. bit0: 0. Total 6.</li></ol>",
    code: `int totalHammingDistance(int[] nums) {
    int n = nums.length, total = 0;
    for (int bit = 0; bit < 32; bit++) {
        int ones = 0;
        for (int x : nums) ones += (x >> bit) & 1;
        total += ones * (n - ones); // 1-0 pairs mattum differ
    }
    return total;
}`,
    time: "O(32 · n)", space: "O(1)",
  },
  {
    no: 23, title: "Minimum Flips to Make a OR b Equal to c", source: "LeetCode 1318", difficulty: "Medium", pattern: "per-bit case analysis", scenario: "Ovvoru bit-um independent decision", companies: "Microsoft",
    question: "<p>Positive integers <code>a</code>, <code>b</code>, <code>c</code>. a, b-la minimum ethana bits flip panna <code>(a | b) == c</code> aagum?</p>",
    example: "Input: a = 2, b = 6, c = 5\nOutput: 3\nWhy: a=010, b=110, c=101",
    approach: "<ol><li>Ovvoru bit position-um thaniya decide pannalaam (OR bitwise dhaan).</li><li>c-oda bit 1: a, b rendum 0 na 1 flip venum, illana 0.</li><li>c-oda bit 0: a, b rendum 0 aaganum. So flips = abit + bbit (rendum 1 na 2 flips).</li><li>Dry run a=010, b=110, c=101: bit0: c=1, a=0,b=0 -&gt; 1. bit1: c=0, a=1,b=1 -&gt; 2. bit2: c=1, b=1 -&gt; 0. Total 3.</li></ol>",
    code: `int minFlips(int a, int b, int c) {
    int flips = 0;
    for (int i = 0; i < 31; i++) {
        int x = (a >> i) & 1, y = (b >> i) & 1, z = (c >> i) & 1;
        if (z == 1) { if ((x | y) == 0) flips++; } // oru bit on pannanum
        else flips += x + y;                         // rendayum off pannanum
    }
    return flips;
}`,
    time: "O(31)", space: "O(1)",
  },
  {
    no: 24, title: "XOR Queries of a Subarray", source: "LeetCode 1310", difficulty: "Medium", pattern: "prefix XOR", scenario: "Range XOR queries", companies: "Airbnb, Amazon",
    question: "<p>Array <code>arr</code> and queries <code>[L, R]</code>. Ovvoru query-kum arr[L] ^ ... ^ arr[R] return pannu.</p>",
    example: "Input: arr = [1,3,4,8], queries = [[0,1],[1,2],[0,3],[3,3]]\nOutput: [2,7,14,8]",
    approach: "<ol><li>Brute force ovvoru query-kum loop: O(n · q).</li><li>Prefix sum maadhiri prefix XOR: <code>pre[i+1] = pre[i] ^ arr[i]</code>.</li><li>XOR thannoda inverse dhaan, so <code>XOR(L..R) = pre[R+1] ^ pre[L]</code>: common prefix cancel aagum.</li><li>Dry run: pre = [0,1,2,6,14]. [1,2] -&gt; pre[3]^pre[1] = 6^1 = 7.</li></ol>",
    code: `int[] xorQueries(int[] arr, int[][] queries) {
    int n = arr.length;
    int[] pre = new int[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] ^ arr[i];
    int[] ans = new int[queries.length];
    for (int q = 0; q < queries.length; q++) {
        ans[q] = pre[queries[q][1] + 1] ^ pre[queries[q][0]]; // prefix cancel
    }
    return ans;
}`,
    time: "O(n + q)", space: "O(n)",
    followUp: "Subarrays with XOR = k count pannanum na? Prefix XOR + HashMap (prefix ^ k munnaadi ethana thadava vandhuchu), subarray sum = k maadhiri.",
  },
  {
    no: 25, title: "Maximum Product of Word Lengths", source: "LeetCode 318", difficulty: "Medium", pattern: "26-bit letter mask", scenario: "Set of letters-a oru int-la store", companies: "Google",
    question: "<p>Words array. Common letters illadha rendu words-oda <code>length × length</code> maximum enna? Apdi pair illana 0.</p>",
    example: "Input: words = [\"abcw\",\"baz\",\"foo\",\"bar\",\"xtfn\",\"abcdef\"]\nOutput: 16\nWhy: \"abcw\" and \"xtfn\"",
    approach: "<ol><li>Brute force: ovvoru pair-kum letters compare O(n^2 · L).</li><li>Ovvoru word-kum 26-bit mask: letter c irundha bit <code>c - 'a'</code> on. Attendance register maadhiri, yaar vandhaanga nu oru line-la.</li><li>Rendu words common letter illa &lt;=&gt; <code>(mask[i] &amp; mask[j]) == 0</code>. Compare O(1) aagidum.</li><li>Dry run: abcw = bits {a,b,c,w}, xtfn = {x,t,f,n}, AND = 0 -&gt; 4×4 = 16.</li></ol>",
    code: `int maxProduct(String[] words) {
    int n = words.length;
    int[] mask = new int[n];
    for (int i = 0; i < n; i++)
        for (char c : words[i].toCharArray()) mask[i] |= 1 << (c - 'a');
    int best = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if ((mask[i] & mask[j]) == 0) // common letter illa
                best = Math.max(best, words[i].length() * words[j].length());
    return best;
}`,
    time: "O(n · L + n^2)", space: "O(n)",
  },
  {
    no: 26, title: "Divide Two Integers", source: "LeetCode 29", difficulty: "Medium", pattern: "shift-based doubling (repeated subtraction of 2^k · divisor)", scenario: "* / % illama divide, overflow edge case", companies: "Facebook, Microsoft, Amazon",
    question: "<p><code>dividend</code>, <code>divisor</code>. Multiplication, division, mod use pannaama quotient (zero-ku truncate) return pannu. Result 32-bit range thaandina <code>Integer.MAX_VALUE</code>.</p>",
    example: "Input: dividend = 10, divisor = 3\nOutput: 3\nInput: dividend = -2147483648, divisor = -1\nOutput: 2147483647 (overflow)",
    approach: "<ol><li>Brute force: divisor-a thirumba thirumba subtract pannu. MAX / 1 = 2 billion steps, TLE.</li><li>Doubling: divisor-a <code>&lt;&lt;</code> panni dividend-ku keezha irukkura periya <code>divisor · 2^k</code> kandupidi, adha subtract panni quotient-la <code>2^k</code> add pannu. Bit by bit quotient build aagum, long division maadhiri.</li><li>Edge: MIN_VALUE / -1 overflow, first-e handle. Sign-a XOR vechu decide (<code>(dividend &lt; 0) ^ (divisor &lt; 0)</code>), abs value long-la edunga (|MIN_VALUE| int-la fit aagaadhu).</li><li>Dry run 10/3: bit 1: 3&lt;&lt;1=6 &lt;= 10 -&gt; a=4, q=2. bit 0: 3 &lt;= 4 -&gt; a=1, q=3. Answer 3.</li></ol>",
    code: `int divide(int dividend, int divisor) {
    if (dividend == Integer.MIN_VALUE && divisor == -1) return Integer.MAX_VALUE; // overflow
    boolean neg = (dividend < 0) ^ (divisor < 0);
    long a = Math.abs((long) dividend), b = Math.abs((long) divisor);
    long q = 0;
    for (int k = 31; k >= 0; k--) {
        if ((b << k) <= a) { // divisor * 2^k fit aagudha
            a -= b << k;
            q += 1L << k;
        }
    }
    return (int) (neg ? -q : q);
}`,
    time: "O(32) = O(1)", space: "O(1)",
  },
  {
    no: 27, title: "Maximum XOR of Two Numbers in an Array", source: "LeetCode 421", difficulty: "Medium", pattern: "binary trie, greedy from MSB", scenario: "XOR maximize: opposite bit greedy-aa edu", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>Non-negative integers array <code>nums</code>. <code>nums[i] ^ nums[j]</code>-oda maximum value return pannu. n up to 2·10^5.</p>",
    example: "Input: nums = [3,10,5,25,2,8]\nOutput: 28\nWhy: 5 ^ 25 = 00101 ^ 11001 = 11100",
    approach: "<ol><li>Brute force ella pairs O(n^2): 2·10^5-ku TLE.</li><li>XOR periyadha aaganum na <b>high bit</b> 1 aagradhu dhaan mukkiyam (2^k &gt; ella lower bits sum). So MSB-la irundhu greedy.</li><li>Ella numbers-ayum bit 30 -&gt; 0 order-la oru binary trie-la (0/1 children) insert pannu.</li><li>Ovvoru x-kum trie-la walk pannu: x-oda bit b na, <code>1 - b</code> child irundha adhula po (andha bit XOR-la 1 aagum), illana same bit child.</li><li>Dry run x=5 (00101): bit4 = 0, 1 child venum -&gt; 25 path (1). bit3 = 0, 25-oda bit3 = 1 -&gt; take. bit2 = 1, want 0, 25 has 0 -&gt; take. Result 11100 = 28.</li></ol>",
    code: `static class Trie { Trie[] ch = new Trie[2]; }
int findMaximumXOR(int[] nums) {
    Trie root = new Trie();
    for (int x : nums) {
        Trie cur = root;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur.ch[bit] == null) cur.ch[bit] = new Trie();
            cur = cur.ch[bit];
        }
    }
    int best = 0;
    for (int x : nums) {
        Trie cur = root;
        int val = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur.ch[1 - bit] != null) { val |= 1 << b; cur = cur.ch[1 - bit]; } // opposite bit greedy
            else cur = cur.ch[bit];
        }
        best = Math.max(best, val);
    }
    return best;
}`,
    time: "O(31 · n)", space: "O(31 · n)",
    followUp: "Trie illama: MSB-la irundhu prefix HashSet + 'candidate ^ prefix set-la irukka' greedy. Queries with limit vandha offline sort + trie (next card).",
  },
  {
    no: 28, title: "Maximum XOR With an Element From Array", source: "LeetCode 1707", difficulty: "Hard", pattern: "offline queries + binary trie", scenario: "XOR maximize with a limit condition", companies: "Google, Amazon",
    question: "<p>Array <code>nums</code> and queries <code>[x, m]</code>. Ovvoru query-kum, <code>nums[j] &lt;= m</code> aana elements-la <code>x ^ nums[j]</code> maximum return pannu; apdi element illana -1.</p>",
    example: "Input: nums = [0,1,2,3,4], queries = [[3,1],[1,3],[5,6]]\nOutput: [3,3,7]\nWhy: query [3,1]: 0,1 allowed, 3^0=3 best",
    approach: "<ol><li>Brute force ovvoru query-kum ella nums: O(n · q), TLE.</li><li>Problem: trie-la 'value &lt;= m' filter panna mudiyaadhu. Trick: <b>offline</b>. nums sort pannu, queries-a m order-la sort pannu (original index nyabagam vechu).</li><li>Ovvoru query-kum, <code>nums[j] &lt;= m</code> aana elements-a mattum trie-la insert pannite po (pointer). Apram previous card maadhiri greedy opposite bit.</li><li>Trie empty (endha element-um &lt;= m illa) na -1.</li><li>Dry run [3,1]: insert 0,1. 3 = 11: bit1 want 0 -&gt; ok, bit0 want 0 -&gt; 0 child (number 0). XOR = 11 = 3.</li></ol>",
    code: `static class BitTrie { BitTrie[] ch = new BitTrie[2]; }
int[] maximizeXor(int[] nums, int[][] queries) {
    Arrays.sort(nums);
    int q = queries.length;
    Integer[] order = new Integer[q];
    for (int i = 0; i < q; i++) order[i] = i;
    Arrays.sort(order, (p, r) -> Integer.compare(queries[p][1], queries[r][1]));
    BitTrie root = new BitTrie();
    int[] ans = new int[q];
    int j = 0;
    for (int idx : order) {
        int x = queries[idx][0], m = queries[idx][1];
        while (j < nums.length && nums[j] <= m) { // limit-kulla irukkuradha mattum insert
            BitTrie cur = root;
            for (int b = 30; b >= 0; b--) {
                int bit = (nums[j] >> b) & 1;
                if (cur.ch[bit] == null) cur.ch[bit] = new BitTrie();
                cur = cur.ch[bit];
            }
            j++;
        }
        if (j == 0) { ans[idx] = -1; continue; }
        BitTrie cur = root;
        int val = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur.ch[1 - bit] != null) { val |= 1 << b; cur = cur.ch[1 - bit]; }
            else cur = cur.ch[bit];
        }
        ans[idx] = val;
    }
    return ans;
}`,
    time: "O(n log n + q log q + 31 · (n + q))", space: "O(31 · n)",
  },
  {
    no: 29, title: "Number of Valid Words for Each Puzzle", source: "LeetCode 1178", difficulty: "Hard", pattern: "letter mask + submask enumeration", scenario: "Ella submasks-ayum iterate: sub = (sub - 1) & mask", companies: "Dropbox, Google",
    question: "<p>Words list and puzzles list (ovvoru puzzle 7 distinct letters). Word valid for puzzle if: word puzzle-oda first letter-a contain pannanum, and word-oda ovvoru letter-um puzzle-la irukkanum. Ovvoru puzzle-kum valid words count return pannu. words 10^5, puzzles 10^4.</p>",
    example: "Input: words = [\"aaaa\",\"asas\",\"able\",\"ability\",\"actt\",\"actor\",\"access\"], puzzles = [\"aboveyz\",\"abrodyz\",\"abslute\",\"absoryz\",\"actresz\",\"gaswxyz\"]\nOutput: [1,1,3,2,4,0]",
    approach: "<ol><li>Brute force ovvoru puzzle × word: 10^9, TLE.</li><li>Word-oda letters set mattum mukkiyam (repeat illa) -&gt; 26-bit mask. <code>Map&lt;mask, count&gt;</code>-la store.</li><li>Puzzle-ku 7 letters, so adhoda submasks 2^7 = 128 mattum. Ovvoru submask-um first letter bit contain pannina, map-la count add pannu.</li><li>Submask enumeration trick: <code>for (sub = mask; sub &gt; 0; sub = (sub - 1) &amp; mask)</code>. -1 lowest bit-a borrow pannum, &amp; mask puzzle-la illadha bits-a cut pannum.</li><li>Dry run puzzle \"abslute\" (letters a,b,e,l,s,t,u): word masks {a}, {a,s}, {a,b,e,l} submasks with 'a' -&gt; aaaa, asas, able = 3.</li></ol>",
    code: `List<Integer> findNumOfValidWords(String[] words, String[] puzzles) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (String w : words) {
        int mask = 0;
        for (char c : w.toCharArray()) mask |= 1 << (c - 'a');
        freq.merge(mask, 1, Integer::sum);
    }
    List<Integer> res = new ArrayList<>();
    for (String p : puzzles) {
        int mask = 0;
        for (char c : p.toCharArray()) mask |= 1 << (c - 'a');
        int first = 1 << (p.charAt(0) - 'a'), count = 0;
        for (int sub = mask; sub > 0; sub = (sub - 1) & mask) { // ella submasks
            if ((sub & first) != 0) count += freq.getOrDefault(sub, 0);
        }
        res.add(count);
    }
    return res;
}`,
    time: "O(W · L + P · 2^7)", space: "O(W)",
  },
  {
    no: 30, title: "Shortest Path Visiting All Nodes", source: "LeetCode 847", difficulty: "Hard", pattern: "BFS on (node, visited mask) state", scenario: "Bitmask as visited set in graph search", companies: "Google, Amazon",
    question: "<p>Undirected connected graph, n nodes (n &lt;= 12), adjacency list <code>graph</code>. Ella nodes-ayum visit panra shortest path length (edges count) return pannu. Endha node-la vena start/end pannalaam, nodes/edges repeat aagalaam.</p>",
    example: "Input: graph = [[1,2,3],[0],[0],[0]]\nOutput: 4\nWhy: 1 -> 0 -> 2 -> 0 -> 3",
    approach: "<ol><li>Normal BFS-la visited node-a thirumba visit panna mudiyaadhu, aanaa inga repeat allowed. So state = (current node, ithuvarai visit panna nodes set).</li><li>Set-a bitmask-aa: n &lt;= 12, so 2^12 = 4096 masks. Total states n · 2^n ~ 49k, chinnadhu.</li><li>Multi-source BFS: ella nodes-um start, state (i, 1 &lt;&lt; i), dist 0. Neighbor v-ku pogumbodhu <code>mask | (1 &lt;&lt; v)</code>.</li><li>Mask = <code>(1 &lt;&lt; n) - 1</code> (ellame visited) vandha udane current distance answer, BFS adhanala shortest.</li><li>Edge: n = 1 na 0.</li><li>Dry run star graph: start 1: (1,0010) -&gt; (0,0011) -&gt; (2,0111) -&gt; (0,0111) -&gt; (3,1111), 4 steps.</li></ol>",
    code: `int shortestPathLength(int[][] graph) {
    int n = graph.length, full = (1 << n) - 1;
    if (n == 1) return 0;
    boolean[][] seen = new boolean[n][1 << n];
    Deque<int[]> queue = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        queue.offer(new int[]{i, 1 << i});
        seen[i][1 << i] = true;
    }
    int steps = 0;
    while (!queue.isEmpty()) {
        steps++;
        for (int sz = queue.size(); sz > 0; sz--) {
            int[] cur = queue.poll();
            for (int v : graph[cur[0]]) {
                int mask = cur[1] | (1 << v); // v-a visited set-la add
                if (mask == full) return steps;
                if (!seen[v][mask]) { seen[v][mask] = true; queue.offer(new int[]{v, mask}); }
            }
        }
    }
    return -1;
}`,
    time: "O(n^2 · 2^n)", space: "O(n · 2^n)",
    followUp: "Weighted graph-la idhe 'visit all' na Travelling Salesman: bitmask DP <code>dp[mask][last]</code>, O(n^2 · 2^n).",
  },
]);
