/* Complexity & Basics: problems that train you to pick the right Big-O and handle overflow / built-in costs. */
DSAKit.problems([
  {
    no: 1, title: "Fizz Buzz", source: "LeetCode 412", difficulty: "Easy", pattern: "single loop + modulo", scenario: "Simple O(n) loop warm-up", mustDo: true, companies: "Amazon, Microsoft, Zoho",
    question: `<p>Oru integer <code>n</code> kudupaanga. 1 la irundhu n varaikkum ovvoru number-kum oru String list return pannanum: 3-aal divide aana <code>"Fizz"</code>, 5-aal <code>"Buzz"</code>, rendaalum aana <code>"FizzBuzz"</code>, illana number-e string-a. Constraint: 1 &lt;= n &lt;= 10<sup>4</sup>.</p>`,
    example: "Input: n = 15\nOutput: [1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz]\nWhy: 15 = 3 x 5, adhanala FizzBuzz",
    approach: `<ol><li>Idhu complexity-ku first lesson: ovvoru number-kum constant work (2 modulo check) mattum dhaan. Adhanala n numbers-ku O(n).</li><li><b>Order mukkiyam:</b> 15-a first check pannanum. <code>i % 3</code>-a first vachaa 15-ku "Fizz" nu thappa varum.</li><li>Cleaner way: <code>i % 15 == 0</code> badhila <code>i % 3 == 0 &amp;&amp; i % 5 == 0</code> kooda ok. Illana StringBuilder-la "Fizz" + "Buzz" append panni empty-a irundha number podalam (rules extend panna easy).</li><li>Dry run: i=3 → "Fizz", i=5 → "Buzz", i=15 → "FizzBuzz", i=7 → "7".</li></ol>`,
    code: `List<String> fizzBuzz(int n) {
    List<String> res = new ArrayList<>(n);   // capacity munnadiye kudutha resize illa
    for (int i = 1; i <= n; i++) {
        if (i % 15 == 0) res.add("FizzBuzz");    // rendukkum first check
        else if (i % 3 == 0) res.add("Fizz");
        else if (i % 5 == 0) res.add("Buzz");
        else res.add(String.valueOf(i));
    }
    return res;
}`,
    time: "O(n)", space: "O(1) extra (output list count pannala)",
    followUp: "Rule 7 → \"Jazz\" add pannanum-na? if-else chain blow up aagum; LinkedHashMap&lt;Integer,String&gt; rules vachu StringBuilder-la append pannunga.",
  },
  {
    no: 2, title: "Running Sum of 1d Array", source: "LeetCode 1480", difficulty: "Easy", pattern: "prefix sum", scenario: "Nested loop O(n²)-a single loop O(n)-a maathradhu", companies: "Amazon, Adobe",
    question: `<p><code>nums</code> array kudupaanga. <code>runningSum[i] = nums[0] + ... + nums[i]</code> nu oru array return pannanum.</p>`,
    example: "Input: nums = [1,2,3,4]\nOutput: [1,3,6,10]\nWhy: [1, 1+2, 1+2+3, 1+2+3+4]",
    approach: `<ol><li><b>Brute force:</b> ovvoru i-kum 0..i varaikkum thirumba add pannrom → 1 + 2 + ... + n = n(n+1)/2 → O(n²).</li><li><b>Yen waste?</b> <code>sum[i]</code> calculate pannumbodhu <code>sum[i-1]</code> already theriyum. Adhai reuse pannalaam.</li><li><b>Optimal:</b> <code>nums[i] += nums[i-1]</code>. In-place-a pannina extra space kooda illa.</li><li>Dry run: [1,2,3,4] → i=1: 2 → 3, i=2: 3 → 6, i=3: 4 → 10.</li></ol>`,
    code: `int[] runningSum(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        nums[i] += nums[i - 1];   // munnadi sum-a reuse pannrom
    }
    return nums;
}`,
    time: "O(n)", space: "O(1) (in-place)",
    followUp: "Values periya-va irundha (10<sup>9</sup> x 10<sup>5</sup>) int overflow aagum; long[] use pannunga. Input-a modify panna koodadhu-na new array → O(n) space.",
  },
  {
    no: 3, title: "Two Sum", source: "LeetCode 1", difficulty: "Easy", pattern: "HashMap lookup", scenario: "O(n²) pair search-a HashMap vachu O(n)", mustDo: true, companies: "Amazon, Google, Microsoft, Flipkart, Adobe",
    question: `<p>Integer array <code>nums</code> and <code>target</code> kudupaanga. Rendu different index <code>i, j</code> return pannanum, <code>nums[i] + nums[j] == target</code> aaganum. Exactly oru answer irukkum. n &lt;= 10<sup>4</sup>.</p>`,
    example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nWhy: 2 + 7 = 9",
    approach: `<ol><li><b>Brute force:</b> ella pair-um check pannrom (rendu nested loop) → n(n-1)/2 pairs → O(n²) time, O(1) space.</li><li><b>Sort + two pointer:</b> O(n log n), aana original index-a track pannanum, konjam messy.</li><li><b>Optimal:</b> ovvoru <code>x</code>-kum namma thedura partner <code>target - x</code>. Adhu munnadiye paathirundha HashMap-la O(1) average-la kidaikkum. Illana <code>x → index</code> map-la podu.</li><li>Dry run [2,7,11,15], 9: i=0, need 7, map empty → put 2→0. i=1, need 2, map-la irukku → [0,1].</li><li>Space-ku time trade pannrom: O(n) extra memory vaangi O(n²) → O(n).</li></ol>`,
    code: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();   // value -> index
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i);   // check pannina apram dhaan podanum (same element rendu dharam use aagadhu)
    }
    return new int[]{-1, -1};
}`,
    time: "O(n) average (HashMap O(1) average, worst O(n))", space: "O(n)",
    followUp: "Array sorted-a irundha? Two pointer O(n) time, O(1) space (LeetCode 167). HashMap worst case O(n) per op nu interviewer kettaa sollunga: Java 8+ la bucket TreeNode aagi O(log n) aagum.",
  },
  {
    no: 4, title: "Contains Duplicate", source: "LeetCode 217", difficulty: "Easy", pattern: "HashSet / sorting trade-off", scenario: "Mooonu complexity option compare pannradhu", mustDo: true, companies: "Amazon, Apple, Microsoft",
    question: `<p><code>nums</code> array-la edhaavadhu value rendu dharam or adhukku mela vandha <code>true</code>, ella value-um distinct-na <code>false</code>. n &lt;= 10<sup>5</sup>.</p>`,
    example: "Input: nums = [1,2,3,1]\nOutput: true\nWhy: 1 rendu dharam varudhu",
    approach: `<ol><li><b>Option 1, brute:</b> ella pair-um compare → O(n²) time, O(1) space. n = 10<sup>5</sup>-ku 5 x 10<sup>9</sup> ops, TLE.</li><li><b>Option 2, sort:</b> sort pannina duplicates pakkathula varum; adjacent check → O(n log n) time, O(1) / O(log n) space (sort stack). Input modify aagum.</li><li><b>Option 3, HashSet:</b> <code>set.add(x)</code> false return pannina already irukku → O(n) average time, O(n) space.</li><li>Interview-la mooonaiyum sollunga, "memory constraint irundha sort, illana HashSet" nu trade-off explain pannunga.</li><li>Dry run [1,2,3,1]: add 1 ✓, 2 ✓, 3 ✓, 1 → false → return true.</li></ol>`,
    code: `boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return true;   // add false-na already paathachu
    }
    return false;
}

boolean containsDuplicateSort(int[] nums) {
    Arrays.sort(nums);   // O(n log n), extra HashSet venaam
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] == nums[i - 1]) return true;
    }
    return false;
}`,
    time: "O(n) average (HashSet) / O(n log n) (sort)", space: "O(n) (HashSet) / O(log n) (sort)",
    followUp: "Contains Duplicate II (LeetCode 219): duplicate k distance-kulla irukkanum → size k sliding HashSet.",
  },
  {
    no: 5, title: "Sqrt(x)", source: "LeetCode 69", difficulty: "Easy", pattern: "binary search on answer", scenario: "O(√n) vs O(log n) loop, int overflow in mid*mid", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: `<p>Non-negative integer <code>x</code> kudupaanga. Floor of square root return pannanum, <code>Math.sqrt</code> / <code>pow</code> use panna koodadhu. 0 &lt;= x &lt;= 2<sup>31</sup> - 1.</p>`,
    example: "Input: x = 8\nOutput: 2\nWhy: sqrt(8) = 2.828..., floor = 2",
    approach: `<ol><li><b>Linear:</b> i = 1, 2, 3... <code>i*i &lt;= x</code> varaikkum → O(√x) ≈ 46341 steps. Pass aagum, aana interviewer "better?" nu keppaanga.</li><li><b>Binary search on answer:</b> answer 0..x range-la irukku, and <code>mid*mid &lt;= x</code> monotonic (true true ... false false). Last true-a kandupidi → O(log x) ≈ 31 steps.</li><li><b>Overflow trap:</b> mid = 50000 aana <code>mid*mid</code> = 2.5 x 10<sup>9</sup> &gt; Integer.MAX_VALUE. Adhanala <code>(long) mid * mid</code>.</li><li>Dry run x=8: lo=1,hi=8 → mid=4, 16&gt;8 → hi=3 → mid=2, 4&lt;=8 → ans=2, lo=3 → mid=3, 9&gt;8 → hi=2 → stop, ans=2.</li></ol>`,
    code: `int mySqrt(int x) {
    int lo = 1, hi = x, ans = 0;   // x = 0 na loop-e odaadhu, ans 0
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;          // (lo+hi)/2 overflow aagum
        if ((long) mid * mid <= x) {           // long cast illana overflow
            ans = mid;                         // idhu valid, innum periya try pannu
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
}`,
    time: "O(log x)", space: "O(1)",
    followUp: "Newton's method: <code>r = (r + x / r) / 2</code>, quadratic convergence. Decimal precision venum-na (e.g. 6 digits) double-la binary search pannunga with epsilon.",
  },
  {
    no: 6, title: "Palindrome Number", source: "LeetCode 9", difficulty: "Easy", pattern: "digit extraction", scenario: "Digits loop = O(log₁₀ n)", companies: "Amazon, Adobe, Zoho",
    question: `<p>Integer <code>x</code> palindrome-a (left-to-right and right-to-left same) nu sollanum. String-a convert pannama try pannunga.</p>`,
    example: "Input: x = 121\nOutput: true\nInput: x = -121\nOutput: false (reverse = 121-)",
    approach: `<ol><li><b>String way:</b> <code>String.valueOf(x)</code> → reverse compare. O(d) time but O(d) extra space.</li><li><b>Full reverse:</b> number full-a reverse panna overflow risk (e.g. 2147483647 reverse = 7463847412).</li><li><b>Optimal, half reverse:</b> last digits-a <code>rev</code>-la build pannrom, <code>x &gt; rev</code> irukkura varaikkum. Apram <code>x == rev</code> (even digits) or <code>x == rev / 10</code> (odd digits, middle digit ignore).</li><li>Edge: negative → false. 10, 100 maadhiri last digit 0 (x != 0) → false.</li><li>Dry run 1221: x=122,rev=1 → x=12,rev=12 → stop, equal → true.</li><li>Loop d/2 times, d = digits = log₁₀ x → O(log n).</li></ol>`,
    code: `boolean isPalindrome(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int rev = 0;
    while (x > rev) {
        rev = rev * 10 + x % 10;   // last digit-a rev-ku move pannu
        x /= 10;
    }
    return x == rev || x == rev / 10;   // odd digits-na middle-a drop pannu
}`,
    time: "O(log₁₀ n)", space: "O(1)",
  },
  {
    no: 7, title: "Add Digits", source: "LeetCode 258", difficulty: "Easy", pattern: "math formula O(1)", scenario: "Loop-a math formula vachu O(1) aakradhu", companies: "Adobe, Microsoft",
    question: `<p>Integer <code>num</code> kudupaanga. Adhoda digits-a add pannite irunga, single digit varaikkum. Final digit return pannanum. Follow-up: loop / recursion illama O(1)-la.</p>`,
    example: "Input: num = 38\nOutput: 2\nWhy: 3 + 8 = 11, 1 + 1 = 2",
    approach: `<ol><li><b>Simulation:</b> digit sum loop, adhu single digit varaikkum repeat. Ovvoru round O(log n), rounds romba konjam → practically O(log n).</li><li><b>O(1) idea (digital root):</b> 10 ≡ 1 (mod 9), adhanala oru number and adhoda digit sum rendum mod 9-la same. Final answer 1..9 range-la irukkum.</li><li>Formula: <code>num == 0 ? 0 : 1 + (num - 1) % 9</code>. (num-1) panradhu 9, 18 maadhiri multiples-ku 9 vara vaikka.</li><li>Dry run 38: 1 + 37 % 9 = 1 + 1 = 2 ✓.</li></ol>`,
    code: `int addDigits(int num) {
    if (num == 0) return 0;
    return 1 + (num - 1) % 9;   // digital root formula
}

int addDigitsLoop(int num) {
    while (num >= 10) {
        int sum = 0;
        while (num > 0) { sum += num % 10; num /= 10; }
        num = sum;
    }
    return num;
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 8, title: "Power of Two", source: "LeetCode 231", difficulty: "Easy", pattern: "halving loop vs bit trick", scenario: "Halving loop O(log n) → bit trick O(1)", companies: "Amazon, Apple",
    question: `<p>Integer <code>n</code> 2-oda power-a (1, 2, 4, 8, ...) nu return pannanum. n negative-a kooda irukkalaam.</p>`,
    example: "Input: n = 16\nOutput: true\nInput: n = 6\nOutput: false",
    approach: `<ol><li><b>Halving loop:</b> n even-a irukkura varaikkum <code>n /= 2</code>; kadaisila 1-a vandha true. Ovvoru step-la n paadhi aagudhu → log₂ n steps → O(log n). Idhu dhaan "halving loop = log n" example.</li><li><b>Bit trick:</b> power of two binary-la oru 1 bit mattum (8 = 1000). <code>n - 1</code> = 0111. AND pannina 0. Adhanala <code>n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code> → O(1).</li><li>Edge: n = 0 → false, negative → false (n &gt; 0 check). Integer.MIN_VALUE = 1000...0 bit pattern, aana negative, adhanala n &gt; 0 check mukkiyam.</li></ol>`,
    code: `boolean isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;   // oru set bit mattum irukkanum
}

boolean isPowerOfTwoLoop(int n) {
    if (n <= 0) return false;
    while (n % 2 == 0) n /= 2;   // ovvoru step-um paadhi → O(log n)
    return n == 1;
}`,
    time: "O(1) (bit trick) / O(log n) (loop)", space: "O(1)",
    followUp: "Power of Three (LeetCode 326): 3<sup>19</sup> = 1162261467 int-la periya power of 3; <code>n &gt; 0 &amp;&amp; 1162261467 % n == 0</code>.",
  },
  {
    no: 9, title: "Fibonacci Number", source: "LeetCode 509", difficulty: "Easy", pattern: "recursion tree → memo → iterative", scenario: "Exponential recursion O(2ⁿ) vs linear", mustDo: true, companies: "Amazon, Microsoft, Zoho",
    question: `<p><code>F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2)</code>. <code>F(n)</code> return pannanum. 0 &lt;= n &lt;= 30.</p>`,
    example: "Input: n = 4\nOutput: 3\nWhy: 0, 1, 1, 2, 3",
    approach: `<ol><li><b>Naive recursion:</b> ovvoru call rendu call pannum → recursion tree depth n, nodes ~2<sup>n</sup> (exact-a φ<sup>n</sup> ≈ 1.618<sup>n</sup>). Time O(2<sup>n</sup>), space O(n) (recursion stack depth, tree width illa!).</li><li><b>Yen slow?</b> F(n-2) rendu dharam, F(n-3) moonu dharam... same subproblem thirumba thirumba compute aagudhu.</li><li><b>Memo:</b> answer-a array-la save pannina ovvoru F(i) oru dharam dhaan → O(n) time, O(n) space.</li><li><b>Iterative:</b> last rendu value mattum venum → <code>a, b</code> → O(n) time, O(1) space.</li><li>Dry run n=4: (a,b) = (0,1) → (1,1) → (1,2) → (2,3) → answer b = 3.</li><li>Interview point: "recursion space = max stack depth" nu sollunga, total calls illa.</li></ol>`,
    code: `int fibNaive(int n) {             // O(2^n) time, O(n) stack
    if (n <= 1) return n;
    return fibNaive(n - 1) + fibNaive(n - 2);
}

int fib(int n) {                  // O(n) time, O(1) space
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int c = a + b;            // F(i) = F(i-1) + F(i-2)
        a = b;
        b = c;
    }
    return b;
}`,
    time: "O(n) (naive: O(2ⁿ))", space: "O(1) (naive: O(n) stack)",
    followUp: "n = 10<sup>18</sup> mod 10<sup>9</sup>+7 kettaa? Matrix exponentiation [[1,1],[1,0]]<sup>n</sup> → O(log n), fast power maadhiri.",
  },
  {
    no: 10, title: "Valid Anagram", source: "LeetCode 242", difficulty: "Easy", pattern: "counting array vs sort", scenario: "Sort O(n log n) vs count O(n), fixed alphabet = O(1) space", companies: "Amazon, Google, Bloomberg",
    question: `<p>Rendu strings <code>s</code>, <code>t</code> (lowercase English letters). <code>t</code>, <code>s</code>-oda anagram-a (same letters, same count, order mattum vera) nu return pannanum.</p>`,
    example: "Input: s = \"anagram\", t = \"nagaram\"\nOutput: true",
    approach: `<ol><li><b>Sort:</b> rendaiyum <code>toCharArray</code> panni sort, equal-a nu check → O(n log n) time, O(n) space (char arrays).</li><li><b>Count:</b> 26 size int array. s-la ovvoru char-ku +1, t-la -1. Ellam 0-na anagram → O(n) time.</li><li>Space O(1) dhaan, yen? 26 fixed, n-a poruthu maaradhu. Interview-la idhu explain pannunga.</li><li>Length different-na udane false (early exit).</li></ol>`,
    code: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;   // s-la vandha +1
        count[t.charAt(i) - 'a']--;   // t-la vandha -1
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
    time: "O(n)", space: "O(1) (26 fixed)",
    followUp: "Unicode characters irundha? int[26] work aagadhu; HashMap&lt;Character,Integer&gt; use pannunga, space O(k) distinct chars.",
  },
  {
    no: 11, title: "Missing Number", source: "LeetCode 268", difficulty: "Easy", pattern: "math sum / XOR", scenario: "O(n) time O(1) space, sum overflow awareness", mustDo: true, companies: "Amazon, Microsoft, Apple",
    question: `<p>Distinct numbers <code>[0, n]</code> range-la irundhu <code>n</code> numbers kudupaanga, oru number missing. Adha return pannanum. O(n) time, O(1) extra space-la.</p>`,
    example: "Input: nums = [3,0,1]\nOutput: 2\nWhy: n = 3, range 0..3, 2 illa",
    approach: `<ol><li><b>Sort:</b> sort panni <code>nums[i] != i</code> first index → O(n log n).</li><li><b>HashSet:</b> ellam podu, 0..n check → O(n) time, O(n) space.</li><li><b>Sum formula:</b> expected = n(n+1)/2, minus actual sum. O(1) space. Aana n periya-va irundha int overflow (n = 10<sup>5</sup> → 5 x 10<sup>9</sup>), so <code>long</code> use pannunga.</li><li><b>XOR:</b> <code>a ^ a = 0</code>. 0..n ellathayum and nums ellathayum XOR pannina pair aanadhu cancel aagi missing mattum nikkum. Overflow chance-e illa.</li><li>Dry run [3,0,1]: res = 3 (n). i=0: res ^= 0 ^ 3 → 0. i=1: res ^= 1 ^ 0 → 1. i=2: res ^= 2 ^ 1 → 2. Answer 2 ✓.</li></ol>`,
    code: `int missingNumber(int[] nums) {
    int n = nums.length;
    int res = n;                    // n-a munnadiye XOR la podrom
    for (int i = 0; i < n; i++) {
        res ^= i ^ nums[i];         // same value rendu dharam vandha cancel
    }
    return res;
}

int missingNumberSum(int[] nums) {
    long n = nums.length;
    long expected = n * (n + 1) / 2;   // long: overflow avoid
    long actual = 0;
    for (int x : nums) actual += x;
    return (int) (expected - actual);
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Oru number missing + oru number repeat (Striver: Find Missing and Repeating)? Sum and sum-of-squares equations, illa XOR bucket split.",
  },
  {
    no: 12, title: "Plus One", source: "LeetCode 66", difficulty: "Easy", pattern: "carry propagation", scenario: "Big number as array, worst case all 9s", companies: "Google, Amazon",
    question: `<p>Oru periya non-negative integer digits array-a kudupaanga (most significant first). Adhukku 1 add panni result digits array return pannanum. Length 100 varaikkum, adhanala long-la kooda podaadhu.</p>`,
    example: "Input: digits = [1,2,9]\nOutput: [1,3,0]\nInput: digits = [9,9]\nOutput: [1,0,0]",
    approach: `<ol><li>Number-a long-a convert panna 100 digits overflow aagum. Adhanala array-laye carry handle pannanum.</li><li>Last digit-la irundhu: 9 illana +1 panni udane return (most cases O(1)).</li><li>9-na adha 0 aakki carry munnadi pogum.</li><li>Ellame 9-na loop mudinjudum; puthu array size n+1, first = 1, matha ellam default 0.</li><li>Dry run [1,2,9]: i=2: 9 → 0. i=1: 2 → 3, return [1,3,0].</li></ol>`,
    code: `int[] plusOne(int[] digits) {
    for (int i = digits.length - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;          // carry inga stop
            return digits;
        }
        digits[i] = 0;            // 9 + 1 = 10, carry munnadi
    }
    int[] res = new int[digits.length + 1];
    res[0] = 1;                   // 999 -> 1000
    return res;
}`,
    time: "O(n) worst, O(1) usually", space: "O(1) (all 9s case-la O(n) new array)",
  },
  {
    no: 13, title: "Single Number", source: "LeetCode 136", difficulty: "Easy", pattern: "XOR", scenario: "HashMap O(n) space-a O(1) space aakradhu", companies: "Amazon, Google, Microsoft",
    question: `<p>Non-empty array-la ovvoru element-um rendu dharam varum, oru element mattum oru dharam. Adha O(n) time, O(1) space-la kandupidikkanum.</p>`,
    example: "Input: nums = [4,1,2,1,2]\nOutput: 4",
    approach: `<ol><li><b>HashMap count:</b> O(n) time, O(n) space. Constraint fail.</li><li><b>Sort:</b> O(n log n), pairs check.</li><li><b>XOR:</b> <code>x ^ x = 0</code>, <code>x ^ 0 = x</code>, order matter illa. Ellathayum XOR pannina pairs cancel, single mattum nikkum.</li><li>Dry run [4,1,2,1,2]: 0^4=4 → 4^1=5 → 5^2=7 → 7^1=6 → 6^2=4 ✓.</li></ol>`,
    code: `int singleNumber(int[] nums) {
    int res = 0;
    for (int x : nums) res ^= x;   // pair aanadhu cancel aagidum
    return res;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Single Number II (LeetCode 137): matha ellam 3 dharam → ovvoru bit position count % 3.",
  },
  {
    no: 14, title: "Merge Sorted Array", source: "LeetCode 88", difficulty: "Easy", pattern: "two pointers from the back", scenario: "O((m+n) log(m+n)) sort vs O(m+n) merge", companies: "Microsoft, Meta, Amazon",
    question: `<p><code>nums1</code> (size m + n, first m valid, last n zeros) and <code>nums2</code> (size n), rendum sorted. nums2-a nums1-kulla merge pannanum, sorted-a, in-place.</p>`,
    example: "Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3\nOutput: [1,2,2,3,5,6]",
    approach: `<ol><li><b>Copy + sort:</b> nums2-a nums1 kadaisila copy panni <code>Arrays.sort</code> → O((m+n) log(m+n)). Already sorted information-a waste pannrom.</li><li><b>Front-la merge:</b> nums1 elements-a overwrite pannidum, extra array venum → O(m+n) space.</li><li><b>Back-la merge:</b> kadaisi empty slot-la periya element-a podrom. nums1-oda valid data-va overwrite pannave maattom.</li><li>Dry run: i=2(3), j=2(6), k=5 → 6 podu. j=1(5) → 5. j=0(2) vs 3 → 3 at k=3. 2 vs 2 → nums2-oda 2 at k=2 ... final [1,2,2,3,5,6].</li><li>nums1 left over-na already correct place-la irukku; nums2 left over mattum copy pannanum.</li></ol>`,
    code: `void merge(int[] nums1, int m, int[] nums2, int n) {
    int i = m - 1, j = n - 1, k = m + n - 1;
    while (j >= 0) {                              // nums2 mudinja velai mudinjudum
        if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];
        else nums1[k--] = nums2[j--];
    }
}`,
    time: "O(m + n)", space: "O(1)",
  },
  {
    no: 15, title: "Implement Queue using Stacks", source: "LeetCode 232", difficulty: "Easy", pattern: "amortized analysis", scenario: "Worst O(n) but amortized O(1) per operation", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: `<p>Rendu stack mattum use panni FIFO queue implement pannanum: <code>push(x)</code>, <code>pop()</code>, <code>peek()</code>, <code>empty()</code>. Follow-up: ovvoru operation-um amortized O(1)-a irukkanum.</p>`,
    example: "push(1), push(2), peek() → 1, pop() → 1, empty() → false",
    approach: `<ol><li><b>Idea:</b> <code>in</code> stack-la push pannrom. Pop / peek-ku <code>out</code> stack. <code>out</code> empty-a irundha mattum <code>in</code>-la irukkura ellathayum <code>out</code>-ku move (order reverse aagi FIFO aagidum).</li><li><b>Worst case:</b> oru pop O(n) (n elements move).</li><li><b>Amortized:</b> ovvoru element-um life-la max 2 push, 2 pop dhaan (in-ku oru dharam, out-ku oru dharam). n operations total O(n) → per op average O(1). Idhu dhaan amortized analysis, ArrayList.add resize maadhiri.</li><li>Dry run: push 1, 2 → in=[1,2]. peek: out empty → move → out=[2,1] (top 1) → 1. pop → 1. out=[2].</li></ol>`,
    code: `static class MyQueue {
    private final Deque<Integer> in = new ArrayDeque<>();
    private final Deque<Integer> out = new ArrayDeque<>();

    public void push(int x) { in.push(x); }

    public int pop() { peek(); return out.pop(); }

    public int peek() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop());   // out empty-a irundha mattum move
        }
        return out.peek();
    }

    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
    time: "Amortized O(1) per op, worst O(n) single pop", space: "O(n)",
    followUp: "Reverse: Implement Stack using Queues (LeetCode 225) → push O(n), matha O(1). ArrayList.add yen amortized O(1)? Capacity double aagum, total copy 1 + 2 + 4 + ... &lt; 2n.",
  },
  {
    no: 16, title: "Reverse Integer", source: "LeetCode 7", difficulty: "Medium", pattern: "digit extraction + overflow check", scenario: "32-bit overflow detect pannradhu, long illama", mustDo: true, companies: "Amazon, Apple, Bloomberg, Adobe",
    question: `<p>Signed 32-bit integer <code>x</code>-oda digits-a reverse pannanum. Reverse aana value 32-bit range [-2<sup>31</sup>, 2<sup>31</sup> - 1] thaandina <code>0</code> return pannanum. 64-bit (long) store panna koodadhu nu assume pannunga.</p>`,
    example: "Input: x = 123\nOutput: 321\nInput: x = -120\nOutput: -21\nInput: x = 1534236469\nOutput: 0 (9646324351 overflow)",
    approach: `<ol><li>Digit loop: <code>d = x % 10</code>, <code>x /= 10</code>, <code>rev = rev * 10 + d</code>. Java-la negative % negative digit tharum (-123 % 10 = -3), so sign separate-a handle panna venaam.</li><li><b>Overflow:</b> <code>rev * 10 + d</code> pannradhukku <b>munnadiye</b> check pannanum. MAX = 2147483647, so <code>rev &gt; MAX/10</code> (214748364) illa <code>rev == MAX/10 &amp;&amp; d &gt; 7</code> → overflow.</li><li>Negative side: MIN = -2147483648 → <code>rev &lt; MIN/10</code> illa <code>rev == MIN/10 &amp;&amp; d &lt; -8</code>.</li><li>Easy shortcut (long allowed-na): long-la build panni <code>(int) r != r</code> check.</li><li>Dry run -120: d=0 → rev 0; d=-2 → rev -2; d=-1 → rev -21 ✓.</li><li>Digits count = log₁₀|x| → O(log n).</li></ol>`,
    code: `int reverse(int x) {
    int rev = 0;
    while (x != 0) {
        int d = x % 10;      // negative x-ku d kooda negative
        x /= 10;
        if (rev > Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 && d > 7)) return 0;
        if (rev < Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 && d < -8)) return 0;
        rev = rev * 10 + d;  // ippo safe
    }
    return rev;
}`,
    time: "O(log₁₀ |x|)", space: "O(1)",
    followUp: "Interviewer: 'Math.abs(Integer.MIN_VALUE) enna?' → adhe MIN_VALUE (overflow!). Adhanala sign-a abs panni handle panradhu risky.",
  },
  {
    no: 17, title: "Pow(x, n)", source: "LeetCode 50", difficulty: "Medium", pattern: "fast exponentiation (binary exponentiation)", scenario: "O(n) loop → O(log n) by halving the exponent", mustDo: true, companies: "Google, Amazon, Meta, LinkedIn",
    question: `<p><code>x<sup>n</sup></code> calculate pannanum. x double, n 32-bit int (negative kooda, <code>Integer.MIN_VALUE</code> kooda varum). -100 &lt; x &lt; 100.</p>`,
    example: "Input: x = 2.0, n = 10\nOutput: 1024.0\nInput: x = 2.0, n = -2\nOutput: 0.25",
    approach: `<ol><li><b>Brute:</b> n dharam multiply → O(n). n = 2<sup>31</sup> ≈ 2 x 10<sup>9</sup> → TLE.</li><li><b>Idea:</b> x<sup>10</sup> = (x<sup>2</sup>)<sup>5</sup>; x<sup>5</sup> = x · (x<sup>2</sup>)<sup>2</sup>. Ovvoru step-la exponent paadhi aagudhu → log₂ n steps.</li><li><b>Iterative (binary):</b> n-oda bits paarunga. Bit 1-na <code>res *= x</code>. Ovvoru step <code>x *= x</code>, <code>n &gt;&gt;= 1</code>.</li><li><b>Trap:</b> n = -2147483648-a <code>-n</code> panna int overflow (adhe value thirumba varum). Adhanala <code>long N = n</code> first.</li><li>Dry run 2^10: N=10 (1010). bit0=0: x=4, N=5. bit=1: res=4, x=16, N=2. bit=0: x=256, N=1. bit=1: res=4·256=1024 ✓.</li></ol>`,
    code: `double myPow(double x, int n) {
    long N = n;                  // -MIN_VALUE int-la overflow, long-la safe
    if (N < 0) { x = 1 / x; N = -N; }
    double res = 1;
    while (N > 0) {
        if ((N & 1) == 1) res *= x;   // indha bit set-na multiply
        x *= x;                       // x, x^2, x^4, x^8 ...
        N >>= 1;                      // exponent paadhi
    }
    return res;
}`,
    time: "O(log n)", space: "O(1) (recursive version-na O(log n) stack)",
    followUp: "Modular power <code>(a^b) % M</code> (Count Good Numbers, Super Pow) same template, ovvoru multiply apram % M, long use pannunga.",
  },
  {
    no: 18, title: "Count Primes", source: "LeetCode 204", difficulty: "Medium", pattern: "Sieve of Eratosthenes", scenario: "O(n√n) trial division → O(n log log n) sieve", mustDo: true, companies: "Amazon, Microsoft, Apple",
    question: `<p>Integer <code>n</code> kudupaanga. <code>n</code>-a vida <b>strictly less</b> prime numbers evlo nu return pannanum. 0 &lt;= n &lt;= 5 x 10<sup>6</sup>.</p>`,
    example: "Input: n = 10\nOutput: 4\nWhy: 2, 3, 5, 7",
    approach: `<ol><li><b>Brute:</b> ovvoru i-kum 2..√i varaikkum divisor check → O(n√n) ≈ 5 x 10<sup>6</sup> x 2236 = 10<sup>10</sup>, TLE.</li><li><b>Sieve idea:</b> prime p kidaichaa, adhoda multiples ellam composite nu mark pannu. Mark aagama irukkradhu ellam prime.</li><li><b>Optimizations:</b> p * p la irundhu start pannalaam (chinna multiples already chinna primes mark pannirukkum). Outer loop p * p &lt; n varaikkum podhum.</li><li><b>Complexity:</b> n/2 + n/3 + n/5 + ... (primes mattum) = n · log log n. Practically linear.</li><li><code>(long) i * i</code> use pannunga, i * i int overflow aagalaam.</li><li>Dry run n=10: i=2 → mark 4,6,8. i=3 → mark 9. i=4: 16 ≥ 10 stop. Unmarked 2,3,5,7 → 4 ✓.</li></ol>`,
    code: `int countPrimes(int n) {
    if (n < 3) return 0;
    boolean[] composite = new boolean[n];
    for (int i = 2; (long) i * i < n; i++) {
        if (composite[i]) continue;
        for (int j = i * i; j < n; j += i) composite[j] = true;   // i-oda multiples
    }
    int count = 0;
    for (int i = 2; i < n; i++) if (!composite[i]) count++;
    return count;
}`,
    time: "O(n log log n)", space: "O(n)",
    followUp: "Range [L, R] la primes, R = 10<sup>12</sup>, R - L &lt;= 10<sup>6</sup>? Segmented sieve: √R varaikkum primes edutthu andha window mattum mark pannunga.",
  },
  {
    no: 19, title: "String to Integer (atoi)", source: "LeetCode 8", difficulty: "Medium", pattern: "parsing + overflow clamp", scenario: "Overflow-a clamp pannradhu, messy input edge cases", companies: "Amazon, Microsoft, Meta, Bloomberg",
    question: `<p>String <code>s</code>-a 32-bit signed int-a convert pannanum: leading spaces skip, optional <code>+</code>/<code>-</code>, apram digits non-digit varaikkum. Range thaandina <code>INT_MAX</code> / <code>INT_MIN</code>-ku clamp. Digits illana 0.</p>`,
    example: "Input: s = \"   -42abc\"\nOutput: -42\nInput: s = \"91283472332\"\nOutput: 2147483647 (clamp)",
    approach: `<ol><li>Index <code>i</code> vachu step by step: spaces skip → sign read → digits read.</li><li><b>Overflow:</b> <code>res * 10 + d</code> munnadi check: <code>res &gt; (MAX - d) / 10</code> na overflow. Appo sign paathu MAX or MIN return.</li><li>Positive side-la build panni kadaisila sign multiply. "-2147483648": res = 214748364, d = 8 → (MAX - 8)/10 = 214748363 &lt; res → MIN return ✓ (correct value dhaan).</li><li>Edge cases: "", "   ", "+-12" (0), "00012" (12), "-" (0).</li></ol>`,
    code: `int myAtoi(String s) {
    int i = 0, n = s.length();
    while (i < n && s.charAt(i) == ' ') i++;          // spaces skip
    int sign = 1;
    if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
        sign = s.charAt(i) == '-' ? -1 : 1;
        i++;
    }
    int res = 0;
    while (i < n && Character.isDigit(s.charAt(i))) {
        int d = s.charAt(i) - '0';
        if (res > (Integer.MAX_VALUE - d) / 10)       // next step overflow aagum
            return sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE;
        res = res * 10 + d;
        i++;
    }
    return sign * res;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 20, title: "Product of Array Except Self", source: "LeetCode 238", difficulty: "Medium", pattern: "prefix and suffix products", scenario: "Division illama O(n), output array space count aagadhu", companies: "Amazon, Meta, Microsoft, Apple",
    question: `<p><code>nums</code> kudupaanga. <code>answer[i]</code> = nums[i] thavira matha ellathoda product. Division use panna koodadhu, O(n) time. Follow-up: output array thavira O(1) extra space.</p>`,
    example: "Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]",
    approach: `<ol><li><b>Brute:</b> ovvoru i-kum matha ellathayum multiply → O(n²).</li><li><b>Division:</b> total / nums[i] → zero irundha break aagum, and allowed illa.</li><li><b>Optimal:</b> answer[i] = (left side product) x (right side product). First pass-la answer[i] = prefix product. Second pass right-la irundhu oru <code>suffix</code> variable vachu multiply.</li><li>Output array extra space-a count panna maattaanga, adhanala O(1) extra space.</li><li>Dry run [1,2,3,4]: prefix pass → [1,1,2,6]. Suffix pass: i=3: 6·1=6, suf=4. i=2: 2·4=8, suf=12. i=1: 1·12=12, suf=24. i=0: 1·24=24 ✓.</li></ol>`,
    code: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    ans[0] = 1;
    for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left product
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;        // right product multiply
        suffix *= nums[i];
    }
    return ans;
}`,
    time: "O(n)", space: "O(1) extra",
  },
  {
    no: 21, title: "Kth Largest Element in an Array", source: "LeetCode 215", difficulty: "Medium", pattern: "min-heap of size k", scenario: "PriorityQueue: O(n log n) sort vs O(n log k) heap", companies: "Amazon, Meta, Microsoft, Google, Flipkart",
    question: `<p><code>nums</code> and <code>k</code>. Sorted order-la k-th largest element return pannanum (distinct illa, position based). Sort pannama try pannunga.</p>`,
    example: "Input: nums = [3,2,1,5,6,4], k = 2\nOutput: 5",
    approach: `<ol><li><b>Sort:</b> <code>Arrays.sort</code> → <code>nums[n - k]</code>. O(n log n).</li><li><b>Min-heap size k:</b> top k periya elements-a heap-la vechukrom. Size k thaandina <code>poll()</code> (chinnadha remove). Kadaisila heap top = k-th largest. Ovvoru offer/poll O(log k) → O(n log k).</li><li>k chinnadha irundha (k = 10, n = 10<sup>6</sup>) idhu sort-a vida romba fast.</li><li><b>Quickselect:</b> average O(n), worst O(n²) (random pivot vachu avoid).</li><li>Dry run k=2: 3 → [3]; 2 → [2,3]; 1 → [1,2,3] poll 1; 5 → poll 2 → [3,5]; 6 → poll 3 → [5,6]; 4 → poll 4 → [5,6]. Top 5 ✓.</li></ol>`,
    code: `int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();   // Java default = min-heap
    for (int x : nums) {
        minHeap.offer(x);
        if (minHeap.size() > k) minHeap.poll();   // chinnadha thookidu
    }
    return minHeap.peek();
}`,
    time: "O(n log k)", space: "O(k)",
    followUp: "Max-heap venum-na <code>new PriorityQueue&lt;&gt;(Collections.reverseOrder())</code>. Comparator-la <code>(a, b) -&gt; b - a</code> overflow aagalaam; <code>Integer.compare(b, a)</code> safe.",
  },
  {
    no: 22, title: "Top K Frequent Elements", source: "LeetCode 347", difficulty: "Medium", pattern: "HashMap + bucket sort / heap", scenario: "Better than O(n log n) kettaa bucket sort O(n)", mustDo: true, companies: "Amazon, Meta, Google, Microsoft",
    question: `<p><code>nums</code> and <code>k</code>. Most frequent k elements return pannanum (any order). Answer unique. Follow-up: O(n log n)-a vida better-a irukkanum.</p>`,
    example: "Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]",
    approach: `<ol><li>First HashMap-la frequency count → O(n).</li><li><b>Sort by freq:</b> O(m log m), m = distinct.</li><li><b>Min-heap size k</b> (freq vachu compare) → O(m log k).</li><li><b>Bucket sort:</b> frequency max n dhaan. <code>bucket[f]</code> = freq f ulla elements list. n la irundhu keezha iterate panni k elements edukkrom → O(n).</li><li>Dry run: freq {1:3, 2:2, 3:1}. bucket[3]=[1], bucket[2]=[2], bucket[1]=[3]. f=3 → 1, f=2 → 2, k reached → [1,2] ✓.</li></ol>`,
    code: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums) freq.merge(x, 1, Integer::sum);
    int n = nums.length;
    List<List<Integer>> bucket = new ArrayList<>();
    for (int i = 0; i <= n; i++) bucket.add(new ArrayList<>());
    for (Map.Entry<Integer, Integer> e : freq.entrySet()) bucket.get(e.getValue()).add(e.getKey());
    int[] res = new int[k];
    int idx = 0;
    for (int f = n; f >= 1 && idx < k; f--) {          // high frequency first
        for (int x : bucket.get(f)) {
            if (idx == k) break;
            res[idx++] = x;
        }
    }
    return res;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Stream of numbers (data continuously varudhu)? Bucket work aagadhu; HashMap + size-k min-heap.",
  },
  {
    no: 23, title: "Largest Number", source: "LeetCode 179", difficulty: "Medium", pattern: "custom comparator sort", scenario: "Comparator ezhudhradhu + string concat cost", companies: "Amazon, Microsoft, Zoho, Goldman Sachs",
    question: `<p>Non-negative integers array. Avangala oru order-la arrange panni concatenate pannina varra largest number-a String-a return pannanum.</p>`,
    example: "Input: nums = [3,30,34,5,9]\nOutput: \"9534330\"",
    approach: `<ol><li>Normal descending sort fail: 30 &gt; 3, aana "330" &gt; "303", so 3 first varanum.</li><li><b>Comparator:</b> a, b rendukkum <code>a + b</code> vs <code>b + a</code> compare. <code>b + a</code> periya-na b first. Idhu transitive nu prove pannalaam, so sort valid.</li><li><b>Edge:</b> [0, 0] → "00" illa, "0" return pannanum.</li><li>Complexity: O(n log n) comparisons, ovvoru comparison O(L) (string length, max 10 digits) → O(n log n · L).</li><li>Result build panna StringBuilder (String += loop-la O(n²) copy).</li></ol>`,
    code: `String largestNumber(int[] nums) {
    String[] s = new String[nums.length];
    for (int i = 0; i < nums.length; i++) s[i] = String.valueOf(nums[i]);
    Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b));   // periya concat first
    if (s[0].equals("0")) return "0";                     // ellam zero
    StringBuilder sb = new StringBuilder();
    for (String x : s) sb.append(x);
    return sb.toString();
}`,
    time: "O(n log n · L)", space: "O(n · L)",
  },
  {
    no: 24, title: "Merge Intervals", source: "LeetCode 56", difficulty: "Medium", pattern: "sort by start + linear scan", scenario: "Sorting dominates: O(n log n) + O(n) = O(n log n)", companies: "Google, Amazon, Meta, Microsoft, Atlassian",
    question: `<p><code>intervals[i] = [start, end]</code>. Overlap aagura ellathayum merge panni non-overlapping intervals return pannanum.</p>`,
    example: "Input: [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]",
    approach: `<ol><li><b>Brute:</b> ovvoru pair-um overlap check panni merge, repeat → O(n²) or worse.</li><li><b>Sort by start:</b> appo overlap aagura intervals pakkathula varum. Oru scan: current start &lt;= last end-na <code>last end = max(last end, cur end)</code>, illana puthu interval.</li><li>Total = sort O(n log n) + scan O(n) → O(n log n). Rule: sum-la periya term mattum nikkum.</li><li>Comparator: <code>Integer.compare(a[0], b[0])</code> (a[0] - b[0] negative huge values-la overflow).</li><li>Dry run: [1,3] → [2,6] start 2 &lt;= 3 → [1,6]. [8,10] 8 &gt; 6 → new. [15,18] new.</li></ol>`,
    code: `int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> res = new ArrayList<>();
    for (int[] cur : intervals) {
        if (res.isEmpty() || res.get(res.size() - 1)[1] < cur[0]) {
            res.add(cur);                                   // overlap illa
        } else {
            int[] last = res.get(res.size() - 1);
            last[1] = Math.max(last[1], cur[1]);            // extend pannu
        }
    }
    return res.toArray(new int[0][]);
}`,
    time: "O(n log n)", space: "O(n) (output + sort space)",
  },
  {
    no: 25, title: "Group Anagrams", source: "LeetCode 49", difficulty: "Medium", pattern: "HashMap with computed key", scenario: "String key cost: O(n · k log k) vs O(n · k)", companies: "Amazon, Meta, Microsoft, Uber",
    question: `<p>Strings array <code>strs</code>. Anagrams ellathayum oru group-a serthu list of lists return pannanum (any order).</p>`,
    example: "Input: [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"eat\",\"tea\",\"ate\"],[\"tan\",\"nat\"],[\"bat\"]]",
    approach: `<ol><li><b>Brute:</b> ovvoru pair-um isAnagram check → O(n² · k).</li><li><b>Key idea:</b> anagrams ellathukkum oru common "signature". Sorted string ("aet") or 26-count string. Adha HashMap key-a vachu group.</li><li>Sorted key: ovvoru string O(k log k) → total O(n · k log k).</li><li>Count key: O(k) per string + 26 → O(n · k). Interview-la rendaiyum sollunga.</li><li>Note: String hashCode compute pannradhum O(k), "HashMap O(1)" nu blind-a sollaadheenga.</li></ol>`,
    code: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> groups = new HashMap<>();
    for (String s : strs) {
        char[] c = s.toCharArray();
        Arrays.sort(c);                                // signature: sorted letters
        String key = new String(c);
        groups.computeIfAbsent(key, x -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(groups.values());
}`,
    time: "O(n · k log k)", space: "O(n · k)",
  },
  {
    no: 26, title: "Insert Delete GetRandom O(1)", source: "LeetCode 380", difficulty: "Medium", pattern: "HashMap + ArrayList (swap with last)", scenario: "Data structures combine panni ellam O(1) average", companies: "Amazon, Google, Meta, Microsoft, LinkedIn",
    question: `<p><code>RandomizedSet</code> class: <code>insert(val)</code> (illana add, true), <code>remove(val)</code> (irundha remove, true), <code>getRandom()</code> (equal probability). Ellam average O(1).</p>`,
    example: "insert(1) → true, remove(2) → false, insert(2) → true, getRandom() → 1 or 2, remove(1) → true, getRandom() → 2",
    approach: `<ol><li>HashSet mattum: insert/remove O(1), aana random index access illa → getRandom O(n).</li><li>ArrayList mattum: random O(1), aana remove(value) search O(n) + shift O(n).</li><li><b>Combine:</b> ArrayList values-ku, HashMap value → index.</li><li><b>Remove trick:</b> remove panna vendiya element-oda idathula last element-a podu, map-la adhoda index update, apram last-a remove (O(1), shifting illa).</li><li>ArrayList.add amortized O(1), HashMap ops average O(1).</li></ol>`,
    code: `static class RandomizedSet {
    private final Map<Integer, Integer> pos = new HashMap<>();   // value -> index
    private final List<Integer> vals = new ArrayList<>();
    private final Random rnd = new Random();

    public boolean insert(int val) {
        if (pos.containsKey(val)) return false;
        pos.put(val, vals.size());
        vals.add(val);
        return true;
    }

    public boolean remove(int val) {
        Integer idx = pos.get(val);
        if (idx == null) return false;
        int last = vals.get(vals.size() - 1);
        vals.set(idx, last);             // last-a hole-la podu
        pos.put(last, idx);
        vals.remove(vals.size() - 1);    // end-la remove O(1)
        pos.remove(val);
        return true;
    }

    public int getRandom() {
        return vals.get(rnd.nextInt(vals.size()));
    }
}`,
    time: "O(1) average per op", space: "O(n)",
    followUp: "Duplicates allowed (LeetCode 381): map value-a Set&lt;Integer&gt; of indices aakkunga.",
  },
  {
    no: 27, title: "My Calendar I", source: "LeetCode 729", difficulty: "Medium", pattern: "TreeMap floorKey / ceilingKey", scenario: "Ordered map: O(n) per booking → O(log n)", companies: "Google, Uber, Amazon",
    question: `<p><code>book(start, end)</code> (half-open [start, end)). Existing booking kooda overlap aagama irundha add panni true, illana false.</p>`,
    example: "book(10,20) → true, book(15,25) → false, book(20,30) → true",
    approach: `<ol><li><b>List scan:</b> ellaa booking-um overlap check → O(n) per book, total O(n²).</li><li><b>TreeMap (Red-Black tree):</b> start → end sorted-a. New interval-ku konjam neighbours dhaan matter: <code>floorKey(start)</code> (munnadi start aanadhu) and <code>ceilingKey(start)</code> (apram start aagradhu).</li><li>prev end &gt; start na overlap. next start &lt; end na overlap. Rendum illana put.</li><li>TreeMap ops O(log n) → total O(n log n). HashMap-la idhu mudiyaadhu, order venum.</li><li>Dry run: book(10,20) ✓. book(15,25): prev=10, end 20 &gt; 15 → false. book(20,30): prev=10, end 20 &gt; 20? illa; next null → true.</li></ol>`,
    code: `static class MyCalendar {
    private final TreeMap<Integer, Integer> cal = new TreeMap<>();   // start -> end

    public boolean book(int start, int end) {
        Integer prev = cal.floorKey(start);
        Integer next = cal.ceilingKey(start);
        if (prev != null && cal.get(prev) > start) return false;   // munnadi booking overlap
        if (next != null && next < end) return false;              // apram booking overlap
        cal.put(start, end);
        return true;
    }
}`,
    time: "O(log n) per book", space: "O(n)",
    followUp: "Double booking allowed, triple illa (LeetCode 731) → TreeMap difference array (start +1, end -1) sweep.",
  },
  {
    no: 28, title: "Count Good Numbers", source: "LeetCode 1922", difficulty: "Medium", pattern: "modular fast power", scenario: "n = 10¹⁵: O(n) impossible, O(log n) with long + mod", companies: "Amazon, Google",
    question: `<p>Length <code>n</code> digit string "good" na: even index-la even digit (0,2,4,6,8 → 5 choice), odd index-la prime digit (2,3,5,7 → 4 choice). Good strings count mod 10<sup>9</sup>+7. 1 &lt;= n &lt;= 10<sup>15</sup>.</p>`,
    example: "Input: n = 4\nOutput: 400\nWhy: 5 · 4 · 5 · 4",
    approach: `<ol><li>Even positions = <code>(n + 1) / 2</code>, odd = <code>n / 2</code>. Answer = 5<sup>even</sup> · 4<sup>odd</sup> mod M.</li><li>n = 10<sup>15</sup>: loop multiply 10<sup>15</sup> ops ≈ hours. Fast power → ~50 steps.</li><li><b>Overflow:</b> two values &lt; 10<sup>9</sup>+7 multiply → ~10<sup>18</sup>, long (9.2 x 10<sup>18</sup>) la fit aagum, int-la illa. Ovvoru multiply apram <code>% MOD</code>.</li><li>Dry run n=4: even=2, odd=2 → 25 · 16 = 400 ✓.</li></ol>`,
    code: `int countGoodNumbers(long n) {
    final long MOD = 1_000_000_007L;
    long even = (n + 1) / 2, odd = n / 2;
    return (int) (modPow(5, even, MOD) * modPow(4, odd, MOD) % MOD);
}

long modPow(long base, long exp, long mod) {
    long res = 1;
    base %= mod;
    while (exp > 0) {
        if ((exp & 1) == 1) res = res * base % mod;   // long-la multiply, apram mod
        base = base * base % mod;
        exp >>= 1;
    }
    return res;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 29, title: "Multiply Strings", source: "LeetCode 43", difficulty: "Medium", pattern: "grade-school multiplication on arrays", scenario: "Number long-la kooda fit aagadhu: digits array", companies: "Meta, Amazon, Microsoft, Zoho",
    question: `<p>Rendu non-negative numbers String-a (length 200 varaikkum). Product-a String-a return pannanum. BigInteger / direct convert panna koodadhu.</p>`,
    example: "Input: num1 = \"123\", num2 = \"456\"\nOutput: \"56088\"",
    approach: `<ol><li>200 digits → long-la (19 digits) podaadhu. School multiplication dhaan.</li><li>Key fact: <code>num1[i] x num2[j]</code> result position <code>i + j</code> and <code>i + j + 1</code>-ku pogum. Result max length m + n.</li><li>Right-la irundhu loop, <code>sum = mul + pos[i+j+1]</code>, <code>pos[i+j+1] = sum % 10</code>, <code>pos[i+j] += sum / 10</code>.</li><li>Leading zeros skip, ellam zero-na "0".</li><li>Complexity O(m · n). StringBuilder vachu build.</li></ol>`,
    code: `String multiply(String num1, String num2) {
    int m = num1.length(), n = num2.length();
    int[] pos = new int[m + n];
    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            int mul = (num1.charAt(i) - '0') * (num2.charAt(j) - '0');
            int sum = mul + pos[i + j + 1];
            pos[i + j + 1] = sum % 10;      // indha digit
            pos[i + j] += sum / 10;         // carry munnadi
        }
    }
    StringBuilder sb = new StringBuilder();
    for (int d : pos) if (!(sb.length() == 0 && d == 0)) sb.append(d);   // leading zero skip
    return sb.length() == 0 ? "0" : sb.toString();
}`,
    time: "O(m · n)", space: "O(m + n)",
    followUp: "Add Strings (LeetCode 415) and Add Binary (LeetCode 67) same carry pattern, O(max(m, n)).",
  },
  {
    no: 30, title: "Sliding Window Maximum", source: "LeetCode 239", difficulty: "Hard", pattern: "monotonic deque (amortized)", scenario: "Nested-looking loop but amortized O(n)", companies: "Amazon, Google, Microsoft, Flipkart",
    question: `<p><code>nums</code> and window size <code>k</code>. Ovvoru size-k window-oda max-a array-a return pannanum. n &lt;= 10<sup>5</sup>.</p>`,
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]",
    approach: `<ol><li><b>Brute:</b> ovvoru window-kum k elements scan → O(n · k). n = k = 10<sup>5</sup>/2 → TLE.</li><li><b>Heap:</b> (value, index) max-heap, out-of-window top-a lazy remove → O(n log n).</li><li><b>Monotonic deque:</b> indices store pannrom, values decreasing order-la. New element varumbodhu adha vida chinna back elements useless (adhu irukkum varaikkum avanga max aaga mudiyaadhu) → pop. Front window-ku veliya pona pop. Front = max.</li><li><b>Amortized:</b> while loop ulla irundhaalum ovvoru index max oru dharam push, oru dharam pop → total 2n → O(n). "Nested loop = O(n²)" nu blind-a sollakoodadhu.</li><li>Dry run first window [1,3,-1]: 1 push; 3 varum → 1 pop, 3 push; -1 push → deque [3,-1] → max 3.</li></ol>`,
    code: `int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] res = new int[n - k + 1];
    Deque<Integer> dq = new ArrayDeque<>();   // indices, values decreasing
    for (int i = 0; i < n; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();     // window veliya
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();  // chinnadhu useless
        dq.offerLast(i);
        if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
    }
    return res;
}`,
    time: "O(n) amortized", space: "O(k)",
  },
  {
    no: 31, title: "Largest Rectangle in Histogram", source: "LeetCode 84", difficulty: "Hard", pattern: "monotonic stack (amortized)", scenario: "O(n²) expand → O(n) stack, ovvoru index oru push oru pop", companies: "Amazon, Google, Microsoft, Adobe",
    question: `<p>Histogram bar heights <code>heights</code> (width 1). Largest rectangle area return pannanum. n &lt;= 10<sup>5</sup>.</p>`,
    example: "Input: heights = [2,1,5,6,2,3]\nOutput: 10\nWhy: bars 5, 6 → height 5 x width 2",
    approach: `<ol><li><b>Brute:</b> ovvoru bar-um height-a vachu left/right expand → O(n²).</li><li><b>Idea:</b> ovvoru bar-kum left-la first chinna bar and right-la first chinna bar theriyanum. Increasing stack adhu tharum.</li><li>Current bar stack top-a vida chinnadhu-na top pop: adhoda right boundary = i, left boundary = pudhu stack top. Area = h x (i - left - 1).</li><li>Kadaisila i = n-la height 0 sentinel vachu ellathayum pop pannrom.</li><li>Ovvoru index oru push, oru pop → O(n) amortized.</li><li>Dry run: i=4 (h=2) varumbodhu 6 pop → width 1 → 6; 5 pop → width 2 → 10 ✓.</li></ol>`,
    code: `int largestRectangleArea(int[] heights) {
    int n = heights.length, best = 0;
    Deque<Integer> stack = new ArrayDeque<>();   // indices, heights increasing
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];       // sentinel 0 ellathayum pop pannum
        while (!stack.isEmpty() && heights[stack.peek()] > h) {
            int height = heights[stack.pop()];
            int left = stack.isEmpty() ? -1 : stack.peek();
            best = Math.max(best, height * (i - left - 1));
        }
        stack.push(i);
    }
    return best;
}`,
    time: "O(n) amortized", space: "O(n)",
  },
  {
    no: 32, title: "Find Median from Data Stream", source: "LeetCode 295", difficulty: "Hard", pattern: "two heaps", scenario: "Sort every time O(n log n) → heaps O(log n) add, O(1) median", companies: "Amazon, Google, Microsoft, Uber",
    question: `<p><code>MedianFinder</code>: <code>addNum(num)</code> stream-la number add, <code>findMedian()</code> ippo varaikkum vandha numbers-oda median (even count-na middle rendoda average).</p>`,
    example: "addNum(1), addNum(2), findMedian() → 1.5, addNum(3), findMedian() → 2.0",
    approach: `<ol><li><b>Brute:</b> list-la add, median kekkumbodhu sort → O(n log n) per query. Sorted insert (insertion) → O(n) per add.</li><li><b>Two heaps:</b> <code>low</code> = max-heap (chinna paadhi), <code>high</code> = min-heap (periya paadhi). low size = high size or +1.</li><li>Add: low-la podu, low top-a high-ku move (order maintain), high periya-na high top-a low-ku thirumba.</li><li>Median: odd → low.peek(), even → rendu top average.</li><li>Dry run: add 1 → low [1]. add 2 → low [2,1] → move 2 to high → low [1], high [2] → median 1.5. add 3 → low [3,1] → move 3 → high [2,3] size 2 &gt; 1 → move 2 → low [2,1], high [3] → median 2.0 ✓.</li></ol>`,
    code: `static class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // max-heap
    private final PriorityQueue<Integer> high = new PriorityQueue<>();                          // min-heap

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());                 // low-oda max high-ku
        if (high.size() > low.size()) low.offer(high.poll());   // balance
    }

    public double findMedian() {
        if (low.size() > high.size()) return low.peek();
        return ((long) low.peek() + high.peek()) / 2.0;          // long: sum overflow avoid
    }
}`,
    time: "O(log n) add, O(1) median", space: "O(n)",
    followUp: "Ella numbers 0..100 range-la irundha? Count array[101] → O(1) add, O(100) median. 99% range-la-na count array + outlier heaps.",
  },
]);
