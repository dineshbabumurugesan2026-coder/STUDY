import java.util.*;

public class DynamicProgrammingTemplateTest {

    // ===== Template: recursion -> memo -> tabulation -> space optimisation (Climbing Stairs) =====
    static int climbRec(int n) {
        if (n <= 1) return 1;                       // base case: 0 or 1 step-ku 1 vazhi
        return climbRec(n - 1) + climbRec(n - 2);   // 1 step or 2 step choice
    }

    static int climbMemo(int n) {
        int[] memo = new int[n + 1];
        Arrays.fill(memo, -1);                      // -1 = innum calculate pannala
        return climbMemo(n, memo);
    }
    static int climbMemo(int n, int[] memo) {
        if (n <= 1) return 1;
        if (memo[n] != -1) return memo[n];          // already therinja answer
        return memo[n] = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
    }

    static int climbTab(int n) {
        if (n <= 1) return 1;
        int[] dp = new int[n + 1];
        dp[0] = 1; dp[1] = 1;                       // base cases first
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }

    static int climbSpace(int n) {
        int prev2 = 1, prev1 = 1;                   // dp[i-2], dp[i-1] mattum podhum
        for (int i = 2; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    // ===== 1D DP =====
    static int minCostClimbingStairs(int[] cost) {
        int n = cost.length, a = 0, b = 0;          // a = dp[i-2], b = dp[i-1]
        for (int i = 2; i <= n; i++) {
            int cur = Math.min(b + cost[i - 1], a + cost[i - 2]);
            a = b; b = cur;
        }
        return b;
    }

    static int rob(int[] nums) {
        int prev2 = 0, prev1 = 0;
        for (int x : nums) {
            int cur = Math.max(prev1, prev2 + x);   // skip pannu or edu
            prev2 = prev1; prev1 = cur;
        }
        return prev1;
    }

    static int robCircular(int[] nums) {
        int n = nums.length;
        if (n == 0) return 0;
        if (n == 1) return nums[0];
        return Math.max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
    }
    static int robRange(int[] nums, int lo, int hi) {
        int prev2 = 0, prev1 = 0;
        for (int i = lo; i <= hi; i++) {
            int cur = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1; prev1 = cur;
        }
        return prev1;
    }

    static int numDecodings(String s) {
        int n = s.length();
        if (n == 0) return 0;
        int[] dp = new int[n + 1];
        dp[0] = 1;                                  // empty prefix = 1 vazhi
        for (int i = 1; i <= n; i++) {
            if (s.charAt(i - 1) != '0') dp[i] += dp[i - 1];
            if (i >= 2) {
                int two = Integer.parseInt(s.substring(i - 2, i));
                if (two >= 10 && two <= 26) dp[i] += dp[i - 2];
            }
        }
        return dp[n];
    }

    static boolean wordBreak(String s, List<String> wordDict) {
        Set<String> dict = new HashSet<>(wordDict);
        int n = s.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++)
            for (int j = 0; j < i; j++)
                if (dp[j] && dict.contains(s.substring(j, i))) { dp[i] = true; break; }
        return dp[n];
    }

    // ===== 2D grid DP =====
    static int uniquePaths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);                         // first row ellaam 1
        for (int r = 1; r < m; r++)
            for (int c = 1; c < n; c++)
                dp[c] += dp[c - 1];                 // mela (old dp[c]) + left (dp[c-1])
        return dp[n - 1];
    }

    static int uniquePathsWithObstacles(int[][] grid) {
        int n = grid[0].length;
        int[] dp = new int[n];
        dp[0] = grid[0][0] == 1 ? 0 : 1;
        for (int[] row : grid)
            for (int c = 0; c < n; c++) {
                if (row[c] == 1) dp[c] = 0;         // obstacle: vazhi illa
                else if (c > 0) dp[c] += dp[c - 1];
            }
        return dp[n - 1];
    }

    static int minPathSum(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[][] dp = new int[m][n];
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) {
                if (r == 0 && c == 0) dp[r][c] = grid[0][0];
                else if (r == 0) dp[r][c] = dp[r][c - 1] + grid[r][c];
                else if (c == 0) dp[r][c] = dp[r - 1][c] + grid[r][c];
                else dp[r][c] = Math.min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c];
            }
        return dp[m - 1][n - 1];
    }

    static int minimumTotal(List<List<Integer>> triangle) {
        int n = triangle.size();
        int[] dp = new int[n + 1];                  // bottom-up: keezha irundhu mela
        for (int r = n - 1; r >= 0; r--)
            for (int c = 0; c <= r; c++)
                dp[c] = triangle.get(r).get(c) + Math.min(dp[c], dp[c + 1]);
        return dp[0];
    }

    static int maximalSquare(char[][] matrix) {
        int m = matrix.length, n = matrix[0].length, best = 0;
        int[][] dp = new int[m + 1][n + 1];
        for (int r = 1; r <= m; r++)
            for (int c = 1; c <= n; c++)
                if (matrix[r - 1][c - 1] == '1') {
                    dp[r][c] = 1 + Math.min(dp[r - 1][c - 1], Math.min(dp[r - 1][c], dp[r][c - 1]));
                    best = Math.max(best, dp[r][c]);
                }
        return best * best;
    }

    static int cherryPickup(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[][] dp = new int[n][n];                 // dp[c1][c2] = current row-la best
        for (int[] row : dp) Arrays.fill(row, -1);
        dp[0][n - 1] = grid[0][0] + (n > 1 ? grid[0][n - 1] : 0);
        for (int r = 1; r < m; r++) {
            int[][] nd = new int[n][n];
            for (int[] row : nd) Arrays.fill(row, -1);
            for (int c1 = 0; c1 < n; c1++)
                for (int c2 = 0; c2 < n; c2++) {
                    if (dp[c1][c2] < 0) continue;
                    for (int d1 = -1; d1 <= 1; d1++)
                        for (int d2 = -1; d2 <= 1; d2++) {
                            int a = c1 + d1, b = c2 + d2;
                            if (a < 0 || b < 0 || a >= n || b >= n) continue;
                            int gain = grid[r][a] + (a == b ? 0 : grid[r][b]);
                            nd[a][b] = Math.max(nd[a][b], dp[c1][c2] + gain);
                        }
                }
            dp = nd;
        }
        int best = 0;
        for (int[] row : dp) for (int v : row) best = Math.max(best, v);
        return best;
    }

    // ===== Knapsack =====
    static int knapsack01(int[] wt, int[] val, int W) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < wt.length; i++)
            for (int w = W; w >= wt[i]; w--)        // BACKWARDS: item oru thadava mattum
                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
        return dp[W];
    }

    static int knapsackUnbounded(int[] wt, int[] val, int W) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < wt.length; i++)
            for (int w = wt[i]; w <= W; w++)        // FORWARD: same item repeat aagalam
                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
        return dp[W];
    }

    static boolean canPartition(int[] nums) {
        int sum = 0;
        for (int x : nums) sum += x;
        if (sum % 2 != 0) return false;
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int x : nums)
            for (int s = target; s >= x; s--)
                dp[s] = dp[s] || dp[s - x];
        return dp[target];
    }

    static int findTargetSumWays(int[] nums, int target) {
        int sum = 0;
        for (int x : nums) sum += x;
        if (Math.abs(target) > sum || (sum + target) % 2 != 0) return 0;
        int p = (sum + target) / 2;                 // positive subset sum
        int[] dp = new int[p + 1];
        dp[0] = 1;
        for (int x : nums)
            for (int s = p; s >= x; s--) dp[s] += dp[s - x];
        return dp[p];
    }

    static int lastStoneWeightII(int[] stones) {
        int sum = 0;
        for (int x : stones) sum += x;
        boolean[] dp = new boolean[sum / 2 + 1];
        dp[0] = true;
        for (int x : stones)
            for (int s = sum / 2; s >= x; s--) dp[s] = dp[s] || dp[s - x];
        for (int s = sum / 2; s >= 0; s--) if (dp[s]) return sum - 2 * s;
        return sum;
    }

    static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);                // "infinity" (overflow safe)
        dp[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int c : coins)
                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }

    static int change(int amount, int[] coins) {
        int[] dp = new int[amount + 1];
        dp[0] = 1;
        for (int c : coins)                         // coin outer = combinations
            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];
        return dp[amount];
    }

    static int numSquares(int n) {
        int[] dp = new int[n + 1];
        Arrays.fill(dp, Integer.MAX_VALUE);
        dp[0] = 0;
        for (int i = 1; i <= n; i++)
            for (int j = 1; j * j <= i; j++)
                dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
        return dp[n];
    }

    // ===== LIS family =====
    static int lisQuadratic(int[] nums) {
        int n = nums.length, best = 0;
        int[] dp = new int[n];
        for (int i = 0; i < n; i++) {
            dp[i] = 1;
            for (int j = 0; j < i; j++)
                if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            best = Math.max(best, dp[i]);
        }
        return best;
    }

    static int lisFast(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int lo = 0, hi = size;                  // first tails[idx] >= x
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (tails[mid] < x) lo = mid + 1; else hi = mid;
            }
            tails[lo] = x;
            if (lo == size) size++;
        }
        return size;
    }

    static int findNumberOfLIS(int[] nums) {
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
    }

    static List<Integer> largestDivisibleSubset(int[] nums) {
        int n = nums.length;
        List<Integer> res = new ArrayList<>();
        if (n == 0) return res;
        Arrays.sort(nums);
        int[] dp = new int[n], parent = new int[n];
        int bestIdx = 0;
        for (int i = 0; i < n; i++) {
            dp[i] = 1; parent[i] = -1;
            for (int j = 0; j < i; j++)
                if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; parent[i] = j; }
            if (dp[i] > dp[bestIdx]) bestIdx = i;
        }
        for (int i = bestIdx; i != -1; i = parent[i]) res.add(nums[i]);
        Collections.reverse(res);
        return res;
    }

    static int maxEnvelopes(int[][] envelopes) {
        // width ascending, same width-ku height descending -> height-la LIS
        Arrays.sort(envelopes, (a, b) -> a[0] != b[0] ? a[0] - b[0] : b[1] - a[1]);
        int[] h = new int[envelopes.length];
        for (int i = 0; i < h.length; i++) h[i] = envelopes[i][1];
        return lisFast(h);
    }

    // ===== Strings (two sequences) =====
    static int lcs(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] dp = new int[n + 1][m + 1];         // dp[i][j] = a[0..i) , b[0..j) LCS
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = 1 + dp[i - 1][j - 1];
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        return dp[n][m];
    }

    static int editDistance(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] dp = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) dp[i][0] = i;  // ellaam delete
        for (int j = 0; j <= m; j++) dp[0][j] = j;  // ellaam insert
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1],             // replace
                                    Math.min(dp[i - 1][j], dp[i][j - 1]));  // delete, insert
        return dp[n][m];
    }

    static int longestPalindromeSubseq(String s) {
        return lcs(s, new StringBuilder(s).reverse().toString());
    }

    static int numDistinct(String s, String t) {
        int m = t.length();
        long[] dp = new long[m + 1];
        dp[0] = 1;
        for (int i = 1; i <= s.length(); i++)
            for (int j = m; j >= 1; j--)            // backwards: previous row value venum
                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];
        return (int) dp[m];
    }

    static boolean wildcardMatch(String s, String p) {
        int n = s.length(), m = p.length();
        boolean[][] dp = new boolean[n + 1][m + 1];
        dp[0][0] = true;
        for (int j = 1; j <= m; j++) dp[0][j] = p.charAt(j - 1) == '*' && dp[0][j - 1];
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++) {
                char pc = p.charAt(j - 1);
                if (pc == '*') dp[i][j] = dp[i][j - 1] || dp[i - 1][j];   // empty or one more char
                else if (pc == '?' || pc == s.charAt(i - 1)) dp[i][j] = dp[i - 1][j - 1];
            }
        return dp[n][m];
    }

    static boolean regexMatch(String s, String p) {
        int n = s.length(), m = p.length();
        boolean[][] dp = new boolean[n + 1][m + 1];
        dp[0][0] = true;
        for (int j = 2; j <= m; j++) dp[0][j] = p.charAt(j - 1) == '*' && dp[0][j - 2];
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++) {
                char pc = p.charAt(j - 1);
                if (pc == '*') {
                    char prev = p.charAt(j - 2);
                    dp[i][j] = dp[i][j - 2]                                // x* = zero times
                        || ((prev == '.' || prev == s.charAt(i - 1)) && dp[i - 1][j]);
                } else if (pc == '.' || pc == s.charAt(i - 1)) dp[i][j] = dp[i - 1][j - 1];
            }
        return dp[n][m];
    }

    // ===== Stocks (state machine) =====
    static int maxProfitII(int[] prices) {
        int hold = Integer.MIN_VALUE / 2, free = 0;
        for (int p : prices) {
            int newHold = Math.max(hold, free - p);
            free = Math.max(free, hold + p);
            hold = newHold;
        }
        return free;
    }

    static int maxProfitCooldown(int[] prices) {
        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;
        for (int p : prices) {
            int prevSold = sold;
            sold = hold + p;                        // inniki vithen
            hold = Math.max(hold, rest - p);        // rest-la irundhu dhaan vaanga mudiyum
            rest = Math.max(rest, prevSold);        // cooldown mudinjidhu
        }
        return Math.max(sold, rest);
    }

    static int maxProfitK(int k, int[] prices) {
        int[] buy = new int[k + 1], sell = new int[k + 1];
        Arrays.fill(buy, Integer.MIN_VALUE / 2);
        for (int p : prices)
            for (int t = 1; t <= k; t++) {
                buy[t] = Math.max(buy[t], sell[t - 1] - p);
                sell[t] = Math.max(sell[t], buy[t] + p);
            }
        return sell[k];
    }

    // ===== Interval / partition DP =====
    static int maxCoins(int[] nums) {
        int n = nums.length;
        int[] a = new int[n + 2];
        a[0] = a[n + 1] = 1;
        for (int i = 0; i < n; i++) a[i + 1] = nums[i];
        int[][] dp = new int[n + 2][n + 2];         // dp[l][r] = (l, r) open interval best
        for (int len = 2; len <= n + 1; len++)
            for (int l = 0; l + len <= n + 1; l++) {
                int r = l + len;
                for (int k = l + 1; k < r; k++)     // k = kadaisi-ya burst aagura balloon
                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + a[l] * a[k] * a[r] + dp[k][r]);
            }
        return dp[0][n + 1];
    }

    static int minCostCutStick(int n, int[] cuts) {
        int m = cuts.length;
        int[] c = new int[m + 2];
        Arrays.sort(cuts);
        for (int i = 0; i < m; i++) c[i + 1] = cuts[i];
        c[m + 1] = n;
        int[][] dp = new int[m + 2][m + 2];
        for (int len = 2; len <= m + 1; len++)
            for (int l = 0; l + len <= m + 1; l++) {
                int r = l + len;
                dp[l][r] = Integer.MAX_VALUE;
                for (int k = l + 1; k < r; k++)
                    dp[l][r] = Math.min(dp[l][r], dp[l][k] + dp[k][r] + c[r] - c[l]);
            }
        return dp[0][m + 1];
    }

    static int minCutPalindrome(String s) {
        int n = s.length();
        if (n == 0) return 0;
        boolean[][] pal = new boolean[n][n];
        int[] cut = new int[n];                     // cut[i] = s[0..i] ku min cuts
        for (int i = 0; i < n; i++) {
            cut[i] = i;
            for (int j = 0; j <= i; j++)
                if (s.charAt(j) == s.charAt(i) && (i - j < 2 || pal[j + 1][i - 1])) {
                    pal[j][i] = true;
                    cut[i] = j == 0 ? 0 : Math.min(cut[i], cut[j - 1] + 1);
                }
        }
        return cut[n - 1];
    }

    // ===== Tree DP / Bitmask DP =====
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
        TreeNode(int v, TreeNode l, TreeNode r) { val = v; left = l; right = r; }
    }

    static int robTree(TreeNode root) {
        int[] r = robTreeDfs(root);
        return Math.max(r[0], r[1]);
    }
    static int[] robTreeDfs(TreeNode node) {        // {skip, take}
        if (node == null) return new int[]{0, 0};
        int[] l = robTreeDfs(node.left), r = robTreeDfs(node.right);
        int take = node.val + l[0] + r[0];
        int skip = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);
        return new int[]{skip, take};
    }

    static boolean canPartitionKSubsets(int[] nums, int k) {
        int sum = 0, n = nums.length;
        for (int x : nums) sum += x;
        if (k <= 0 || sum % k != 0) return false;
        int target = sum / k;
        int[] dp = new int[1 << n];                 // dp[mask] = current bucket fill, -1 = reach aagala
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            if (dp[mask] == -1) continue;
            for (int i = 0; i < n; i++) {
                int next = mask | (1 << i);
                if (next == mask || dp[next] != -1) continue;
                if (dp[mask] + nums[i] <= target) dp[next] = (dp[mask] + nums[i]) % target;
            }
        }
        return dp[(1 << n) - 1] == 0;
    }

    // ===== checks =====
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template, all 4 stages agree
        for (int n = 0; n <= 10; n++) {
            int r = climbRec(n);
            check(climbMemo(n) == r && climbTab(n) == r && climbSpace(n) == r, "climb stairs n=" + n + " -> " + r);
        }
        check(climbSpace(5) == 8, "climb stairs n=5 -> 8");
        check(climbSpace(45) == 1836311903, "climb stairs n=45 fits in int");

        check(minCostClimbingStairs(new int[]{10, 15, 20}) == 15, "min cost stairs -> 15");
        check(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1}) == 6, "min cost stairs -> 6");
        check(rob(new int[]{2, 7, 9, 3, 1}) == 12, "house robber -> 12");
        check(rob(new int[]{}) == 0, "house robber empty -> 0");
        check(rob(new int[]{5}) == 5, "house robber single -> 5");
        check(robCircular(new int[]{2, 3, 2}) == 3, "house robber II -> 3");
        check(robCircular(new int[]{1, 2, 3, 1}) == 4, "house robber II -> 4");
        check(robCircular(new int[]{7}) == 7, "house robber II single -> 7");
        check(numDecodings("226") == 3, "decode ways 226 -> 3");
        check(numDecodings("06") == 0, "decode ways 06 -> 0");
        check(numDecodings("10") == 1, "decode ways 10 -> 1");
        check(wordBreak("leetcode", List.of("leet", "code")), "word break leetcode -> true");
        check(!wordBreak("catsandog", List.of("cats", "dog", "sand", "and", "cat")), "word break catsandog -> false");

        check(uniquePaths(3, 7) == 28, "unique paths 3x7 -> 28");
        check(uniquePaths(1, 1) == 1, "unique paths 1x1 -> 1");
        check(uniquePathsWithObstacles(new int[][]{{0, 0, 0}, {0, 1, 0}, {0, 0, 0}}) == 2, "unique paths II -> 2");
        check(uniquePathsWithObstacles(new int[][]{{1}}) == 0, "unique paths II start blocked -> 0");
        check(minPathSum(new int[][]{{1, 3, 1}, {1, 5, 1}, {4, 2, 1}}) == 7, "min path sum -> 7");
        check(minimumTotal(List.of(List.of(2), List.of(3, 4), List.of(6, 5, 7), List.of(4, 1, 8, 3))) == 11, "triangle -> 11");
        check(maximalSquare(new char[][]{"10100".toCharArray(), "10111".toCharArray(), "11111".toCharArray(), "10010".toCharArray()}) == 4, "maximal square -> 4");
        check(maximalSquare(new char[][]{{'0'}}) == 0, "maximal square all zero -> 0");
        check(cherryPickup(new int[][]{{3, 1, 1}, {2, 5, 1}, {1, 5, 5}, {2, 1, 1}}) == 24, "cherry pickup II -> 24");

        check(knapsack01(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7) == 9, "0/1 knapsack -> 9");
        check(knapsack01(new int[]{}, new int[]{}, 5) == 0, "0/1 knapsack no items -> 0");
        check(knapsackUnbounded(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7) == 9, "unbounded knapsack -> 9");
        check(knapsackUnbounded(new int[]{2}, new int[]{3}, 7) == 9, "unbounded knapsack repeat item -> 9");
        check(canPartition(new int[]{1, 5, 11, 5}), "partition equal subset -> true");
        check(!canPartition(new int[]{1, 2, 3, 5}), "partition equal subset -> false");
        check(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) == 5, "target sum -> 5");
        check(findTargetSumWays(new int[]{0, 0, 1}, 1) == 4, "target sum with zeros -> 4");
        check(findTargetSumWays(new int[]{1}, -2) == 0, "target sum impossible -> 0");
        check(lastStoneWeightII(new int[]{2, 7, 4, 1, 8, 1}) == 1, "last stone weight II -> 1");
        check(coinChange(new int[]{1, 2, 5}, 11) == 3, "coin change -> 3");
        check(coinChange(new int[]{2}, 3) == -1, "coin change impossible -> -1");
        check(coinChange(new int[]{1}, 0) == 0, "coin change amount 0 -> 0");
        check(coinChange(new int[]{1, 3, 4}, 6) == 2, "coin change greedy fails -> 2");
        check(change(5, new int[]{1, 2, 5}) == 4, "coin change II -> 4");
        check(change(0, new int[]{7}) == 1, "coin change II amount 0 -> 1");
        check(numSquares(12) == 3, "perfect squares 12 -> 3");
        check(numSquares(13) == 2, "perfect squares 13 -> 2");

        int[] lisIn = {10, 9, 2, 5, 3, 7, 101, 18};
        check(lisQuadratic(lisIn) == 4 && lisFast(lisIn) == 4, "LIS -> 4 (both versions)");
        check(lisFast(new int[]{7, 7, 7}) == 1, "LIS duplicates -> 1");
        check(lisFast(new int[]{}) == 0 && lisQuadratic(new int[]{}) == 0, "LIS empty -> 0");
        check(findNumberOfLIS(new int[]{1, 3, 5, 4, 7}) == 2, "number of LIS -> 2");
        check(findNumberOfLIS(new int[]{2, 2, 2}) == 3, "number of LIS duplicates -> 3");
        check(largestDivisibleSubset(new int[]{1, 2, 4, 8}).equals(List.of(1, 2, 4, 8)), "largest divisible subset -> [1,2,4,8]");
        check(largestDivisibleSubset(new int[]{1, 2, 3}).size() == 2, "largest divisible subset size -> 2");
        check(maxEnvelopes(new int[][]{{5, 4}, {6, 4}, {6, 7}, {2, 3}}) == 3, "russian doll -> 3");
        check(maxEnvelopes(new int[][]{{1, 1}, {1, 1}}) == 1, "russian doll same -> 1");

        check(lcs("abcde", "ace") == 3, "LCS -> 3");
        check(lcs("abc", "def") == 0, "LCS none -> 0");
        check(lcs("", "abc") == 0, "LCS empty -> 0");
        check(editDistance("horse", "ros") == 3, "edit distance -> 3");
        check(editDistance("intention", "execution") == 5, "edit distance -> 5");
        check(editDistance("", "abc") == 3, "edit distance empty -> 3");
        check(longestPalindromeSubseq("bbbab") == 4, "LPS -> 4");
        check(numDistinct("rabbbit", "rabbit") == 3, "distinct subsequences -> 3");
        check(numDistinct("babgbag", "bag") == 5, "distinct subsequences -> 5");
        check(!wildcardMatch("aa", "a") && wildcardMatch("aa", "*") && !wildcardMatch("cb", "?a"), "wildcard basic");
        check(wildcardMatch("adceb", "*a*b") && wildcardMatch("", "***"), "wildcard stars");
        check(!regexMatch("aa", "a") && regexMatch("aa", "a*") && regexMatch("ab", ".*"), "regex basic");
        check(regexMatch("aab", "c*a*b") && !regexMatch("mississippi", "mis*is*p*."), "regex tricky");

        check(maxProfitII(new int[]{7, 1, 5, 3, 6, 4}) == 7, "stock II -> 7");
        check(maxProfitII(new int[]{7, 6, 4, 3, 1}) == 0, "stock II falling -> 0");
        check(maxProfitCooldown(new int[]{1, 2, 3, 0, 2}) == 3, "stock cooldown -> 3");
        check(maxProfitCooldown(new int[]{1}) == 0, "stock cooldown single -> 0");
        check(maxProfitK(2, new int[]{3, 2, 6, 5, 0, 3}) == 7, "stock IV k=2 -> 7");
        check(maxProfitK(2, new int[]{2, 4, 1}) == 2, "stock IV k=2 -> 2");
        check(maxProfitK(0, new int[]{1, 5}) == 0, "stock IV k=0 -> 0");

        check(maxCoins(new int[]{3, 1, 5, 8}) == 167, "burst balloons -> 167");
        check(maxCoins(new int[]{1, 5}) == 10, "burst balloons -> 10");
        check(minCostCutStick(7, new int[]{1, 3, 4, 5}) == 16, "cut stick -> 16");
        check(minCostCutStick(9, new int[]{5, 6, 1, 4, 2}) == 22, "cut stick -> 22");
        check(minCutPalindrome("aab") == 1, "palindrome partition II -> 1");
        check(minCutPalindrome("a") == 0, "palindrome partition II single -> 0");
        check(minCutPalindrome("ab") == 1, "palindrome partition II -> 1");

        TreeNode t = new TreeNode(3, new TreeNode(2, null, new TreeNode(3)), new TreeNode(3, null, new TreeNode(1)));
        check(robTree(t) == 7, "house robber III -> 7");
        TreeNode t2 = new TreeNode(3, new TreeNode(4, new TreeNode(1), new TreeNode(3)), new TreeNode(5, null, new TreeNode(1)));
        check(robTree(t2) == 9, "house robber III -> 9");
        check(robTree(null) == 0, "house robber III empty -> 0");
        check(canPartitionKSubsets(new int[]{4, 3, 2, 3, 5, 2, 1}, 4), "k equal subsets -> true");
        check(!canPartitionKSubsets(new int[]{1, 2, 3, 4}, 3), "k equal subsets -> false");
    }
}
