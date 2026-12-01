/* Interview questions + GFG problem cards for Dynamic Programming (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>DP interview-la code ezhudhuradhu half dhaan. Interviewer paakuradhu: <b>state enna</b>, <b>transition enna</b>, <b>base case enna</b>, <b>yen greedy work aagadhu</b> nu neenga clear-a sollureengala nu. Ovvoru question-kum mudhal-la neengale answer sollunga (sathama!), apram open panni check pannunga. Kadaisila GFG classics irukku: rod cutting, egg dropping, MCM, optimal BST maadhiri, ellam Java solution-oda.</p>",
  questions: [
    {
      q: "Dynamic Programming na enna? Normal recursion-la irundhu enna difference?",
      a: "<p>DP = <b>recursion + memory</b>. Oru problem-a chinna subproblems-a odaikkalam, adhe subproblem thirumba thirumba varudhu na (overlapping subproblems), answer-a oru dhadava calculate panni table-la store pannrom.</p><p>Analogy: exam-ku munnadi formula sheet ezhudhi vechukureenga. Ovvoru question-kum formula-a thirumba derive panna maateenga, sheet-la paathu use pannuveenga. Plain recursion fib(40) ~10<sup>8</sup> calls; memo vechaa 40 states mattum.</p>",
      level: "Easy",
    },
    {
      q: "Oru problem DP problem nu eppadi identify pannuveenga?",
      a: "<p>Rendu property venum:</p><ol><li><b>Optimal substructure</b>: periya answer = chinna answers-oda combination (min/max/count/true-false).</li><li><b>Overlapping subproblems</b>: recursion tree-la adhe (i, j) state thirumba varudhu.</li></ol><p>Question-la clue words: \"minimum cost\", \"maximum profit\", \"number of ways\", \"is it possible\", \"longest/shortest subsequence\", choices at each step. Overlap illana (merge sort maadhiri) adhu divide and conquer, DP illa.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Memoization (top-down) vs Tabulation (bottom-up): edhu eppo better?",
      a: "<p><b>Memoization</b>: recursion ezhudhi, <code>memo[state]</code> check pannrom. Ezhudha easy, reachable states mattum compute aagum. Aana recursion stack O(depth), n = 10<sup>5</sup>-na StackOverflowError varalam.</p><p><b>Tabulation</b>: base case-la irundhu loop vechu fill pannrom. Stack illa, constant factor kammi, space optimisation (previous row mattum) easy.</p><p>Interview tip: mudhal-la recursion → memo sollunga (logic clear), apram \"tabulation-ku convert panni space O(n)-la irundhu O(1) aakalam\" nu sollunga.</p>",
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "DP problem-oda time complexity eppadi calculate pannuveenga?",
      a: "<p><b>Time = number of states × work per state.</b></p><ul><li>LCS: states n×m, ovvoru state O(1) → O(n·m).</li><li>LIS O(n²): states n, ovvoru state-um previous n elements paakudhu → O(n²).</li><li>Matrix chain: states n², ovvoru state-um n split points → O(n³).</li></ul><p>Space = states count (or space-optimise panna last row mattum).</p>",
      level: "Medium",
    },
    {
      q: "DP state-a eppadi decide pannuveenga?",
      a: "<p>Recursive function-ku <b>enna parameters maarudhu</b> nu paarunga; adhu dhaan state. Knapsack-la <code>(index, capacityLeft)</code>, LCS-la <code>(i, j)</code>, stock-la <code>(day, holding, transactionsLeft)</code>.</p><p>Rule: state-la irukura info vechu future decisions full-a edukka mudiyanum. Mudiyalana oru extra dimension add pannunga (example: painting fence-la \"last two same colour-a?\" info venum).</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Greedy vs DP: Coin Change-la greedy yen fail aagudhu?",
      a: "<p>Greedy ovvoru step-um local best edukkum, thirumbi paakadhu. Coins = [1, 3, 4], amount = 6: greedy 4 + 1 + 1 = 3 coins. Aana 3 + 3 = 2 coins dhaan best.</p><p>DP ellaa choice-um try pannum: <code>dp[6] = 1 + min(dp[5], dp[3], dp[2])</code> = 1 + dp[3] = 2. Indian coins (1,2,5,10) maadhiri \"canonical\" systems-la mattum greedy correct; general-a DP venum.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "0/1 knapsack 1D array-la capacity loop yen backward-a pogudhu?",
      a: "<p><code>dp[w] = max(dp[w], val[i] + dp[w - wt[i]])</code>. Forward-a pona, <code>dp[w - wt[i]]</code> already indha item-a use panni update aagirukkum, so same item rendu dhadava edukkapadum (adhu unbounded knapsack aagidum).</p><p>Backward-a pona <code>dp[w - wt[i]]</code> innum previous row value-a dhaan irukkum, so ovvoru item-um max oru dhadava.</p><pre class=\"kit-code\"><code>for (int i = 0; i &lt; n; i++)\n    for (int w = W; w &gt;= wt[i]; w--)   // backward = 0/1\n        dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);</code></pre><p>Unbounded (rod cutting, coin change) na forward loop.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Coin Change II (combinations) vs Combination Sum IV (permutations): loop order enna maarum?",
      a: "<p><b>Coins outer, amount inner</b> → combinations count (1+2 and 2+1 onnu dhaan). Yena ovvoru coin-um oru fixed order-la dhaan add aagudhu.</p><p><b>Amount outer, coins inner</b> → permutations count (1+2, 2+1 rendum separate).</p><pre class=\"kit-code\"><code>// combinations\nfor (int c : coins) for (int a = c; a &lt;= amt; a++) dp[a] += dp[a - c];\n// permutations\nfor (int a = 1; a &lt;= amt; a++) for (int c : coins) if (a &gt;= c) dp[a] += dp[a - c];</code></pre><p>Idhu romba common trick question, dry run panni kaatunga: amount 3, coins [1,2] → 2 vs 3.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "2D DP-a 1D-ku space optimise eppo panna mudiyum?",
      a: "<p><code>dp[i][*]</code> only <code>dp[i-1][*]</code>-a depend pannina, rendu rows (prev, cur) podhum → O(m). LCS, grid paths, knapsack ellam idhu maadhiri.</p><p>Diagonal <code>dp[i-1][j-1]</code> venum na (LCS, edit distance), single row use pannumbodhu overwrite aagaama oru <code>prevDiag</code> variable-la save pannanum. Aana <b>path/sequence reconstruct</b> pannanum na full table venum, optimise panna mudiyadhu.</p>",
      level: "Medium",
    },
    {
      q: "Memoization-la memo array-a 0 vechu initialise panna enna bug varum?",
      a: "<p>Answer 0-vum valid answer-a irundha (no ways, zero profit), \"compute aagala\" and \"answer 0\" rendum same-a theriyum, so adhe state-a thirumba thirumba compute pannum → exponential time back.</p><p>Fix: <code>Arrays.fill(memo, -1)</code> or <code>Integer[] memo</code> (null = not computed) or <code>long</code> with sentinel <code>Long.MIN_VALUE</code>.</p>",
      level: "Easy",
    },
    {
      q: "Output predict pannunga: climbing stairs-la n = 5 (1 or 2 steps) ethana ways?",
      a: "<p><code>dp[i] = dp[i-1] + dp[i-2]</code>, dp[0] = 1, dp[1] = 1.</p><p>dp[2] = 2, dp[3] = 3, dp[4] = 5, dp[5] = <b>8</b>. Idhu Fibonacci shifted by one. Base case dp[0] = 1 yen? \"Onnum pannaama ground-la nikkuradhu\" oru way. Idhu thappa 0 vechaa ellaa answer-um 0 aagidum.</p>",
      level: "Easy",
    },
    {
      q: "Count ways problems-la answer overflow aana enna pannuveenga?",
      a: "<p>Ways exponentially valarum (n = 90-laye Fibonacci long-a thaandum). GFG/LeetCode \"mod 10<sup>9</sup>+7\" kekkum. Ovvoru addition/multiplication-kum apram mod edunga, <code>long</code> use pannunga so <code>a * b</code> overflow aagaadhu.</p><pre class=\"kit-code\"><code>final int MOD = 1_000_000_007;\ndp[i] = (dp[i - 1] + dp[i - 2]) % MOD;\nlong prod = (long) a * b % MOD;</code></pre><p>Subtraction irundha <code>(x - y + MOD) % MOD</code>, illana negative varum.</p>",
      level: "Medium",
    },
    {
      q: "LIS O(n log n) eppadi work aagudhu? tails array-dhaan actual LIS-a?",
      a: "<p><code>tails[k]</code> = length k+1 increasing subsequence-oda smallest possible last element. Ovvoru x-kum <code>lower_bound(tails, x)</code> position-la replace or append. tails length = LIS length.</p><p><b>Trap:</b> tails array actual LIS illa! [3, 10, 2] → tails = [2, 10], aana [2, 10] subsequence illa. Actual sequence venum na parent index track pannanum.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Subsequence vs Substring DP-la enna difference varum?",
      a: "<p><b>Subsequence</b> (LCS): mismatch aana <code>dp[i][j] = max(dp[i-1][j], dp[i][j-1])</code>, skip panni continue pannalam. Answer <code>dp[n][m]</code>.</p><p><b>Substring</b> (Longest Common Substring): contiguous venum, so mismatch aana <code>dp[i][j] = 0</code> (reset). Answer = table-la max value, <code>dp[n][m]</code> illa. Idhu romba common bug.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Interval DP (Matrix Chain, Burst Balloons) table-a yen length order-la fill pannrom?",
      a: "<p><code>dp[i][j]</code> = <code>dp[i][k]</code> + <code>dp[k+1][j]</code> maadhiri chinna intervals-a depend pannudhu. Row by row (i = 0..n) fill pannina, <code>dp[k+1][j]</code> innum compute aagirukkaadhu.</p><p>So outer loop <b>length</b> = 2..n, apram i, j = i + len - 1, inner k. Alternative: i-a n-1-la irundhu 0 varaikkum reverse, j forward. Time O(n³).</p>",
      level: "Hard",
    },
    {
      q: "Edit distance follow-up: only insert and delete allowed na enna aagum?",
      a: "<p>Replace illana, answer = <code>(n - LCS) + (m - LCS)</code>. LCS-la irukura characters-a keep pannrom, meedhi s1-la delete, s2-la irukuradhu insert.</p><p>Example: \"heap\" → \"pea\": LCS = \"ea\" = 2, deletions = 4 - 2 = 2, insertions = 3 - 2 = 1, total 3. Idhu GFG-la \"Minimum number of deletions and insertions\" problem.</p>",
      level: "Medium",
    },
    {
      q: "House Robber circle-a irundha (House Robber II) enna pannuveenga?",
      a: "<p>First and last house adjacent. So rendu linear cases: <code>[0 .. n-2]</code> and <code>[1 .. n-1]</code>, max edunga. Edge case: n == 1 na direct nums[0] (illana rendu range-um empty aagidum).</p><p>General trick: circular DP-a \"first element edutha / edukala\" nu split panni linear DP-a mathunga.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Recursion → memo panna apram kooda TLE varudhu. Enna check pannuveenga?",
      a: "<ol><li>Memo-la actually store pannureengala? (<code>return memo[i] = ...</code> marandhudum)</li><li>State-la String / List maadhiri heavy objects key-a use pannureengala? HashMap&lt;String&gt; slow; int index-a mathunga.</li><li>States count over-a irukka? n×W = 10<sup>9</sup> na DP itself feasible illa, state redesign venum.</li><li>Per-state work O(n) irundha, prefix sum / binary search vechu O(1)/O(log n) aakalam.</li></ol>",
      level: "Medium",
    },
    {
      q: "Stock problems-a state machine DP-a eppadi explain pannuveenga?",
      a: "<p>Ovvoru naal-um rendu states: <b>hold</b> (stock kaila irukku) and <b>free</b> (illa).</p><pre class=\"kit-code\"><code>hold = Math.max(hold, free - price);   // vaanga\nfree = Math.max(free, hold + price);   // vikka</code></pre><p>Cooldown na \"sold\" moonavadhu state add pannunga, fee na sell-la fee kazhinga, k transactions na <code>hold[k], free[k]</code> arrays. Ellaa stock variant-um idhe machine-la extra state dhaan.</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Tree DP (House Robber III) eppadi think pannuveenga?",
      a: "<p>Post-order DFS, ovvoru node-um rendu values return pannum: <code>{robThis, skipThis}</code>.</p><ul><li>robThis = node.val + left.skip + right.skip</li><li>skipThis = max(left) + max(right)</li></ul><p>Ovvoru node oru dhadava → O(n) time, O(h) stack. HashMap&lt;TreeNode, Integer&gt; memo-vum work aagum, aana pair return clean and fast.</p>",
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "Bitmask DP eppo use pannanum? Limit enna?",
      a: "<p>n chinna-va irundhu (n ≤ 20), \"edha already use pannom\" nu set-a state-la vekkanum na. Mask-oda bit i = 1 na item i used. States 2<sup>n</sup> × n (TSP: O(2<sup>n</sup>·n²)).</p><p>n = 20 → 2<sup>20</sup> ≈ 10<sup>6</sup> OK; n = 30 na 10<sup>9</sup>, mudiyaadhu. Constraint-la n ≤ 16/20 paatha udane bitmask ninaivu varanum.</p>",
      level: "Hard",
    },
    {
      q: "Word Break-la DP yen venum, plain backtracking podhaadha?",
      a: "<p>s = \"aaaa...ab\", dict = [\"a\", \"aa\", \"aaa\"] maadhiri input-la backtracking exponential, yena adhe suffix-a thirumba thirumba try pannum.</p><p><code>dp[i]</code> = s[0..i) break aagumaa. <code>dp[i] = true</code> if some j &lt; i with <code>dp[j] && dict.contains(s.substring(j, i))</code>. O(n²·L). Ellaa sentences-um venum na (Word Break II) output-e exponential, adhanala memo + backtracking.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "DP answer correct-a nu edge cases enna test pannuveenga?",
      a: "<ul><li>Empty input (n = 0, \"\" string, amount = 0 → usually 1 way / 0 coins).</li><li>Single element.</li><li>Impossible case (coin change -1, Integer.MAX_VALUE + 1 overflow!).</li><li>All same values / duplicates.</li><li>Negative numbers (max subarray-la ellaam negative).</li><li>Large n → mod and long.</li></ul><p>Tip: <code>INF = Integer.MAX_VALUE</code> vechu <code>INF + 1</code> pannina negative aagum; <code>amount + 1</code> or <code>Integer.MAX_VALUE / 2</code> use pannunga.</p>",
      level: "Medium",
    },
    {
      q: "Interview-la DP problem-a 2 nimisham-la eppadi explain pannuveenga?",
      a: "<ol><li>\"Ovvoru step-la enna choices?\" (take / skip, which coin, where to split)</li><li>\"State = (i, j); f(i, j) meaning idhu\" nu oru line-la define pannunga.</li><li>Transition + base case sollunga.</li><li>\"Overlapping subproblems irukku, so memo\" → \"tabulation, then rolling array\".</li><li>Complexity = states × work, small example vechu 3-4 cells dry run.</li></ol><p>Idhu ellaa DP-kum oru common script; interviewer structure-a romba like pannuvaanga.</p>",
      level: "Easy", askedBy: "Google",
    },
  ],
  gfg: [
    {
      no: 1, title: "Count number of hops", source: "GFG: Count number of hops", difficulty: "Easy", pattern: "1D DP (stairs variant)", scenario: "1, 2 or 3 steps edukkalam",
      companies: "Amazon",
      question: "<p>Oru frog n steps distance poganum. Ovvoru jump-um 1, 2 or 3 steps. Ethana different ways-la (order matters) reach pannalam? Answer mod 10<sup>9</sup>+7.</p>",
      example: "Input: n = 4\nOutput: 7\nWhy: 1111, 112, 121, 211, 22, 13, 31",
      approach: "<ol><li>Last jump 1, 2 or 3 aa irukkum. So <code>ways(n) = ways(n-1) + ways(n-2) + ways(n-3)</code>.</li><li>Base: ways(0) = 1 (already reached), negative = 0.</li><li>Brute force recursion O(3<sup>n</sup>); last moonu values mattum vechu O(n) time, O(1) space.</li><li>Dry run n = 4: a,b,c = 1,1,2 (ways 0,1,2) → ways3 = 4 → ways4 = 1+2+4 = 7.</li></ol>",
      code: `long countWays(int n) {
    final long MOD = 1_000_000_007L;
    if (n == 0) return 1;
    long a = 1, b = 1, c = 2;          // ways(0), ways(1), ways(2)
    if (n == 1) return 1;
    if (n == 2) return 2;
    for (int i = 3; i <= n; i++) {
        long d = (a + b + c) % MOD;    // last jump 1, 2, 3
        a = b; b = c; c = d;
    }
    return c;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "k steps varaikkum allowed na? Sliding window sum vechu O(n) la pannalam.",
    },
    {
      no: 2, title: "Count ways to N'th Stair (Order does not matter)", source: "GFG: Count ways to N'th Stair(Order does not matter)", difficulty: "Easy", pattern: "combinations vs permutations", scenario: "Order matter aagaadha stairs",
      question: "<p>1 or 2 steps edukkalam, aana order matter illa ({1,2} and {2,1} onnu dhaan). n-th stair-ku ethana distinct ways?</p>",
      example: "Input: n = 4\nOutput: 3\nWhy: {1,1,1,1}, {1,1,2}, {2,2}",
      approach: "<ol><li>Order illana, oru way = ethana 2-steps eduthom nu mattum decide aagudhu: 0, 1, ..., n/2.</li><li>So answer = n/2 + 1. O(1).</li><li>DP view: coins [1,2] vechu Coin Change II (coins outer loop) pannina adhe answer varum; idhu loop order trick-a explain panna nalla example.</li></ol>",
      code: `int nthStair(int n) {
    // 2-steps count 0..n/2, meedhi ellam 1-steps
    return n / 2 + 1;
}
int nthStairDp(int n) {
    int[] dp = new int[n + 1];
    dp[0] = 1;
    for (int step = 1; step <= 2; step++)        // coins outer = combinations
        for (int s = step; s <= n; s++) dp[s] += dp[s - step];
    return dp[n];
}`,
      time: "O(1) (DP: O(n))", space: "O(1) (DP: O(n))",
    },
    {
      no: 3, title: "Ways To Tile A Floor", source: "GFG: Ways To Tile A Floor", difficulty: "Easy", pattern: "1D DP (Fibonacci)", scenario: "Tiling / placement counting",
      question: "<p>2 x n floor, 2 x 1 tiles vechu fill pannanum. Tile-a horizontal or vertical-a vekkalam. Ethana ways?</p>",
      example: "Input: n = 3\nOutput: 3\nWhy: VVV, VHH(top+bottom), HHV",
      approach: "<ol><li>Left-most column-la vertical tile vecha, meedhi 2 x (n-1) → ways(n-1).</li><li>Horizontal vecha, keezha kooda horizontal kandippa venum, 2 columns poidum → ways(n-2).</li><li><code>ways(n) = ways(n-1) + ways(n-2)</code>, ways(1) = 1, ways(2) = 2. Fibonacci maadhiri rendu variables podhum.</li></ol>",
      code: `long numberOfWays(int n) {
    final long MOD = 1_000_000_007L;
    if (n <= 2) return n;
    long prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        long cur = (prev1 + prev2) % MOD;   // vertical + horizontal pair
        prev2 = prev1; prev1 = cur;
    }
    return prev1;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Tile size 1 x m, floor n x m na? ways(n) = ways(n-1) + ways(n-m).",
    },
    {
      no: 4, title: "Friends Pairing Problem", source: "GFG: Friends Pairing Problem", difficulty: "Medium", pattern: "1D DP (choice: single / pair)", scenario: "Ovvoru element-kum 2 choices",
      companies: "Amazon, Microsoft",
      question: "<p>n friends. Ovvoruthar single-a irukkalam, or innoruthar-oda pair aagalam (oru pair mattum). Total ethana ways? Mod 10<sup>9</sup>+7.</p>",
      example: "Input: n = 3\nOutput: 4\nWhy: {1},{2},{3} | {1,2},{3} | {1,3},{2} | {2,3},{1}",
      approach: "<ol><li>n-th friend single-a irundha → f(n-1).</li><li>Pair aana, n-1 per-la yaaraiyaavadhu choose pannalam → (n-1) × f(n-2).</li><li><code>f(n) = f(n-1) + (n-1) * f(n-2)</code>, f(0)=1, f(1)=1, f(2)=2.</li><li>Dry run: f(3) = 2 + 2×1 = 4, f(4) = 4 + 3×2 = 10.</li></ol>",
      code: `long countFriendsPairings(int n) {
    final long MOD = 1_000_000_007L;
    long a = 1, b = 1;                      // f(0), f(1)
    for (int i = 2; i <= n; i++) {
        long c = (b + (long) (i - 1) * a) % MOD;   // single + pair with (i-1) choices
        a = b; b = c;
    }
    return b;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Actual pairings print pannanum na? Backtracking venum, output-e exponential.",
    },
    {
      no: 5, title: "Painting the Fence", source: "GFG: Painting the Fence", difficulty: "Medium", pattern: "1D DP with extra state", scenario: "Consecutive constraint state-la",
      companies: "Google",
      question: "<p>n posts, k colours. Moonu or adhukku mela consecutive posts same colour-a irukka koodadhu (rendu varaikkum OK). Ethana ways? Mod 10<sup>9</sup>+7.</p>",
      example: "Input: n = 3, k = 2\nOutput: 6\nWhy: 8 total, RRR and GGG remove → 6",
      approach: "<ol><li>State: <code>same</code> = last 2 posts same colour ways, <code>diff</code> = last 2 different ways.</li><li>New post previous-oda same: previous pair diff-a irundha mattum → <code>newSame = diff</code>.</li><li>New post different: (k-1) choices, any previous → <code>newDiff = (same + diff) × (k-1)</code>.</li><li>n=1: total k. n=2: same = k, diff = k(k-1). Dry run k=2: same=2, diff=2 → n=3: same=2, diff=4 → 6.</li></ol>",
      code: `long countWaysFence(int n, int k) {
    final long MOD = 1_000_000_007L;
    if (n == 0) return 0;
    if (n == 1) return k;
    long same = k, diff = (long) k * (k - 1) % MOD;   // first 2 posts
    for (int i = 3; i <= n; i++) {
        long newSame = diff;                          // 3 same aagaama irukka
        long newDiff = (same + diff) % MOD * (k - 1) % MOD;
        same = newSame; diff = newDiff;
    }
    return (same + diff) % MOD;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 6, title: "Rod Cutting", source: "GFG: Rod Cutting", difficulty: "Medium", pattern: "unbounded knapsack", scenario: "Same piece size pala dhadava",
      companies: "Amazon, Microsoft",
      question: "<p>Length n rod, <code>price[i]</code> = length i+1 piece-oda vilai. Rod-a cut panni (or cut pannaama) vithaa maximum evvalavu kidaikkum?</p>",
      example: "Input: price = [1, 5, 8, 9, 10, 17, 17, 20], n = 8\nOutput: 22\nWhy: 2 + 6 → 5 + 17",
      approach: "<ol><li>Brute force: first cut length 1..n try panni meedhi-ku recursion → O(2<sup>n</sup>).</li><li>Same length pala dhadava cut pannalam → unbounded knapsack.</li><li><code>dp[len] = max over cut (price[cut-1] + dp[len - cut])</code>, dp[0] = 0.</li><li>Dry run: dp[1]=1, dp[2]=5, dp[3]=8, dp[4]=10 (5+5) ... dp[8]=22.</li></ol>",
      code: `int cutRod(int[] price) {
    int n = price.length;
    int[] dp = new int[n + 1];
    for (int len = 1; len <= n; len++)
        for (int cut = 1; cut <= len; cut++)      // first piece length = cut
            dp[len] = Math.max(dp[len], price[cut - 1] + dp[len - cut]);
    return dp[n];
}`,
      time: "O(n²)", space: "O(n)",
      followUp: "Ovvoru cut-kum fixed cost c irundha? price[cut-1] + dp[len-cut] - c (full piece-ku cost illa).",
    },
    {
      no: 7, title: "Maximize The Cut Segments", source: "GFG: Maximize The Cut Segments", difficulty: "Medium", pattern: "unbounded knapsack (max count)", scenario: "Exact length fill pannanum, impossible case irukku",
      companies: "Amazon",
      question: "<p>Length n line-a x, y, z lengths mattum use panni cut pannanum (waste illama). Maximum ethana pieces? Mudiyalana 0.</p>",
      example: "Input: n = 5, x = 5, y = 3, z = 2\nOutput: 2\nWhy: 3 + 2",
      approach: "<ol><li><code>dp[i]</code> = length i-a exact-a cut panna max pieces, mudiyaadhu na -1.</li><li>dp[0] = 0. dp[i] = 1 + max(dp[i-x], dp[i-y], dp[i-z]) (avai -1 illana mattum).</li><li>Trap: -1 check pannaama 1 + (-1) = 0 eduthaa wrong answer varum.</li></ol>",
      code: `int maximizeCuts(int n, int x, int y, int z) {
    int[] dp = new int[n + 1];
    Arrays.fill(dp, -1);
    dp[0] = 0;
    int[] cuts = {x, y, z};
    for (int i = 1; i <= n; i++)
        for (int c : cuts)
            if (i >= c && dp[i - c] != -1)          // reachable state mattum
                dp[i] = Math.max(dp[i], dp[i - c] + 1);
    return Math.max(dp[n], 0);
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 8, title: "Knapsack with Duplicate Items", source: "GFG: Knapsack with Duplicate Items", difficulty: "Medium", pattern: "unbounded knapsack", scenario: "Item-a unlimited times edukkalam",
      question: "<p>N items, <code>val[]</code>, <code>wt[]</code>, capacity W. Ovvoru item-um evvalavu dhadava venaalum edukkalam. Max value?</p>",
      example: "Input: W = 8, val = [10, 40, 50, 70], wt = [1, 3, 4, 5]\nOutput: 110\nWhy: wt 3 + 5 → 40 + 70",
      approach: "<ol><li>0/1 knapsack maadhiri dhaan, aana capacity loop <b>forward</b> → same item thirumba use aagalam.</li><li><code>dp[w] = max(dp[w], val[i] + dp[w - wt[i]])</code>.</li><li>Interview-la \"0/1-la backward, unbounded-la forward\" nu contrast panni sollunga.</li></ol>",
      code: `int knapSackUnbounded(int W, int[] val, int[] wt) {
    int[] dp = new int[W + 1];
    for (int i = 0; i < val.length; i++)
        for (int w = wt[i]; w <= W; w++)            // forward = unlimited copies
            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
      time: "O(N·W)", space: "O(W)",
    },
    {
      no: 9, title: "Gold Mine Problem", source: "GFG: Gold Mine Problem", difficulty: "Medium", pattern: "2D grid DP", scenario: "Column by column moves, 3 directions",
      companies: "Flipkart, Amazon",
      question: "<p>n x m grid, ovvoru cell-la gold. First column-la endha row-laiyum start pannalam. Ovvoru move: right, right-up, right-down. Max gold collect pannunga.</p>",
      example: "Input: [[1,3,3],[2,1,4],[0,6,4]]\nOutput: 12\nWhy: (1,0)=2 → (2,1)=6 → (2,2)=4",
      approach: "<ol><li><code>dp[r][c]</code> = (r, c)-la irundhu right side-la collect panna max gold.</li><li>Last column-la irundhu left-ku fill: <code>dp[r][c] = g[r][c] + max(dp[r-1][c+1], dp[r][c+1], dp[r+1][c+1])</code> (boundary check).</li><li>Answer = first column max. Ovvoru cell O(1) → O(n·m).</li></ol>",
      code: `int maxGold(int[][] g) {
    int n = g.length, m = g[0].length;
    int[][] dp = new int[n][m];
    for (int c = m - 1; c >= 0; c--) {
        for (int r = 0; r < n; r++) {
            int best = 0;
            if (c + 1 < m) {
                best = dp[r][c + 1];
                if (r > 0) best = Math.max(best, dp[r - 1][c + 1]);      // right-up
                if (r + 1 < n) best = Math.max(best, dp[r + 1][c + 1]);  // right-down
            }
            dp[r][c] = g[r][c] + best;
        }
    }
    int ans = 0;
    for (int r = 0; r < n; r++) ans = Math.max(ans, dp[r][0]);
    return ans;
}`,
      time: "O(n·m)", space: "O(n·m) (O(n) with one column)",
    },
    {
      no: 10, title: "Maximum sum increasing subsequence", source: "GFG: Maximum sum increasing subsequence", difficulty: "Medium", pattern: "LIS variant", scenario: "Length-ku badhila sum maximise",
      companies: "Amazon, Microsoft",
      question: "<p>Array-la strictly increasing subsequence-la maximum sum enna?</p>",
      example: "Input: arr = [1, 101, 2, 3, 100]\nOutput: 106\nWhy: 1 + 2 + 3 + 100",
      approach: "<ol><li>LIS O(n²) template, aana <code>dp[i]</code> = i-la mudiyura increasing subsequence-oda max <b>sum</b>.</li><li>dp[i] = arr[i] + max(dp[j]) for j &lt; i, arr[j] &lt; arr[i].</li><li>Note: O(n log n) tails trick inga direct-a work aagadhu (sum monotonic illa); Fenwick tree vechu mudiyum.</li></ol>",
      code: `int maxSumIS(int[] arr) {
    int n = arr.length, best = 0;
    int[] dp = new int[n];
    for (int i = 0; i < n; i++) {
        dp[i] = arr[i];
        for (int j = 0; j < i; j++)
            if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + arr[i]);
        best = Math.max(best, dp[i]);
    }
    return best;
}`,
      time: "O(n²)", space: "O(n)",
    },
    {
      no: 11, title: "Longest Bitonic subsequence", source: "GFG: Longest Bitonic subsequence", difficulty: "Medium", pattern: "LIS from both sides", scenario: "Increase apram decrease",
      companies: "Microsoft, Google",
      question: "<p>First strictly increasing, apram strictly decreasing aagura longest subsequence length. (GFG version: rendu part-um at least oru element venum, illana 0.)</p>",
      example: "Input: nums = [1, 2, 5, 3, 2]\nOutput: 5\nWhy: 1 2 5 3 2",
      approach: "<ol><li><code>inc[i]</code> = left-la irundhu i-la mudiyura LIS length.</li><li><code>dec[i]</code> = i-la start aagi right-ku pogura LDS length (right-la irundhu LIS maadhiri).</li><li>Peak i: inc[i] + dec[i] - 1 (peak rendu dhadava count aagudhu). inc[i] &gt; 1 and dec[i] &gt; 1 irundha mattum valid.</li></ol>",
      code: `int longestBitonicSequence(int[] nums) {
    int n = nums.length;
    int[] inc = new int[n], dec = new int[n];
    for (int i = 0; i < n; i++) {
        inc[i] = 1;
        for (int j = 0; j < i; j++) if (nums[j] < nums[i]) inc[i] = Math.max(inc[i], inc[j] + 1);
    }
    for (int i = n - 1; i >= 0; i--) {
        dec[i] = 1;
        for (int j = n - 1; j > i; j--) if (nums[j] < nums[i]) dec[i] = Math.max(dec[i], dec[j] + 1);
    }
    int best = 0;
    for (int i = 0; i < n; i++)
        if (inc[i] > 1 && dec[i] > 1) best = Math.max(best, inc[i] + dec[i] - 1);  // peak oru dhadava
    return best;
}`,
      time: "O(n²)", space: "O(n)",
      followUp: "Pure increasing kooda bitonic-a count pannanum na, inc[i] > 1 check-a eduthudunga.",
    },
    {
      no: 12, title: "Longest Repeating Subsequence", source: "GFG: Longest Repeating Subsequence", difficulty: "Medium", pattern: "LCS on same string", scenario: "Oru string-a adhe string-oda compare",
      companies: "Amazon",
      question: "<p>String s-la rendu dhadava varura longest subsequence length; rendu occurrence-um same index-a share panna koodadhu (same position).</p>",
      example: "Input: s = \"axxzxy\"\nOutput: 2\nWhy: \"xx\" (indices 1,2 and 2,4)",
      approach: "<ol><li>s-a s-oda LCS edunga, aana <code>i != j</code> condition add pannunga (same character same index-la match aaga koodadhu).</li><li><code>dp[i][j] = s[i-1]==s[j-1] && i!=j ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])</code>.</li></ol>",
      code: `int longestRepeatingSubsequence(String s) {
    int n = s.length();
    int[][] dp = new int[n + 1][n + 1];
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            if (s.charAt(i - 1) == s.charAt(j - 1) && i != j) dp[i][j] = 1 + dp[i - 1][j - 1];
            else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[n][n];
}`,
      time: "O(n²)", space: "O(n²)",
    },
    {
      no: 13, title: "Minimum number of deletions and insertions", source: "GFG: Minimum number of deletions and insertions", difficulty: "Medium", pattern: "LCS application", scenario: "Edit distance with only insert / delete",
      companies: "Amazon",
      question: "<p>s1-a s2-aa maatha minimum ethana operations (oru character delete or oru character insert)?</p>",
      example: "Input: s1 = \"heap\", s2 = \"pea\"\nOutput: 3\nWhy: LCS \"ea\" = 2 → delete 2 (h, p) + insert 1 (p)",
      approach: "<ol><li>LCS-la irukura characters-a appadiye vechukalam.</li><li>s1-la LCS illadha ellam delete: n - lcs. s2-la LCS illadha ellam insert: m - lcs.</li><li>Answer = n + m - 2·lcs. LCS rolling 1D array-la O(m) space.</li></ol>",
      code: `int minOperations(String s1, String s2) {
    int n = s1.length(), m = s2.length();
    int[] dp = new int[m + 1];
    for (int i = 1; i <= n; i++) {
        int prevDiag = 0;                       // dp[i-1][j-1]
        for (int j = 1; j <= m; j++) {
            int temp = dp[j];
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) dp[j] = prevDiag + 1;
            else dp[j] = Math.max(dp[j], dp[j - 1]);
            prevDiag = temp;
        }
    }
    return n + m - 2 * dp[m];
}`,
      time: "O(n·m)", space: "O(m)",
    },
    {
      no: 14, title: "Dice throw", source: "GFG: Dice throw", difficulty: "Medium", pattern: "knapsack style counting", scenario: "Ovvoru item-kum pala choices, count ways",
      companies: "Amazon",
      question: "<p>n dice, ovvonnum m faces (1..m). Ellaa dice-um podum bodhu sum exact-a x varura ways count pannunga.</p>",
      example: "Input: m = 6, n = 3, x = 12\nOutput: 25",
      approach: "<ol><li><code>dp[d][s]</code> = d dice vechu sum s ethana ways.</li><li>dp[d][s] = sum of dp[d-1][s-f] for f = 1..m. dp[0][0] = 1.</li><li>O(n·x·m); prefix sum vechu inner loop-a O(1) aakalam → O(n·x). Two rows podhum.</li></ol>",
      code: `long noOfWays(int m, int n, int x) {
    long[] prev = new long[x + 1];
    prev[0] = 1;                                 // 0 dice, sum 0
    for (int d = 1; d <= n; d++) {
        long[] cur = new long[x + 1];
        for (int s = 1; s <= x; s++)
            for (int f = 1; f <= m && f <= s; f++)
                cur[s] += prev[s - f];           // indha dice face f
        prev = cur;
    }
    return prev[x];
}`,
      time: "O(n·x·m)", space: "O(x)",
    },
    {
      no: 15, title: "Egg Dropping Puzzle", source: "GFG: Egg Dropping Puzzle", difficulty: "Hard", pattern: "DP on answer (moves × eggs)", scenario: "Worst case minimise, min-max DP",
      companies: "Google, Amazon, Microsoft",
      question: "<p>n eggs, k floors. Egg udaiyura threshold floor-a worst case-la kandupidikka minimum ethana attempts venum?</p>",
      example: "Input: n = 2, k = 10\nOutput: 4\nWhy: 4 attempts-la 4+3+2+1 = 10 floors cover aagum",
      approach: "<ol><li>Classic: <code>f(e, f) = 1 + min over x of max(f(e-1, x-1), f(e, f-x))</code> (break / not break). O(n·k²), k periya na TLE.</li><li>Reverse thinking: <code>dp[moves][e]</code> = moves attempts, e eggs vechu max ethana floors check pannalam.</li><li>Oru drop: break aana keezha dp[m-1][e-1] floors, illana mela dp[m-1][e] floors, plus indha floor 1. <code>dp[m][e] = dp[m-1][e-1] + dp[m-1][e] + 1</code>.</li><li>dp[m][n] &gt;= k aagura first m dhaan answer. O(n·k) worst, usually much faster.</li></ol>",
      code: `int eggDrop(int n, int k) {
    int[] dp = new int[n + 1];                  // dp[e] = floors covered with current moves
    int moves = 0;
    while (dp[n] < k) {
        moves++;
        for (int e = n; e >= 1; e--)            // backward: old dp[e-1] venum
            dp[e] = dp[e - 1] + dp[e] + 1;      // break + no break + this floor
    }
    return moves;
}`,
      time: "O(n·answer) ≤ O(n·k)", space: "O(n)",
      followUp: "Interviewer O(n·k²) recursion first kekkalam; adha sollitu, binary search on x or moves-DP-ku move pannunga.",
    },
    {
      no: 16, title: "Matrix Chain Multiplication", source: "GFG: Matrix Chain Multiplication", difficulty: "Hard", pattern: "interval / partition DP", scenario: "Split point k try pannradhu",
      companies: "Amazon, Microsoft, Flipkart",
      question: "<p><code>arr</code> length n: matrix i-oda dimension arr[i-1] x arr[i]. Ellaa matrices-um multiply panna minimum scalar multiplications enna (best bracketing)?</p>",
      example: "Input: arr = [40, 20, 30, 10, 30]\nOutput: 26000\nWhy: (A(BC))D = 20·30·10 + 40·20·10 + 40·10·30",
      approach: "<ol><li><code>dp[i][j]</code> = matrices i..j multiply panna min cost.</li><li>Last multiplication split k: <code>dp[i][k] + dp[k+1][j] + arr[i-1]·arr[k]·arr[j]</code>.</li><li>Length order-la fill (chinna chain mudhal). n² states × n splits = O(n³).</li></ol>",
      code: `int matrixMultiplication(int[] arr) {
    int n = arr.length;                          // matrices 1..n-1
    int[][] dp = new int[n][n];
    for (int len = 2; len < n; len++) {
        for (int i = 1; i + len - 1 < n; i++) {
            int j = i + len - 1;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++) {        // last split
                int cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j];
                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }
    return dp[1][n - 1];
}`,
      time: "O(n³)", space: "O(n²)",
      followUp: "Bracketing string print pannanum na split[i][j] store panni recursion-la build pannunga.",
    },
    {
      no: 17, title: "Boolean Parenthesization", source: "GFG: Boolean Parenthesization", difficulty: "Hard", pattern: "interval DP with true/false counts", scenario: "Ovvoru interval-kum rendu values",
      companies: "Amazon, Microsoft",
      question: "<p>String s-la symbols T / F and operators &amp;, |, ^ alternate-a irukku. Expression TRUE-a evaluate aagura maadhiri ethana parenthesization ways?</p>",
      example: "Input: s = \"T|T&F^T\"\nOutput: 4",
      approach: "<ol><li>Symbols index 0, 2, 4...; operators odd index. <code>T[i][j]</code>, <code>F[i][j]</code> = symbols i..j true/false aagura ways.</li><li>Operator k split: left (lt, lf), right (rt, rf).<br>&amp;: true = lt·rt; |: true = total - lf·rf; ^: true = lt·rf + lf·rt. False = total - true.</li><li>MCM maadhiri length order-la fill. O(n³).</li></ol>",
      code: `int countWays(String s) {
    int n = s.length();
    long[][] T = new long[n][n], F = new long[n][n];
    for (int i = 0; i < n; i += 2) {
        T[i][i] = s.charAt(i) == 'T' ? 1 : 0;
        F[i][i] = s.charAt(i) == 'F' ? 1 : 0;
    }
    for (int len = 3; len <= n; len += 2) {
        for (int i = 0; i + len - 1 < n; i += 2) {
            int j = i + len - 1;
            for (int k = i + 1; k < j; k += 2) {      // k = operator
                long lt = T[i][k - 1], lf = F[i][k - 1], rt = T[k + 1][j], rf = F[k + 1][j];
                long total = (lt + lf) * (rt + rf), t;
                char op = s.charAt(k);
                if (op == '&') t = lt * rt;
                else if (op == '|') t = total - lf * rf;
                else t = lt * rf + lf * rt;
                T[i][j] += t;
                F[i][j] += total - t;
            }
        }
    }
    return (int) T[0][n - 1];
}`,
      time: "O(n³)", space: "O(n²)",
    },
    {
      no: 18, title: "Optimal Binary Search Tree", source: "GFG: Optimal binary search tree", difficulty: "Hard", pattern: "interval DP (root choice)", scenario: "Range-la root choose panni cost minimise",
      companies: "Google",
      question: "<p>Sorted keys[] and search freq[]. BST build pannanum, cost = sum of freq[i] × depth(i) (root depth 1). Minimum total cost?</p>",
      example: "Input: keys = [10, 12, 20], freq = [34, 8, 50]\nOutput: 142\nWhy: root 20, left 10, 10-oda right 12 → 50·1 + 34·2 + 8·3",
      approach: "<ol><li><code>dp[i][j]</code> = keys i..j vechu optimal BST cost.</li><li>Root r choose pannina, ellaa keys-um oru level keezha pogudhu, so freq sum(i..j) add aagum: <code>dp[i][j] = sum(i..j) + min over r (dp[i][r-1] + dp[r+1][j])</code>.</li><li>Prefix sum vechu range sum O(1). Length order fill → O(n³). (Knuth optimisation vechu O(n²) aakalam, advanced follow-up.)</li></ol>",
      code: `int optimalSearchTree(int[] keys, int[] freq) {
    int n = keys.length;
    int[] pre = new int[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + freq[i];
    int[][] dp = new int[n + 2][n + 1];          // dp[i][i-1] = 0 (empty)
    for (int len = 1; len <= n; len++) {
        for (int i = 0; i + len - 1 < n; i++) {
            int j = i + len - 1, best = Integer.MAX_VALUE;
            for (int r = i; r <= j; r++) {       // r = root
                int left = r > i ? dp[i][r - 1] : 0;
                int right = r < j ? dp[r + 1][j] : 0;
                best = Math.min(best, left + right);
            }
            dp[i][j] = best + pre[j + 1] - pre[i];   // ellam oru level keezha
        }
    }
    return dp[0][n - 1];
}`,
      time: "O(n³)", space: "O(n²)",
    },
  ],
});
