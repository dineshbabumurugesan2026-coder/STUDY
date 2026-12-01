/* Prefix Sum: important interview problems, Easy -> Medium -> Hard. Every scenario of the topic covered. */
DSAKit.problems([
  /* ======================= EASY ======================= */
  {
    no: 1, title: "Running Sum of 1d Array", source: "LeetCode 1480", difficulty: "Easy", pattern: "1D prefix sum build", scenario: "Prefix array build pannradhu (base template)",
    companies: "Amazon, Adobe",
    question: "<p>Oru integer array <code>nums</code> kudupaanga. <code>runningSum[i] = nums[0] + nums[1] + ... + nums[i]</code>-nu oru array return pannanum.</p>",
    example: "Input: nums = [1,2,3,4]\nOutput: [1,3,6,10]\nWhy: 1, 1+2, 1+2+3, 1+2+3+4",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum 0..i varaikkum thirumba add pannina O(n²).</li><li><b>Yen waste?</b> <code>runningSum[i]</code> = <code>runningSum[i-1] + nums[i]</code>. Munnadi calculate panninadha reuse pannalaam.</li><li><b>Optimal:</b> i = 1 la irundhu <code>nums[i] += nums[i-1]</code>. Bus ticket counter maadhiri: munnadi total-la pudhu passenger-a add pannrom.</li><li><b>Dry run:</b> [1,2,3,4] → i=1: 2 → 3, i=2: 3 → 6, i=3: 4 → 10. Answer [1,3,6,10].</li></ol>",
    code: `int[] runningSum(int[] nums) {
    // munnadi total + current element
    for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];
    return nums;
}`,
    time: "O(n)", space: "O(1) (in-place)",
    followUp: "Input-a modify panna koodadhu-na? Pudhu array edunga, space O(n) aagum.",
  },
  {
    no: 2, title: "Range Sum Query - Immutable", source: "LeetCode 303", difficulty: "Easy", pattern: "1D prefix sum + range query", scenario: "Neraya range sum queries, array maaradhu", mustDo: true,
    companies: "Amazon, Google, Facebook",
    question: "<p>Oru array <code>nums</code> kudupaanga. <code>sumRange(left, right)</code> neraya thadava call aagum: <code>nums[left..right]</code> sum return pannanum (inclusive). Array update aagadhu.</p>",
    example: "Input: nums = [-2,0,3,-5,2,-1], sumRange(0,2), sumRange(2,5), sumRange(0,5)\nOutput: 1, -1, -3",
    approach: "<ol><li><b>Brute force:</b> ovvoru query-kum left..right loop: O(n) per query, q queries-ku O(n·q). 10⁴ queries vandha slow.</li><li><b>Idea:</b> size <code>n + 1</code> prefix array: <code>pre[i]</code> = first i elements sum, <code>pre[0] = 0</code>.</li><li>Appo <code>sum(l..r) = pre[r+1] - pre[l]</code>. Odometer maadhiri: trip distance = end reading - start reading.</li><li><b>Dry run:</b> pre = [0,-2,-2,1,-4,-2,-3]. sumRange(2,5) = pre[6] - pre[2] = -3 - (-2) = -1.</li><li>n+1 size use pannradhaala l = 0 ku special case venaam.</li></ol>",
    code: `static class NumArray {
    int[] pre;
    NumArray(int[] nums) {
        pre = new int[nums.length + 1];          // pre[0] = 0
        for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];
    }
    int sumRange(int left, int right) {
        return pre[right + 1] - pre[left];      // O(1) query
    }
}`,
    time: "Build O(n), query O(1)", space: "O(n)",
    followUp: "Array update aagum-na (LeetCode 307)? Prefix sum O(n) update aagum, adhanala Fenwick tree / Segment tree use pannanum: update and query rendum O(log n).",
  },
  {
    no: 3, title: "Find Pivot Index", source: "LeetCode 724", difficulty: "Easy", pattern: "left sum vs right sum", scenario: "Total - left - current = right sum trick", mustDo: true,
    companies: "Amazon, Facebook, Microsoft",
    question: "<p>Array <code>nums</code>-la oru index i kandupidikkanum: adhoda left side elements sum == right side elements sum. Neraya irundha leftmost index; illana <code>-1</code>. Edge-la irundha andha side sum 0.</p>",
    example: "Input: nums = [1,7,3,6,5,6]\nOutput: 3\nWhy: left = 1+7+3 = 11, right = 5+6 = 11",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum left sum, right sum thaniya calculate: O(n²).</li><li><b>Idea:</b> total sum oru thadava edunga. Index i-la <code>right = total - left - nums[i]</code>.</li><li>Left to right pogum podhu <code>left</code> running sum maintain pannunga. Check pannina apram dhaan <code>left += nums[i]</code> (illana current element left-la serndhudum).</li><li><b>Dry run:</b> total = 28. i=0: left 0, right 27. i=1: left 1, right 20. i=2: left 8, right 17. i=3: left 11, right 28-11-6 = 11 → match, return 3.</li><li>Negative numbers irundhaalum work aagum, sliding window maadhiri positive assume pannala.</li></ol>",
    code: `int pivotIndex(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    int left = 0;
    for (int i = 0; i < nums.length; i++) {
        if (left == total - left - nums[i]) return i;   // left == right
        left += nums[i];                                // check-ku apram dhaan add
    }
    return -1;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Same problem LeetCode 1991 (Find the Middle Index) - same code. Equilibrium point GFG-la 1-based index kekkum, adha gavanikkanum.",
  },
  {
    no: 4, title: "Left and Right Sum Differences", source: "LeetCode 2574", difficulty: "Easy", pattern: "prefix & suffix sum", scenario: "Ovvoru index-kum left sum and right sum rendum venum",
    question: "<p>Array <code>nums</code>. <code>answer[i] = |leftSum[i] - rightSum[i]|</code>; leftSum[i] = i-ku munnadi elements sum, rightSum[i] = i-ku apram elements sum. Answer array return pannanum.</p>",
    example: "Input: nums = [10,4,8,3]\nOutput: [15,1,11,22]\nWhy: i=0: |0 - 15| = 15, i=1: |10 - 11| = 1",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum rendu side loop: O(n²).</li><li><b>Idea:</b> pivot index maadhiri dhaan: <code>right = total - left - nums[i]</code>. Thaniya suffix array kooda venaam.</li><li><b>Dry run:</b> total = 25. i=0: left 0, right 15 → 15. left 0 → 10. i=1: right = 25-10-4 = 11 → |10-11| = 1. left 10 → 14. i=2: right = 3 → 11. i=3: left 22, right 0 → 22.</li></ol>",
    code: `int[] leftRightDifference(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    int[] ans = new int[nums.length];
    int left = 0;
    for (int i = 0; i < nums.length; i++) {
        int right = total - left - nums[i];
        ans[i] = Math.abs(left - right);
        left += nums[i];
    }
    return ans;
}`,
    time: "O(n)", space: "O(1) extra (output thavira)",
  },
  {
    no: 5, title: "Find the Highest Altitude", source: "LeetCode 1732", difficulty: "Easy", pattern: "running prefix max", scenario: "Prefix values-la max kandupidikkanum",
    question: "<p>Biker altitude 0-la start pannraaru. <code>gain[i]</code> = point i-la irundhu i+1 ku altitude change. Highest altitude enna-nu return pannanum.</p>",
    example: "Input: gain = [-5,1,5,0,-7]\nOutput: 1\nWhy: altitudes = [0,-5,-4,1,1,-6], max 1",
    approach: "<ol><li>Altitude at point i = gain-oda prefix sum. Starting point 0 kooda oru candidate.</li><li>Prefix array store panna venaam: running <code>alt</code> and <code>best</code> pothum.</li><li><b>Dry run:</b> alt: 0 → -5 → -4 → 1 → 1 → -6. best 0 → 1. Answer 1.</li><li>Edge case: ellaam negative-a irundha answer 0 (start point).</li></ol>",
    code: `int largestAltitude(int[] gain) {
    int alt = 0, best = 0;            // start altitude 0 kooda candidate
    for (int g : gain) {
        alt += g;
        best = Math.max(best, alt);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 6, title: "Minimum Value to Get Positive Step by Step Sum", source: "LeetCode 1413", difficulty: "Easy", pattern: "running prefix min", scenario: "Prefix-oda minimum value use pannradhu",
    question: "<p>Array <code>nums</code>. Oru positive <code>startValue</code> choose pannunga; startValue + nums-oda step-by-step sum eppovume >= 1-a irukkanum. Minimum startValue return pannanum.</p>",
    example: "Input: nums = [-3,2,-3,4,2]\nOutput: 5\nWhy: prefix = [-3,-1,-4,0,2], min -4, so 1 - (-4) = 5",
    approach: "<ol><li><b>Brute force:</b> startValue = 1, 2, 3... ovvonnaa try panni simulate: slow.</li><li><b>Idea:</b> condition: <code>startValue + pre[i] >= 1</code> ellaa i-kum. Worst prefix (minimum) satisfy aana ellaame satisfy aagum.</li><li>So <code>startValue = 1 - minPrefix</code>, minPrefix-a 0-la irundhu start pannunga (startValue minimum 1).</li><li><b>Dry run:</b> sum: -3, -1, -4, 0, 2. minPre 0 → -3 → -4. Answer 1 - (-4) = 5.</li></ol>",
    code: `int minStartValue(int[] nums) {
    int sum = 0, minPre = 0;          // 0 vechaa answer minimum 1 aagum
    for (int x : nums) {
        sum += x;
        minPre = Math.min(minPre, sum);
    }
    return 1 - minPre;
}`,
    time: "O(n)", space: "O(1)",
  },

  /* ======================= MEDIUM ======================= */
  {
    no: 7, title: "Number of Ways to Split Array", source: "LeetCode 2270", difficulty: "Medium", pattern: "prefix vs remaining sum", scenario: "Split point check + overflow (long)",
    companies: "Amazon",
    question: "<p>Array <code>nums</code> (length n ≥ 2). Index i (0 ≤ i &lt; n-1) valid split na: first i+1 elements sum ≥ remaining elements sum. Evlo valid split-nu count pannanum. Values ±10⁵, n 10⁵ varaikkum.</p>",
    example: "Input: nums = [10,4,-8,7]\nOutput: 2\nWhy: i=0: 10 ≥ 3, i=1: 14 ≥ -1, i=2: 6 ≥ 7 illa",
    approach: "<ol><li>Ovvoru split-kum left sum and right sum thaniya calculate pannina O(n²).</li><li><b>Idea:</b> total oru thadava, apram <code>left</code> running; <code>right = total - left</code>.</li><li><b>Overflow:</b> 10⁵ × 10⁵ = 10¹⁰, int-la adangaadhu. <code>long</code> use pannanum: idhu interview-la gavanikkira trap.</li><li><b>Dry run:</b> total 13. i=0: left 10, right 3 ✓. i=1: left 14, right -1 ✓. i=2: left 6, right 7 ✗. Count 2.</li><li>Last index split illa (right side empty aagakoodadhu), adhanala loop <code>i &lt; n-1</code>.</li></ol>",
    code: `int waysToSplitArray(int[] nums) {
    long total = 0;                    // overflow thavirkka long
    for (int x : nums) total += x;
    long left = 0;
    int count = 0;
    for (int i = 0; i < nums.length - 1; i++) {
        left += nums[i];
        if (left >= total - left) count++;
    }
    return count;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 8, title: "Product of Array Except Self", source: "LeetCode 238", difficulty: "Medium", pattern: "prefix & suffix product", scenario: "Prefix idea sum illaama product-ku, division illaama", mustDo: true,
    companies: "Amazon, Microsoft, Google, Apple, Facebook",
    question: "<p>Array <code>nums</code>. <code>answer[i]</code> = nums[i] thavira matha ellaa elements-oda product. <b>Division use panna koodadhu</b>, O(n)-la pannanum. Product int-la fit aagum-nu guarantee.</p>",
    example: "Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum matha ellaa elements multiply: O(n²).</li><li><b>Division trick yen venaam:</b> 0 irundha divide by zero; interviewer division allow pannamaattaanga.</li><li><b>Idea:</b> <code>answer[i] = (left side product) × (right side product)</code>. First pass-la left-to-right prefix product <code>ans[i]</code>-la podunga, second pass-la right-to-left oru variable <code>suffix</code> vechu multiply pannunga.</li><li><b>Dry run:</b> pass 1: ans = [1,1,2,6]. Pass 2: i=3: suffix 1 → ans 6, suffix 4. i=2: 2×4 = 8, suffix 12. i=1: 1×12 = 12, suffix 24. i=0: 1×24 = 24. Answer [24,12,8,6].</li><li>Output array thavira extra space O(1).</li></ol>",
    code: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    ans[0] = 1;
    for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left product
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;                                         // right product serkkurom
        suffix *= nums[i];
    }
    return ans;
}`,
    time: "O(n)", space: "O(1) extra (output thavira)",
    followUp: "Zero-kal irundha enna aagum? Oru zero: andha index mattum non-zero. Rendu zero: ellaam 0. Indha code automatic-a handle pannum.",
  },
  {
    no: 9, title: "Count Vowel Strings in Ranges", source: "LeetCode 2559", difficulty: "Medium", pattern: "prefix count (boolean to 0/1)", scenario: "Condition-a 0/1-a maathi prefix count",
    question: "<p>String array <code>words</code> and queries <code>[l, r]</code>. Ovvoru query-kum words[l..r]-la evlo words vowel-la start aagi vowel-la end aagudhu-nu count pannanum.</p>",
    example: "Input: words = [\"aba\",\"bcb\",\"ece\",\"aa\",\"e\"], queries = [[0,2],[1,4],[1,1]]\nOutput: [2,3,0]",
    approach: "<ol><li>Ovvoru query-kum loop pannina O(n·q).</li><li><b>Idea:</b> ovvoru word-um condition satisfy pannina 1, illana 0. Indha 0/1 array-oda prefix sum edunga. Count query = range sum query.</li><li>Attendance register maadhiri: 'present' = 1, range-la evlo present-nu prefix vechu O(1)-la sollalaam.</li><li><b>Dry run:</b> flags = [1,0,1,1,1], pre = [0,1,1,2,3,4]. Query [1,4] = pre[5] - pre[1] = 3.</li></ol>",
    code: `int[] vowelStrings(String[] words, int[][] queries) {
    String v = "aeiou";
    int n = words.length;
    int[] pre = new int[n + 1];
    for (int i = 0; i < n; i++) {
        String w = words[i];
        boolean ok = v.indexOf(w.charAt(0)) >= 0 && v.indexOf(w.charAt(w.length() - 1)) >= 0;
        pre[i + 1] = pre[i] + (ok ? 1 : 0);
    }
    int[] ans = new int[queries.length];
    for (int q = 0; q < queries.length; q++) ans[q] = pre[queries[q][1] + 1] - pre[queries[q][0]];
    return ans;
}`,
    time: "O(n + q)", space: "O(n)",
  },
  {
    no: 10, title: "Range Sum Query 2D - Immutable", source: "LeetCode 304", difficulty: "Medium", pattern: "2D prefix sum", scenario: "Matrix-la rectangle region sum O(1)-la", mustDo: true,
    companies: "Amazon, Google, Facebook, Lyft",
    question: "<p>Oru 2D matrix kudupaanga. <code>sumRegion(row1, col1, row2, col2)</code> neraya thadava call aagum: andha rectangle-kulla irukkura ellaa values sum, O(1)-la return pannanum.</p>",
    example: "Input: matrix = [[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]]\nsumRegion(2,1,4,3)\nOutput: 8\nWhy: 2+0+1 + 1+0+1 + 0+3+0 = 8",
    approach: "<ol><li><b>Brute force:</b> ovvoru query-kum rectangle loop: O(m·n) per query.</li><li><b>Idea:</b> <code>pre[i][j]</code> = (0,0) la irundhu (i-1, j-1) varaikkum rectangle sum, size (m+1)×(n+1).</li><li><b>Build (inclusion-exclusion):</b> <code>pre[i+1][j+1] = mat[i][j] + pre[i][j+1] + pre[i+1][j] - pre[i][j]</code>. Mela and left add pannumbodhu top-left corner rendu thadava vandhuchu, adhanala oru thadava minus.</li><li><b>Query:</b> <code>pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]</code>. Mela strip and left strip remove pannrom, corner rendu thadava remove aanadhaala thirumba add.</li><li>Wall painting maadhiri: full wall paint area-la irundhu mela strip, left strip cut pannrom, overlap corner-a thirumba serkkurom.</li><li><b>Dry run (query 2,1,4,3):</b> pre[5][4] = 38, pre[2][4] = 24, pre[5][1] = 14, pre[2][1] = 8. 38 - 24 - 14 + 8 = 8.</li></ol>",
    code: `static class NumMatrix {
    int[][] pre;
    NumMatrix(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        pre = new int[m + 1][n + 1];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                pre[i + 1][j + 1] = matrix[i][j] + pre[i][j + 1] + pre[i + 1][j] - pre[i][j];
    }
    int sumRegion(int r1, int c1, int r2, int c2) {
        // full - mela strip - left strip + corner (rendu thadava cut aachu)
        return pre[r2 + 1][c2 + 1] - pre[r1][c2 + 1] - pre[r2 + 1][c1] + pre[r1][c1];
    }
}`,
    time: "Build O(m·n), query O(1)", space: "O(m·n)",
    followUp: "Matrix update aagum-na (LeetCode 308)? 2D Fenwick tree, O(log m · log n).",
  },
  {
    no: 11, title: "Matrix Block Sum", source: "LeetCode 1314", difficulty: "Medium", pattern: "2D prefix sum + boundary clamp", scenario: "Ovvoru cell-kum chuththi irukkura block sum",
    companies: "Google",
    question: "<p>m×n matrix <code>mat</code> and integer <code>k</code>. <code>answer[i][j]</code> = rows i-k..i+k, cols j-k..j+k (matrix-kulla irukkura cells mattum) sum. Answer matrix return pannanum.</p>",
    example: "Input: mat = [[1,2,3],[4,5,6],[7,8,9]], k = 1\nOutput: [[12,21,16],[27,45,33],[24,39,28]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru cell-kum (2k+1)² cells add: O(m·n·k²).</li><li><b>Idea:</b> 2D prefix sum build pannunga (Problem 10). Ovvoru cell-kum rectangle corners-a matrix boundary-kulla clamp pannunga: <code>r1 = max(0, i-k)</code>, <code>r2 = min(m-1, i+k)</code>, same for columns.</li><li>Apram O(1) region query.</li><li><b>Dry run (0,0), k=1:</b> r1=0,r2=1,c1=0,c2=1 → 1+2+4+5 = 12. ✓</li></ol>",
    code: `int[][] matrixBlockSum(int[][] mat, int k) {
    int m = mat.length, n = mat[0].length;
    int[][] pre = new int[m + 1][n + 1];
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            pre[i + 1][j + 1] = mat[i][j] + pre[i][j + 1] + pre[i + 1][j] - pre[i][j];
    int[][] ans = new int[m][n];
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            int r1 = Math.max(0, i - k), r2 = Math.min(m - 1, i + k);   // boundary clamp
            int c1 = Math.max(0, j - k), c2 = Math.min(n - 1, j + k);
            ans[i][j] = pre[r2 + 1][c2 + 1] - pre[r1][c2 + 1] - pre[r2 + 1][c1] + pre[r1][c1];
        }
    }
    return ans;
}`,
    time: "O(m·n)", space: "O(m·n)",
  },
  {
    no: 12, title: "Subarray Sum Equals K", source: "LeetCode 560", difficulty: "Medium", pattern: "prefix sum + HashMap (count)", scenario: "Negatives irukkum podhu sum == k subarrays count", mustDo: true,
    companies: "Amazon, Google, Facebook, Microsoft, Flipkart",
    question: "<p>Integer array <code>nums</code> (negative kooda irukkalaam) and <code>k</code>. Sum exactly k aagura continuous subarrays evlo-nu count pannanum.</p>",
    example: "Input: nums = [1,2,3], k = 3\nOutput: 2\nWhy: [1,2] and [3]",
    approach: "<ol><li><b>Brute force:</b> ellaa (i, j) pair-kum sum: O(n²).</li><li><b>Sliding window yen fail?</b> Negative numbers irundha window expand pannaa sum kuraiyalaam, shrink pannaa koodalaam: monotonic illa.</li><li><b>Key equation:</b> subarray (i+1..j) sum = <code>pre[j] - pre[i]</code>. Idhu k aaganum na <code>pre[i] = pre[j] - k</code>.</li><li>So ovvoru j-layum, 'munnadi evlo prefix sums <code>sum - k</code>-a irundhuchu?' nu HashMap-la kelunga. Phone contacts maadhiri: number paathu O(1)-la lookup.</li><li><code>map.put(0, 1)</code> mukkiyam: index 0-la irundhe start aagura subarray-a count panna (empty prefix).</li><li><b>Dry run [1,2,3], k=3:</b> map {0:1}. x=1: sum 1, need -2 → 0; map {0:1,1:1}. x=2: sum 3, need 0 → +1; map +{3:1}. x=3: sum 6, need 3 → +1. Count 2.</li><li>Order mukkiyam: first count pannu, apram current sum-a map-la podu (illana k = 0 la empty subarray count aagidum).</li></ol>",
    code: `int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    freq.put(0, 1);                       // empty prefix
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        count += freq.getOrDefault(sum - k, 0);   // munnadi pre = sum - k evlo thadava?
        freq.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Ellaam positive-a irundha? Sliding window O(1) space-la pannalaam. Longest length kettaa (Problem 15) map-la first index store pannanum, count illa.",
  },
  {
    no: 13, title: "Binary Subarrays With Sum", source: "LeetCode 930", difficulty: "Medium", pattern: "prefix sum + count array", scenario: "0/1 array, sum == goal subarrays",
    companies: "Google, Amazon",
    question: "<p>Binary array <code>nums</code> (0 and 1 mattum) and <code>goal</code>. Sum == goal aagura non-empty subarrays count pannanum.</p>",
    example: "Input: nums = [1,0,1,0,1], goal = 2\nOutput: 4",
    approach: "<ol><li>Idhu Problem 12 (Subarray Sum Equals K) dhaan. Prefix sum 0..n range-la dhaan irukkum, adhanala HashMap badhila <code>int[] cnt</code> pothum: faster.</li><li><code>cnt[0] = 1</code> (empty prefix). Ovvoru step: <code>sum ≥ goal</code> aana <code>ans += cnt[sum - goal]</code>, apram <code>cnt[sum]++</code>.</li><li><b>Dry run:</b> sums: 1,1,2,2,3. sum=2 (i=2): cnt[0]=1 → ans 1. sum=2 (i=3): cnt[0]=1 → ans 2. sum=3 (i=4): cnt[1]=2 → ans 4.</li><li>goal = 0 kooda correct-a work aagum (zero-only subarrays).</li></ol>",
    code: `int numSubarraysWithSum(int[] nums, int goal) {
    int[] cnt = new int[nums.length + 2];
    cnt[0] = 1;
    int sum = 0, ans = 0;
    for (int x : nums) {
        sum += x;
        if (sum >= goal) ans += cnt[sum - goal];
        cnt[sum]++;
    }
    return ans;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) space venum-na: atMost(goal) - atMost(goal - 1) sliding window trick.",
  },
  {
    no: 14, title: "Count Number of Nice Subarrays", source: "LeetCode 1248", difficulty: "Medium", pattern: "prefix count of odd numbers + HashMap", scenario: "Value illa, oru property-oda count-a prefix pannradhu",
    companies: "Amazon, Microsoft",
    question: "<p>Array <code>nums</code> and <code>k</code>. Exactly k odd numbers irukkura subarrays ('nice') count pannanum.</p>",
    example: "Input: nums = [1,1,2,1,1], k = 3\nOutput: 2\nWhy: [1,1,2,1] and [1,2,1,1]",
    approach: "<ol><li><b>Trick:</b> odd → 1, even → 0 nu maathunga. Appo 'k odd numbers' = 'sum == k'. Problem 12/13 same template.</li><li>Prefix = 'ivlo varaikkum evlo odd'. <code>ans += cnt[odd - k]</code>.</li><li><b>Dry run:</b> odd prefix: 1,2,2,3,4. odd=3: cnt[0] = 1 → ans 1. odd=4: cnt[1] = 1 → ans 2.</li></ol>",
    code: `int numberOfSubarrays(int[] nums, int k) {
    int[] cnt = new int[nums.length + 1];
    cnt[0] = 1;
    int odd = 0, ans = 0;
    for (int x : nums) {
        odd += x & 1;                      // odd na 1, even na 0
        if (odd >= k) ans += cnt[odd - k];
        cnt[odd]++;
    }
    return ans;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 15, title: "Maximum Size Subarray Sum Equals k", source: "LeetCode 325 (GFG: Longest Sub-Array with Sum K)", difficulty: "Medium", pattern: "prefix sum + HashMap (first index)", scenario: "Count illa, longest length venum",
    companies: "Facebook, Amazon, Microsoft",
    question: "<p>Array <code>nums</code> (negatives irukkalaam) and <code>k</code>. Sum == k aagura longest subarray length return pannanum; illana 0.</p>",
    example: "Input: nums = [1,-1,5,-2,3], k = 3\nOutput: 4\nWhy: [1,-1,5,-2]",
    approach: "<ol><li>Problem 12 maadhiri dhaan, aana map-la <b>count badhila first index</b> store pannrom: longest venum na left end evlo munnadi irukko avlo nalladhu.</li><li><code>map.put(0, -1)</code>: index 0-la start aagura subarray-ku length = i - (-1) = i + 1.</li><li><code>putIfAbsent</code> mattum: already irundha overwrite panna koodadhu (first occurrence dhaan longest kudukkum).</li><li><b>Dry run:</b> sums: 1, 0, 5, 3, 6. i=3: sum 3, need 0 → map[0] = -1 → length 4. i=4: sum 6, need 3 → map[3] = 3 → length 1. Best 4.</li></ol>",
    code: `int maxSubArrayLen(int[] nums, int k) {
    Map<Long, Integer> first = new HashMap<>();
    first.put(0L, -1);
    long sum = 0;
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i];
        Integer j = first.get(sum - k);
        if (j != null) best = Math.max(best, i - j);
        first.putIfAbsent(sum, i);            // first index mattum vechukko
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Ellaam positive-a irundha sliding window O(1) space. Shortest kettaa last index store pannanum (putIfAbsent illa, put).",
  },
  {
    no: 16, title: "Contiguous Array", source: "LeetCode 525", difficulty: "Medium", pattern: "0 → -1 transform + first index map", scenario: "Equal 0s and 1s = sum 0 subarray", mustDo: true,
    companies: "Amazon, Facebook, Microsoft, Flipkart",
    question: "<p>Binary array <code>nums</code>. Equal number of 0 and 1 irukkura longest contiguous subarray length return pannanum.</p>",
    example: "Input: nums = [0,1,1,1,1,0,0]\nOutput: 4\nWhy: [1,1,0,0] or [0,1,1,1,1,0]? second-la 0 rendu, 1 naalu - illa. [1,1,0,0] dhaan, length 4",
    approach: "<ol><li><b>Brute force:</b> ellaa subarray-kum zeros/ones count: O(n²).</li><li><b>Trick:</b> 0-a -1-a maathunga. Equal 0s and 1s ⇔ sum == 0. Ippo idhu Problem 15 with k = 0.</li><li>Same running sum rendu index-la vandha, naduvula irukkura part sum 0. Cricket score maadhiri: rendu over mudivula same lead na, naduvula rendu team-um equal runs.</li><li><b>Dry run:</b> sum: -1,0,1,2,3,2,1. i=1: sum 0 → map[0] = -1 → len 2. i=5: sum 2, first at 3 → len 2. i=6: sum 1, first at 2 → len 4. Best 4.</li></ol>",
    code: `int findMaxLength(int[] nums) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int sum = 0, best = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i] == 1 ? 1 : -1;          // 0 -> -1
        if (first.containsKey(sum)) best = Math.max(best, i - first.get(sum));
        else first.put(sum, i);
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Map badhila size 2n+1 array use pannalaam (sum -n..n range), index = sum + n.",
  },
  {
    no: 17, title: "Subarray Sums Divisible by K", source: "LeetCode 974", difficulty: "Medium", pattern: "prefix sum mod + count", scenario: "Divisible by k, negative modulo trap", mustDo: true,
    companies: "Amazon, Microsoft, Twilio",
    question: "<p>Array <code>nums</code> (negatives irukkalaam) and <code>k</code>. Sum k-aala divisible aagura non-empty subarrays count pannanum.</p>",
    example: "Input: nums = [4,5,0,-2,-3,1], k = 5\nOutput: 7",
    approach: "<ol><li><b>Key math:</b> <code>(pre[j] - pre[i]) % k == 0</code> ⇔ <code>pre[j] % k == pre[i] % k</code>. So same remainder irukkura prefix pairs count pannanum.</li><li>Remainder 0..k-1 dhaan, adhanala <code>int[] cnt = new int[k]</code>, <code>cnt[0] = 1</code>.</li><li><b>Negative trap:</b> Java-la <code>-2 % 5 = -2</code>. Adhai <code>((sum % k) + k) % k</code> panni 3-a maathanum. Illana -2 and 3 rendum same bucket-a theriyaadhu.</li><li><b>Dry run:</b> sums 4,9,9,7,4,5 → mods 4,4,4,2,4,0. Count: 4: 0,1,2 → +3; 2: 0; 4: +3; 0: cnt[0]=1 → +1. Total 0+1+2+0+3+1 = 7.</li></ol>",
    code: `int subarraysDivByK(int[] nums, int k) {
    int[] cnt = new int[k];
    cnt[0] = 1;
    int sum = 0, ans = 0;
    for (int x : nums) {
        sum += x;
        int mod = ((sum % k) + k) % k;     // negative remainder-a normalise
        ans += cnt[mod];
        cnt[mod]++;
    }
    return ans;
}`,
    time: "O(n + k)", space: "O(k)",
    followUp: "sum overflow aagum-na sum-a eppovume mod-la vechukkonga: <code>sum = ((sum + x) % k + k) % k</code>.",
  },
  {
    no: 18, title: "Continuous Subarray Sum", source: "LeetCode 523", difficulty: "Medium", pattern: "prefix mod + first index", scenario: "Divisible by k AND length ≥ 2", mustDo: true,
    companies: "Facebook, Amazon, Microsoft",
    question: "<p>Array <code>nums</code> (non-negative) and <code>k</code>. Length at least 2 and sum k-oda multiple (0 kooda multiple) aagura subarray irukka-nu true/false return pannanum.</p>",
    example: "Input: nums = [23,2,4,6,7], k = 6\nOutput: true\nWhy: [2,4] sum 6",
    approach: "<ol><li>Problem 17 maadhiri same remainder theduvom, aana ippo <b>length ≥ 2</b> condition. Adhanala count badhila remainder-oda <b>first index</b> store pannrom.</li><li><code>map.put(0, -1)</code>. Same remainder munnadi index j-la irundhu <code>i - j ≥ 2</code> na true.</li><li>Already irundha overwrite pannaadheenga: earliest index dhaan longest length kudukkum.</li><li><b>Dry run:</b> mods: 23%6=5, 25%6=1, 29%6=5 → first[5]=0, i=2, 2-0=2 ≥ 2 → true.</li><li>Edge: [0,0] k=anything → mod 0 at i=1, first[0]=-1, 1-(-1)=2 → true. [5,0,0,0] k=3 → zeros pair true.</li></ol>",
    code: `boolean checkSubarraySum(int[] nums, int k) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int mod = 0;
    for (int i = 0; i < nums.length; i++) {
        mod = (mod + nums[i]) % k;
        Integer j = first.get(mod);
        if (j != null) {
            if (i - j >= 2) return true;     // length >= 2 check
        } else {
            first.put(mod, i);                // first occurrence mattum
        }
    }
    return false;
}`,
    time: "O(n)", space: "O(min(n, k))",
    followUp: "Yen first index mattum? Later index store pannina length 1 subarray mattum kidaichu, valid answer miss aagum.",
  },
  {
    no: 19, title: "Make Sum Divisible by P", source: "LeetCode 1590", difficulty: "Medium", pattern: "prefix mod + last index", scenario: "Remove panna vendiya shortest subarray",
    companies: "Amazon",
    question: "<p>Positive array <code>nums</code> and <code>p</code>. Oru smallest subarray-a (empty ok, full array illa) remove panna, meedhi sum p-aala divisible aaganum. Andha length return pannanum; mudiyalana -1.</p>",
    example: "Input: nums = [3,1,4,2], p = 6\nOutput: 1\nWhy: total 10, 10 % 6 = 4. [4] remove pannina 6 → divisible",
    approach: "<ol><li><code>need = total % p</code>. need 0 na 0 return. Illana remainder <code>need</code> irukkura shortest subarray remove pannanum.</li><li>Subarray (i+1..j) mod = need ⇔ <code>pre[i] % p = (pre[j] - need) % p</code>.</li><li>Shortest venum, adhanala ovvoru remainder-oda <b>last index</b> store (<code>put</code>, putIfAbsent illa).</li><li><b>Dry run:</b> need 4. cur mods: 3,4,2,4. j=1: cur 4, target 0 → last[0] = -1 → len 2. j=2: cur 2, target 4 → last[4] = 1 → len 1. Best 1.</li><li>Best == n na full array remove aagum, adhu allowed illa → -1. Total overflow thavirkka mod-la sum pannunga.</li></ol>",
    code: `int minSubarray(int[] nums, int p) {
    int need = 0;
    for (int x : nums) need = (need + x) % p;
    if (need == 0) return 0;
    Map<Integer, Integer> last = new HashMap<>();
    last.put(0, -1);
    int cur = 0, n = nums.length, best = n;
    for (int j = 0; j < n; j++) {
        cur = (cur + nums[j]) % p;
        int target = (cur - need + p) % p;
        Integer i = last.get(target);
        if (i != null) best = Math.min(best, j - i);
        last.put(cur, j);                      // shortest-ku latest index
    }
    return best == n ? -1 : best;
}`,
    time: "O(n)", space: "O(min(n, p))",
  },
  {
    no: 20, title: "Maximum Subarray (prefix min view)", source: "LeetCode 53", difficulty: "Medium", pattern: "prefix sum - min prefix so far", scenario: "Max subarray sum = current prefix - smallest earlier prefix",
    companies: "Amazon, Microsoft, Google, Apple, LinkedIn",
    question: "<p>Integer array <code>nums</code>. Largest sum irukkura non-empty contiguous subarray-oda sum return pannanum.</p>",
    example: "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nWhy: [4,-1,2,1]",
    approach: "<ol><li>Subarray (i+1..j) sum = <code>pre[j] - pre[i]</code>. j fix pannina, idha maximise panna <code>pre[i]</code> minimum-a irukkanum (i &lt; j).</li><li>Stock buy-sell maadhiri: lowest price-la vaangi (min prefix) ippo vikkurom (current prefix).</li><li>Running <code>minPre</code> (0-la start, empty prefix) and <code>best</code>. Order: first best update, apram minPre update (illana empty subarray aagidum).</li><li><b>Dry run:</b> sums: -2,-1,-4,0,-1,1,2,-3,1. minPre at sum 2 (j=6) is -4 → 2 - (-4) = 6. Best 6.</li><li>Idhu Kadane-oda innoru view dhaan; interview-la rendu view-um sonna strong impression.</li></ol>",
    code: `int maxSubArray(int[] nums) {
    int sum = 0, minPre = 0, best = Integer.MIN_VALUE;
    for (int x : nums) {
        sum += x;
        best = Math.max(best, sum - minPre);   // ippo vikkurom
        minPre = Math.min(minPre, sum);        // lowest price update
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "All negative [-3,-1,-2] → -1 varum, correct. Subarray indices venum-na minPre eppo update aachu-nu index track pannunga.",
  },
  {
    no: 21, title: "Path Sum III", source: "LeetCode 437", difficulty: "Medium", pattern: "prefix sum + HashMap on tree path (backtracking)", scenario: "Tree root-to-node path-la prefix sum",
    companies: "Amazon, Facebook, Microsoft",
    question: "<p>Binary tree <code>root</code> and <code>targetSum</code>. Downward path (parent → child direction, root/leaf-la start/end aaganum-nu illa) sum == targetSum aagura paths count pannanum.</p>",
    example: "Input: root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8\nOutput: 3\nWhy: 5→3, 5→2→1, -3→11",
    approach: "<ol><li><b>Brute force:</b> ovvoru node-la irundhum DFS start panni sum check: O(n²) worst (skewed tree).</li><li><b>Idea:</b> root-la irundhu current node varaikkum path oru array maadhiri. Problem 12 template apply: <code>count += map[curSum - target]</code>.</li><li><b>Backtracking:</b> node-oda subtree mudinja apram, adhoda prefix-a map-la irundhu remove (<code>-1</code>). Illana vera branch-la wrong-a count aagum.</li><li>Sum long-la vechukkonga: values ±10⁹, overflow aagalaam.</li><li><b>Dry run (path 10→5→3):</b> sums 10, 15, 18. 18 - 8 = 10 map-la irukku → +1 (path 5→3).</li></ol>",
    code: `int pathSum(TreeNode root, int targetSum) {
    Map<Long, Integer> freq = new HashMap<>();
    freq.put(0L, 1);
    return dfs(root, 0L, targetSum, freq);
}
int dfs(TreeNode node, long sum, int target, Map<Long, Integer> freq) {
    if (node == null) return 0;
    sum += node.val;
    int count = freq.getOrDefault(sum - target, 0);
    freq.merge(sum, 1, Integer::sum);
    count += dfs(node.left, sum, target, freq) + dfs(node.right, sum, target, freq);
    freq.merge(sum, -1, Integer::sum);        // backtrack: indha branch mudinjudhu
    return count;
}`,
    time: "O(n)", space: "O(h) recursion + O(n) map",
  },
  {
    no: 22, title: "Find the Longest Substring Containing Vowels in Even Counts", source: "LeetCode 1371", difficulty: "Medium", pattern: "prefix XOR bitmask + first index", scenario: "Parity (even/odd) track panna prefix bitmask",
    companies: "Google",
    question: "<p>String <code>s</code>. Ovvoru vowel (a, e, i, o, u)-um even number of times varra longest substring length return pannanum.</p>",
    example: "Input: s = \"eleetminicoworoep\"\nOutput: 13\nWhy: \"leetminicowor\"",
    approach: "<ol><li>Ovvoru vowel-kum oru bit: even = 0, odd = 1. Vowel paathaa andha bit-a XOR (flip). 5 bits → 32 masks.</li><li>Rendu index-la same mask na, naduvula ovvoru vowel-um even times vandhirukku (flip-flop cancel aagidum). Light switch maadhiri: even times press pannaa same state.</li><li>Problem 16 maadhiri first index of each mask store; <code>first[0] = -1</code>.</li><li><b>Dry run (\"aba\"):</b> mask: a → 1, b → 1, a → 0. i=2: mask 0, first[0] = -1 → length 3.</li></ol>",
    code: `int findTheLongestSubstring(String s) {
    int[] first = new int[32];
    Arrays.fill(first, -2);                 // -2 = innum paakala
    first[0] = -1;
    String v = "aeiou";
    int mask = 0, best = 0;
    for (int i = 0; i < s.length(); i++) {
        int b = v.indexOf(s.charAt(i));
        if (b >= 0) mask ^= 1 << b;          // parity flip
        if (first[mask] != -2) best = Math.max(best, i - first[mask]);
        else first[mask] = i;
    }
    return best;
}`,
    time: "O(n)", space: "O(32) = O(1)",
    followUp: "Similar: LeetCode 1915 (Number of Wonderful Substrings) - count kekkum, mask + one-bit-difference masks check pannanum.",
  },
  {
    no: 23, title: "Random Pick with Weight", source: "LeetCode 528", difficulty: "Medium", pattern: "prefix sum + binary search", scenario: "Weighted random: prefix ranges-la binary search",
    companies: "Google, Facebook, Amazon, Uber",
    question: "<p>Positive weights array <code>w</code>. <code>pickIndex()</code> call pannumbodhu index i-a <code>w[i] / sum(w)</code> probability-la return pannanum.</p>",
    example: "Input: w = [1,3]\nOutput: pickIndex() 0-a 25% time, 1-a 75% time return pannanum",
    approach: "<ol><li>Prefix sum: [1,3] → [1,4]. Number line 1..4-a ranges-a pirikkalaam: index 0 = {1}, index 1 = {2,3,4}.</li><li>1..total la random number edunga, adhu entha range-la vizhudhu-nu kandupidi = first <code>pre[i] ≥ target</code> (lower bound, binary search).</li><li>Raffle ticket maadhiri: weight evlo-vo avlo tickets, random ticket edutha owner yaar?</li><li><b>Dry run:</b> pre = [1,4], target 3 → pre[0] = 1 &lt; 3, pre[1] = 4 ≥ 3 → index 1.</li></ol>",
    code: `static class Solution {
    int[] pre;
    Random rnd = new Random();
    Solution(int[] w) {
        pre = new int[w.length];
        pre[0] = w[0];
        for (int i = 1; i < w.length; i++) pre[i] = pre[i - 1] + w[i];
    }
    int pickIndex() {
        int target = rnd.nextInt(pre[pre.length - 1]) + 1;   // 1..total
        int lo = 0, hi = pre.length - 1;
        while (lo < hi) {                                    // first pre[i] >= target
            int mid = lo + (hi - lo) / 2;
            if (pre[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
    time: "Build O(n), pick O(log n)", space: "O(n)",
  },
  {
    no: 24, title: "XOR Queries of a Subarray", source: "LeetCode 1310", difficulty: "Medium", pattern: "prefix XOR", scenario: "Range XOR query O(1)-la",
    companies: "Amazon",
    question: "<p>Array <code>arr</code> and queries <code>[l, r]</code>. Ovvoru query-kum <code>arr[l] ^ arr[l+1] ^ ... ^ arr[r]</code> return pannanum.</p>",
    example: "Input: arr = [1,3,4,8], queries = [[0,1],[1,2],[0,3],[3,3]]\nOutput: [2,7,14,8]",
    approach: "<ol><li>XOR-um sum maadhiri dhaan, aana 'minus' badhila thirumba XOR: <code>a ^ a = 0</code> adhanala common part cancel aagum.</li><li><code>pre[i+1] = pre[i] ^ arr[i]</code>, query = <code>pre[r+1] ^ pre[l]</code>.</li><li><b>Dry run:</b> pre = [0,1,2,6,14]. [1,2] → pre[3] ^ pre[1] = 6 ^ 1 = 7. ✓</li></ol>",
    code: `int[] xorQueries(int[] arr, int[][] queries) {
    int n = arr.length;
    int[] pre = new int[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] ^ arr[i];
    int[] ans = new int[queries.length];
    for (int q = 0; q < queries.length; q++)
        ans[q] = pre[queries[q][1] + 1] ^ pre[queries[q][0]];   // common part cancel
    return ans;
}`,
    time: "O(n + q)", space: "O(n)",
  },
  {
    no: 25, title: "Count Subarrays with XOR K", source: "Classic (Striver A2Z: Count subarrays with given XOR)", difficulty: "Medium", pattern: "prefix XOR + HashMap (count)", scenario: "Sum badhila XOR == k subarrays count",
    companies: "Amazon, Flipkart, Microsoft",
    question: "<p>Integer array <code>arr</code> and <code>k</code>. XOR of elements == k aagura subarrays count pannanum.</p>",
    example: "Input: arr = [4,2,2,6,4], k = 6\nOutput: 4\nWhy: [4,2], [4,2,2,6,4], [2,2,6], [6]",
    approach: "<ol><li>Subarray XOR = <code>xr ^ pre[i]</code>. Idhu k aaganum na <code>pre[i] = xr ^ k</code> (XOR-a rendu side-um apply pannaa move aagum).</li><li>Problem 12 template, '-' badhila '^'. <code>map.put(0, 1)</code>.</li><li><b>Dry run:</b> xr: 4,6,4,2,6. xr=6 (i=1): need 0 → +1. xr=4 (i=2): need 2 → 0. xr=2 (i=3): need 4 → map[4] = 2 → +2. xr=6 (i=4): need 0 → +1. Total 4.</li></ol>",
    code: `int subarraysWithXorK(int[] arr, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    freq.put(0, 1);
    int xr = 0, count = 0;
    for (int x : arr) {
        xr ^= x;
        count += freq.getOrDefault(xr ^ k, 0);   // pre = xr ^ k venum
        freq.merge(xr, 1, Integer::sum);
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 26, title: "Count Triplets That Can Form Two Arrays of Equal XOR", source: "LeetCode 1442", difficulty: "Medium", pattern: "prefix XOR equal pairs + index sum", scenario: "a == b ⇔ total XOR 0, pairs-oda contribution",
    companies: "Amazon",
    question: "<p>Array <code>arr</code>. Triplets (i, j, k), i &lt; j ≤ k: <code>a = arr[i]^...^arr[j-1]</code>, <code>b = arr[j]^...^arr[k]</code>. a == b aagura triplets count pannanum.</p>",
    example: "Input: arr = [2,3,1,6,7]\nOutput: 4",
    approach: "<ol><li><b>Observation:</b> a == b ⇔ a ^ b = 0 ⇔ arr[i..k] XOR = 0 ⇔ <code>pre[i] == pre[k+1]</code>. Appo j, i+1 la irundhu k varaikkum edhuvaa irukkalaam: <b>k - i</b> choices.</li><li>Brute O(n²): ellaa (i, k) pair check, equal na <code>ans += k - i</code>.</li><li><b>O(n):</b> prefix index p = k+1 la, same value-oda munnadi indices i₁, i₂... ku contribution = Σ(p - 1 - i) = <code>cnt × (p-1) - sumIdx</code>. Rendu map: count and index sum.</li><li><b>Dry run:</b> pre = [0,2,1,0,6,1]. p=3 (value 0): earlier index 0 → 3-1-0 = 2. p=5 (value 1): earlier index 2 → 5-1-2 = 2. Total 4.</li></ol>",
    code: `int countTriplets(int[] arr) {
    Map<Integer, Integer> cnt = new HashMap<>(), idxSum = new HashMap<>();
    cnt.put(0, 1);
    idxSum.put(0, 0);                         // prefix index 0, value 0
    int xr = 0, ans = 0;
    for (int p = 1; p <= arr.length; p++) {
        xr ^= arr[p - 1];
        int c = cnt.getOrDefault(xr, 0), s = idxSum.getOrDefault(xr, 0);
        ans += c * (p - 1) - s;               // sum of (k - i) for all matching i
        cnt.merge(xr, 1, Integer::sum);
        idxSum.merge(xr, p, Integer::sum);
    }
    return ans;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 27, title: "Range Addition", source: "LeetCode 370", difficulty: "Medium", pattern: "difference array", scenario: "Range update O(1), final array oru prefix pass",
    companies: "Google",
    question: "<p>Length n array, ellaam 0. Updates <code>[start, end, inc]</code>: start..end ellaa index-kum inc add pannanum. Ellaa updates-kum apram final array return pannanum.</p>",
    example: "Input: length = 5, updates = [[1,3,2],[2,4,3],[0,2,-2]]\nOutput: [-2,0,3,5,3]",
    approach: "<ol><li><b>Brute force:</b> ovvoru update-kum range loop: O(n·q).</li><li><b>Difference array:</b> <code>diff[start] += inc</code>, <code>diff[end+1] -= inc</code>. Prefix sum edutha, start-la irundhu inc 'on' aagum, end+1 la 'off' aagum.</li><li>Street light switch maadhiri: start-la on, end+1 la off; prefix sum = ovvoru point-la evlo light eriyudhu.</li><li><b>Dry run:</b> diff (size 6) = [-2,2,3,2,-2,-3]... prefix: -2, 0, 3, 5, 3. ✓</li><li>Size n+1 vechaa end = n-1 ku bound check venaam.</li></ol>",
    code: `int[] getModifiedArray(int length, int[][] updates) {
    int[] diff = new int[length + 1];
    for (int[] u : updates) {
        diff[u[0]] += u[2];           // start-la on
        diff[u[1] + 1] -= u[2];       // end + 1 la off
    }
    int[] ans = new int[length];
    int run = 0;
    for (int i = 0; i < length; i++) {
        run += diff[i];
        ans[i] = run;
    }
    return ans;
}`,
    time: "O(n + q)", space: "O(n)",
  },
  {
    no: 28, title: "Corporate Flight Bookings", source: "LeetCode 1109", difficulty: "Medium", pattern: "difference array (1-indexed)", scenario: "Booking ranges, 1-based labels", mustDo: true,
    companies: "Amazon, Google",
    question: "<p>Flights 1..n. <code>bookings[i] = [first, last, seats]</code>: first-la irundhu last varaikkum ovvoru flight-kum seats reserve. Ovvoru flight-oda total seats array return pannanum.</p>",
    example: "Input: bookings = [[1,2,10],[2,3,20],[2,5,25]], n = 5\nOutput: [10,55,45,25,25]",
    approach: "<ol><li>Problem 27 same, but labels 1-based. 0-based-a maathunga: <code>diff[first-1] += seats</code>, <code>diff[last] -= seats</code>.</li><li><b>Dry run:</b> diff = [10, 45, -10, -20, 0, -25]. Prefix: 10, 55, 45, 25, 25. ✓</li><li>Brute force O(n·bookings) = 2×10⁴ × 2×10⁴ = 4×10⁸, TLE. Difference array O(n + bookings).</li></ol>",
    code: `int[] corpFlightBookings(int[][] bookings, int n) {
    int[] diff = new int[n + 1];
    for (int[] b : bookings) {
        diff[b[0] - 1] += b[2];       // 1-based -> 0-based start
        diff[b[1]] -= b[2];           // (last - 1) + 1
    }
    int[] ans = new int[n];
    int run = 0;
    for (int i = 0; i < n; i++) {
        run += diff[i];
        ans[i] = run;
    }
    return ans;
}`,
    time: "O(n + q)", space: "O(n)",
  },
  {
    no: 29, title: "Car Pooling", source: "LeetCode 1094", difficulty: "Medium", pattern: "difference array on timeline", scenario: "Overlap / capacity check at any point",
    companies: "Amazon, Google, Uber, Lyft",
    question: "<p>Car capacity <code>capacity</code>. <code>trips[i] = [numPassengers, from, to]</code> (east direction mattum, to-la drop). Ellaa trips-um capacity thaandaama mudikka mudiyuma? true/false. Locations 0..1000.</p>",
    example: "Input: trips = [[2,1,5],[3,3,7]], capacity = 4\nOutput: false\nWhy: location 3-4 la 2 + 3 = 5 > 4",
    approach: "<ol><li>Timeline-la ovvoru point-layum car-la evlo per irukkaanga-nu theriyanum. Difference array: <code>diff[from] += p</code>, <code>diff[to] -= p</code> (to-la iranguvaanga, adhanala to+1 illa, to).</li><li>Prefix sum edukkumbodhu edhaavadhu point-la capacity thaandina false.</li><li>Bus conductor maadhiri: stop-la erinavanga +, irangunavanga -.</li><li><b>Dry run:</b> diff[1]=+2, diff[3]=+3, diff[5]=-2, diff[7]=-3. Running: loc1: 2, loc3: 5 > 4 → false.</li></ol>",
    code: `boolean carPooling(int[][] trips, int capacity) {
    int[] diff = new int[1001];
    for (int[] t : trips) {
        diff[t[1]] += t[0];           // from-la eruraanga
        diff[t[2]] -= t[0];           // to-la iranguraanga
    }
    int run = 0;
    for (int d : diff) {
        run += d;
        if (run > capacity) return false;
    }
    return true;
}`,
    time: "O(n + R), R = 1001", space: "O(R)",
    followUp: "Range romba periya (10⁹) na? TreeMap-la only event points vechu sweep pannunga (Meeting Rooms II maadhiri), O(n log n).",
  },
  {
    no: 30, title: "Shifting Letters II", source: "LeetCode 2381", difficulty: "Medium", pattern: "difference array + modulo", scenario: "Range update on string, negative shift",
    companies: "Amazon, Google",
    question: "<p>String <code>s</code> and <code>shifts[i] = [start, end, dir]</code>: dir 1 na start..end letters forward shift ('z' → 'a'), dir 0 na backward ('a' → 'z'). Final string return pannanum.</p>",
    example: "Input: s = \"abc\", shifts = [[0,1,0],[1,2,1],[0,2,1]]\nOutput: \"ace\"",
    approach: "<ol><li>Difference array: dir 1 na +1, dir 0 na -1. <code>diff[start] += d</code>, <code>diff[end+1] -= d</code>.</li><li>Prefix sum = andha index-oda net shift. Negative aagalaam, adhanala <code>((c - 'a' + run) % 26 + 26) % 26</code>.</li><li><b>Dry run:</b> diff = [0, 2, 0, -2]... prefix: 0, 2, 2 → 'a'+0 = a, 'b'+2 = d? Wait: ops: [0,1,-1], [1,2,+1], [0,2,+1] → diff[0] = -1+1 = 0, diff[1] = +1, diff[2] = +1-1... let's compute shifts: index0: -1+1 = 0, index1: -1+1+1 = 1, index2: +1+1 = 2 → a, c, e. ✓</li></ol>",
    code: `String shiftingLetters(String s, int[][] shifts) {
    int n = s.length();
    int[] diff = new int[n + 1];
    for (int[] sh : shifts) {
        int d = sh[2] == 1 ? 1 : -1;
        diff[sh[0]] += d;
        diff[sh[1] + 1] -= d;
    }
    StringBuilder sb = new StringBuilder();
    int run = 0;
    for (int i = 0; i < n; i++) {
        run += diff[i];
        int c = ((s.charAt(i) - 'a' + run) % 26 + 26) % 26;   // negative shift normalise
        sb.append((char) ('a' + c));
    }
    return sb.toString();
}`,
    time: "O(n + q)", space: "O(n)",
  },
  {
    no: 31, title: "Grid Game", source: "LeetCode 2017", difficulty: "Medium", pattern: "prefix + suffix of two rows", scenario: "Split point-la rendu side sum compare (min-max)",
    companies: "Google, Amazon",
    question: "<p>2 × n grid. Robot 1 (0,0) la irundhu (1,n-1) ku right/down mattum pogum, pogura cells-a 0 aakkum. Apram Robot 2 same maadhiri pogi points collect pannum. Robot 1 Robot 2-oda points-a minimize pannanum, Robot 2 maximize. Robot 2-oda final points return pannanum.</p>",
    example: "Input: grid = [[2,5,4],[1,5,1]]\nOutput: 4",
    approach: "<ol><li>Robot 1 oru column i-la dhaan keela irangum. Appo meedham irukkuradhu: top row i+1..n-1 (suffix) and bottom row 0..i-1 (prefix).</li><li>Robot 2 rendula edhu periyadho adha edukkum: <code>max(topSuffix, bottomPrefix)</code>. Robot 1 idha minimise panra i choose pannum.</li><li>Running <code>top</code> (total of row 0 la irundhu kuraichu) and <code>bottom</code> (row 1 prefix).</li><li><b>Dry run:</b> top total 11. i=0: top 9, bottom 0 → 9. i=1: top 4, bottom 1 → 4. i=2: top 0, bottom 6 → 6. Min 4.</li><li>Values 10⁵ × 5×10⁴: long venum.</li></ol>",
    code: `long gridGame(int[][] grid) {
    long top = 0, bottom = 0, best = Long.MAX_VALUE;
    for (int x : grid[0]) top += x;
    for (int i = 0; i < grid[0].length; i++) {
        top -= grid[0][i];                         // top suffix after i
        best = Math.min(best, Math.max(top, bottom));
        bottom += grid[1][i];                      // bottom prefix before i+1
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },

  /* ======================= HARD ======================= */
  {
    no: 32, title: "Trapping Rain Water", source: "LeetCode 42", difficulty: "Hard", pattern: "prefix max + suffix max arrays", scenario: "Left max / right max precompute", mustDo: true,
    companies: "Amazon, Google, Microsoft, Goldman Sachs, Flipkart",
    question: "<p>Non-negative <code>height</code> array (bar width 1). Mazhai peidha apram evlo water thangum-nu return pannanum.</p>",
    example: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6",
    approach: "<ol><li>Index i-la water = <code>min(leftMax[i], rightMax[i]) - height[i]</code>. Left-layum right-layum ulla highest wall-la chinnadhu dhaan level decide pannum.</li><li><b>Brute force:</b> ovvoru i-kum left max, right max loop: O(n²).</li><li><b>Prefix/suffix:</b> <code>leftMax</code> left-to-right prefix max, <code>rightMax</code> right-to-left suffix max. Apram oru pass.</li><li><b>Dry run i=5 (height 0):</b> leftMax 2, rightMax 3 → min 2 - 0 = 2 units.</li><li>Follow-up O(1) space: two pointers (chinna side-a move pannunga).</li></ol>",
    code: `int trap(int[] height) {
    int n = height.length;
    if (n == 0) return 0;
    int[] leftMax = new int[n], rightMax = new int[n];
    leftMax[0] = height[0];
    for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    rightMax[n - 1] = height[n - 1];
    for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    int water = 0;
    for (int i = 0; i < n; i++) water += Math.min(leftMax[i], rightMax[i]) - height[i];
    return water;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) space: two pointers left/right, leftMax &lt; rightMax na left side water fix aagidum.",
  },
  {
    no: 33, title: "Number of Submatrices That Sum to Target", source: "LeetCode 1074", difficulty: "Hard", pattern: "row prefix + column pair + HashMap", scenario: "2D-la sum == target count (2D → 1D reduce)", mustDo: true,
    companies: "Google, Amazon, Facebook",
    question: "<p>Matrix <code>matrix</code> (negatives irukkalaam) and <code>target</code>. Sum == target aagura non-empty submatrices count pannanum. Size 100 × 100 varaikkum.</p>",
    example: "Input: matrix = [[0,1,0],[1,1,1],[0,1,0]], target = 0\nOutput: 4\nWhy: naalu corner-la irukkura single 0 cells",
    approach: "<ol><li><b>Brute force:</b> ellaa (r1,c1,r2,c2) rectangle × 2D prefix O(1) = O(m²n²) = 10⁸, borderline/TLE.</li><li><b>2D → 1D:</b> rendu columns c1 ≤ c2 fix pannunga. Ovvoru row-kum c1..c2 sum oru number aagum (row prefix vechu O(1)). Ippo vertical array of m numbers kidaikkum.</li><li>Andha 1D array-la 'subarray sum == target count' = Problem 12 (HashMap). Height-wise ellaa rectangles cover aagum.</li><li>Total O(n² · m). Rows kammiya irundha rows-a pair pannunga (min dimension² × max).</li><li><b>Dry run (c1=c2=0):</b> column = [0,1,0]. Sums 0,1,1. map {0:1}: sum 0 → +1 (row 0). sum 1 → need 1 → 0. sum 1 (row2) → need 1 → map[1]=1 → +1 (row 2 cell). So 2 from this column.</li></ol>",
    code: `int numSubmatrixSumTarget(int[][] matrix, int target) {
    int m = matrix.length, n = matrix[0].length;
    int[][] row = new int[m][n + 1];                 // ovvoru row-kum prefix
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) row[i][j + 1] = row[i][j] + matrix[i][j];
    int count = 0;
    for (int c1 = 0; c1 < n; c1++) {
        for (int c2 = c1; c2 < n; c2++) {
            Map<Integer, Integer> freq = new HashMap<>();
            freq.put(0, 1);
            int sum = 0;
            for (int i = 0; i < m; i++) {
                sum += row[i][c2 + 1] - row[i][c1];  // row i, columns c1..c2
                count += freq.getOrDefault(sum - target, 0);
                freq.merge(sum, 1, Integer::sum);
            }
        }
    }
    return count;
}`,
    time: "O(n² · m)", space: "O(m · n)",
  },
  {
    no: 34, title: "Shortest Subarray with Sum at Least K", source: "LeetCode 862", difficulty: "Hard", pattern: "prefix sum + monotonic deque", scenario: "Negatives + 'at least K' + shortest", mustDo: true,
    companies: "Google, Amazon, Goldman Sachs",
    question: "<p>Array <code>nums</code> (negatives irukkalaam) and <code>k</code>. Sum ≥ k aagura shortest non-empty subarray length; illana -1.</p>",
    example: "Input: nums = [2,-1,2], k = 3\nOutput: 3",
    approach: "<ol><li>Sliding window fail: negatives. HashMap fail: 'exactly k' illa, '≥ k'.</li><li><b>Need:</b> ovvoru j-kum <code>pre[j] - pre[i] ≥ k</code> aagura largest i.</li><li><b>Monotonic deque</b> (prefix indices, values increasing):<br>• Front: <code>pre[j] - pre[front] ≥ k</code> na answer update panni front-a pop. Adhukku apram vara j inum long dhaan, so front thirumba venaam.<br>• Back: <code>pre[back] ≥ pre[j]</code> na back-a pop: j later-um chinnadhum, adhanala back eppovume better illa.</li><li><b>Dry run [2,-1,2], k=3:</b> pre = [0,2,1,3]. j=0: dq [0]. j=1: 2-0 &lt; 3, dq [0,1]. j=2: pre 1 ≤ pre[1]=2 → pop 1, dq [0,2]. j=3: 3-0 ≥ 3 → len 3, pop 0; 3-1 &lt; 3. Answer 3.</li><li>Prefix long-la: values 10⁵ × 10⁵.</li></ol>",
    code: `int shortestSubarray(int[] nums, int k) {
    int n = nums.length;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    Deque<Integer> dq = new ArrayDeque<>();
    int best = n + 1;
    for (int j = 0; j <= n; j++) {
        while (!dq.isEmpty() && pre[j] - pre[dq.peekFirst()] >= k)
            best = Math.min(best, j - dq.pollFirst());        // front use aagiduchu
        while (!dq.isEmpty() && pre[dq.peekLast()] >= pre[j])
            dq.pollLast();                                    // periya prefix-a thookku
        dq.addLast(j);
    }
    return best == n + 1 ? -1 : best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Ellaam positive na simple sliding window (LeetCode 209) pothum.",
  },
  {
    no: 35, title: "Max Sum of Rectangle No Larger Than K", source: "LeetCode 363", difficulty: "Hard", pattern: "2D → 1D + prefix sum + TreeSet ceiling", scenario: "'≤ k' closest sum, sorted prefix set",
    companies: "Google",
    question: "<p>Matrix and <code>k</code>. Sum ≤ k aagura rectangles-la maximum sum return pannanum (kandippa oru rectangle irukkum).</p>",
    example: "Input: matrix = [[1,0,1],[0,-2,3]], k = 2\nOutput: 2\nWhy: [[0,1],[-2,3]] sum 2",
    approach: "<ol><li>Problem 33 maadhiri column pair fix panni rows-oda 1D array edunga.</li><li>1D-la: <code>pre[j] - pre[i] ≤ k</code> la max venum ⇔ <code>pre[i] ≥ pre[j] - k</code> la smallest pre[i]. Sorted set-la <code>ceiling(sum - k)</code>.</li><li>HashMap exact match-ku mattum; 'closest' venum na TreeSet (sorted).</li><li><b>Dry run (cols 1..2):</b> rows: 1, 1 → sums 1, 2. set {0}: sum 1, ceiling(-1) = 0 → 1. set {0,1}: sum 2, ceiling(0) = 0 → 2. Best 2.</li></ol>",
    code: `int maxSumSubmatrix(int[][] matrix, int k) {
    int m = matrix.length, n = matrix[0].length, best = Integer.MIN_VALUE;
    for (int c1 = 0; c1 < n; c1++) {
        int[] rowSum = new int[m];
        for (int c2 = c1; c2 < n; c2++) {
            for (int i = 0; i < m; i++) rowSum[i] += matrix[i][c2];
            TreeSet<Integer> set = new TreeSet<>();
            set.add(0);
            int sum = 0;
            for (int x : rowSum) {
                sum += x;
                Integer p = set.ceiling(sum - k);     // smallest pre >= sum - k
                if (p != null) best = Math.max(best, sum - p);
                set.add(sum);
            }
        }
    }
    return best;
}`,
    time: "O(n² · m log m)", space: "O(m)",
  },
  {
    no: 36, title: "Count of Range Sum", source: "LeetCode 327", difficulty: "Hard", pattern: "prefix sum + merge sort counting", scenario: "Sum lower..upper range-la irukkura subarrays count",
    companies: "Google",
    question: "<p>Array <code>nums</code> and <code>lower</code>, <code>upper</code>. Sum [lower, upper] range-la irukkura subarrays count pannanum. n 10⁵ varaikkum, O(n²) TLE.</p>",
    example: "Input: nums = [-2,5,-1], lower = -2, upper = 2\nOutput: 3\nWhy: [-2], [-1], [-2,5,-1]",
    approach: "<ol><li>Prefix (long) edunga. Count pairs i &lt; j with <code>lower ≤ pre[j] - pre[i] ≤ upper</code>.</li><li><b>Merge sort:</b> left half and right half rendum sorted. Ovvoru left i-kum, right half-la <code>pre[j] - pre[i]</code> range-la irukkura j-kal oru continuous window; rendu pointers (lo, hi) monotonic-a move aagum.</li><li>Count pannina apram normal merge. Count of inversions maadhiri dhaan idea.</li><li><b>Dry run:</b> pre = [0,-2,3,2]. Valid pairs: (0,1): -2 ✓, (0,3): 2 ✓, (2,3): -1 ✓ → 3.</li></ol>",
    code: `int countRangeSum(int[] nums, int lower, int upper) {
    int n = nums.length;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    return sortCount(pre, 0, n + 1, lower, upper);
}
int sortCount(long[] pre, int l, int r, int lower, int upper) {   // [l, r)
    if (r - l <= 1) return 0;
    int mid = (l + r) / 2;
    int count = sortCount(pre, l, mid, lower, upper) + sortCount(pre, mid, r, lower, upper);
    int lo = mid, hi = mid;
    for (int i = l; i < mid; i++) {
        while (lo < r && pre[lo] - pre[i] < lower) lo++;    // first valid j
        while (hi < r && pre[hi] - pre[i] <= upper) hi++;   // first invalid j
        count += hi - lo;
    }
    long[] tmp = new long[r - l];                           // normal merge
    int a = l, b = mid, t = 0;
    while (a < mid || b < r) tmp[t++] = (b >= r || (a < mid && pre[a] <= pre[b])) ? pre[a++] : pre[b++];
    System.arraycopy(tmp, 0, pre, l, r - l);
    return count;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Vera way: prefix values-a coordinate compress panni Fenwick tree (BIT) vechu count pannalaam.",
  },
]);
