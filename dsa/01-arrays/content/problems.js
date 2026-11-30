/* Arrays: problem cards (Easy -> Medium -> Hard). Every card has question, Tanglish walkthrough and Java solution. */
DSAKit.problems([
  /* ===================== EASY ===================== */
  {
    no: 1, title: "Two Sum", source: "LeetCode 1", difficulty: "Easy", pattern: "HashMap complement lookup",
    scenario: "Rendu element sum = target, unsorted array", companies: "Amazon, Google, Microsoft, Flipkart", mustDo: true,
    question: "<p>Integer array <code>nums</code> and oru <code>target</code> kudupaanga. Rendu <b>different index</b> element-oda sum target-ku equal-a irukkura indices-a return pannanum. Exactly oru answer dhaan irukkum, same element-a rendu dhadava use panna koodadhu.</p>",
    example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nWhy: nums[0] + nums[1] = 2 + 7 = 9",
    approach: "<ol><li><b>Brute force:</b> ovvoru pair (i, j)-um check pannrom: O(n^2). n = 10^4 na 10^8 operations, slow.</li><li><b>Optimal idea:</b> current element <code>x</code>-ku venum-na partner <code>target - x</code>. Munnaadi paatha values-a HashMap-la (value -&gt; index) vechirundha, partner irukka illaya-nu O(1)-la theriyum. Phone contact list maadhiri: per sonna number udane kidaikkum.</li><li>Lookup <b>munnaadi</b> panni apram put pannrom; adhanala same element rendu dhadava use aagadhu.</li><li><b>Dry run</b> [2,7,11,15], t=9: i=0, x=2, need 7 map-la illa, map={2:0}. i=1, x=7, need 2 map-la irukku (index 0) -&gt; [0,1].</li></ol>",
    code: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>(); // value -> index
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i); // lookup-ku apram dhaan put
    }
    return new int[]{-1, -1};
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Array sorted-a irundha? Two pointers (left/right) use panni O(1) space-la mudikkalaam (LeetCode 167).",
  },
  {
    no: 2, title: "Best Time to Buy and Sell Stock", source: "LeetCode 121", difficulty: "Easy", pattern: "running minimum",
    scenario: "Left side-la best value track pannradhu (one pass)", companies: "Amazon, Microsoft, Goldman Sachs, Flipkart", mustDo: true,
    question: "<p><code>prices[i]</code> = i-th day stock price. Oru naal vaangi, <b>adhukku apram</b> oru naal vikkanum. Maximum profit return pannu; profit illana 0.</p>",
    example: "Input: prices = [7,1,5,3,6,4]\nOutput: 5\nWhy: day 1-la 1-ku vaangi, day 4-la 6-ku vikkurom",
    approach: "<ol><li><b>Brute force:</b> ovvoru buy day-kum adhukku apram irukkura ovvoru sell day: O(n^2).</li><li><b>Optimal:</b> sell day i-la best profit = prices[i] - (i-ku munnaadi paatha minimum price). Adhanala ore loop-la <code>minPrice</code> and <code>best</code> rendum update pannrom.</li><li><b>Dry run</b> [7,1,5,3,6,4]: min 7 -&gt; 1; profit 5-1=4, best 0 -&gt; 4; 3-1=2; 6-1=5, best 4 -&gt; 5; 4-1=3. Answer 5.</li><li>Edge: decreasing prices na best 0-laye irukkum.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, best = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p);      // ivlo naal la cheapest buy
        best = Math.max(best, p - minPrice);   // inniki vitta profit
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Ethana transaction venaalum pannalaam na? LeetCode 122 (card 17). At most 2 / k transactions na DP.",
  },
  {
    no: 3, title: "Move Zeroes", source: "LeetCode 283", difficulty: "Easy", pattern: "overwrite (write) pointer",
    scenario: "In-place-a order maaraama elements-a shift pannradhu", companies: "Facebook, Amazon, Microsoft", mustDo: true,
    question: "<p>Array-la ella <code>0</code>-vum end-ku move pannanum; non-zero elements-oda relative order maarakoodadhu. In-place, extra array illa.</p>",
    example: "Input: nums = [0,1,0,3,12]\nOutput: [1,3,12,0,0]",
    approach: "<ol><li><b>Brute force:</b> pudhu array-la non-zero copy panni apram zeros fill: O(n) space.</li><li><b>Optimal:</b> <code>write</code> pointer = adutha non-zero enga podanum. Non-zero paatha <code>nums[write]</code>-oda swap panni <code>write++</code>. Cinema queue-la VIP-a munnaadi anuppura maadhiri, order maaradhu.</li><li><b>Dry run</b> [0,1,0,3,12]: i=1 (1) swap with 0 -&gt; [1,0,0,3,12], write 0 -&gt; 1; i=3 (3) -&gt; [1,3,0,0,12], write 2; i=4 (12) -&gt; [1,3,12,0,0], write 3.</li></ol>",
    code: `void moveZeroes(int[] nums) {
    int write = 0;
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] != 0) {
            int t = nums[write]; nums[write] = nums[i]; nums[i] = t; // non-zero-a munnaadi anuppu
            write++;
        }
    }
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Writes count-a minimize pannanum na? Swap badhila copy panni, kadaisila mattum zeros fill pannalaam.",
  },
  {
    no: 4, title: "Remove Duplicates from Sorted Array", source: "LeetCode 26", difficulty: "Easy", pattern: "overwrite (write) pointer",
    scenario: "Sorted array-la duplicates in-place remove", companies: "Microsoft, Amazon, Adobe", mustDo: true,
    question: "<p>Non-decreasing sorted array. Ovvoru unique value-um oru dhadava mattum varra maadhiri in-place-a first <code>k</code> positions-la vechu, <code>k</code> return pannu.</p>",
    example: "Input: nums = [0,0,1,1,1,2,2,3,3,4]\nOutput: 5, nums = [0,1,2,3,4,...]",
    approach: "<ol><li>Sorted-na duplicates pakkathu pakkathula dhaan irukkum.</li><li><code>k</code> = unique values ivlo varaikkum. <code>nums[i] != nums[k-1]</code> na pudhu value; <code>nums[k] = nums[i]</code>, <code>k++</code>.</li><li><b>Dry run</b> [1,1,2]: k=1. i=1: 1 == nums[0] skip. i=2: 2 != 1, nums[1]=2, k 1 -&gt; 2. Answer 2, [1,2].</li><li>Edge: empty array -&gt; 0.</li></ol>",
    code: `int removeDuplicates(int[] nums) {
    if (nums.length == 0) return 0;
    int k = 1; // nums[0..k-1] unique
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] != nums[k - 1]) nums[k++] = nums[i]; // pudhu value
    }
    return k;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Ovvoru value-um at most 2 times allow na (LeetCode 80)? <code>nums[i] != nums[k-2]</code> check pannu.",
  },
  {
    no: 5, title: "Remove Element", source: "LeetCode 27", difficulty: "Easy", pattern: "overwrite (write) pointer",
    scenario: "Particular value-a in-place delete pannradhu (array deletion cost)", companies: "Amazon, Microsoft",
    question: "<p>Array <code>nums</code> and <code>val</code>. <code>val</code>-ku equal-a irukkura ella element-um in-place remove panni, meedhi count <code>k</code> return pannu. Order maaralaam.</p>",
    example: "Input: nums = [3,2,2,3], val = 3\nOutput: 2, nums = [2,2,_,_]",
    approach: "<ol><li>Normal array delete = O(n) shift. Ovvoru delete-kum shift pannina O(n^2).</li><li>Badhila <code>k</code> write pointer: val illadha element-a <code>nums[k++]</code>-la ezhudhu. Ore pass.</li><li><b>Dry run</b> [3,2,2,3], val=3: i=1 -&gt; nums[0]=2, k=1; i=2 -&gt; nums[1]=2, k=2. Answer 2.</li></ol>",
    code: `int removeElement(int[] nums, int val) {
    int k = 0;
    for (int x : nums) {
        if (x != val) nums[k++] = x; // keep pannanum na mattum ezhudhu
    }
    return k;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 6, title: "Majority Element", source: "LeetCode 169", difficulty: "Easy", pattern: "Boyer-Moore voting",
    scenario: "n/2 times-ku mela varra element, O(1) space", companies: "Amazon, Google, Zoho, Adobe", mustDo: true,
    question: "<p>Size n array-la <code>n/2</code>-ku <b>mela</b> times varra element-a return pannu. Adhu kandippa irukkum.</p>",
    example: "Input: nums = [2,2,1,1,1,2,2]\nOutput: 2",
    approach: "<ol><li><b>Brute:</b> HashMap count O(n) space, illa sort panni middle element O(n log n).</li><li><b>Boyer-Moore:</b> election maadhiri. Candidate-ku same vote vandha count++, vera vote vandha count-- (oru pair cancel). count 0 aana pudhu candidate. Majority element-a mathavanga ellam serndhu cancel panna mudiyaadhu, adhanala kadaisila adhu dhaan nikkum.</li><li><b>Dry run</b> [2,2,1,1,1,2,2]: cand 2 c1, c2, 1 -&gt; c1, 1 -&gt; c0, 1 -&gt; cand 1 c1, 2 -&gt; c0, 2 -&gt; cand 2 c1. Answer 2.</li></ol>",
    code: `int majorityElement(int[] nums) {
    int cand = 0, count = 0;
    for (int x : nums) {
        if (count == 0) cand = x;           // pudhu candidate
        count += (x == cand) ? 1 : -1;      // same na vote, vera na cancel
    }
    return cand; // majority guarantee irukku, so verify thevai illa
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Majority illama irukkalaam-na? Second pass-la cand count panni verify pannanum.",
  },
  {
    no: 7, title: "Missing Number", source: "LeetCode 268", difficulty: "Easy", pattern: "sum / XOR math",
    scenario: "0..n range-la oru number missing", companies: "Amazon, Microsoft, Zoho", mustDo: true,
    question: "<p><code>[0, n]</code> range-la irundhu n distinct numbers kudupaanga. Range-la illadha ore number-a return pannu. O(1) extra space.</p>",
    example: "Input: nums = [3,0,1]\nOutput: 2",
    approach: "<ol><li><b>Brute:</b> sort panni gap thedu O(n log n), illa HashSet O(n) space.</li><li><b>XOR idea:</b> a ^ a = 0. 0..n ella index-ayum, ella value-ayum XOR pannina, pair aanadhu ellam cancel aagi missing number mattum nikkum. Sum formula <code>n(n+1)/2 - sum</code> kooda work aagum, aana periya n-ku overflow risk; XOR-la overflow illa.</li><li><b>Dry run</b> [3,0,1], n=3: x = 3 (start n), ^ (0^3) ^ (1^0) ^ (2^1) = 3^0^3^1^0^2^1 = 2.</li></ol>",
    code: `int missingNumber(int[] nums) {
    int n = nums.length, x = n;
    for (int i = 0; i < n; i++) x ^= i ^ nums[i]; // pair cancel aagum
    return x;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Rendu numbers missing na? XOR panni rightmost set bit vechu rendu group-a pirikkalaam.",
  },
  {
    no: 8, title: "Contains Duplicate", source: "LeetCode 217", difficulty: "Easy", pattern: "HashSet",
    scenario: "Duplicate irukka illaya-nu check", companies: "Amazon, Apple, Adobe",
    question: "<p>Array-la edhavadhu value at least rendu dhadava vandha <code>true</code>, ella value-um distinct na <code>false</code>.</p>",
    example: "Input: nums = [1,2,3,1]\nOutput: true",
    approach: "<ol><li>Brute O(n^2) pair check. Sort panni pakkathu pakkathu compare: O(n log n), O(1) space.</li><li>HashSet: <code>add</code> false return pannina already irukku -&gt; duplicate. O(n).</li><li>Dry run [1,2,3,1]: add 1,2,3 ok; add 1 false -&gt; true.</li></ol>",
    code: `boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return true; // already paathachu
    }
    return false;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Memory tight-na sort approach; distance k-kulla duplicate (LeetCode 219) na size-k sliding window set.",
  },
  {
    no: 9, title: "Single Number", source: "LeetCode 136", difficulty: "Easy", pattern: "XOR cancel",
    scenario: "Ellam rendu dhadava, oru element mattum once", companies: "Amazon, Google, Zoho",
    question: "<p>Non-empty array-la ovvoru element-um exactly rendu dhadava varum, oru element mattum oru dhadava. Adha O(n) time, O(1) space-la kandupidi.</p>",
    example: "Input: nums = [4,1,2,1,2]\nOutput: 4",
    approach: "<ol><li>HashMap count use pannalaam, aana O(n) space.</li><li>XOR properties: x ^ x = 0, x ^ 0 = x, order matter illa. Ellathayum XOR pannina pairs cancel aagi single mattum nikkum.</li><li>Dry run: 0^4=4, ^1=5, ^2=7, ^1=6, ^2=4.</li></ol>",
    code: `int singleNumber(int[] nums) {
    int x = 0;
    for (int v : nums) x ^= v; // pairs ellam 0 aagidum
    return x;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Matha ellam 3 times vandha (LeetCode 137)? Ovvoru bit position-layum count % 3 edu.",
  },
  {
    no: 10, title: "Max Consecutive Ones", source: "LeetCode 485", difficulty: "Easy", pattern: "running streak counter",
    scenario: "Continuous streak count pannradhu", companies: "Google, Amazon",
    question: "<p>Binary array (0/1 mattum). Continuous-a varra 1-oda maximum length return pannu.</p>",
    example: "Input: nums = [1,1,0,1,1,1]\nOutput: 3",
    approach: "<ol><li><code>cur</code> = ippo odra streak, <code>best</code> = ivlo naal best. 1 vandha cur++, 0 vandha cur = 0 (streak udaiyudhu).</li><li>Dry run: cur 1,2 (best 2), 0 -&gt; 0, 1,2,3 (best 2 -&gt; 3).</li></ol>",
    code: `int findMaxConsecutiveOnes(int[] nums) {
    int cur = 0, best = 0;
    for (int x : nums) {
        cur = (x == 1) ? cur + 1 : 0; // 0 vandha streak reset
        best = Math.max(best, cur);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "At most k zeros-a flip pannalaam na (LeetCode 1004)? Sliding window.",
  },
  {
    no: 11, title: "Plus One", source: "LeetCode 66", difficulty: "Easy", pattern: "carry from the end",
    scenario: "Array-a big number-a treat pannradhu", companies: "Google, Amazon",
    question: "<p>Oru periya non-negative number-oda digits array-la irukku (most significant first). Adhoda +1 pannina result digits array return pannu.</p>",
    example: "Input: digits = [1,2,9]\nOutput: [1,3,0]",
    approach: "<ol><li>Kadaisi digit-la irundhu po. Digit &lt; 9 na +1 panni return, carry illa.</li><li>9 na adha 0 aakki carry munnaadi pogum.</li><li>Ella digit-um 9 (e.g. [9,9]) na pudhu array size n+1, first digit 1, meedhi 0: [1,0,0].</li><li>Dry run [1,2,9]: 9 -&gt; 0, 2 -&gt; 3, return [1,3,0].</li></ol>",
    code: `int[] plusOne(int[] digits) {
    for (int i = digits.length - 1; i >= 0; i--) {
        if (digits[i] < 9) { digits[i]++; return digits; } // carry mudinjidhu
        digits[i] = 0; // 9 -> 0, carry continue
    }
    int[] res = new int[digits.length + 1];
    res[0] = 1; // 999 -> 1000 case
    return res;
}`,
    time: "O(n)", space: "O(1) (all-9 case-la O(n))",
  },
  {
    no: 12, title: "Merge Sorted Array", source: "LeetCode 88", difficulty: "Easy", pattern: "fill from the back",
    scenario: "Rendu sorted arrays-a in-place merge (insert cost thavirkka)", companies: "Microsoft, Facebook, Amazon",
    question: "<p><code>nums1</code> size <code>m + n</code> (first m valid, kadaisi n zeros), <code>nums2</code> size n. Rendum sorted. nums2-a nums1-kulla sorted-a merge pannu.</p>",
    example: "Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3\nOutput: [1,2,2,3,5,6]",
    approach: "<ol><li>Munnaadi irundhu merge pannina nums1 elements-a shift panna vendi varum (array insert O(n)).</li><li>Pinnaadi empty space irukku! Rendu array-oda end-la irundhu periya element-a <code>nums1[k]</code>-la podu, k--. Edhuvum overwrite aagadhu.</li><li>nums2 meedhi irundha copy pannu; nums1 meedhi already place-la irukku.</li><li>Dry run: 3 vs 6 -&gt; 6 at idx5; 3 vs 5 -&gt; 5; 3 vs 2 -&gt; 3; 2 vs 2 -&gt; 2 (nums2); 2 vs 1... result [1,2,2,3,5,6].</li></ol>",
    code: `void merge(int[] nums1, int m, int[] nums2, int n) {
    int i = m - 1, j = n - 1, k = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--]; // periyadhu pinnaadi
        else nums1[k--] = nums2[j--];
    }
}`,
    time: "O(m + n)", space: "O(1)",
  },
  {
    no: 13, title: "Find All Numbers Disappeared in an Array", source: "LeetCode 448", difficulty: "Easy", pattern: "index marking (array as hash)",
    scenario: "1..n range, O(1) space-la missing numbers", companies: "Google, Amazon",
    question: "<p>Size n array, values <code>1..n</code> range-la. Sila numbers rendu dhadava, sila missing. Missing ella numbers-um return pannu, extra space illama (output list count aagadhu).</p>",
    example: "Input: nums = [4,3,2,7,8,2,3,1]\nOutput: [5,6]",
    approach: "<ol><li>HashSet use pannina easy, aana O(n) space.</li><li><b>Index marking:</b> value v paatha, index <code>v-1</code>-la irukkura number-a negative aakku (\"v present\" nu mark). Hotel room key board maadhiri: room number-ku oru tick.</li><li>Apram positive-a irukkura index i na, <code>i+1</code> varave illa.</li><li>Value-a padikkum podhu <code>Math.abs</code> use pannanum, yenna already negative aagirukkalaam.</li><li>Dry run: indices 3,2,1,6,7,0 negative aagum; 4 and 5 positive -&gt; [5,6].</li></ol>",
    code: `List<Integer> findDisappearedNumbers(int[] nums) {
    for (int x : nums) {
        int idx = Math.abs(x) - 1;
        if (nums[idx] > 0) nums[idx] = -nums[idx]; // "idx+1 present" mark
    }
    List<Integer> res = new ArrayList<>();
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] > 0) res.add(i + 1); // mark aagala -> missing
    }
    return res;
}`,
    time: "O(n)", space: "O(1) extra",
  },
  {
    no: 14, title: "Pascal's Triangle", source: "LeetCode 118", difficulty: "Easy", pattern: "row from previous row",
    scenario: "2D / jagged array build pannradhu", companies: "Amazon, Microsoft, Zoho",
    question: "<p><code>numRows</code> kudutha, Pascal's triangle-oda first numRows rows return pannu. Ovvoru number = mela irukkura rendu numbers-oda sum.</p>",
    example: "Input: numRows = 5\nOutput: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]",
    approach: "<ol><li>Row r-la r+1 elements. First and last 1.</li><li>Middle element j = prev[j-1] + prev[j].</li><li>Dry run row 3: prev [1,2,1] -&gt; [1, 1+2, 2+1, 1] = [1,3,3,1].</li></ol>",
    code: `List<List<Integer>> generate(int numRows) {
    List<List<Integer>> res = new ArrayList<>();
    for (int r = 0; r < numRows; r++) {
        List<Integer> row = new ArrayList<>();
        for (int j = 0; j <= r; j++) {
            if (j == 0 || j == r) row.add(1); // edges eppovum 1
            else row.add(res.get(r - 1).get(j - 1) + res.get(r - 1).get(j));
        }
        res.add(row);
    }
    return res;
}`,
    time: "O(numRows^2)", space: "O(1) extra (output thavira)",
    followUp: "Oru row mattum venum na (LeetCode 119)? nCr formula: val = val * (r - j) / (j + 1), long use pannu.",
  },
  {
    no: 15, title: "Check if Array Is Sorted and Rotated", source: "LeetCode 1752", difficulty: "Easy", pattern: "count drops (circular)",
    scenario: "Rotation property check", companies: "Amazon, Zoho",
    question: "<p>Array oru sorted (non-decreasing) array-a edhavadhu positions rotate pannadha-nu check pannu. Duplicates irukkalaam.</p>",
    example: "Input: nums = [3,4,5,1,2]\nOutput: true",
    approach: "<ol><li>Sorted rotated array-la circular-a paatha, <code>nums[i] &gt; nums[(i+1) % n]</code> nu oru \"drop\" at most oru dhadava dhaan varum.</li><li>Ella drops-um count pannu (kadaisi -&gt; first kooda). count &lt;= 1 na true.</li><li>Dry run [3,4,5,1,2]: 5&gt;1 drop 1; 2&gt;3? illa. count 1 -&gt; true. [2,1,3,4]: 2&gt;1, 4&gt;2 -&gt; 2 drops -&gt; false.</li></ol>",
    code: `boolean check(int[] nums) {
    int n = nums.length, drops = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] > nums[(i + 1) % n]) drops++; // circular compare
    }
    return drops <= 1;
}`,
    time: "O(n)", space: "O(1)",
  },

  /* ===================== MEDIUM ===================== */
  {
    no: 16, title: "Maximum Subarray", source: "LeetCode 53", difficulty: "Medium", pattern: "Kadane's algorithm",
    scenario: "Max sum contiguous subarray (all negative kooda)", companies: "Amazon, Microsoft, LinkedIn, Flipkart, Zoho", mustDo: true,
    question: "<p>Integer array-la (negatives irukkalaam) at least oru element irukkura contiguous subarray-oda maximum sum return pannu.</p>",
    example: "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nWhy: [4,-1,2,1] sum = 6",
    approach: "<ol><li><b>Brute:</b> ella (i, j) subarray sum: O(n^2).</li><li><b>Kadane:</b> ovvoru index-layum oru decision: munnaadi subarray-a continue pannalaama, illa inga irundhu pudhusa start pannalaama? <code>cur = max(x, cur + x)</code>. Munnaadi sum negative na adhu baaram, thooki podu. Kadan (debt) maadhiri: kadan irundha adha carry panna venaam.</li><li><code>best</code>-a first element-la start pannrom (0-la illa), adhanala all-negative array-la largest negative correct-a varum.</li><li><b>Dry run:</b> cur: -2, 1, -2, 4, 3, 5, 6, 1, 5. best = 6.</li></ol>",
    code: `int maxSubArray(int[] nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]); // continue vs fresh start
        best = Math.max(best, cur);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Subarray indices venum na? cur fresh start aagum podhu start index save pannu. Divide and conquer O(n log n) kooda kekkalaam.",
  },
  {
    no: 17, title: "Best Time to Buy and Sell Stock II", source: "LeetCode 122", difficulty: "Medium", pattern: "greedy (sum of positive diffs)",
    scenario: "Unlimited transactions", companies: "Amazon, Bloomberg",
    question: "<p>Same prices array, aana ethana transactions venaalum pannalaam (oru time-la oru share mattum hold). Max profit?</p>",
    example: "Input: prices = [7,1,5,3,6,4]\nOutput: 7\nWhy: (5-1) + (6-3) = 7",
    approach: "<ol><li>Ovvoru up-move (prices[i] &gt; prices[i-1]) um profit-a edukkalaam. Periya up-trend = chinna up-moves sum dhaan (1-&gt;3-&gt;5 = 2+2 = 5-1).</li><li>Adhanala positive diffs ellam add pannu.</li><li>Dry run: diffs -6, +4, -2, +3, -2 -&gt; 4 + 3 = 7.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int profit = 0;
    for (int i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1]; // up-move collect
    }
    return profit;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Transaction fee / cooldown irundha? hold / notHold DP states.",
  },
  {
    no: 18, title: "Sort Colors", source: "LeetCode 75", difficulty: "Medium", pattern: "Dutch National Flag (3-way partition)",
    scenario: "0/1/2 sort ore pass-la", companies: "Microsoft, Amazon, Adobe, Flipkart", mustDo: true,
    question: "<p>Array-la 0, 1, 2 mattum (red, white, blue). In-place-a sort pannu, library sort illama, one pass.</p>",
    example: "Input: nums = [2,0,2,1,1,0]\nOutput: [0,0,1,1,2,2]",
    approach: "<ol><li>Counting sort (count 0s,1s,2s apram overwrite) two pass. Interviewer one pass kekpaanga.</li><li><b>Three pointers:</b> <code>[0..low-1]</code> = 0s, <code>[low..mid-1]</code> = 1s, <code>[high+1..]</code> = 2s, <code>[mid..high]</code> = unknown.</li><li>nums[mid]==0: swap(low, mid), low++, mid++. ==1: mid++. ==2: swap(mid, high), high-- (mid++ <b>illa</b>, swap aagi vandha value innum check pannala).</li><li>Dry run [2,0,1]: mid=0 is 2 -&gt; swap with high -&gt; [1,0,2], high 2-&gt;1. mid=0 is 1 -&gt; mid 1. mid=1 is 0 -&gt; swap(low0,mid1) -&gt; [0,1,2], low 1, mid 2 &gt; high stop.</li></ol>",
    code: `void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) { swap(nums, low++, mid++); }
        else if (nums[mid] == 1) { mid++; }
        else { swap(nums, mid, high--); } // mid move pannadhe, pudhu value check pannanum
    }
}
void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }`,
    time: "O(n)", space: "O(1)",
    followUp: "Quicksort-la duplicates adhigam na 3-way partition idhe logic dhaan.",
  },
  {
    no: 19, title: "Rotate Array", source: "LeetCode 189", difficulty: "Medium", pattern: "reversal trick",
    scenario: "In-place rotation by k", companies: "Microsoft, Amazon, Zoho", mustDo: true,
    question: "<p>Array-a right side-ku <code>k</code> steps rotate pannu, in-place. k n-a vida periyadha irukkalaam.</p>",
    example: "Input: nums = [1,2,3,4,5,6,7], k = 3\nOutput: [5,6,7,1,2,3,4]",
    approach: "<ol><li>Brute: k times one-step rotate O(n*k). Extra array <code>res[(i+k)%n]</code> O(n) space.</li><li>Mudhalla <code>k %= n</code> (k = n na edhuvum maaradhu).</li><li><b>Reversal:</b> full reverse -&gt; first k reverse -&gt; meedhi reverse. Kadaisi k elements munnaadi vandhidum, order correct aagidum.</li><li>Dry run: [7,6,5,4,3,2,1] -&gt; [5,6,7,4,3,2,1] -&gt; [5,6,7,1,2,3,4].</li></ol>",
    code: `void rotate(int[] nums, int k) {
    int n = nums.length;
    k %= n; // k > n case
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}
void reverse(int[] a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Left rotate na? reverse(0,k-1), reverse(k,n-1), apram full reverse. Cyclic replacement (juggling) method kooda solla theriyanum.",
  },
  {
    no: 20, title: "Product of Array Except Self", source: "LeetCode 238", difficulty: "Medium", pattern: "prefix / suffix products",
    scenario: "Division illama ovvoru index-kum mathavanga product", companies: "Amazon, Facebook, Microsoft, Apple", mustDo: true,
    question: "<p><code>answer[i]</code> = nums[i] thavira matha ella element-oda product. Division use panna koodadhu, O(n) time.</p>",
    example: "Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]",
    approach: "<ol><li>Brute O(n^2). Total product / nums[i] -&gt; division banned, zero irundha udaiyum.</li><li>answer[i] = (left side product) * (right side product).</li><li>First pass: <code>ans[i]</code> = prefix product (i-ku munnaadi). Second pass right-la irundhu <code>suffix</code> variable vechu multiply. Output array thavira O(1) space.</li><li>Dry run [1,2,3,4]: prefix [1,1,2,6]. suffix: i=3 6*1=6, suf 4; i=2 2*4=8, suf 12; i=1 1*12=12, suf 24; i=0 1*24=24.</li></ol>",
    code: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    ans[0] = 1;
    for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1]; // left product
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;   // right product serthu
        suffix *= nums[i];
    }
    return ans;
}`,
    time: "O(n)", space: "O(1) extra",
    followUp: "Zeros handle aagudha? Aamaa, division illa adhanala automatic-a correct.",
  },
  {
    no: 21, title: "Next Permutation", source: "LeetCode 31", difficulty: "Medium", pattern: "pivot + swap + reverse suffix",
    scenario: "Lexicographically adutha arrangement", companies: "Google, Amazon, Microsoft, Adobe", mustDo: true,
    question: "<p>Array-oda lexicographically adutha periya permutation-a in-place-a maathu. Adhu dhaan largest na smallest (ascending) aakku.</p>",
    example: "Input: nums = [1,3,5,4,2]\nOutput: [1,4,2,3,5]",
    approach: "<ol><li>Ella permutations generate pannina O(n!), mudiyaadhu.</li><li>Right-la irundhu paarunga: suffix decreasing-a irundha adhu already max. First <code>nums[i] &lt; nums[i+1]</code> varra i = pivot.</li><li>Suffix-la pivot-a vida <b>konjam</b> periya element (right-la irundhu first periyadhu) edhu, swap.</li><li>Suffix innum decreasing; adha reverse panni smallest aakku.</li><li>Pivot illana (full decreasing) full array reverse.</li><li>Dry run [1,3,5,4,2]: pivot i=1 (3). Right-la 3-a vida periya first = 4 (idx 3). Swap -&gt; [1,4,5,3,2]. Reverse idx 2.. -&gt; [1,4,2,3,5].</li></ol>",
    code: `void nextPermutation(int[] nums) {
    int n = nums.length, i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--; // pivot thedu
    if (i >= 0) {
        int j = n - 1;
        while (nums[j] <= nums[i]) j--;             // pivot-a vida konjam periyadhu
        int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
    }
    for (int l = i + 1, r = n - 1; l < r; l++, r--) { // suffix reverse
        int t = nums[l]; nums[l] = nums[r]; nums[r] = t;
    }
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Previous permutation? Ella comparison-um flip pannu. k-th permutation (LeetCode 60) factorial number system.",
  },
  {
    no: 22, title: "Majority Element II", source: "LeetCode 229", difficulty: "Medium", pattern: "extended Boyer-Moore (2 candidates)",
    scenario: "n/3 times-ku mela varra elements", companies: "Google, Amazon, Zenefits",
    question: "<p><code>n/3</code>-ku mela times varra ella elements-um return pannu. O(n) time, O(1) space.</p>",
    example: "Input: nums = [3,2,3]\nOutput: [3]",
    approach: "<ol><li>n/3-ku mela at most <b>rendu</b> elements dhaan irukka mudiyum (moonu irundha total &gt; n).</li><li>Rendu candidates, rendu counts. x == c1 -&gt; cnt1++; x == c2 -&gt; cnt2++; cnt1 == 0 -&gt; c1 = x; cnt2 == 0 -&gt; c2 = x; illana rendu count-um -- (moonu distinct cancel).</li><li>Second pass-la verify kandippa pannanum, guarantee illa.</li><li>Dry run [3,2,3]: c1=3, c2=2, then 3 -&gt; cnt1 2. Verify: 3 count 2 &gt; 1 ok, 2 count 1 not &gt; 1. Answer [3].</li></ol>",
    code: `List<Integer> majorityElement(int[] nums) {
    int c1 = 0, c2 = 1, n1 = 0, n2 = 0; // c1 != c2 start
    for (int x : nums) {
        if (x == c1) n1++;
        else if (x == c2) n2++;
        else if (n1 == 0) { c1 = x; n1 = 1; }
        else if (n2 == 0) { c2 = x; n2 = 1; }
        else { n1--; n2--; } // moonu distinct cancel
    }
    n1 = 0; n2 = 0;
    for (int x : nums) { if (x == c1) n1++; else if (x == c2) n2++; }
    List<Integer> res = new ArrayList<>();
    if (n1 > nums.length / 3) res.add(c1);
    if (n2 > nums.length / 3) res.add(c2);
    return res;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "n/k general case: k-1 candidates (Misra-Gries).",
  },
  {
    no: 23, title: "Find the Duplicate Number", source: "LeetCode 287", difficulty: "Medium", pattern: "Floyd cycle detection on index graph",
    scenario: "Array modify panna koodadhu + O(1) space", companies: "Amazon, Microsoft, Google, Bloomberg", mustDo: true,
    question: "<p>n+1 integers, ovvonnum <code>1..n</code> range-la. Oru number repeat aagudhu (pala dhadava kooda). Adha return pannu: array modify panna koodadhu, O(1) extra space.</p>",
    example: "Input: nums = [1,3,4,2,2]\nOutput: 2",
    approach: "<ol><li>Sort (modify aagum), HashSet (space), marking (modify) -&gt; ellam constraint udaikkum.</li><li><b>Idea:</b> i -&gt; nums[i] nu edge podu. Rendu index same value-ku point pannradhala linked list-la cycle varum; cycle entry = duplicate.</li><li>Floyd: slow 1 step, fast 2 steps, meet aagura varai. Apram slow-a start-ku reset, rendum 1 step; meet aagura idam = answer.</li><li>Dry run [1,3,4,2,2]: path 0-&gt;1-&gt;3-&gt;2-&gt;4-&gt;2-&gt;4... cycle {2,4}, entry 2.</li></ol>",
    code: `int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]]; // 2 steps
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) { // cycle entry thedu
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Binary search on value range (count &lt;= mid) O(n log n) kooda valid answer; yen cycle varudhu-nu pigeonhole vechu explain pannu.",
  },
  {
    no: 24, title: "Find All Duplicates in an Array", source: "LeetCode 442", difficulty: "Medium", pattern: "index marking (negation)",
    scenario: "1..n range-la twice varra ellam, O(1) space", companies: "Amazon, Facebook",
    question: "<p>Size n, values 1..n, ovvoru value once illa twice varum. Twice varra ellam return pannu, O(n) time, constant extra space.</p>",
    example: "Input: nums = [4,3,2,7,8,2,3,1]\nOutput: [2,3]",
    approach: "<ol><li>Value v-ku index v-1-a negative aakku. Already negative-a irundha, v munnaadiye vandhachu -&gt; duplicate.</li><li>Dry run: 4 -&gt; idx3 neg; 3 -&gt; idx2 neg; 2 -&gt; idx1 neg; 7, 8, then 2 -&gt; idx1 already neg -&gt; add 2; 3 -&gt; idx2 neg -&gt; add 3; 1 -&gt; idx0 neg.</li></ol>",
    code: `List<Integer> findDuplicates(int[] nums) {
    List<Integer> res = new ArrayList<>();
    for (int x : nums) {
        int idx = Math.abs(x) - 1;
        if (nums[idx] < 0) res.add(idx + 1); // rendaavadhu dhadava
        else nums[idx] = -nums[idx];
    }
    return res;
}`,
    time: "O(n)", space: "O(1) extra",
  },
  {
    no: 25, title: "Find the Missing and Repeating Number", source: "Classic (Striver SDE sheet / GFG)", difficulty: "Medium", pattern: "math equations (sum + square sum)",
    scenario: "Oru number missing, oru number repeat, 1..n", companies: "Amazon, Samsung, Zoho",
    question: "<p>Size n array, 1..n values. Oru number <code>A</code> rendu dhadava, oru number <code>B</code> missing. <code>[A, B]</code> return pannu.</p>",
    example: "Input: nums = [3,1,2,5,3]\nOutput: [3,4]",
    approach: "<ol><li>Hashing / marking work aagum. Math way:</li><li><code>S - Sn = A - B</code> (actual sum - 1..n sum). <code>S2 - S2n = A^2 - B^2 = (A-B)(A+B)</code>.</li><li>Adhanala <code>A+B = (S2 - S2n) / (A-B)</code>, apram A, B solve pannu. <b>long</b> use pannu, square sum int overflow aagum.</li><li>Dry run: S=14, Sn=15 -&gt; A-B = -1. S2=48, S2n=55 -&gt; A^2-B^2 = -7 -&gt; A+B = 7. A = 3, B = 4.</li></ol>",
    code: `int[] findMissingRepeating(int[] nums) {
    long n = nums.length;
    long sn = n * (n + 1) / 2, s2n = n * (n + 1) * (2 * n + 1) / 6;
    long s = 0, s2 = 0;
    for (int x : nums) { s += x; s2 += (long) x * x; } // overflow thavirkka long
    long diff = s - sn;              // A - B
    long sum = (s2 - s2n) / diff;    // A + B
    long a = (diff + sum) / 2, b = sum - a;
    return new int[]{(int) a, (int) b};
}`,
    time: "O(n)", space: "O(1)",
    followUp: "XOR approach: ellathayum XOR panni A^B edu, set bit vechu rendu bucket-a pirichu A, B kandupidi.",
  },
  {
    no: 26, title: "Spiral Matrix", source: "LeetCode 54", difficulty: "Medium", pattern: "boundary shrinking (matrix traversal)",
    scenario: "Matrix spiral order traversal", companies: "Microsoft, Amazon, Google, Zoho", mustDo: true,
    question: "<p>m x n matrix-a spiral order-la (clockwise, outside-la irundhu ulla) list-a return pannu.</p>",
    example: "Input: [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [1,2,3,6,9,8,7,4,5]",
    approach: "<ol><li>Naalu boundaries: top, bottom, left, right. Onion peel maadhiri ovvoru layer-a urikkurom.</li><li>top row left-&gt;right, top++. right column top-&gt;bottom, right--. <b>top &lt;= bottom irundha</b> bottom row right-&gt;left, bottom--. <b>left &lt;= right irundha</b> left column bottom-&gt;top, left++.</li><li>Andha rendu checks illana single row / single column matrix-la duplicates varum.</li><li>Dry run 3x3: 1,2,3 | 6,9 | 8,7 | 4 | apram center 5.</li></ol>",
    code: `List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> res = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) res.add(matrix[top][j]);
        top++;
        for (int i = top; i <= bottom; i++) res.add(matrix[i][right]);
        right--;
        if (top <= bottom) { // single row double count aagama
            for (int j = right; j >= left; j--) res.add(matrix[bottom][j]);
            bottom--;
        }
        if (left <= right) { // single column double count aagama
            for (int i = bottom; i >= top; i--) res.add(matrix[i][left]);
            left++;
        }
    }
    return res;
}`,
    time: "O(m*n)", space: "O(1) extra",
    followUp: "Spiral Matrix II (LeetCode 59): 1..n^2 values-a spiral-a fill pannu, same boundaries.",
  },
  {
    no: 27, title: "Rotate Image", source: "LeetCode 48", difficulty: "Medium", pattern: "transpose + reverse rows",
    scenario: "n x n matrix 90 degree in-place rotate", companies: "Amazon, Microsoft, Apple, Zoho", mustDo: true,
    question: "<p>n x n matrix-a 90 degree clockwise in-place rotate pannu (pudhu matrix allocate panna koodadhu).</p>",
    example: "Input: [[1,2,3],[4,5,6],[7,8,9]]\nOutput: [[7,4,1],[8,5,2],[9,6,3]]",
    approach: "<ol><li>Pudhu matrix-la <code>res[j][n-1-i] = m[i][j]</code> easy, aana O(n^2) space.</li><li><b>Trick:</b> clockwise = transpose (i,j &lt;-&gt; j,i) + ovvoru row reverse.</li><li>Transpose-la j = i+1-la irundhu dhaan start, illana rendu dhadava swap aagi original-ke varum.</li><li>Dry run: transpose -&gt; [[1,4,7],[2,5,8],[3,6,9]]; rows reverse -&gt; [[7,4,1],[8,5,2],[9,6,3]].</li></ol>",
    code: `void rotate(int[][] matrix) {
    int n = matrix.length;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) { // upper triangle mattum
            int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t;
        }
    for (int[] row : matrix)
        for (int l = 0, r = n - 1; l < r; l++, r--) { // row reverse
            int t = row[l]; row[l] = row[r]; row[r] = t;
        }
}`,
    time: "O(n^2)", space: "O(1)",
    followUp: "Anticlockwise na? Transpose + ovvoru column reverse (illa rows reverse apram transpose).",
  },
  {
    no: 28, title: "Set Matrix Zeroes", source: "LeetCode 73", difficulty: "Medium", pattern: "first row/column as markers",
    scenario: "Matrix-oda first row/col-a hash-a use pannradhu, O(1) space", companies: "Microsoft, Amazon, Oracle", mustDo: true,
    question: "<p>m x n matrix-la oru cell 0 na, adhoda full row and full column-a 0 aakku. In-place.</p>",
    example: "Input: [[1,1,1],[1,0,1],[1,1,1]]\nOutput: [[1,0,1],[0,0,0],[1,0,1]]",
    approach: "<ol><li>Udane zero panninaa, pudhusa vandha zeros-um matha rows-a zero aakkidum (wrong). Adhanala first mark, apram update.</li><li>O(m+n) space: rows[] and cols[] boolean arrays.</li><li><b>O(1):</b> first row and first column-aye marker-a use pannu. Aana avangala own zero irundha theriyanum, adhanala <code>firstRowZero</code>, <code>firstColZero</code> flags munnaadiye save.</li><li>Inner cells (1..m-1, 1..n-1) markers paathu zero; kadaisila first row/col flags paathu zero.</li><li>Dry run: (1,1) = 0 -&gt; m[1][0]=0, m[0][1]=0. Apram row 1 full and col 1 full zero.</li></ol>",
    code: `void setZeroes(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    boolean firstRowZero = false, firstColZero = false;
    for (int j = 0; j < n; j++) if (matrix[0][j] == 0) firstRowZero = true;
    for (int i = 0; i < m; i++) if (matrix[i][0] == 0) firstColZero = true;
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][j] == 0) { matrix[i][0] = 0; matrix[0][j] = 0; } // marker podu
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][0] == 0 || matrix[0][j] == 0) matrix[i][j] = 0;
    if (firstRowZero) for (int j = 0; j < n; j++) matrix[0][j] = 0;
    if (firstColZero) for (int i = 0; i < m; i++) matrix[i][0] = 0;
}`,
    time: "O(m*n)", space: "O(1)",
  },
  {
    no: 29, title: "Game of Life", source: "LeetCode 289", difficulty: "Medium", pattern: "in-place state encoding",
    scenario: "Old and new value rendaiyum ore cell-la vechukkuradhu", companies: "Google, Dropbox, Amazon",
    question: "<p>m x n board, 1 = live, 0 = dead. 8 neighbours count vechu rules: live cell 2/3 live neighbours irundha uyiroda irukkum, illana saagum; dead cell-ku exactly 3 na uyir varum. Ella cell-um <b>simultaneous</b>-a update, in-place.</p>",
    example: "Input: [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]\nOutput: [[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
    approach: "<ol><li>Copy board vechu panna O(mn) space.</li><li><b>Bit encoding:</b> bit0 = old state, bit1 = new state. Neighbours count panna <code>board[r][c] &amp; 1</code> (old) mattum paaru.</li><li>New state live na <code>board |= 2</code>. Kadaisila ellathayum <code>&gt;&gt;= 1</code>.</li><li>Ippadi pannradhala old values udaiyaadhu, simultaneous update correct.</li></ol>",
    code: `void gameOfLife(int[][] board) {
    int m = board.length, n = board[0].length;
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) {
            int live = 0;
            for (int dr = -1; dr <= 1; dr++)
                for (int dc = -1; dc <= 1; dc++) {
                    if (dr == 0 && dc == 0) continue;
                    int nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n) live += board[nr][nc] & 1; // old state
                }
            boolean alive = (board[r][c] & 1) == 1;
            if ((alive && (live == 2 || live == 3)) || (!alive && live == 3)) board[r][c] |= 2; // new state bit1
        }
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) board[r][c] >>= 1;
}`,
    time: "O(m*n)", space: "O(1)",
    followUp: "Board infinite-a irundha? Live cells coordinates-a HashSet-la vechu work pannu.",
  },
  {
    no: 30, title: "Maximum Product Subarray", source: "LeetCode 152", difficulty: "Medium", pattern: "Kadane variant (max + min track)",
    scenario: "Negatives sign flip pannum podhu", companies: "Amazon, Google, LinkedIn, Microsoft", mustDo: true,
    question: "<p>Integer array-la (negatives, zeros irukkalaam) maximum product varra contiguous subarray-oda product return pannu.</p>",
    example: "Input: nums = [2,3,-2,4]\nOutput: 6\nWhy: [2,3]",
    approach: "<ol><li>Sum Kadane direct-a work aagadhu: oru periya negative product, adutha negative-la periya positive aagidum.</li><li>Adhanala ovvoru index-layum <code>maxEnd</code> and <code>minEnd</code> rendum track pannu. x negative na swap (min * negative = max).</li><li>0 vandha rendum reset aagidum (max(x, ...) = x = 0).</li><li>Dry run [2,3,-2,4]: (2,2) -&gt; (6,3) -&gt; x=-2 swap: max = max(-2, 3*-2) = -2, min = min(-2, 6*-2) = -12 -&gt; x=4: max 4, min -48. best = 6.</li></ol>",
    code: `int maxProduct(int[] nums) {
    int maxEnd = nums[0], minEnd = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        int x = nums[i];
        if (x < 0) { int t = maxEnd; maxEnd = minEnd; minEnd = t; } // negative-la swap
        maxEnd = Math.max(x, maxEnd * x);
        minEnd = Math.min(x, minEnd * x);
        best = Math.max(best, maxEnd);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Alternative: prefix product and suffix product rendum scan panni max edu (0-la reset to 1).",
  },
  {
    no: 31, title: "Maximum Sum Circular Subarray", source: "LeetCode 918", difficulty: "Medium", pattern: "Kadane (max and min) on circular array",
    scenario: "Wrap-around subarray", companies: "Amazon, Microsoft, Goldman Sachs",
    question: "<p>Circular array (kadaisi element-ku apram first element varum). Ovvoru element max oru dhadava use panni, max sum non-empty subarray?</p>",
    example: "Input: nums = [5,-3,5]\nOutput: 10\nWhy: [5,5] wrap-around",
    approach: "<ol><li>Rendu case: (a) wrap illa -&gt; normal Kadane max. (b) wrap irukku -&gt; total - (middle-la irukkura minimum subarray).</li><li>Ore pass-la max Kadane and min Kadane rendum.</li><li><b>Edge:</b> ella element-um negative na total - minSum = 0 (empty subarray), adhu invalid; appo maxSum return.</li><li>Dry run [5,-3,5]: maxSum 7, minSum -3, total 7 -&gt; 7 - (-3) = 10.</li></ol>",
    code: `int maxSubarraySumCircular(int[] nums) {
    int total = 0, curMax = 0, curMin = 0;
    int maxSum = nums[0], minSum = nums[0];
    for (int x : nums) {
        curMax = Math.max(x, curMax + x); maxSum = Math.max(maxSum, curMax);
        curMin = Math.min(x, curMin + x); minSum = Math.min(minSum, curMin);
        total += x;
    }
    return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum); // all negative case
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 32, title: "Rearrange Array Elements by Sign", source: "LeetCode 2149", difficulty: "Medium", pattern: "two write indices (even/odd slots)",
    scenario: "Positive/negative alternate-a arrange, order maaraama", companies: "Amazon, Microsoft",
    question: "<p>Even length array, positives and negatives count samam. Positive-la start panni alternate-a arrange pannu; ovvoru group-oda original order maarakoodadhu.</p>",
    example: "Input: nums = [3,1,-2,-5,2,-4]\nOutput: [3,-2,1,-5,2,-4]",
    approach: "<ol><li>Result array-la positives even index (0,2,4...), negatives odd index (1,3,5...).</li><li><code>pos</code> = 0, <code>neg</code> = 1 pointers; ovvoru element-um correct slot-la podu, pointer += 2.</li><li>Dry run: 3 -&gt; res[0], 1 -&gt; res[2], -2 -&gt; res[1], -5 -&gt; res[3], 2 -&gt; res[4], -4 -&gt; res[5].</li></ol>",
    code: `int[] rearrangeArray(int[] nums) {
    int[] res = new int[nums.length];
    int pos = 0, neg = 1;
    for (int x : nums) {
        if (x > 0) { res[pos] = x; pos += 2; }  // even slot
        else { res[neg] = x; neg += 2; }        // odd slot
    }
    return res;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Counts samama illana? Rendu lists pirichu alternate-a podu, meedhi end-la append.",
  },
  {
    no: 33, title: "Subarray Sum Equals K", source: "LeetCode 560", difficulty: "Medium", pattern: "prefix sum + HashMap",
    scenario: "Negatives irukkum podhu subarray sum count", companies: "Facebook, Google, Amazon, Microsoft", mustDo: true,
    question: "<p>Integer array (negatives irukkalaam) and <code>k</code>. Sum exactly k-a irukkura contiguous subarrays ethana-nu count pannu.</p>",
    example: "Input: nums = [1,1,1], k = 2\nOutput: 2",
    approach: "<ol><li>Brute: ella (i, j) sum O(n^2). Sliding window negatives irundha work aagadhu.</li><li>prefix[j] - prefix[i] = k na subarray (i, j] sum k. Adhanala ovvoru j-layum, <code>prefix - k</code> evlo dhadava munnaadi vandhuchu-nu HashMap-la paaru.</li><li><code>freq.put(0, 1)</code> mukkiyam: index 0-la irundhu start aagura subarray-kaga.</li><li>Dry run [1,1,1], k=2: freq {0:1}. sum1: need -1 no, {0:1,1:1}. sum2: need 0 -&gt; count 1. sum3: need 1 -&gt; count 2.</li></ol>",
    code: `int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    freq.put(0, 1); // empty prefix
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        count += freq.getOrDefault(sum - k, 0); // munnaadi ivlo prefix irundhuchu
        freq.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Longest subarray with sum k? Map-la first index store pannu. Ellam positive na sliding window O(1) space.",
  },
  {
    no: 34, title: "Longest Consecutive Sequence", source: "LeetCode 128", difficulty: "Medium", pattern: "HashSet + sequence start",
    scenario: "Unsorted array-la O(n)-la consecutive run", companies: "Google, Amazon, Facebook, Microsoft",
    question: "<p>Unsorted array-la consecutive values (x, x+1, x+2...) longest sequence-oda length, O(n) time.</p>",
    example: "Input: nums = [100,4,200,1,3,2]\nOutput: 4\nWhy: 1,2,3,4",
    approach: "<ol><li>Sort panni count O(n log n).</li><li>HashSet-la ellam podu. <code>x-1</code> set-la <b>illana</b> mattum x oru sequence start; anga irundhu x+1, x+2... count pannu.</li><li>Ovvoru number max rendu dhadava touch aagum, adhanala O(n).</li><li>Dry run: 100 start (len 1), 200 start (1), 1 start -&gt; 2,3,4 (len 4). 4,3,2 starts illa, skip.</li></ol>",
    code: `int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    int best = 0;
    for (int x : set) {
        if (set.contains(x - 1)) continue; // start illa
        int len = 1;
        while (set.contains(x + len)) len++;
        best = Math.max(best, len);
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 35, title: "Merge Intervals", source: "LeetCode 56", difficulty: "Medium", pattern: "sort + merge",
    scenario: "2D array (intervals) overlap merge", companies: "Google, Facebook, Amazon, Microsoft, Atlassian",
    question: "<p><code>intervals[i] = [start, end]</code>. Overlap aagura ellathayum merge panni non-overlapping intervals return pannu.</p>",
    example: "Input: [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]",
    approach: "<ol><li>Start vechu sort pannu. Appo overlap aagura intervals pakkathu pakkathula varum.</li><li>Current start &lt;= last merged end na overlap: <code>last.end = max(last.end, cur.end)</code>. Illana pudhu interval add.</li><li>Dry run: [1,3] add; [2,6] 2 &lt;= 3 -&gt; end 3 -&gt; 6; [8,10] new; [15,18] new.</li></ol>",
    code: `int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> res = new ArrayList<>();
    for (int[] cur : intervals) {
        if (res.isEmpty() || res.get(res.size() - 1)[1] < cur[0]) res.add(cur); // overlap illa
        else res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], cur[1]);
    }
    return res.toArray(new int[0][]);
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Insert Interval (LeetCode 57): already sorted, sort illama O(n).",
  },

  /* ===================== HARD ===================== */
  {
    no: 36, title: "First Missing Positive", source: "LeetCode 41", difficulty: "Hard", pattern: "cyclic sort (place x at index x-1)",
    scenario: "Range theriyaadha array-la O(n) time + O(1) space", companies: "Amazon, Google, Microsoft, Uber", mustDo: true,
    question: "<p>Unsorted integer array (negatives, zeros, duplicates, periya numbers irukkalaam). Array-la illadha smallest positive integer return pannu. O(n) time, O(1) extra space.</p>",
    example: "Input: nums = [3,4,-1,1]\nOutput: 2",
    approach: "<ol><li>Answer eppovume <code>1..n+1</code> range-la dhaan (n slots-la max 1..n fill aagum).</li><li><b>Cyclic sort:</b> value x (1..n range-la) correct slot <code>x-1</code>. <code>nums[i]</code> correct place-la illana swap panni anga anuppu; while loop, yenna swap aagi vandha value-um place panna venum. Library-la book-a correct shelf number-la vekkura maadhiri.</li><li>Duplicate check: <code>nums[nums[i]-1] != nums[i]</code> illana infinite loop.</li><li>Apram first i with <code>nums[i] != i+1</code> -&gt; answer i+1. Ellam correct na n+1.</li><li>Dry run [3,4,-1,1]: i=0: 3 -&gt; idx2 swap -&gt; [-1,4,3,1]; -1 skip. i=1: 4 -&gt; idx3 -&gt; [-1,1,3,4]; 1 -&gt; idx0 -&gt; [1,-1,3,4]. Scan: idx1 has -1 -&gt; answer 2.</li></ol>",
    code: `int firstMissingPositive(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            int j = nums[i] - 1; // correct slot
            int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
        }
    }
    for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;
    return n + 1;
}`,
    time: "O(n) (ovvoru swap oru element-a final place-la vekkum)", space: "O(1)",
    followUp: "Yen while loop irundhum O(n)? Total swaps &lt;= n, yenna ovvoru swap-um oru value-a permanent-a correct slot-la podudhu.",
  },
  {
    no: 37, title: "Trapping Rain Water", source: "LeetCode 42", difficulty: "Hard", pattern: "prefix max / two pointers",
    scenario: "Ovvoru index-kum left max and right max venum", companies: "Amazon, Google, Goldman Sachs, Microsoft, Flipkart", mustDo: true,
    question: "<p><code>height[i]</code> = width 1 bar-oda height. Mazhai peyyum podhu ethana units water nikkum?</p>",
    example: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6",
    approach: "<ol><li>Index i-la water = <code>min(maxLeft, maxRight) - height[i]</code>. Brute: ovvoru i-kum rendu side scan, O(n^2).</li><li>Better: leftMax[] and rightMax[] prefix arrays, O(n) time, O(n) space.</li><li><b>Two pointers O(1):</b> <code>leftMax &lt; rightMax</code> na left side-oda water leftMax-aala dhaan decide aagum (right-la adha vida periya wall kandippa irukku). Adhanala left-a process panni left++. Illana right side.</li><li>Dry run start: l=0, r=11. leftMax 0 &lt; rightMax 1 -&gt; water 0, l++. ... index 2: leftMax 1 - 0 = 1 unit. Total 6.</li></ol>",
    code: `int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        leftMax = Math.max(leftMax, height[left]);
        rightMax = Math.max(rightMax, height[right]);
        if (leftMax < rightMax) {
            water += leftMax - height[left]; // chinna side dhaan limit
            left++;
        } else {
            water += rightMax - height[right];
            right--;
        }
    }
    return water;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Monotonic stack method kooda explain pannunga; 2D version (LeetCode 407) min-heap.",
  },
  {
    no: 38, title: "Count Inversions (Reverse Pairs)", source: "LeetCode 493", difficulty: "Hard", pattern: "merge sort counting",
    scenario: "i &lt; j pairs with condition: O(n^2)-ai merge sort-la O(n log n) aakkradhu", companies: "Google, Amazon, Microsoft",
    question: "<p><code>i &lt; j</code> and <code>nums[i] &gt; 2 * nums[j]</code> aagura pairs count pannu (reverse pairs). Classic \"count inversions\" (nums[i] &gt; nums[j]) idhe template.</p>",
    example: "Input: nums = [1,3,2,3,1]\nOutput: 2\nWhy: (3,1) at (1,4) and (3,1) at (3,4)",
    approach: "<ol><li>Brute: ella pairs O(n^2), n = 5*10^4 -&gt; TLE.</li><li>Merge sort: left half and right half rendum sorted aana apram, left-la ovvoru i-kum <code>nums[i] &gt; 2*nums[j]</code> satisfy pannra j count-a pointer vechu O(n)-la edukkalaam (sorted-na j pinnaadi pogaadhu).</li><li>Count pannitu normal merge. <code>2L * nums[j]</code> long-la, overflow thavirkka.</li><li>Dry run: [1,3,2] | [3,1] -&gt; sorted [1,2,3] | [1,3]: 3 &gt; 2*1 -&gt; 1 pair, plus left recursion-la (3, ... ) inside count 1 aagi total 2.</li></ol>",
    code: `int reversePairs(int[] nums) {
    return sort(nums, 0, nums.length - 1, new int[nums.length]);
}
int sort(int[] a, int lo, int hi, int[] tmp) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    int count = sort(a, lo, mid, tmp) + sort(a, mid + 1, hi, tmp);
    for (int i = lo, j = mid + 1; i <= mid; i++) {
        while (j <= hi && a[i] > 2L * a[j]) j++; // long: overflow thavirkka
        count += j - (mid + 1);
    }
    int i = lo, j = mid + 1, k = lo; // normal merge
    while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return count;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Normal inversion count na condition <code>a[i] &gt; a[j]</code>; merge-laye <code>count += mid - i + 1</code> pannalaam.",
  },
]);
