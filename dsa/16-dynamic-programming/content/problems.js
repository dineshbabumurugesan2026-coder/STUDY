/* Dynamic Programming: problem cards (Easy -> Medium -> Hard). 1D, grid, knapsack, LIS, strings, stocks, palindromes, interval, tree, bitmask. */
DSAKit.problems([
  {
    no: 1, title: "Climbing Stairs", source: "LeetCode 70", difficulty: "Easy", pattern: "1D DP (Fibonacci)", scenario: "Ovvoru step-la 2 choice irukkum podhu ways count pannradhu", mustDo: true, companies: "Amazon, Adobe, Google",
    question: "<p><code>n</code> steps irukku. Ovvoru thadava 1 step illa 2 step mattum dhaan eraa mudiyum. Top-ku poga evlo distinct ways irukku nu return pannanum. <code>1 &lt;= n &lt;= 45</code>.</p>",
    example: "Input: n = 4\nOutput: 5\nWhy: 1111, 112, 121, 211, 22",
    approach: "<ol><li><b>Brute force:</b> <code>ways(n) = ways(n-1) + ways(n-2)</code> recursion. Same subproblem thirumba thirumba compute aagum, adhanala O(2^n).</li><li><b>State:</b> <code>dp[i]</code> = i-th step-ku vara evlo ways. Last move 1 step-a irundha i-1 la irundhu vandhom, 2 step-a irundha i-2 la irundhu. Adhanala <code>dp[i] = dp[i-1] + dp[i-2]</code>.</li><li><b>Space optimise:</b> rendu previous values mattum dhaan venum, so <code>prev2, prev1</code> rendu variable podhum.</li><li><b>Dry run n=4:</b> (prev2,prev1) = (1,1) → i=2: 2 → i=3: 3 → i=4: 5. Answer 5.</li></ol>",
    code: `int climbStairs(int n) {
    int prev2 = 1, prev1 = 1; // dp[0], dp[1]
    for (int i = 2; i <= n; i++) {
        int cur = prev1 + prev2; // last step 1-a illa 2-a
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "1, 2 illama oru steps[] array kudutha? <code>dp[i] = sum dp[i - s]</code> ellaa s-kum. Adhu Combination Sum IV (LeetCode 377) maadhiri aagum.",
  },
  {
    no: 2, title: "Min Cost Climbing Stairs", source: "LeetCode 746", difficulty: "Easy", pattern: "1D DP (min cost)", scenario: "Count illama minimum cost kekkum podhu", companies: "Amazon",
    question: "<p><code>cost[i]</code> = i-th step-la nikka pay pannanum. Index 0 illa 1 la start pannalaam. Ovvoru step-um 1 illa 2 jump. Top (index n) reach panna minimum cost return pannu.</p>",
    example: "Input: cost = [10,15,20]\nOutput: 15\nWhy: index 1 la start, 15 pay panni 2 jump, top.",
    approach: "<ol><li><code>dp[i]</code> = step i-ku (adhoda cost pay pannama) vara minimum cost. <code>dp[0] = dp[1] = 0</code>.</li><li><code>dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])</code>: enga irundhu vandhaalum andha step cost pay pannanum.</li><li>Rendu variable podhum.</li><li><b>Dry run:</b> [10,15,20]: dp2 = min(0+15, 0+10) = 10, dp3 = min(10+20, 0+15) = 15.</li></ol>",
    code: `int minCostClimbingStairs(int[] cost) {
    int n = cost.length;
    int a = 0, b = 0; // dp[i-2], dp[i-1]
    for (int i = 2; i <= n; i++) {
        int cur = Math.min(b + cost[i - 1], a + cost[i - 2]);
        a = b;
        b = cur;
    }
    return b;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 3, title: "Best Time to Buy and Sell Stock", source: "LeetCode 121", difficulty: "Easy", pattern: "1D DP (running min)", scenario: "Stocks family-oda base: one transaction", mustDo: true, companies: "Amazon, Microsoft, Goldman Sachs",
    question: "<p><code>prices[i]</code> = i-th day price. Oru dhadava buy, apram oru future day-la sell. Maximum profit return pannu; profit illana 0.</p>",
    example: "Input: prices = [7,1,5,3,6,4]\nOutput: 5\nWhy: day 1 (1) la buy, day 4 (6) la sell.",
    approach: "<ol><li><b>Brute force:</b> ella (i, j) pair-um check: O(n^2).</li><li><b>DP view:</b> i-th day sell pannina best profit = <code>prices[i] - (0..i-1 la minimum price)</code>. So running minimum-a maintain pannrom.</li><li><b>Dry run:</b> min 7 → 1; profit 5-1=4, 3-1=2, 6-1=5 (best), 4-1=3. Answer 5.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, best = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p); // ivlo naal-la cheap price
        best = Math.max(best, p - minPrice); // inniku vitta profit
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Unlimited transactions (LC 122), cooldown (LC 309), k transactions (LC 188): idhe page-la keezha irukku.",
  },
  {
    no: 4, title: "House Robber", source: "LeetCode 198", difficulty: "Medium", pattern: "1D DP (pick / not pick)", scenario: "Adjacent elements edukka koodadhu", mustDo: true, companies: "Amazon, Google, Cisco",
    question: "<p>Street-la veedu ovvonnum <code>nums[i]</code> panam vachirukku. Adjacent rendu veedu-la thiruda koodadhu (alarm). Maximum evlo thirudalaam?</p>",
    example: "Input: nums = [2,7,9,3,1]\nOutput: 12\nWhy: 2 + 9 + 1",
    approach: "<ol><li><b>Choice:</b> veedu i-a edu (apo i-1 skip, <code>dp[i-2] + nums[i]</code>) illa vidu (<code>dp[i-1]</code>).</li><li><code>dp[i] = max(dp[i-1], dp[i-2] + nums[i])</code>. Greedy (odd/even index sum) work aagadhu, e.g. [2,1,1,2] answer 4.</li><li><b>Dry run [2,7,9,3,1]:</b> 2 → 7 → max(7, 2+9)=11 → max(11, 7+3)=11 → max(11, 11+1)=12.</li></ol>",
    code: `int rob(int[] nums) {
    int prev2 = 0, prev1 = 0; // dp[i-2], dp[i-1]
    for (int x : nums) {
        int cur = Math.max(prev1, prev2 + x); // vidu vs edu
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Endha veedu edutheenga nu print pannanum na? Full dp[] vechu back-track pannu: dp[i] != dp[i-1] na i edutha veedu.",
  },
  {
    no: 5, title: "House Robber II", source: "LeetCode 213", difficulty: "Medium", pattern: "1D DP on circular array", scenario: "Circular array: first and last rendum adjacent", companies: "Amazon, Microsoft",
    question: "<p>House Robber dhaan, aana veedugal circle-la irukku: first and last veedu adjacent. Max loot return pannu.</p>",
    example: "Input: nums = [2,3,2]\nOutput: 3\nWhy: 2 and 2 rendum adjacent (circle), so 3 mattum.",
    approach: "<ol><li>First, last rendaiyum serthu edukka mudiyaadhu. Adhanala rendu case: <b>[0..n-2]</b> (last illama) and <b>[1..n-1]</b> (first illama).</li><li>Rendukkum normal House Robber pannu, max return.</li><li>Edge case: n == 1 na <code>nums[0]</code> (rendu range-um empty aagidum).</li><li><b>Dry run [2,3,2]:</b> [2,3] → 3, [3,2] → 3. Answer 3.</li></ol>",
    code: `int rob(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];
    return Math.max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
}
int robRange(int[] nums, int lo, int hi) {
    int prev2 = 0, prev1 = 0;
    for (int i = lo; i <= hi; i++) {
        int cur = Math.max(prev1, prev2 + nums[i]);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 6, title: "Decode Ways", source: "LeetCode 91", difficulty: "Medium", pattern: "1D DP (string, take 1 or 2 chars)", scenario: "String-a valid pieces-a split panna ways", mustDo: true, companies: "Facebook, Amazon, Microsoft",
    question: "<p>'A'=1 ... 'Z'=26 mapping. Digits string <code>s</code> kudutha, adha evlo ways-la decode pannalaam? '0' thaniya valid illa, \"06\" kooda valid illa.</p>",
    example: "Input: s = \"226\"\nOutput: 3\nWhy: 2 2 6 (BBF), 22 6 (VF), 2 26 (BZ)",
    approach: "<ol><li><code>dp[i]</code> = first i chars-a decode panna ways. <code>dp[0] = 1</code> (empty string-ku oru way).</li><li>Last oru digit '1'..'9' na <code>dp[i] += dp[i-1]</code>.</li><li>Last rendu digit 10..26 na <code>dp[i] += dp[i-2]</code>.</li><li>'0' vandha single option illa, adhanala \"30\" maadhiri string-ku 0 varum.</li><li><b>Dry run \"226\":</b> dp = [1, 1, 2, 3]. i=3: '6' valid → +2, \"26\" valid → +1 = 3.</li></ol>",
    code: `int numDecodings(String s) {
    int n = s.length();
    int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1; // dp[0], dp[1]
    for (int i = 2; i <= n; i++) {
        int cur = 0;
        if (s.charAt(i - 1) != '0') cur += prev1;          // oru digit
        int two = Integer.parseInt(s.substring(i - 2, i));
        if (two >= 10 && two <= 26) cur += prev2;           // rendu digit
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "'*' wildcard irundha (LeetCode 639)? Same DP, aana ovvoru case-kum evlo digits match aagum nu multiply pannanum, mod 1e9+7.",
  },
  {
    no: 7, title: "Maximum Product Subarray", source: "LeetCode 152", difficulty: "Medium", pattern: "1D DP (max and min track)", scenario: "Negative numbers sign flip pannum podhu", mustDo: true, companies: "Amazon, LinkedIn, Microsoft",
    question: "<p>Integer array <code>nums</code>-la contiguous subarray-oda maximum product return pannu. Negatives and zeros irukkalam.</p>",
    example: "Input: nums = [2,3,-2,4]\nOutput: 6\nWhy: [2,3]",
    approach: "<ol><li>Kadane maadhiri max mattum vechaa podhaadhu: negative x negative = periya positive.</li><li>Ovvoru index-la ending-here <b>max</b> and <b>min</b> rendaiyum track pannrom. x negative na max, min swap aagum.</li><li><code>max = max(x, x*max, x*min)</code>, <code>min = min(x, x*max, x*min)</code>. Zero vandha fresh start aagidum.</li><li><b>Dry run [2,3,-2,4]:</b> (max,min) = (2,2) → (6,3) → (-2,-12) → (4,-48). Best = 6.</li></ol>",
    code: `int maxProduct(int[] nums) {
    int curMax = nums[0], curMin = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        int x = nums[i];
        int a = x * curMax, b = x * curMin;
        curMax = Math.max(x, Math.max(a, b)); // negative x min-a max aakkum
        curMin = Math.min(x, Math.min(a, b));
        best = Math.max(best, curMax);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 8, title: "Word Break", source: "LeetCode 139", difficulty: "Medium", pattern: "1D DP on string prefixes", scenario: "String-a dictionary words-a split panna mudiyumaa", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p>String <code>s</code> and <code>wordDict</code> kudupaanga. <code>s</code>-a dictionary words sequence-a (same word repeat pannalaam) split panna mudiyumaa? true / false.</p>",
    example: "Input: s = \"leetcode\", wordDict = [\"leet\",\"code\"]\nOutput: true",
    approach: "<ol><li><b>Brute force:</b> ovvoru prefix-um word-aa nu paathu remaining-a recursion: exponential (\"aaaa...b\" case).</li><li><code>dp[i]</code> = first i chars split aagumaa. <code>dp[0] = true</code>.</li><li><code>dp[i] = true</code> if some j &lt; i, <code>dp[j]</code> true and <code>s[j..i)</code> dictionary-la irukku.</li><li>HashSet use pannu lookup-ku. Max word length vechu j range-a kammi pannalaam.</li><li><b>Dry run:</b> dp[4] = true (\"leet\"), dp[8]: j=4 true, \"code\" irukku → true.</li></ol>",
    code: `boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    dp[0] = true; // empty prefix
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && dict.contains(s.substring(j, i))) { dp[i] = true; break; }
        }
    }
    return dp[n];
}`,
    time: "O(n^3) (n^2 pairs x substring)", space: "O(n)",
    followUp: "Ella sentences-um list pannanum na (LeetCode 140 Word Break II): memo + backtracking, output size exponential aagalaam.",
  },
  {
    no: 9, title: "Unique Paths", source: "LeetCode 62", difficulty: "Medium", pattern: "2D grid DP (count)", scenario: "Grid-la right / down mattum move", mustDo: true, companies: "Google, Amazon, Bloomberg",
    question: "<p><code>m x n</code> grid. Robot top-left-la irukku, right illa down mattum move pannum. Bottom-right reach panna evlo unique paths?</p>",
    example: "Input: m = 3, n = 7\nOutput: 28",
    approach: "<ol><li>Cell (r,c)-ku mela irundhu illa left irundhu dhaan vara mudiyum: <code>dp[r][c] = dp[r-1][c] + dp[r][c-1]</code>.</li><li>First row, first column ellaam 1 (oru vazhi mattum).</li><li><b>1D optimise:</b> <code>dp[c] += dp[c-1]</code>: dp[c] already mela row value vechirukku, dp[c-1] current row left value.</li><li><b>Dry run 3x3:</b> row0 [1,1,1] → row1 [1,2,3] → row2 [1,3,6]. Answer 6.</li></ol>",
    code: `int uniquePaths(int m, int n) {
    int[] dp = new int[n];
    Arrays.fill(dp, 1); // first row
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[c] += dp[c - 1]; // mela + left
        }
    }
    return dp[n - 1];
}`,
    time: "O(m·n)", space: "O(n)",
    followUp: "Math way: C(m+n-2, m-1). Total moves m+n-2 la endha m-1 'down' nu choose pannrom. O(min(m,n)).",
  },
  {
    no: 10, title: "Unique Paths II", source: "LeetCode 63", difficulty: "Medium", pattern: "2D grid DP with obstacles", scenario: "Grid-la blocked cells irukkum podhu", companies: "Amazon, Google",
    question: "<p>Unique Paths dhaan, aana <code>grid[r][c] == 1</code> na obstacle, adhula poga mudiyaadhu. Paths count return pannu.</p>",
    example: "Input: grid = [[0,0,0],[0,1,0],[0,0,0]]\nOutput: 2",
    approach: "<ol><li>Same recurrence, aana obstacle cell-ku <code>dp = 0</code>.</li><li>Start cell obstacle-a irundha answer 0. First row-la oru obstacle vandha adhukku appuram ellaam 0: 1D version-la idhu automatic-a varum.</li><li><b>Dry run:</b> row0 [1,1,1] → row1 [1,0,1] → row2 [1,1,2]. Answer 2.</li></ol>",
    code: `int uniquePathsWithObstacles(int[][] grid) {
    int n = grid[0].length;
    int[] dp = new int[n];
    dp[0] = grid[0][0] == 1 ? 0 : 1;
    for (int[] row : grid) {
        for (int c = 0; c < n; c++) {
            if (row[c] == 1) dp[c] = 0;          // obstacle: vazhi illa
            else if (c > 0) dp[c] += dp[c - 1];  // mela + left
        }
    }
    return dp[n - 1];
}`,
    time: "O(m·n)", space: "O(n)",
  },
  {
    no: 11, title: "Minimum Path Sum", source: "LeetCode 64", difficulty: "Medium", pattern: "2D grid DP (min cost)", scenario: "Grid-la minimum cost path", mustDo: true, companies: "Amazon, Goldman Sachs",
    question: "<p><code>m x n</code> grid, non-negative numbers. Top-left to bottom-right, right/down mattum. Path-la ulla numbers sum minimum-a irukkanum. Adha return pannu.</p>",
    example: "Input: grid = [[1,3,1],[1,5,1],[4,2,1]]\nOutput: 7\nWhy: 1 → 3 → 1 → 1 → 1",
    approach: "<ol><li><code>dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1])</code>.</li><li>First row-ku left mattum, first column-ku mela mattum.</li><li>Greedy (ovvoru step-la chinna neighbour) fail aagum: future cost theriyaadhu.</li><li><b>Dry run:</b> row0 [1,4,5] → row1 [2,7,6] → row2 [6,8,7]. Answer 7.</li></ol>",
    code: `int minPathSum(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[] dp = new int[n];
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (r == 0 && c == 0) dp[c] = grid[0][0];
            else if (r == 0) dp[c] = dp[c - 1] + grid[r][c];          // left mattum
            else if (c == 0) dp[c] = dp[c] + grid[r][c];              // mela mattum
            else dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];
        }
    }
    return dp[n - 1];
}`,
    time: "O(m·n)", space: "O(n)",
  },
  {
    no: 12, title: "Triangle", source: "LeetCode 120", difficulty: "Medium", pattern: "2D DP bottom-up", scenario: "Variable size rows: keezha irundhu mela fill", companies: "Amazon, Apple",
    question: "<p>Triangle array kudupaanga. Top-la irundhu bottom-ku minimum path sum. Row i, index j la irundhu next row-la j illa j+1 ku mattum poga mudiyum.</p>",
    example: "Input: triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]\nOutput: 11\nWhy: 2 + 3 + 5 + 1",
    approach: "<ol><li>Top-down pannina bottom row-la n endings, min edukkanum. Bottom-up easy: last row-a dp-a vechu mela pogalaam.</li><li><code>dp[j] = tri[i][j] + min(dp[j], dp[j+1])</code>. Final <code>dp[0]</code> dhaan answer.</li><li><b>Dry run:</b> dp=[4,1,8,3] → [7,6,10] → [9,10] → [11].</li></ol>",
    code: `int minimumTotal(List<List<Integer>> triangle) {
    int n = triangle.size();
    int[] dp = new int[n + 1]; // keezha extra zero row
    for (int i = n - 1; i >= 0; i--) {
        List<Integer> row = triangle.get(i);
        for (int j = 0; j < row.size(); j++) {
            dp[j] = row.get(j) + Math.min(dp[j], dp[j + 1]);
        }
    }
    return dp[0];
}`,
    time: "O(n^2)", space: "O(n)",
  },
  {
    no: 13, title: "Maximal Square", source: "LeetCode 221", difficulty: "Medium", pattern: "2D DP (min of 3 neighbours)", scenario: "Matrix-la biggest square of 1s", mustDo: true, companies: "Google, Amazon, Apple",
    question: "<p>'0'/'1' char matrix. Ellaam '1' ulla biggest square-oda <b>area</b> return pannu.</p>",
    example: "Input: [[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]]\nOutput: 4",
    approach: "<ol><li><code>dp[r][c]</code> = (r,c)-a bottom-right corner-a vechu biggest square side.</li><li>Cell '1' na <code>dp = 1 + min(mela, left, diagonal mela-left)</code>. Moonu pakkamum evlo extend aagudho adhula chinnadhu dhaan limit.</li><li>Max side^2 dhaan answer.</li><li><b>Dry run:</b> row2 col3: mela=1, left=1, diag=1 → 2. Area 4.</li></ol>",
    code: `int maximalSquare(char[][] matrix) {
    int m = matrix.length, n = matrix[0].length, best = 0;
    int[][] dp = new int[m + 1][n + 1]; // 1-indexed, border zero
    for (int r = 1; r <= m; r++) {
        for (int c = 1; c <= n; c++) {
            if (matrix[r - 1][c - 1] == '1') {
                dp[r][c] = 1 + Math.min(dp[r - 1][c - 1], Math.min(dp[r - 1][c], dp[r][c - 1]));
                best = Math.max(best, dp[r][c]);
            }
        }
    }
    return best * best;
}`,
    time: "O(m·n)", space: "O(m·n) (1D-a O(n) aakkalaam)",
    followUp: "Rectangle venum na (LeetCode 85 Maximal Rectangle): ovvoru row-um histogram-a paathu largest rectangle in histogram stack use pannu.",
  },
  {
    no: 14, title: "Partition Equal Subset Sum", source: "LeetCode 416", difficulty: "Medium", pattern: "0/1 knapsack (boolean subset sum)", scenario: "Subset-oda sum oru target-a reach aagumaa", mustDo: true, companies: "Amazon, Facebook, Microsoft",
    question: "<p>Positive integers array. Adha rendu subsets-a, sum equal-a varra maadhiri split panna mudiyumaa?</p>",
    example: "Input: nums = [1,5,11,5]\nOutput: true\nWhy: [1,5,5] and [11]",
    approach: "<ol><li>Total odd na false. Illana target = total/2 sum ulla subset irukkaa nu paakkanum: <b>subset sum</b>.</li><li>Ovvoru number-kum edu / vidu: 0/1 knapsack. <code>dp[s]</code> = sum s reachable-aa.</li><li><b>Capacity backwards</b> loop pannanum, illana same number rendu thadava use aagidum.</li><li><b>Dry run target 11:</b> 1 → {0,1}, 5 → {0,1,5,6}, 11 → {.., 11} true.</li></ol>",
    code: `boolean canPartition(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    if (total % 2 == 1) return false;
    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    for (int x : nums) {
        for (int s = target; s >= x; s--) { // backwards: 0/1
            dp[s] = dp[s] || dp[s - x];
        }
    }
    return dp[target];
}`,
    time: "O(n · sum)", space: "O(sum)",
    followUp: "BitSet trick: <code>bits |= bits &lt;&lt; x</code>, 64x fast. K subsets venum na bitmask DP (card 30).",
  },
  {
    no: 15, title: "Target Sum", source: "LeetCode 494", difficulty: "Medium", pattern: "0/1 knapsack (count ways)", scenario: "+/- sign assign: subset sum count-a maathradhu", mustDo: true, companies: "Facebook, Amazon",
    question: "<p>Ovvoru <code>nums[i]</code>-kum '+' illa '-' podanum. Final expression <code>target</code>-a vara evlo ways?</p>",
    example: "Input: nums = [1,1,1,1,1], target = 3\nOutput: 5",
    approach: "<ol><li>Brute force: 2^n sign choices.</li><li><b>Math trick:</b> plus set P, minus set N. P - N = target, P + N = total → P = (total + target)/2. So sum P ulla subsets count pannanum.</li><li>(total + target) odd illa |target| &gt; total na 0.</li><li><code>dp[s] += dp[s - x]</code>, backwards loop. Zeros irundha automatic-a x2 aagum (s - 0 = s).</li><li><b>Dry run:</b> total 5, P = 4. Ainju 1-la naalu choose = 5.</li></ol>",
    code: `int findTargetSumWays(int[] nums, int target) {
    int total = 0;
    for (int x : nums) total += x;
    if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;
    int p = (total + target) / 2;
    int[] dp = new int[p + 1];
    dp[0] = 1;
    for (int x : nums) {
        for (int s = p; s >= x; s--) dp[s] += dp[s - x];
    }
    return dp[p];
}`,
    time: "O(n · sum)", space: "O(sum)",
  },
  {
    no: 16, title: "Last Stone Weight II", source: "LeetCode 1049", difficulty: "Medium", pattern: "0/1 knapsack (closest to half)", scenario: "Rendu groups difference minimum pannradhu", companies: "Google, Amazon",
    question: "<p>Stones weights. Rendu stones smash pannina difference mattum micham irukkum. Kadaisila micham varra minimum weight return pannu.</p>",
    example: "Input: stones = [2,7,4,1,8,1]\nOutput: 1",
    approach: "<ol><li>Smash process ultimately stones-a rendu groups-a pirichu <code>|A - B|</code> edukkiradhu dhaan.</li><li>Adhanala total/2 kulla reach aagura biggest subset sum S kandupidi; answer = total - 2S.</li><li>Partition Equal Subset Sum maadhiri boolean knapsack.</li><li><b>Dry run:</b> total 23, half 11. 11 reachable (2+8+1)? yes. 23 - 22 = 1.</li></ol>",
    code: `int lastStoneWeightII(int[] stones) {
    int total = 0;
    for (int x : stones) total += x;
    int half = total / 2;
    boolean[] dp = new boolean[half + 1];
    dp[0] = true;
    for (int x : stones)
        for (int s = half; s >= x; s--) dp[s] |= dp[s - x];
    for (int s = half; s >= 0; s--) if (dp[s]) return total - 2 * s;
    return total;
}`,
    time: "O(n · sum)", space: "O(sum)",
  },
  {
    no: 17, title: "Coin Change", source: "LeetCode 322", difficulty: "Medium", pattern: "Unbounded knapsack (min count)", scenario: "Same item unlimited times, minimum count", mustDo: true, companies: "Amazon, Google, Microsoft, Flipkart",
    question: "<p>Coin denominations and <code>amount</code>. Amount-a make panna minimum coins evlo? Mudiyaadhu na -1. Ovvoru coin-um unlimited.</p>",
    example: "Input: coins = [1,2,5], amount = 11\nOutput: 3\nWhy: 5 + 5 + 1",
    approach: "<ol><li><b>Greedy fail:</b> coins [1,3,4], amount 6: greedy 4+1+1 = 3 coins, correct 3+3 = 2.</li><li><code>dp[a]</code> = amount a-ku min coins. <code>dp[a] = min(dp[a - c] + 1)</code> ella coin c-kum.</li><li>Init <code>amount + 1</code> (infinity), <code>dp[0] = 0</code>. Kadaisila still infinity na -1.</li><li>Unbounded: capacity <b>forward</b> loop (same coin thirumba use aagalaam).</li><li><b>Dry run:</b> dp[5]=1, dp[10]=2, dp[11]=dp[10]+1=3.</li></ol>",
    code: `int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1); // infinity
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    time: "O(amount · coins)", space: "O(amount)",
    followUp: "Endha coins nu print pannanum na? <code>choice[a] = c</code> store panni amount-la irundhu back-track pannu. BFS approach-um explain pannalaam (shortest path in amounts).",
  },
  {
    no: 18, title: "Coin Change II", source: "LeetCode 518", difficulty: "Medium", pattern: "Unbounded knapsack (count combinations)", scenario: "Combinations vs permutations: loop order mukkiyam", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Coins and amount. Amount-a make panna evlo <b>combinations</b>? (Order mattering illa: 1+2 and 2+1 same.)</p>",
    example: "Input: amount = 5, coins = [1,2,5]\nOutput: 4\nWhy: 5, 2+2+1, 2+1+1+1, 1+1+1+1+1",
    approach: "<ol><li><code>dp[a]</code> = a-ku combinations. <code>dp[0] = 1</code>.</li><li><b>Outer loop coins, inner loop amount</b>: ovvoru coin-um fixed order-la add aagum, adhanala permutation repeat aagaadhu.</li><li>Loops swap pannina (amount outer) permutations count aagum: adhu Combination Sum IV (LC 377).</li><li><b>Dry run:</b> coin 1: all 1. coin 2: dp = [1,1,2,2,3,3]. coin 5: dp[5] = 3 + dp[0] = 4.</li></ol>",
    code: `int change(int amount, int[] coins) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;
    for (int c : coins) {                 // coin outer: combinations
        for (int a = c; a <= amount; a++) { // forward: unlimited use
            dp[a] += dp[a - c];
        }
    }
    return dp[amount];
}`,
    time: "O(amount · coins)", space: "O(amount)",
  },
  {
    no: 19, title: "Perfect Squares", source: "LeetCode 279", difficulty: "Medium", pattern: "Unbounded knapsack (items = squares)", scenario: "Items implicit-a irukkum podhu", companies: "Google, Amazon",
    question: "<p><code>n</code> kudutha, adha perfect squares (1, 4, 9, ...) sum-a ezhudha minimum evlo squares venum?</p>",
    example: "Input: n = 12\nOutput: 3\nWhy: 4 + 4 + 4",
    approach: "<ol><li>Coin Change dhaan, coins = ellaa j*j &lt;= n.</li><li><code>dp[i] = min(dp[i - j*j] + 1)</code>.</li><li><b>Dry run:</b> dp[4]=1, dp[8]=2, dp[12]=dp[8]+1=3 (dp[3]+1 = 4, dp[11]+1 = 4).</li></ol>",
    code: `int numSquares(int n) {
    int[] dp = new int[n + 1];
    Arrays.fill(dp, Integer.MAX_VALUE);
    dp[0] = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j * j <= i; j++) {
            dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
        }
    }
    return dp[n];
}`,
    time: "O(n·√n)", space: "O(n)",
    followUp: "Lagrange four-square theorem: answer eppovume &lt;= 4, O(√n) math solution irukku. BFS-um pannalaam.",
  },
  {
    no: 20, title: "Longest Increasing Subsequence", source: "LeetCode 300", difficulty: "Medium", pattern: "LIS (O(n^2) DP and O(n log n) patience)", scenario: "Subsequence-la order maintain pannradhu", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>Integer array-la strictly increasing subsequence-oda max length return pannu. Subsequence = order maintain panni sila elements delete pannalaam.</p>",
    example: "Input: nums = [10,9,2,5,3,7,101,18]\nOutput: 4\nWhy: [2,3,7,101]",
    approach: "<ol><li><b>O(n^2) DP:</b> <code>dp[i]</code> = i-la mudiyura LIS. <code>dp[i] = 1 + max dp[j]</code> where j &lt; i, nums[j] &lt; nums[i].</li><li><b>O(n log n):</b> <code>tails[k]</code> = length k+1 ulla increasing subsequence-oda smallest possible last element. Ovvoru x-kum binary search panni x &gt;= varra first position-la replace pannu; illana append.</li><li>tails sorted-a irukkum, adhanala binary search. Note: tails actual LIS illa, length mattum correct.</li><li><b>Dry run:</b> 10 → [10]; 9 → [9]; 2 → [2]; 5 → [2,5]; 3 → [2,3]; 7 → [2,3,7]; 101 → [2,3,7,101]; 18 → [2,3,7,18]. Size 4.</li></ol>",
    code: `int lengthOfLIS(int[] nums) {
    int[] tails = new int[nums.length];
    int size = 0;
    for (int x : nums) {
        int lo = 0, hi = size;
        while (lo < hi) {                 // x-ku >= first tail
            int mid = (lo + hi) / 2;
            if (tails[mid] < x) lo = mid + 1; else hi = mid;
        }
        tails[lo] = x;                    // replace or append
        if (lo == size) size++;
    }
    return size;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Actual LIS print pannanum na O(n^2) dp-la <code>parent[i]</code> store panni back-track pannu. Non-decreasing venum na binary search-la <code>&lt;=</code> use pannu.",
  },
  // PART3
]);
