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
  {
    no: 21, title: "Number of Longest Increasing Subsequence", source: "LeetCode 673", difficulty: "Medium", pattern: "LIS with count array", scenario: "Length kooda count-um track pannanum", companies: "Google, Facebook",
    question: "<p>Array-la longest strictly increasing subsequences <b>evlo irukku</b> nu return pannu.</p>",
    example: "Input: nums = [1,3,5,4,7]\nOutput: 2\nWhy: [1,3,4,7] and [1,3,5,7]",
    approach: "<ol><li>O(n^2) LIS-la rendu arrays: <code>len[i]</code> (i-la mudiyura LIS length), <code>cnt[i]</code> (adhu evlo ways).</li><li>j &lt; i, nums[j] &lt; nums[i]: <code>len[j]+1 &gt; len[i]</code> na len update, <code>cnt[i] = cnt[j]</code>. Equal na <code>cnt[i] += cnt[j]</code>.</li><li>Answer = max len ulla ellaa i-oda cnt sum.</li><li><b>Dry run:</b> len=[1,2,3,3,4], cnt=[1,1,1,1,2] (7 ku 5 and 4 rendu vazhi). Answer 2.</li></ol>",
    code: `int findNumberOfLIS(int[] nums) {
    int n = nums.length, maxLen = 0, ans = 0;
    int[] len = new int[n], cnt = new int[n];
    for (int i = 0; i < n; i++) {
        len[i] = 1; cnt[i] = 1;
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                if (len[j] + 1 > len[i]) { len[i] = len[j] + 1; cnt[i] = cnt[j]; }
                else if (len[j] + 1 == len[i]) cnt[i] += cnt[j];
            }
        }
        if (len[i] > maxLen) { maxLen = len[i]; ans = cnt[i]; }
        else if (len[i] == maxLen) ans += cnt[i];
    }
    return ans;
}`,
    time: "O(n^2)", space: "O(n)",
  },
  {
    no: 22, title: "Largest Divisible Subset", source: "LeetCode 368", difficulty: "Medium", pattern: "LIS variant + path reconstruction", scenario: "LIS condition maathi, actual subset print pannradhu", companies: "Amazon, Google",
    question: "<p>Distinct positive integers. Largest subset return pannu: adhula ovvoru pair (a, b)-kum <code>a % b == 0</code> illa <code>b % a == 0</code>.</p>",
    example: "Input: nums = [1,2,4,8,3]\nOutput: [1,2,4,8]",
    approach: "<ol><li>Sort pannina, chain a1 | a2 | a3 ... maadhiri irundha podhum (divisibility transitive).</li><li>LIS maadhiri: <code>dp[i] = 1 + max dp[j]</code> where <code>nums[i] % nums[j] == 0</code>. <code>parent[i] = j</code> store pannu.</li><li>Max dp index-la irundhu parent follow panni subset build pannu.</li><li><b>Dry run sorted [1,2,3,4,8]:</b> dp=[1,2,2,3,4]; 8 → 4 → 2 → 1.</li></ol>",
    code: `List<Integer> largestDivisibleSubset(int[] nums) {
    Arrays.sort(nums);
    int n = nums.length, best = 0;
    int[] dp = new int[n], parent = new int[n];
    for (int i = 0; i < n; i++) {
        dp[i] = 1; parent[i] = -1;
        for (int j = 0; j < i; j++) {
            if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; parent[i] = j; }
        }
        if (dp[i] > dp[best]) best = i;
    }
    List<Integer> res = new ArrayList<>();
    for (int i = best; i != -1; i = parent[i]) res.add(nums[i]); // back-track
    Collections.reverse(res);
    return res;
}`,
    time: "O(n^2)", space: "O(n)",
  },
  {
    no: 23, title: "Longest Common Subsequence", source: "LeetCode 1143", difficulty: "Medium", pattern: "Two-string DP (match / skip)", scenario: "Rendu strings compare pannra ellaa DP-kum base", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>Rendu strings <code>a</code>, <code>b</code>. Rendukkum common-a irukkura longest subsequence length return pannu.</p>",
    example: "Input: a = \"abcde\", b = \"ace\"\nOutput: 3\nWhy: \"ace\"",
    approach: "<ol><li><code>dp[i][j]</code> = a-oda first i chars, b-oda first j chars-ku LCS.</li><li>Last chars match aana <code>dp[i-1][j-1] + 1</code>. Illana <code>max(dp[i-1][j], dp[i][j-1])</code> (oru pakkam oru char skip).</li><li>Brute force 2^n subsequences; DP O(m·n).</li><li><b>Dry run:</b> 'e' == 'e' at (5,3): dp[4][2] + 1 = 2 + 1 = 3.</li></ol>",
    code: `int longestCommonSubsequence(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1] + 1; // match
            else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);                 // skip one
        }
    }
    return dp[m][n];
}`,
    time: "O(m·n)", space: "O(m·n) (rendu rows-a O(n) aakkalaam)",
    followUp: "LCS string print, Shortest Common Supersequence (m + n - LCS), min insertions/deletions to convert (m + n - 2·LCS): ellaam idhe table.",
  },
  {
    no: 24, title: "Edit Distance", source: "LeetCode 72", difficulty: "Medium", pattern: "Two-string DP (3 operations)", scenario: "Oru string-a innonnaa maathra min operations", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p><code>word1</code>-a <code>word2</code>-a maatha minimum operations: insert, delete, replace (ovvonnum cost 1).</p>",
    example: "Input: word1 = \"horse\", word2 = \"ros\"\nOutput: 3\nWhy: horse → rorse → rose → ros",
    approach: "<ol><li><code>dp[i][j]</code> = word1[0..i) to word2[0..j) min ops. Base: <code>dp[i][0] = i</code> (ellaam delete), <code>dp[0][j] = j</code> (ellaam insert).</li><li>Chars equal na <code>dp[i-1][j-1]</code> (free).</li><li>Illana <code>1 + min(replace dp[i-1][j-1], delete dp[i-1][j], insert dp[i][j-1])</code>.</li><li><b>Dry run:</b> table last cell dp[5][3] = 3.</li></ol>",
    code: `int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
        }
    }
    return dp[m][n];
}`,
    time: "O(m·n)", space: "O(m·n)",
    followUp: "One Edit Distance (LC 161): DP venaam, two pointers O(n). Spell-checker / diff tool real-life use.",
  },
  {
    no: 25, title: "Longest Palindromic Subsequence", source: "LeetCode 516", difficulty: "Medium", pattern: "Interval DP on string / LCS(s, reverse s)", scenario: "Palindrome subsequence (contiguous illa)", mustDo: true, companies: "Amazon, Uber",
    question: "<p>String <code>s</code>-la longest palindromic <b>subsequence</b> length return pannu.</p>",
    example: "Input: s = \"bbbab\"\nOutput: 4\nWhy: \"bbbb\"",
    approach: "<ol><li><b>Trick:</b> LPS(s) = LCS(s, reverse(s)).</li><li><b>Interval DP:</b> <code>dp[i][j]</code> = s[i..j] la LPS. s[i]==s[j] na <code>dp[i+1][j-1] + 2</code>, illana <code>max(dp[i+1][j], dp[i][j-1])</code>.</li><li>i keezha irundhu mela (n-1 → 0), j i-la irundhu right: chinna intervals first ready aagum.</li><li><b>Dry run \"bbbab\":</b> dp[0][4]: 'b'=='b' → dp[1][3] (\"bba\" = 2) + 2 = 4.</li></ol>",
    code: `int longestPalindromeSubseq(String s) {
    int n = s.length();
    int[][] dp = new int[n][n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (s.charAt(i) == s.charAt(j)) dp[i][j] = dp[i + 1][j - 1] + 2;
            else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
        }
    }
    return dp[0][n - 1];
}`,
    time: "O(n^2)", space: "O(n^2)",
    followUp: "Min insertions to make palindrome (LC 1312) = n - LPS.",
  },
  {
    no: 26, title: "Longest Palindromic Substring", source: "LeetCode 5", difficulty: "Medium", pattern: "Palindrome DP / expand around center", scenario: "Contiguous palindrome (substring)", mustDo: true, companies: "Amazon, Microsoft, Zoho",
    question: "<p>String <code>s</code>-la longest palindromic <b>substring</b> return pannu.</p>",
    example: "Input: s = \"babad\"\nOutput: \"bab\" (\"aba\" kooda ok)",
    approach: "<ol><li><b>DP:</b> <code>pal[i][j] = s[i]==s[j] &amp;&amp; (j - i &lt; 3 || pal[i+1][j-1])</code>. O(n^2) time and space.</li><li><b>Better space:</b> expand around center. 2n-1 centers (odd and even length). Ovvonnu-layum rendu pakkam match aagura varaikkum expand.</li><li><b>Dry run \"babad\":</b> center 1 ('a'): b-a-b expand → length 3. Center 2: a-b-a → 3. Best \"bab\".</li></ol>",
    code: `String longestPalindrome(String s) {
    int start = 0, best = 0;
    for (int c = 0; c < s.length(); c++) {
        int odd = expand(s, c, c), even = expand(s, c, c + 1);
        int len = Math.max(odd, even);
        if (len > best) { best = len; start = c - (len - 1) / 2; }
    }
    return s.substring(start, start + best);
}
int expand(String s, int l, int r) {
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
    return r - l - 1; // palindrome length
}`,
    time: "O(n^2)", space: "O(1)",
    followUp: "Palindromic Substrings count (LC 647): same expand, count++ ovvoru match-kum. O(n) venum na Manacher's algorithm.",
  },
  {
    no: 27, title: "Best Time to Buy and Sell Stock II", source: "LeetCode 122", difficulty: "Medium", pattern: "State machine DP (hold / free)", scenario: "Unlimited transactions", companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Evlo transactions venaalum pannalaam, aana oru time-la oru share mattum hold pannalaam. Max profit.</p>",
    example: "Input: prices = [7,1,5,3,6,4]\nOutput: 7\nWhy: (5-1) + (6-3)",
    approach: "<ol><li><b>States:</b> <code>hold</code> (share kaila irukku) and <code>free</code> (illa).</li><li><code>free = max(free, hold + p)</code> (sell), <code>hold = max(hold, free - p)</code> (buy).</li><li>Greedy equivalent: ellaa positive day-to-day difference-um add pannu. Aana state machine dhaan cooldown / fee / k variants-ku extend aagum.</li><li><b>Dry run:</b> end-la free = 4 + 3 = 7.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int hold = -prices[0], free = 0;
    for (int i = 1; i < prices.length; i++) {
        int p = prices[i];
        int newFree = Math.max(free, hold + p); // inniku sell
        int newHold = Math.max(hold, free - p); // inniku buy
        free = newFree; hold = newHold;
    }
    return free;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Transaction fee (LC 714): sell pannum podhu <code>hold + p - fee</code>.",
  },
  {
    no: 28, title: "Best Time to Buy and Sell Stock with Cooldown", source: "LeetCode 309", difficulty: "Medium", pattern: "State machine DP (3 states)", scenario: "Sell pannina next day buy panna mudiyaadhu", mustDo: true, companies: "Google, Amazon",
    question: "<p>Unlimited transactions, aana sell pannina adutha naal buy panna koodadhu (1 day cooldown). Max profit.</p>",
    example: "Input: prices = [1,2,3,0,2]\nOutput: 3\nWhy: buy, sell, cooldown, buy, sell",
    approach: "<ol><li>Moonu states: <code>hold</code>, <code>sold</code> (inniku dhaan sell pannom, naalaiku cooldown), <code>rest</code> (free, buy pannalaam).</li><li><code>hold' = max(hold, rest - p)</code>, <code>sold' = hold + p</code>, <code>rest' = max(rest, sold)</code>.</li><li>Answer = max(sold, rest).</li><li><b>Dry run:</b> p=3 day-la sold = 2, rest = 1. p=0 day-la hold = rest 1 - 0 = 1. Last p=2: sold = 1 + 2 = 3. Answer 3.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;
    for (int p : prices) {
        int prevSold = sold;
        sold = hold + p;                 // inniku sell
        hold = Math.max(hold, rest - p); // rest-la irundhu dhaan buy
        rest = Math.max(rest, prevSold); // cooldown mudinjidhu
    }
    return Math.max(sold, rest);
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 29, title: "House Robber III", source: "LeetCode 337", difficulty: "Medium", pattern: "Tree DP (pair return)", scenario: "Tree-la parent-child rendum edukka koodadhu", mustDo: true, companies: "Amazon, Google, Uber",
    question: "<p>Veedugal binary tree maadhiri. Direct parent-child rendaiyum thiruda koodadhu. Max loot.</p>",
    example: "Input: root = [3,2,3,null,3,null,1]\nOutput: 7\nWhy: 3 + 3 + 1",
    approach: "<ol><li>Ovvoru node-um rendu values return pannum: <code>[rob, skip]</code>.</li><li><code>rob = node.val + left.skip + right.skip</code> (children edukka mudiyaadhu).</li><li><code>skip = max(left) + max(right)</code> (children free choice).</li><li>Post-order DFS, memo HashMap venaam. O(n).</li><li><b>Dry run:</b> leaf 3 → [3,0], leaf 1 → [1,0]. Node 2 → [2,3]; node 3 (right) → [3,1]. Root → rob = 3+3+1 = 7, skip = 3+3 = 6. Answer 7.</li></ol>",
    code: `int rob(TreeNode root) {
    int[] r = dfs(root);
    return Math.max(r[0], r[1]);
}
int[] dfs(TreeNode node) { // {rob, skip}
    if (node == null) return new int[]{0, 0};
    int[] l = dfs(node.left), r = dfs(node.right);
    int rob = node.val + l[1] + r[1];
    int skip = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);
    return new int[]{rob, skip};
}`,
    time: "O(n)", space: "O(h) recursion",
    followUp: "Tree DP-oda innoru classic: Binary Tree Maximum Path Sum (LC 124), Diameter of Binary Tree: same 'child info return, global answer update' pattern.",
  },
  {
    no: 30, title: "Partition to K Equal Sum Subsets", source: "LeetCode 698", difficulty: "Medium", pattern: "Bitmask DP", scenario: "n chinnadhu (&lt;= 16): used elements set-a state-a vekkrom", companies: "LinkedIn, Amazon, Google",
    question: "<p>Array-a <code>k</code> non-empty subsets-a, ellaa sum-um equal-a varra maadhiri split panna mudiyumaa? <code>n &lt;= 16</code>.</p>",
    example: "Input: nums = [4,3,2,3,5,2,1], k = 4\nOutput: true\nWhy: (5), (1,4), (2,3), (2,3)",
    approach: "<ol><li>Total % k != 0 na false. target = total / k.</li><li><b>State:</b> mask = endha elements use aachu. <code>dp[mask]</code> = andha mask use pannina current bucket-la evlo sum irukku (target modulo), reachable illana -1.</li><li>Mask-la illaadha element i add pannalaam only if <code>dp[mask] + nums[i] &lt;= target</code>. New value = <code>(dp[mask] + nums[i]) % target</code>.</li><li>Full mask reachable na true. 2^n · n states-transitions.</li></ol>",
    code: `boolean canPartitionKSubsets(int[] nums, int k) {
    int total = 0, n = nums.length;
    for (int x : nums) total += x;
    if (total % k != 0) return false;
    int target = total / k;
    int[] dp = new int[1 << n];
    Arrays.fill(dp, -1);
    dp[0] = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        if (dp[mask] == -1) continue;
        for (int i = 0; i < n; i++) {
            int next = mask | (1 << i);
            if (next != mask && dp[next] == -1 && dp[mask] + nums[i] <= target) {
                dp[next] = (dp[mask] + nums[i]) % target; // bucket full aana 0-ku reset
            }
        }
    }
    return dp[(1 << n) - 1] == 0;
}`,
    time: "O(n · 2^n)", space: "O(2^n)",
    followUp: "Backtracking with sorting (descending) + pruning kooda interview-la accept aagum. Bitmask DP-oda innoru classic: Travelling Salesman (dp[mask][last]).",
  },
  {
    no: 31, title: "Russian Doll Envelopes", source: "LeetCode 354", difficulty: "Hard", pattern: "2D LIS (sort + O(n log n) LIS)", scenario: "Rendu dimensions-la increasing chain", companies: "Google, Amazon",
    question: "<p>Envelopes <code>[w, h]</code>. Width and height rendum strictly periyadha irundha dhaan oru envelope innonnukkulla pogum. Max evlo nest pannalaam?</p>",
    example: "Input: envelopes = [[5,4],[6,4],[6,7],[2,3]]\nOutput: 3\nWhy: [2,3] → [5,4] → [6,7]",
    approach: "<ol><li>Width ascending sort pannu. <b>Same width-ku height descending</b>: appo same width ulla rendu envelopes heights-la increasing-a vara mudiyaadhu (strict condition protect aagum).</li><li>Apram heights mela LIS (O(n log n) tails method). n = 1e5 varaikkum varum, O(n^2) TLE.</li><li><b>Dry run:</b> sorted [[2,3],[5,4],[6,7],[6,4]] → heights [3,4,7,4] → tails [3,4,7] → 4 replaces 4 → size 3.</li></ol>",
    code: `int maxEnvelopes(int[][] envelopes) {
    Arrays.sort(envelopes, (a, b) -> a[0] != b[0] ? a[0] - b[0] : b[1] - a[1]);
    int[] tails = new int[envelopes.length];
    int size = 0;
    for (int[] e : envelopes) {
        int h = e[1], lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (tails[mid] < h) lo = mid + 1; else hi = mid;
        }
        tails[lo] = h;
        if (lo == size) size++;
    }
    return size;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 32, title: "Distinct Subsequences", source: "LeetCode 115", difficulty: "Hard", pattern: "Two-string DP (count)", scenario: "Oru string innonnula subsequence-a evlo thadava varudhu", companies: "Google, Amazon",
    question: "<p>Strings <code>s</code>, <code>t</code>. <code>s</code>-oda evlo distinct subsequences <code>t</code>-ku equal?</p>",
    example: "Input: s = \"rabbbit\", t = \"rabbit\"\nOutput: 3\nWhy: moonu 'b'-la endha rendu nu choose: 3 ways",
    approach: "<ol><li><code>dp[i][j]</code> = s first i chars-la t first j chars evlo ways. <code>dp[i][0] = 1</code> (empty t).</li><li>s[i-1] == t[j-1] na <code>dp[i-1][j-1]</code> (match use) + <code>dp[i-1][j]</code> (skip). Illana skip mattum.</li><li>1D: j-a <b>right to left</b> loop pannu, appo dp[j-1] old row value-a irukkum.</li><li><b>Dry run:</b> 'b' x3 vs \"bb\": C(3,2) = 3.</li></ol>",
    code: `int numDistinct(String s, String t) {
    int n = t.length();
    long[] dp = new long[n + 1];
    dp[0] = 1;
    for (int i = 1; i <= s.length(); i++) {
        for (int j = Math.min(i, n); j >= 1; j--) { // right to left: old row values
            if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];
        }
    }
    return (int) dp[n];
}`,
    time: "O(m·n)", space: "O(n)",
  },
  {
    no: 33, title: "Wildcard Matching", source: "LeetCode 44", difficulty: "Hard", pattern: "Two-string DP (pattern matching)", scenario: "'?' and '*' wildcards", companies: "Google, Facebook, Microsoft",
    question: "<p>String <code>s</code>, pattern <code>p</code>. '?' = edhaavadhu oru char, '*' = edhaavadhu sequence (empty kooda). Full string match aagumaa?</p>",
    example: "Input: s = \"adceb\", p = \"*a*b\"\nOutput: true",
    approach: "<ol><li><code>dp[i][j]</code> = s first i, p first j match aagumaa. <code>dp[0][0] = true</code>; <code>dp[0][j]</code> true only if p first j ellaam '*'.</li><li>p[j-1] == '*': <code>dp[i][j-1]</code> (star empty) || <code>dp[i-1][j]</code> (star innum oru char saapdudhu).</li><li>p[j-1] == '?' illa same char: <code>dp[i-1][j-1]</code>.</li><li><b>Dry run:</b> \"*a*b\": first * empty, 'a' match, second * \"dce\" saapdum, 'b' match → true.</li></ol>",
    code: `boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length();
    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;
    for (int j = 1; j <= n; j++) dp[0][j] = dp[0][j - 1] && p.charAt(j - 1) == '*';
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            char pc = p.charAt(j - 1);
            if (pc == '*') dp[i][j] = dp[i][j - 1] || dp[i - 1][j];   // empty or one more char
            else if (pc == '?' || pc == s.charAt(i - 1)) dp[i][j] = dp[i - 1][j - 1];
        }
    }
    return dp[m][n];
}`,
    time: "O(m·n)", space: "O(m·n)",
    followUp: "Greedy two-pointer with last-star backtrack O(m·n) worst, aana practical-a fast, O(1) space.",
  },
  {
    no: 34, title: "Regular Expression Matching", source: "LeetCode 10", difficulty: "Hard", pattern: "Two-string DP ('*' previous char-oda bind)", scenario: "'.' and 'x*' regex", mustDo: true, companies: "Google, Facebook, Amazon",
    question: "<p>'.' = edhaavadhu oru char, '*' = <b>mundhaina char</b> zero or more times. Full string <code>s</code> pattern <code>p</code>-oda match aagumaa?</p>",
    example: "Input: s = \"aab\", p = \"c*a*b\"\nOutput: true\nWhy: c* = zero c, a* = \"aa\", b = b",
    approach: "<ol><li>Wildcard-la '*' thaniya; inga '*' always <code>x*</code> pair-a paakkanum.</li><li>p[j-1] == '*': <b>zero times</b> → <code>dp[i][j-2]</code>; <b>one more</b> → s[i-1] matches p[j-2] (same char or '.') and <code>dp[i-1][j]</code>.</li><li>Illana normal: match aana <code>dp[i-1][j-1]</code>.</li><li>Base: <code>dp[0][j] = p[j-1]=='*' &amp;&amp; dp[0][j-2]</code> (\"a*b*\" empty-a match aagum).</li><li><b>Dry run:</b> dp[0][2] (c*) true, dp[2][4] (\"aa\" vs c*a*) true, dp[3][5] 'b' match → true.</li></ol>",
    code: `boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length();
    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;
    for (int j = 2; j <= n; j++) dp[0][j] = p.charAt(j - 1) == '*' && dp[0][j - 2];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            char pc = p.charAt(j - 1), sc = s.charAt(i - 1);
            if (pc == '*') {
                char prev = p.charAt(j - 2);
                dp[i][j] = dp[i][j - 2]                                        // x* zero times
                        || ((prev == '.' || prev == sc) && dp[i - 1][j]);     // x* innum oru char
            } else if (pc == '.' || pc == sc) {
                dp[i][j] = dp[i - 1][j - 1];
            }
        }
    }
    return dp[m][n];
}`,
    time: "O(m·n)", space: "O(m·n)",
  },
  {
    no: 35, title: "Best Time to Buy and Sell Stock IV", source: "LeetCode 188", difficulty: "Hard", pattern: "State machine DP with k transactions", scenario: "At most k transactions (k = 2 na LC 123)", mustDo: true, companies: "Amazon, Google",
    question: "<p>At most <code>k</code> transactions (buy + sell = 1). Max profit return pannu.</p>",
    example: "Input: k = 2, prices = [3,2,6,5,0,3]\nOutput: 7\nWhy: (6-2) + (3-0)",
    approach: "<ol><li>States: <code>buy[t]</code> = t-th buy pannina apram max cash, <code>sell[t]</code> = t-th sell pannina apram max cash.</li><li>Ovvoru price-kum t = 1..k: <code>buy[t] = max(buy[t], sell[t-1] - p)</code>, <code>sell[t] = max(sell[t], buy[t] + p)</code>.</li><li>k &gt;= n/2 na unlimited (LC 122) maadhiri greedy: idhu memory/time save pannum.</li><li><b>Dry run:</b> buy1 = -2, sell1 = 4 (at 6), buy2 = 4 - 0 = 4 (at 0), sell2 = 4 + 3 = 7.</li></ol>",
    code: `int maxProfit(int k, int[] prices) {
    int n = prices.length;
    if (k >= n / 2) { // unlimited maadhiri
        int profit = 0;
        for (int i = 1; i < n; i++) profit += Math.max(0, prices[i] - prices[i - 1]);
        return profit;
    }
    int[] buy = new int[k + 1], sell = new int[k + 1];
    Arrays.fill(buy, Integer.MIN_VALUE / 2);
    for (int p : prices) {
        for (int t = 1; t <= k; t++) {
            buy[t] = Math.max(buy[t], sell[t - 1] - p);  // t-th buy
            sell[t] = Math.max(sell[t], buy[t] + p);     // t-th sell
        }
    }
    return sell[k];
}`,
    time: "O(n·k)", space: "O(k)",
    followUp: "k = 2 (LC 123) interview-la direct-a kekkalam: same code k = 2, illa 4 variables (buy1, sell1, buy2, sell2).",
  },
  {
    no: 36, title: "Matrix Chain Multiplication", source: "GFG: Matrix Chain Multiplication", difficulty: "Hard", pattern: "Interval / partition DP (MCM)", scenario: "Range-a split point k-la pirichu best split", mustDo: true, companies: "Amazon, Microsoft, Flipkart",
    question: "<p><code>arr</code> size n: matrix i-oda dimension <code>arr[i-1] x arr[i]</code>. Ellaa matrices-um multiply panna minimum scalar multiplications evlo? (Bracket order mattum choose pannalaam.)</p>",
    example: "Input: arr = [40,20,30,10,30]\nOutput: 26000\nWhy: (A(BC))D order",
    approach: "<ol><li><code>dp[i][j]</code> = matrices i..j multiply panna min cost.</li><li>Kadaisi multiplication enga split aagudhu nu k try pannu: <code>dp[i][k] + dp[k+1][j] + arr[i-1]·arr[k]·arr[j]</code>.</li><li>Length 2 intervals la irundhu periya intervals-ku fill (chinna range first ready aaganum).</li><li>States O(n^2) x split O(n) = O(n^3). Burst Balloons, Min Cost Cut Stick, Palindrome Partitioning ellaam idhe template.</li></ol>",
    code: `int matrixMultiplication(int[] arr) {
    int n = arr.length; // matrices 1..n-1
    int[][] dp = new int[n][n];
    for (int len = 2; len < n; len++) {
        for (int i = 1; i + len - 1 < n; i++) {
            int j = i + len - 1;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++) { // split point
                int cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j];
                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }
    return dp[1][n - 1];
}`,
    time: "O(n^3)", space: "O(n^2)",
    followUp: "Bracket string print pannanum na <code>split[i][j] = k</code> store panni recursion-la '(' ')' podu.",
  },
  {
    no: 37, title: "Burst Balloons", source: "LeetCode 312", difficulty: "Hard", pattern: "Interval DP (last element choose pannradhu)", scenario: "Burst order-a reverse-a yosi: kadaisi-a burst aagura balloon", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>Balloon i burst pannina <code>nums[left] · nums[i] · nums[right]</code> coins (left/right = innum alive-a irukkura neighbours, boundary-la 1). Max coins.</p>",
    example: "Input: nums = [3,1,5,8]\nOutput: 167\nWhy: 3·1·5 + 3·5·8 + 1·3·8 + 1·8·1 = 15+120+24+8",
    approach: "<ol><li>First burst-a choose pannina neighbours maaridum, subproblems independent illa.</li><li><b>Reverse thinking:</b> range (l, r) kulla (exclusive) <b>kadaisi-a</b> burst aagura balloon k-a choose pannu. Appo k burst aagum podhu neighbours fixed-a <code>a[l]</code>, <code>a[r]</code>.</li><li>Rendu pakkamum 1 pad pannu. <code>dp[l][r] = max(dp[l][k] + a[l]·a[k]·a[r] + dp[k][r])</code>.</li><li>Gap (r - l) chinnadhu la irundhu periyadhu fill. Answer <code>dp[0][n+1]</code>.</li></ol>",
    code: `int maxCoins(int[] nums) {
    int n = nums.length;
    int[] a = new int[n + 2];
    a[0] = a[n + 1] = 1; // boundary padding
    for (int i = 0; i < n; i++) a[i + 1] = nums[i];
    int[][] dp = new int[n + 2][n + 2];
    for (int gap = 2; gap <= n + 1; gap++) {
        for (int l = 0; l + gap <= n + 1; l++) {
            int r = l + gap;
            for (int k = l + 1; k < r; k++) { // k = kadaisi-a burst
                dp[l][r] = Math.max(dp[l][r], dp[l][k] + a[l] * a[k] * a[r] + dp[k][r]);
            }
        }
    }
    return dp[0][n + 1];
}`,
    time: "O(n^3)", space: "O(n^2)",
  },
  {
    no: 38, title: "Minimum Cost to Cut a Stick", source: "LeetCode 1547", difficulty: "Hard", pattern: "Interval DP over cut positions", scenario: "Cuts order choose pannradhu (MCM maadhiri)", companies: "Amazon, Google",
    question: "<p>Length <code>n</code> stick, <code>cuts[]</code> positions. Ovvoru cut-um cost = andha neram irukkura piece length. Cuts order choose panni min total cost.</p>",
    example: "Input: n = 7, cuts = [1,3,4,5]\nOutput: 16\nWhy: order [3,5,1,4]: 7 + 4 + 3 + 2",
    approach: "<ol><li>Cuts sort pannu, 0 and n rendu pakkamum add: <code>c = [0, ...cuts, n]</code>.</li><li><code>dp[i][j]</code> = c[i] to c[j] piece-kulla ulla cuts ellaam panna min cost.</li><li><b>First</b> cut k pannina cost = <code>c[j] - c[i]</code>, apram rendu independent pieces: <code>dp[i][k] + dp[k][j]</code>.</li><li>Burst Balloons maadhiri gap order-la fill. m = cuts count, O(m^3) (n periyadha irundhaalum paravaa illa).</li></ol>",
    code: `int minCost(int n, int[] cuts) {
    int m = cuts.length;
    int[] c = new int[m + 2];
    Arrays.sort(cuts);
    c[m + 1] = n;
    for (int i = 0; i < m; i++) c[i + 1] = cuts[i];
    int[][] dp = new int[m + 2][m + 2];
    for (int gap = 2; gap <= m + 1; gap++) {
        for (int i = 0; i + gap <= m + 1; i++) {
            int j = i + gap;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i + 1; k < j; k++) {
                dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k][j] + c[j] - c[i]);
            }
        }
    }
    return dp[0][m + 1];
}`,
    time: "O(m^3)", space: "O(m^2)",
  },
  {
    no: 39, title: "Palindrome Partitioning II", source: "LeetCode 132", difficulty: "Hard", pattern: "Partition DP + palindrome table", scenario: "String-a palindromes-a cut panna min cuts", mustDo: true, companies: "Google, Amazon",
    question: "<p>String <code>s</code>-a ovvoru piece-um palindrome-a irukkura maadhiri cut pannanum. Minimum cuts evlo?</p>",
    example: "Input: s = \"aab\"\nOutput: 1\nWhy: \"aa\" | \"b\"",
    approach: "<ol><li>MCM style O(n^3) work aagum, aana better: <b>front partition</b>. <code>cuts[i]</code> = s[0..i] ku min cuts.</li><li>s[j..i] palindrome na <code>cuts[i] = min(cuts[i], j == 0 ? 0 : cuts[j-1] + 1)</code>.</li><li><code>pal[j][i]</code> same loop-la fill: <code>s[j]==s[i] &amp;&amp; (i - j &lt; 2 || pal[j+1][i-1])</code>.</li><li><b>Dry run \"aab\":</b> cuts[0]=0, cuts[1]=0 (\"aa\"), cuts[2]: \"b\" pal → cuts[1]+1 = 1.</li></ol>",
    code: `int minCut(String s) {
    int n = s.length();
    boolean[][] pal = new boolean[n][n];
    int[] cuts = new int[n];
    for (int i = 0; i < n; i++) {
        cuts[i] = i; // worst: ovvoru char-um thani piece
        for (int j = 0; j <= i; j++) {
            if (s.charAt(j) == s.charAt(i) && (i - j < 2 || pal[j + 1][i - 1])) {
                pal[j][i] = true;
                cuts[i] = Math.min(cuts[i], j == 0 ? 0 : cuts[j - 1] + 1);
            }
        }
    }
    return cuts[n - 1];
}`,
    time: "O(n^2)", space: "O(n^2)",
    followUp: "Ellaa partitions-um list pannanum na (LC 131 Palindrome Partitioning): backtracking + same pal table.",
  },
  {
    no: 40, title: "Cherry Pickup II", source: "LeetCode 1463", difficulty: "Hard", pattern: "3D DP (two walkers same time)", scenario: "Rendu robots orey neram grid-la move", companies: "Google, Amazon",
    question: "<p><code>rows x cols</code> grid-la cherries. Robot 1 (0,0), robot 2 (0, cols-1) la start. Ovvoru step-um next row-ku, column -1/0/+1. Rendum same cell-la irundha cherries oru thadava mattum count. Max cherries.</p>",
    example: "Input: grid = [[3,1,1],[2,5,1],[1,5,5],[2,1,1]]\nOutput: 24",
    approach: "<ol><li>Rendu robots-um same row-la dhaan irukkum, so state = <code>(row, c1, c2)</code>.</li><li><code>dp[c1][c2]</code> = indha row-la irundhu keezha varaikkum max. Next row-la 3 x 3 = 9 combos try pannu.</li><li>Gain = <code>grid[r][c1] + (c1 != c2 ? grid[r][c2] : 0)</code>.</li><li>Bottom row la irundhu mela fill, rendu 2D layers mattum vechu space save. Answer <code>dp[0][cols-1]</code>.</li></ol>",
    code: `int cherryPickup(int[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    int[][] next = new int[cols][cols];
    for (int r = rows - 1; r >= 0; r--) {
        int[][] cur = new int[cols][cols];
        for (int c1 = 0; c1 < cols; c1++) {
            for (int c2 = 0; c2 < cols; c2++) {
                int gain = grid[r][c1] + (c1 != c2 ? grid[r][c2] : 0);
                int best = 0;
                if (r < rows - 1) {
                    for (int d1 = -1; d1 <= 1; d1++) {
                        for (int d2 = -1; d2 <= 1; d2++) {
                            int n1 = c1 + d1, n2 = c2 + d2;
                            if (n1 >= 0 && n1 < cols && n2 >= 0 && n2 < cols) best = Math.max(best, next[n1][n2]);
                        }
                    }
                }
                cur[c1][c2] = gain + best;
            }
        }
        next = cur; // keezha row ready
    }
    return next[0][cols - 1];
}`,
    time: "O(rows · cols^2 · 9)", space: "O(cols^2)",
    followUp: "Cherry Pickup I (LC 741): go and return = rendu persons orey neram (0,0) la irundhu start pannura maadhiri, state (step, r1, r2).",
  },
]);
