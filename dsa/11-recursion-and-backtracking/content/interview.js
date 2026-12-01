/* Interview questions + GeeksforGeeks problems: Recursion & Backtracking */
DSAKit.interview({
  intro: "<p>Recursion & backtracking round-la interviewer code-a vida unga <b>thinking</b>-a dhaan paappaanga: base case enna, recursion tree eppadi irukkum, choose → explore → un-choose eppadi pannreenga, complexity O(2<sup>n</sup>) aa O(n!) aa nu clear-a solla mudiyudha. Kizhe irukura questions-ku first neenga sathama answer sollunga, apram open panni check pannunga. Kadaisila GFG classics: problems.js-la illadha GFG must-do problems, full Java solution-oda.</p>",
  questions: [
    {
      q: "Recursion-na enna? Base case illana enna aagum?",
      a: "<p>Oru function thannaiye chinna input-oda call pannradhu dhaan recursion. Rendu part venum: <b>base case</b> (inga stop pannu) and <b>recursive case</b> (problem-a chinnadha aakki thirumba call pannu).</p><p>Base case illana, illa base case-ku reach aagave mudiyalana (n-a kammi pannave illa), call stack niranju <code>StackOverflowError</code> varum. Analogy: rendu kannadi edhir edhir-a vechaa image mudivilla-ma varum, adhu dhaan base case illadha recursion.</p><pre class=\"kit-code\"><code>int fact(int n) {\n    if (n &lt;= 1) return 1;      // base case\n    return n * fact(n - 1);    // chinna problem\n}</code></pre>",
      level: "Easy",
    },
    {
      q: "Call stack recursion-la eppadi work aagudhu? fact(3) dry run pannunga.",
      a: "<p>Ovvoru call-um oru <b>stack frame</b> push pannum (parameters, local variables, return address). Base case hit aana apram dhaan frames pop aagi values merge aagum.</p><p>fact(3) → fact(2) → fact(1) push aagudhu (stack depth 3). fact(1) = 1 return, apram fact(2) = 2 × 1 = 2, apram fact(3) = 3 × 2 = 6. Tiffin box adukki vecha maadhiri: kadaisila vecha box dhaan first edukkurom (LIFO). Space O(depth) = O(n).</p>",
      level: "Easy",
    },
    {
      q: "Head recursion vs tail recursion enna difference?",
      a: "<p><b>Head recursion</b>: recursive call first, work apram (return aagum bodhu). Example: 1 to n print panna <code>print(n-1); System.out.println(n);</code>.</p><p><b>Tail recursion</b>: work first, recursive call dhaan kadaisi statement, adhukku apram onnum illa. Example: <code>System.out.println(n); print(n-1);</code> → n to 1 print aagum.</p><p>Tail recursion-a easy-a loop-a maathalam. Aana <b>Java tail-call optimization pannadhu</b>, adhanala tail recursion-um O(n) stack eduthukkum. Deep input (10<sup>5</sup>) na iterative-a ezhudhunga.</p>",
      level: "Easy", askedBy: "Zoho",
    },
    {
      q: "Recursion vs iteration: eppo edhu use pannanum?",
      a: "<p>Problem naturally <b>tree / branching</b> structure-la irundha (subsets, permutations, tree traversal, DFS) recursion clean-a irukkum. Linear-a oru path mattum na (factorial, sum of array) loop better: stack overhead illa, overflow bayam illa.</p><p>Every recursion-ayum explicit <code>Deque</code> stack vachu iterative-a maathalam. Interview-la sollunga: \"Recursion readable, aana depth n = 10<sup>5</sup> aana Java default stack-la overflow aagalam, adhanala iterative version ready.\"</p>",
      level: "Easy",
    },
    {
      q: "Backtracking-na enna? Normal recursion-la irundhu eppadi vera?",
      a: "<p>Backtracking = recursion + <b>choose → explore → un-choose</b>. Ovvoru step-la oru choice edukkurom, adha vachu munnaadi porom; dead end aana adha <b>undo</b> panni next choice try pannrom.</p><p>Analogy: maze-la oru junction-la left ponom, dead end, thirumbi vandhu right try pannrom. Normal recursion (fact, fib) answer-a compute pannum; backtracking <b>all valid configurations</b>-a search pannum, pruning-oda.</p><pre class=\"kit-code\"><code>void backtrack(List&lt;Integer&gt; path, ...) {\n    if (isSolution(path)) { res.add(new ArrayList&lt;&gt;(path)); return; }\n    for (int choice : choices) {\n        if (!valid(choice)) continue;   // prune\n        path.add(choice);               // choose\n        backtrack(path, ...);           // explore\n        path.remove(path.size() - 1);   // un-choose\n    }\n}</code></pre>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "res.add(path) pannaa enna bug? Yen new ArrayList<>(path) venum?",
      a: "<p><code>path</code> oru <b>mutable reference</b>. <code>res.add(path)</code> pannaa same object-oda reference dhaan store aagum. Backtrack aagum bodhu adhu empty aagidum, so kadaisila res-la ellame <code>[]</code> dhaan irukkum (e.g. subsets of [1,2] → [[],[],[],[]]).</p><p>Fix: <code>res.add(new ArrayList&lt;&gt;(path))</code>, appo andha moment-oda snapshot copy aagum. StringBuilder use pannaa <code>sb.toString()</code> add pannunga. Idhu dhaan #1 backtracking bug.</p>",
      level: "Easy", askedBy: "Google",
    },
    {
      q: "Un-choose (undo) marandhaa enna aagum? Example sollunga.",
      a: "<p>Andha choice next branch-ku <b>leak</b> aagum. Permutations-la <code>used[i] = true</code> potu thirumba <code>false</code> aakkalana, first permutation mattum varum, matha branches-la ellam used-a theriyum.</p><p>Grid DFS (Word Search, Rat in Maze)-la <code>visited</code> reset pannalana, vera path andha cell-a use panna mudiyaadhu, valid answer miss aagum. Rule: recursive call-ku munnaadi enna maathuneengalo adha call-ku apram exact-a reverse pannunga.</p>",
      level: "Easy",
    },
    {
      q: "Pick / not-pick pattern enna? Subsets-ku complexity enna?",
      a: "<p>Ovvoru element-ukkum rendu choice: <b>edu</b> or <b>vidu</b>. Index i-la rendu branch, i == n aana oru subset ready. n levels, ovvoru level-la 2 branch → 2<sup>n</sup> leaves.</p><p>Time O(n · 2<sup>n</sup>) (ovvoru subset-a copy panna O(n)), extra space O(n) recursion depth (output thavira).</p><pre class=\"kit-code\"><code>void gen(int[] arr, int i, List&lt;Integer&gt; cur, List&lt;List&lt;Integer&gt;&gt; res) {\n    if (i == arr.length) { res.add(new ArrayList&lt;&gt;(cur)); return; }\n    cur.add(arr[i]); gen(arr, i + 1, cur, res);   // pick\n    cur.remove(cur.size() - 1);\n    gen(arr, i + 1, cur, res);                    // not pick\n}</code></pre>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Subsets-a recursion illama generate panna mudiyuma?",
      a: "<p>Mudiyum, <b>bitmask</b> vachu. 0 to 2<sup>n</sup> - 1 varai ovvoru number-um oru subset: bit j set-a irundha arr[j] include.</p><pre class=\"kit-code\"><code>for (int mask = 0; mask &lt; (1 &lt;&lt; n); mask++) {\n    List&lt;Integer&gt; cur = new ArrayList&lt;&gt;();\n    for (int j = 0; j &lt; n; j++)\n        if ((mask &amp; (1 &lt;&lt; j)) != 0) cur.add(arr[j]);\n    res.add(cur);\n}</code></pre><p>Same O(n · 2<sup>n</sup>). n &gt; 30 aana int overflow, aana appo 2<sup>n</sup> output-e impossible. Follow-up: duplicates irundha bitmask-la set vachu dedupe pannanum, backtracking-la sort + skip cleaner.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Duplicates irukura input-la (Subsets II, Permutations II) duplicate answers eppadi avoid pannuvom?",
      a: "<p><b>Sort pannunga</b>, apram same level-la same value-a rendaavadhu thadava try pannadheenga:</p><pre class=\"kit-code\"><code>for (int j = i; j &lt; n; j++) {\n    if (j &gt; i &amp;&amp; arr[j] == arr[j - 1]) continue;  // same level skip\n    ...\n}</code></pre><p>Permutations II-la: <code>if (i &gt; 0 &amp;&amp; arr[i] == arr[i-1] &amp;&amp; !used[i-1]) continue;</code>. Idhu \"same value-la first copy-a use pannama second copy-a use pannadhe\" nu solludhu. HashSet vachu dedupe pannalam, aana adhu wasted work + extra memory; sort + skip dhaan expected answer.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "j > i vs j > 0: duplicate skip condition-la yen j > i?",
      a: "<p><code>j &gt; i</code> na \"<b>idhe level</b>-la munnaadi oru same value already try pannom\". <code>j &gt; 0</code> pottaa, parent level-la edutha element-um compare aagum, appo [1,1,2]-la [1,1] maadhiri valid subset kooda miss aagidum.</p><p>Dry run [1,1,2]: level 0-la j=0 (1) edukkurom, j=1 (1) skip. Aana j=0 branch-kulla level 1-la i=1, j=1 allowed (j == i) → [1,1] varum. Correct.</p>",
      level: "Medium",
    },
    {
      q: "Permutations complexity yen O(n · n!)? Subsets-oda compare pannunga.",
      a: "<p>First position-ku n choices, next-ku n-1, ... → n! leaves. Ovvoru leaf-la permutation copy O(n), so O(n · n!). Space O(n) (path + used array + depth).</p><p>Subsets-la ovvoru element-ukkum 2 choices mattum (in/out) → 2<sup>n</sup>. Permutations-la <b>order</b> matter, adhanala n! (n = 10 → 36 lakh, n = 12 → 47 crore). Interviewer constraint n ≤ 8-10 sonna permutation-type backtracking expected nu purinjukonga; n ≤ 20 na 2<sup>n</sup>.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Permutations-ku swap method vs used[] method: enna difference?",
      a: "<p><b>used[] method</b>: path list + boolean array. Lexicographic order varum (sorted input-na), duplicates skip easy.</p><p><b>Swap method</b>: index i-la ovvoru j ≥ i-oda swap, recurse i+1, swap back. Extra used array venaam, aana output order lexicographic illa, and duplicate handling-ku ovvoru level-la oru HashSet venum.</p><pre class=\"kit-code\"><code>void perm(int[] a, int i, List&lt;List&lt;Integer&gt;&gt; res) {\n    if (i == a.length) { List&lt;Integer&gt; l = new ArrayList&lt;&gt;(); for (int x : a) l.add(x); res.add(l); return; }\n    for (int j = i; j &lt; a.length; j++) {\n        swap(a, i, j); perm(a, i + 1, res); swap(a, i, j);  // swap back = undo\n    }\n}</code></pre>",
      level: "Medium",
    },
    {
      q: "Pruning-na enna? Combination Sum-la eppadi prune pannuvom?",
      a: "<p>Pruning = answer varave varaadhu nu theriyura branch-a <b>start-e pannama</b> cut pannradhu. Search tree size drastic-a kammi aagum.</p><p>Combination Sum-la array-a sort pannitta, <code>arr[j] &gt; remaining</code> aana adhukku apram irukura ellame periya, so <code>break</code> (continue illa). Generate Parentheses-la <code>close &gt; open</code> aaga vidamaattom. N-Queens-la attacked column-a try-e pannamaattom. Interview-la \"idhu worst case maathadhu, aana practical-a romba fast\" nu sollunga.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Combination Sum (reuse allowed) vs Combination Sum II (once only): code-la enna maarum?",
      a: "<p>Rendulayum <code>for (j = start; ...)</code> loop. Difference recursive call-la:</p><ul><li>Reuse allowed: <code>dfs(j, remain - arr[j])</code> → same element thirumba edukkalam.</li><li>Once only: <code>dfs(j + 1, remain - arr[j])</code> + sort + <code>if (j &gt; start &amp;&amp; arr[j] == arr[j-1]) continue;</code> duplicates skip.</li></ul><p>Rendulayum start index vachu dhaan [2,3] and [3,2] rendum varaama thadukkurom (combinations-la order matter illa).</p>",
      level: "Medium",
    },
    {
      q: "N-Queens-la oru cell safe-a nu O(1)-la eppadi check pannuvom?",
      a: "<p>Row by row queen vekkurom, so row clash varaadhu. Column, rendu diagonal-ku boolean arrays:</p><ul><li><code>col[c]</code></li><li>main diagonal: <code>r - c</code> same → index <code>r - c + n - 1</code></li><li>anti diagonal: <code>r + c</code> same</li></ul><pre class=\"kit-code\"><code>if (col[c] || d1[r - c + n - 1] || d2[r + c]) continue;\ncol[c] = d1[r - c + n - 1] = d2[r + c] = true;\nsolve(r + 1);\ncol[c] = d1[r - c + n - 1] = d2[r + c] = false;   // undo</code></pre><p>Board scan pannaa O(n) per check; idhu O(1). Total roughly O(n!).</p>",
      level: "Hard", askedBy: "Amazon",
    },
    {
      q: "Output predict pannunga: f(3) enna print pannum?<br><code>void f(int n) { if (n == 0) return; f(n - 1); System.out.print(n + \" \"); f(n - 1); }</code>",
      a: "<p>f(1) = \"1\". f(2) = f(1), 2, f(1) = \"1 2 1\". f(3) = f(2), 3, f(2) = <b>\"1 2 1 3 1 2 1\"</b>.</p><p>Calls count: T(n) = 2T(n-1) + 1 → 2<sup>n</sup> - 1 prints, time O(2<sup>n</sup>), aana stack depth O(n) dhaan (oru nerathula oru path mattum stack-la). Idhu Tower of Hanoi structure same. Trick: time = total nodes in recursion tree, space = tree height.</p>",
      level: "Medium",
    },
    {
      q: "Recursive Fibonacci yen slow? Eppadi fix pannuvom?",
      a: "<p><code>fib(n) = fib(n-1) + fib(n-2)</code>: recursion tree-la same subproblem pala thadava compute aagudhu (fib(n-2) rendu idathula). Calls ≈ 1.6<sup>n</sup>, adhanala O(2<sup>n</sup>).</p><p>Fix: <b>memoization</b>: computed value-a array-la save pannu, thirumba vandha direct return → O(n) time, O(n) space. Innum better: rendu variable vachu iterative O(1) space. Idhu dhaan recursion → DP-ku bridge: overlapping subproblems irundha memo podunga; backtracking-la ovvoru path unique, adhanala memo usually help pannaadhu.</p>",
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "Backtracking vs Dynamic Programming: eppo edhu?",
      a: "<p>Question <b>\"ellaa combinations / paths-ayum list pannu\"</b> nu kettaa backtracking: output size-e exponential, adhanala better panna mudiyaadhu.</p><p>Question <b>\"count / min / max / possible-a illaya\"</b> nu kettaa, and subproblems overlap aana (same (index, remaining) state thirumba varum) DP / memo. Example: Combination Sum-la ellaa combinations list = backtracking; ethana ways nu count = DP (coin change). Word Break-la possible-a = DP, ellaa sentences = backtracking (+ memo).</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Recursion-la StackOverflowError vandhaa enna pannuvom?",
      a: "<p>Java default thread stack ~512KB-1MB, roughly 10<sup>4</sup>-10<sup>5</sup> frames dhaan. Options:</p><ol><li><b>Iterative</b>-a maathunga (explicit <code>ArrayDeque</code> stack).</li><li>Depth-a kammi pannunga: e.g. tail-recursive logic-a loop aakkunga.</li><li>Last resort: <code>new Thread(null, runnable, \"big\", 1 &lt;&lt; 26).start()</code> vachu periya stack size kudukkalam (competitive programming trick).</li></ol><p>Interview-la first option sollunga; mudhalla \"depth = input size, n = 10<sup>5</sup> na risk\" nu identify panradhu dhaan important.</p>",
      level: "Medium",
    },
    {
      q: "Backtracking complexity eppadi estimate pannuvom? O(k^n) enna artham?",
      a: "<p>Formula: <b>(branching factor)<sup>depth</sup> × work per node</b>.</p><ul><li>Subsets: 2 branch, depth n → O(2<sup>n</sup>)</li><li>Permutations: n, n-1, ... → O(n!)</li><li>Phone letters: max 4 branch, depth n → O(4<sup>n</sup>)</li><li>Sudoku: empty cell-ku 9 → O(9<sup>empty</sup>)</li><li>M-coloring: m colors, V nodes → O(m<sup>V</sup>)</li></ul><p>Pruning worst case-a maathaadhu, adhanala upper bound-a sollitu \"pruning-naala practical-a fast\" nu add pannunga. Space = depth + path size.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Generate Parentheses-la yen open < n and close < open conditions podhum?",
      a: "<p>Valid string-ku rendu rule: total '(' = n, and ovvoru prefix-layum ')' count ≤ '(' count. So '(' add panna <code>open &lt; n</code>, ')' add panna <code>close &lt; open</code>. Indha rendu check-um invalid prefix-a start-e cut pannudhu, so generate aagura ellame valid; filter panna venaam.</p><p>Brute force 2<sup>2n</sup> strings generate panni validate pannum; idhu Catalan number C<sub>n</sub> ≈ 4<sup>n</sup>/(n√n) strings mattum. n = 3 → 5 answers.</p>",
      level: "Medium", askedBy: "Microsoft",
    },
    {
      q: "Word Search (grid)-la visited array illama eppadi pannuvom?",
      a: "<p>Current cell-a temporary-a <code>'#'</code> nu overwrite panni explore pannunga, apram original char-a restore pannunga. Extra O(m·n) visited memory save aagum.</p><pre class=\"kit-code\"><code>char tmp = board[r][c];\nboard[r][c] = '#';                 // visited mark\nboolean found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1)\n             || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);\nboard[r][c] = tmp;                 // restore = undo</code></pre><p>Follow-up: input mutate pannalaamaa nu interviewer-kitta kelunga. Pala words irundha (Word Search II) Trie + backtracking.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Recursive function-ku parameters-a pass pannradhu vs global/member variable: edhu better?",
      a: "<p>Primitives (index, remaining sum) parameter-a pass pannunga: automatic-a undo aagidum (ovvoru frame-ku own copy). Periya objects (path list, visited, board) member/parameter reference-a share pannunga, aana manual-a undo pannanum.</p><p>String concatenation (<code>path + \"a\"</code>) pass pannaa undo venaam, aana ovvoru call-um new String O(n) create pannum. <code>StringBuilder</code> + <code>setLength</code> faster. Interview-la thread-safety / reusability-ku member variables avoid pannunga, illa method start-la reset pannunga.</p>",
      level: "Medium",
    },
    {
      q: "Interview-la oru backtracking problem-a eppadi explain pannanum (30 seconds)?",
      a: "<p>Indha order-la sollunga:</p><ol><li><b>State</b>: \"en path-la ippo enna irukku, index enga irukku.\"</li><li><b>Choices</b>: \"ovvoru step-la indha options.\"</li><li><b>Constraint / pruning</b>: \"idhu invalid aana branch-a cut pannrom.\"</li><li><b>Goal</b>: \"base case-la path-oda copy-a add pannrom.\"</li><li><b>Undo</b>: \"call-ku apram choice-a remove pannrom.\"</li><li><b>Complexity</b>: branching<sup>depth</sup> × copy cost, space = depth.</li></ol><p>Oru chinna input-ku recursion tree draw panni 2-3 level dry run kaattunga; interviewer-ku adhu dhaan confidence kudukkum.</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Sum Of Digits", source: "GFG: Sum Of Digits", difficulty: "Easy", pattern: "shrink the number", scenario: "Number-a digit by digit chinnadha aakkura recursion",
      question: "<p>Positive integer n kudukkuraanga. Loop illama recursion vachu adhoda digits sum return pannanum.</p>",
      example: "Input: n = 687\nOutput: 21\nWhy: 6 + 8 + 7",
      approach: "<ol><li>Base case: n &lt; 10 aana single digit, adhuve answer.</li><li>Recursive case: last digit <code>n % 10</code> + meedhi number <code>n / 10</code>-oda digit sum.</li><li>Dry run 687: 7 + sum(68) = 7 + 8 + sum(6) = 7 + 8 + 6 = 21.</li><li>Depth = digits count, so O(log<sub>10</sub> n) time and stack.</li></ol>",
      code: `int sumOfDigits(int n) {
    if (n < 10) return n;                 // base case: oru digit
    return n % 10 + sumOfDigits(n / 10);  // last digit + meedhi
}`,
      time: "O(log n)", space: "O(log n) stack",
    },
    {
      no: 2, title: "Tower Of Hanoi", source: "GFG: Tower Of Hanoi", difficulty: "Easy", pattern: "divide into subproblems", scenario: "Recursion tree with 2 branches (2^n)",
      companies: "Microsoft, Amazon",
      question: "<p>n disks rod 1-la irukku (periya disk keezha). Ellaa disks-ayum rod 3-ku move pannanum, rod 2 helper. Oru nerathula oru disk, periya disk chinna disk mela vara koodaadhu. Moves-a list pannanum and total moves count return pannanum.</p>",
      example: "Input: n = 2\nOutput: 3\nmove disk 1 from rod 1 to rod 2\nmove disk 2 from rod 1 to rod 3\nmove disk 1 from rod 2 to rod 3",
      approach: "<ol><li>Leap of faith: n-1 disks-a move panna theriyum nu assume pannunga.</li><li>Top n-1 disks-a from → aux (to-va helper-a vachu).</li><li>Biggest disk n-a from → to.</li><li>n-1 disks-a aux → to (from-a helper-a vachu).</li><li>T(n) = 2T(n-1) + 1 → 2<sup>n</sup> - 1 moves. n = 3 → 7.</li></ol>",
      code: `long toh(int n, int from, int to, int aux, List<String> moves) {
    if (n == 0) return 0;
    long cnt = toh(n - 1, from, aux, to, moves);     // top n-1 helper-ku
    moves.add("move disk " + n + " from rod " + from + " to rod " + to);
    cnt++;
    cnt += toh(n - 1, aux, to, from, moves);         // n-1 thirumba mela
    return cnt;
}`,
      time: "O(2^n)", space: "O(n) stack (+ output)",
      followUp: "Moves list venaam, count mattum na? Direct formula 2^n - 1, O(1).",
    },
    },
    {
      no: 3, title: "Power Of Numbers", source: "GFG: Power Of Numbers", difficulty: "Easy", pattern: "fast power (divide by 2)", scenario: "Exponent-a paadhi paadhi-a kuraikura recursion",
      companies: "Amazon",
      question: "<p>Number n kudukkuraanga. n-oda reverse r kandupidichu, n<sup>r</sup> % (10<sup>9</sup>+7) return pannanum.</p>",
      example: "Input: n = 2\nOutput: 4   (reverse 2, 2^2)\nInput: n = 12\nOutput: 864354781   (12^21 % 1e9+7)",
      approach: "<ol><li>Reverse: recursion-la <code>acc * 10 + n % 10</code> accumulate pannrom.</li><li>Brute force: r thadava multiply → O(r), r 10<sup>9</sup> varai pogalam, slow.</li><li>Fast power: x<sup>e</sup> = (x<sup>e/2</sup>)<sup>2</sup>, e odd na innum oru x multiply. half-a oru thadava mattum compute pannanum (rendu thadava call pannaa thirumba O(e)).</li><li>Ovvoru multiply-kum apram % MOD, long use pannunga, overflow illa.</li></ol>",
      code: `static final long MOD = 1_000_000_007L;
long reverseExponentiation(int n) {
    long rev = reverse(n, 0);
    return power(n % MOD, rev);
}
long reverse(int n, long acc) {
    if (n == 0) return acc;
    return reverse(n / 10, acc * 10 + n % 10);
}
long power(long base, long exp) {
    if (exp == 0) return 1;
    long half = power(base, exp / 2);     // oru thadava mattum call
    long res = half * half % MOD;
    if (exp % 2 == 1) res = res * base % MOD;
    return res;
}`,
      time: "O(log r)", space: "O(log r) stack",
    },
    {
      no: 4, title: "Number of paths", source: "GFG: Number of paths", difficulty: "Easy", pattern: "recursion + memo", scenario: "Overlapping subproblems irundha recursion-ku memo",
      companies: "Amazon, Microsoft",
      question: "<p>m × n matrix-la top-left-la irundhu bottom-right-ku right or down mattum move panni ethana paths irukku?</p>",
      example: "Input: m = 3, n = 3\nOutput: 6",
      approach: "<ol><li>paths(m, n) = paths(m-1, n) (kadaisi move down) + paths(m, n-1) (kadaisi move right).</li><li>Base case: oru row or oru column na oru path mattum.</li><li>Plain recursion O(2<sup>m+n</sup>): same (m, n) pala thadava compute aagum.</li><li>memo[m][n]-la store pannaa ovvoru state oru thadava → O(m·n).</li><li>Math answer: C(m+n-2, m-1). Idhu recursion → DP bridge.</li></ol>",
      code: `long numberOfPaths(int m, int n) {
    return paths(m, n, new long[m + 1][n + 1]);
}
long paths(int m, int n, long[][] memo) {
    if (m == 1 || n == 1) return 1;           // oru row / column
    if (memo[m][n] != 0) return memo[m][n];   // already computed
    return memo[m][n] = paths(m - 1, n, memo) + paths(m, n - 1, memo);
}`,
      time: "O(m · n)", space: "O(m · n)",
    },
    {
      no: 5, title: "Permutation with Spaces", source: "GFG: Permutation with Spaces", difficulty: "Medium", pattern: "binary choice between chars", scenario: "Ovvoru gap-layum space podu / podaadhe",
      companies: "Amazon",
      question: "<p>String s kudukkuraanga. Characters-ku naduvula space podalam or podaama vidalam. Ellaa possible strings-um sorted order-la return pannanum. First char-ku munnaadi space illa.</p>",
      example: "Input: s = \"ABC\"\nOutput: [A B C, A BC, AB C, ABC]",
      approach: "<ol><li>First char-a direct-a add pannrom.</li><li>Index i-la (i ≥ 1) rendu choice: \" \" + s[i] add, or s[i] mattum add. Pick / not-pick maadhiri dhaan.</li><li>Space (ASCII 32) letters-a vida chinna, adhanala space branch first try panna sorted order varum.</li><li><code>setLength(len)</code> vachu undo.</li><li>n-1 gaps → 2<sup>n-1</sup> strings.</li></ol>",
      code: `ArrayList<String> permutation(String s) {
    ArrayList<String> res = new ArrayList<>();
    if (s.isEmpty()) return res;
    StringBuilder sb = new StringBuilder();
    sb.append(s.charAt(0));
    space(s, 1, sb, res);
    return res;
}
void space(String s, int i, StringBuilder sb, ArrayList<String> res) {
    if (i == s.length()) { res.add(sb.toString()); return; }
    int len = sb.length();
    sb.append(' ').append(s.charAt(i));   // space podu
    space(s, i + 1, sb, res);
    sb.setLength(len);                    // undo
    sb.append(s.charAt(i));               // space illama
    space(s, i + 1, sb, res);
    sb.setLength(len);
}`,
      time: "O(n · 2^n)", space: "O(n) stack",
    },
    {
      no: 6, title: "Recursively remove all adjacent duplicates", source: "GFG: Recursively remove all adjacent duplicates", difficulty: "Medium", pattern: "repeat until stable", scenario: "Oru pass-oda result-a thirumba recursion-ku kudukkuradhu",
      companies: "Amazon, Microsoft",
      question: "<p>String s-la adjacent-a same character group irundha (length ≥ 2) adha muzhusa remove pannanum. Remove panna apram pudhu duplicates vandha adhaiyum remove pannanum, stable aagura varai.</p>",
      example: "Input: s = \"geeksforgeek\"\nOutput: \"gksforgk\"\nInput: s = \"abccbccba\"\nOutput: \"\"",
      approach: "<ol><li>Oru pass: ovvoru same-char run-ayum paaru; run length 1 aana keep, illana muzhusa drop.</li><li>Pass result length maaralana (onnum remove aagala) adhuve answer: base case.</li><li>Illana pudhu string-ku thirumba recursion.</li><li>Dry run abccbccba → abbba → aa → \"\".</li><li>Worst case ovvoru pass-um konjam dhaan kuraikkum → O(n<sup>2</sup>).</li></ol>",
      code: `String rremove(String s) {
    int n = s.length(), i = 0;
    StringBuilder sb = new StringBuilder();
    while (i < n) {
        int j = i;
        while (j < n && s.charAt(j) == s.charAt(i)) j++;
        if (j - i == 1) sb.append(s.charAt(i));   // single char mattum keep
        i = j;
    }
    String next = sb.toString();
    if (next.length() == n) return next;          // stable aachu
    return rremove(next);                         // innum remove pannu
}`,
      time: "O(n^2)", space: "O(n)",
    },
    {
      no: 7, title: "Generate Binary Strings", source: "GFG: Generate all binary strings without consecutive 1s", difficulty: "Medium", pattern: "constrained choice", scenario: "Previous choice adutha choice-a restrict pannum podhu",
      question: "<p>Length n binary strings ellaam generate pannanum, aana rendu '1' adutthaduthu vara koodaadhu. Lexicographic order.</p>",
      example: "Input: n = 3\nOutput: [000, 001, 010, 100, 101]",
      approach: "<ol><li>StringBuilder-la oru char oru char add pannrom.</li><li>'0' eppovum podalam → append, recurse, remove.</li><li>'1' last char '1' illana mattum (pruning) → append, recurse, remove.</li><li>'0' first try panna lexicographic order varum.</li><li>Count Fibonacci maadhiri grow aagum (n=3 → 5), so O(F<sub>n</sub> · n) ≈ O(1.6<sup>n</sup> · n).</li></ol>",
      code: `List<String> generateBinaryStrings(int n) {
    List<String> res = new ArrayList<>();
    build(n, new StringBuilder(), res);
    return res;
}
void build(int n, StringBuilder sb, List<String> res) {
    if (sb.length() == n) { res.add(sb.toString()); return; }
    sb.append('0');
    build(n, sb, res);
    sb.deleteCharAt(sb.length() - 1);            // undo
    if (sb.length() == 0 || sb.charAt(sb.length() - 1) != '1') {
        sb.append('1');                          // munnaadi 1 illana mattum
        build(n, sb, res);
        sb.deleteCharAt(sb.length() - 1);
    }
}`,
      time: "O(n · 1.6^n)", space: "O(n) stack",
    },
    {
      no: 8, title: "Print N-bit binary numbers having more 1s than 0s", source: "GFG: Print N-bit binary numbers having more 1s than 0s", difficulty: "Medium", pattern: "prefix constraint", scenario: "Ovvoru prefix-um oru condition satisfy pannanum",
      question: "<p>N-bit binary numbers ellaam, aana <b>ovvoru prefix</b>-layum 1s count ≥ 0s count irukkanum. Decreasing order-la return pannanum.</p>",
      example: "Input: n = 3\nOutput: [111, 110, 101]\nWhy: 100-la prefix \"100\" 0s = 2 > 1s = 1, so illa.",
      approach: "<ol><li>ones, zeros count-a parameter-a vachukkonga.</li><li>'1' eppovum add pannalam.</li><li>'0' <code>ones &gt; zeros</code> aana mattum (add panna apram kooda zeros ≤ ones).</li><li>'1' first try panna decreasing order varum.</li><li>Generate Parentheses-oda same idea: 1 = '(', 0 = ')'.</li></ol>",
      code: `List<String> NBitBinary(int n) {
    List<String> res = new ArrayList<>();
    gen(n, 0, 0, new StringBuilder(), res);
    return res;
}
void gen(int n, int ones, int zeros, StringBuilder sb, List<String> res) {
    if (sb.length() == n) { res.add(sb.toString()); return; }
    sb.append('1');
    gen(n, ones + 1, zeros, sb, res);
    sb.deleteCharAt(sb.length() - 1);
    if (ones > zeros) {                  // 0 pottaalum prefix ok
        sb.append('0');
        gen(n, ones, zeros + 1, sb, res);
        sb.deleteCharAt(sb.length() - 1);
    }
}`,
      time: "O(n · 2^n) upper bound", space: "O(n) stack",
    },
    {
      no: 9, title: "Rat in a Maze Problem - I", source: "GFG: Rat in a Maze Problem - I", difficulty: "Medium", pattern: "grid backtracking", scenario: "Grid-la ellaa paths-um, visited mark + unmark",
      companies: "Amazon, Microsoft, Paytm",
      question: "<p>n × n maze, 1 = open cell, 0 = block. Rat (0,0)-la irundhu (n-1,n-1)-ku pogaanum. Moves: D, L, R, U. Oru path-la oru cell oru thadava mattum. Ellaa paths-ayum lexicographic order-la return pannanum.</p>",
      example: "Input: mat = [[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]\nOutput: [DDRDRR, DRDDRR]",
      approach: "<ol><li>Start or end cell 0 aana empty list.</li><li>Current cell-a visited mark pannu.</li><li>D, L, R, U order-la (lexicographic) ovvoru valid neighbour-ku: path-la char add, recurse, char remove.</li><li>Ellaa directions mudinja apram visited-a <b>false</b> aakku: vera path idhai use pannalam.</li><li>Destination reach aana path string-a add.</li></ol>",
      code: `int[] dr = {1, 0, 0, -1};
int[] dc = {0, -1, 1, 0};
char[] dir = {'D', 'L', 'R', 'U'};
ArrayList<String> ratInMaze(int[][] mat) {
    int n = mat.length;
    ArrayList<String> res = new ArrayList<>();
    if (mat[0][0] == 0 || mat[n - 1][n - 1] == 0) return res;
    walk(mat, 0, 0, new boolean[n][n], new StringBuilder(), res);
    return res;
}
void walk(int[][] mat, int r, int c, boolean[][] vis, StringBuilder path, ArrayList<String> res) {
    int n = mat.length;
    if (r == n - 1 && c == n - 1) { res.add(path.toString()); return; }
    vis[r][c] = true;                                  // choose
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && mat[nr][nc] == 1 && !vis[nr][nc]) {
            path.append(dir[d]);
            walk(mat, nr, nc, vis, path, res);         // explore
            path.deleteCharAt(path.length() - 1);
        }
    }
    vis[r][c] = false;                                 // un-choose
}`,
      time: "O(3^(n^2)) worst (ovvoru cell-la max 3 pudhu direction)", space: "O(n^2) visited + stack",
    },
    {
      no: 10, title: "M-Coloring Problem", source: "GFG: M-Coloring Problem", difficulty: "Medium", pattern: "constraint satisfaction", scenario: "Ovvoru node-ku valid color assign, illana backtrack",
      companies: "Amazon, Microsoft",
      question: "<p>V vertices, edges list, m colors. Adjacent vertices same color illama ellaa vertices-ayum m colors-kulla color panna mudiyuma? true / false.</p>",
      example: "Input: V = 4, edges = [[0,1],[1,2],[2,3],[3,0],[0,2]], m = 3\nOutput: true\nInput: same graph, m = 2\nOutput: false (0,1,2 triangle)",
      approach: "<ol><li>Adjacency list build pannu.</li><li>Node 0-la irundhu order-la: ovvoru color 1..m try.</li><li>Neighbours yaarukkum andha color illana assign, adutha node-ku recurse.</li><li>Recurse true aana true return; illana color-a 0 aakki (undo) next color.</li><li>Ellaa colors fail → false, parent vera color try pannum.</li></ol>",
      code: `boolean graphColoring(int v, List<int[]> edges, int m) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
    return color(0, v, m, adj, new int[v]);
}
boolean color(int node, int v, int m, List<List<Integer>> adj, int[] col) {
    if (node == v) return true;                 // ellaarukkum color aachu
    for (int c = 1; c <= m; c++) {
        boolean ok = true;
        for (int nb : adj.get(node)) if (col[nb] == c) { ok = false; break; }
        if (!ok) continue;                      // prune
        col[node] = c;
        if (color(node + 1, v, m, adj, col)) return true;
        col[node] = 0;                          // undo
    }
    return false;
}`,
      time: "O(m^V · V)", space: "O(V + E)",
    },
    {
      no: 11, title: "Largest number in K swaps", source: "GFG: Largest number in K swaps", difficulty: "Medium", pattern: "greedy + backtracking", scenario: "Greedy choice-la tie irundha ellaa options-um try",
      companies: "Amazon",
      question: "<p>Digits string <code>s</code> and <code>k</code>. Atmost k swaps (any two digits) panni kidaikura largest number-a string-a return pannanum.</p>",
      example: "Input: s = \"1234567\", k = 4\nOutput: \"7654321\"\nInput: s = \"3435335\", k = 3\nOutput: \"5543333\"",
      approach: "<ol><li>Position idx-la, adhukku right-la irukura max digit kandupidi.</li><li>Max digit already idx-la irundha swap waste panna venaam, k maaraadhu, idx+1-ku po.</li><li>Illana k-- , and max digit <b>pala idathula</b> irundha ovvoru occurrence-oda swap try (yaar best-nu theriyaadhu), recurse, swap back.</li><li>Ovvoru state-layum best string-a update.</li><li>Pure greedy fail aagum duplicate max digits-la; adhanala backtracking.</li></ol>",
      code: `String best;
String findMaximumNum(String s, int k) {
    best = s;
    solve(s.toCharArray(), k, 0);
    return best;
}
void solve(char[] arr, int k, int idx) {
    if (k == 0 || idx == arr.length) return;
    char mx = arr[idx];
    for (int j = idx + 1; j < arr.length; j++) if (arr[j] > mx) mx = arr[j];
    if (mx == arr[idx]) { solve(arr, k, idx + 1); return; }   // swap venaam
    for (int j = arr.length - 1; j > idx; j--) {
        if (arr[j] != mx) continue;
        char t = arr[idx]; arr[idx] = arr[j]; arr[j] = t;      // choose
        String cur = new String(arr);
        if (cur.compareTo(best) > 0) best = cur;
        solve(arr, k - 1, idx + 1);                            // explore
        t = arr[idx]; arr[idx] = arr[j]; arr[j] = t;           // undo
    }
}`,
      time: "O(n^k · n) worst", space: "O(n) stack",
    },
    {
      no: 12, title: "Unique partitions", source: "GFG: Unique partitions", difficulty: "Medium", pattern: "non-increasing combination", scenario: "Order matter illadha combinations (duplicate avoid with max bound)",
      question: "<p>Positive integer n-a positive integers sum-a ezhudha ellaa unique vazhigalum. Ovvoru partition non-increasing order-la, ellaam decreasing (reverse lexicographic) order-la.</p>",
      example: "Input: n = 4\nOutput: [[4], [3,1], [2,2], [2,1,1], [1,1,1,1]]",
      approach: "<ol><li>remain and maxPart parameters. Next part ≤ maxPart: idhu dhaan [3,1] and [1,3] rendum varaama thadukkum.</li><li>x = min(remain, maxPart) to 1 varai (periya first → decreasing order).</li><li>x add, recurse(remain - x, x), remove.</li><li>remain == 0 aana copy add.</li><li>Combination Sum-la start index use pannradhu maadhiri dhaan maxPart.</li></ol>",
      code: `List<List<Integer>> UniquePartitions(int n) {
    List<List<Integer>> res = new ArrayList<>();
    part(n, n, new ArrayList<>(), res);
    return res;
}
void part(int remain, int maxPart, List<Integer> cur, List<List<Integer>> res) {
    if (remain == 0) { res.add(new ArrayList<>(cur)); return; }
    for (int x = Math.min(remain, maxPart); x >= 1; x--) {
        cur.add(x);
        part(remain - x, x, cur, res);     // next part x-a thaanda koodaadhu
        cur.remove(cur.size() - 1);
    }
}`,
      time: "O(p(n) · n), p(n) = partition count", space: "O(n) stack",
    },
    {
      no: 13, title: "Hamiltonian Path", source: "GFG: Hamiltonian Path", difficulty: "Medium", pattern: "path backtracking on graph", scenario: "Graph-la ellaa nodes-um oru thadava visit pannura path",
      companies: "Amazon",
      question: "<p>Undirected graph, n vertices (1..n), edges. Ellaa vertices-ayum <b>exactly oru thadava</b> visit pannura path irukka? true / false.</p>",
      example: "Input: n = 4, edges = [[1,2],[2,3],[3,4],[2,4]]\nOutput: true (1-2-3-4)\nInput: n = 4, edges = [[1,2],[1,3],[1,4]]\nOutput: false (star)",
      approach: "<ol><li>Ovvoru vertex-um start-a try pannrom.</li><li>DFS-la count = visited nodes. count == n aana path kedachachu.</li><li>Unvisited neighbour-ku: visited true, recurse, fail aana visited false (undo).</li><li>Normal DFS visited-a reset pannaadhu; inga reset pannanum yena vera order-la anda node-a use pannalam.</li><li>NP-complete, adhanala exponential dhaan; n ≤ 10 maadhiri constraints.</li></ol>",
      code: `boolean check(int n, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
    boolean[] vis = new boolean[n + 1];
    for (int s = 1; s <= n; s++) {
        vis[s] = true;
        if (dfs(s, 1, n, adj, vis)) return true;
        vis[s] = false;
    }
    return false;
}
boolean dfs(int u, int count, int n, List<List<Integer>> adj, boolean[] vis) {
    if (count == n) return true;
    for (int v : adj.get(u)) {
        if (vis[v]) continue;
        vis[v] = true;
        if (dfs(v, count + 1, n, adj, vis)) return true;
        vis[v] = false;                     // backtrack
    }
    return false;
}`,
      time: "O(n!) worst", space: "O(n + E)",
      followUp: "Faster: bitmask DP dp[mask][v], O(2^n · n^2).",
    },
    {
      no: 14, title: "Word Break - Part 2", source: "GFG: Word Break - Part 2", difficulty: "Hard", pattern: "partition backtracking", scenario: "String-a ellaa valid vazhiyilum cut pannradhu",
      companies: "Amazon, Google",
      question: "<p>Dictionary words and string s. s-a dictionary words-a split panni ezhudha mudiyura <b>ellaa sentences</b>-ayum return pannanum (words space separated).</p>",
      example: "Input: dict = [cat, cats, and, sand, dog], s = \"catsanddog\"\nOutput: [cat sand dog, cats and dog]",
      approach: "<ol><li>Dictionary-a HashSet-la podu, O(1) lookup.</li><li>start index-la irundhu ovvoru end-ku prefix s[start..end) check.</li><li>Dictionary-la irundha cur list-la add, end-la irundhu recurse, remove.</li><li>start == s.length() aana cur words-a join panni add.</li><li>Palindrome Partitioning-oda same skeleton, check mattum maarudhu. Follow-up: \"aaaa...b\" maadhiri input-ku memo (start → list of sentences) podunga.</li></ol>",
      code: `List<String> wordBreak(List<String> dict, String s) {
    Set<String> words = new HashSet<>(dict);
    List<String> res = new ArrayList<>();
    brk(s, 0, words, new ArrayList<>(), res);
    return res;
}
void brk(String s, int start, Set<String> words, List<String> cur, List<String> res) {
    if (start == s.length()) { res.add(String.join(" ", cur)); return; }
    for (int end = start + 1; end <= s.length(); end++) {
        String w = s.substring(start, end);
        if (!words.contains(w)) continue;
        cur.add(w);                         // cut here
        brk(s, end, words, cur, res);
        cur.remove(cur.size() - 1);         // undo
    }
}`,
      time: "O(2^n · n) worst", space: "O(n) stack (+ output)",
    },
    {
      no: 15, title: "Partition array to K subsets", source: "GFG: Partition array to K subsets", difficulty: "Hard", pattern: "bucket filling + pruning", scenario: "Pala buckets-la elements-a distribute pannradhu",
      companies: "Amazon, Google",
      question: "<p>Integer array and k. Array-a k non-empty subsets-a, ellaa subset sum-um equal-a irukura maadhiri split panna mudiyuma? true / false.</p>",
      example: "Input: a = [2,1,4,5,6], k = 3\nOutput: true ([2,4], [1,5], [6])\nInput: a = [2,1,5,5,6], k = 3\nOutput: false",
      approach: "<ol><li>sum % k != 0 aana false. target = sum / k. Max element &gt; target aana false.</li><li>Sort, periya element-la irundha start: periya elements early fail aagum, pruning strong.</li><li>Ovvoru element-ayum k buckets-la ethula podalam nu try: bucket + x ≤ target aana podu, recurse, edu.</li><li>Key pruning: oru <b>empty bucket</b>-la pottu fail aana, matha empty buckets-layum same fail dhaan → break.</li><li>Ellaa elements-um podappatta, total = k × target, so ellaa buckets-um target.</li></ol>",
      code: `boolean isKPartitionPossible(int[] a, int k) {
    int n = a.length, sum = 0;
    for (int x : a) sum += x;
    if (n == 0 || k <= 0 || k > n || sum % k != 0) return false;
    int target = sum / k;
    int[] arr = a.clone();
    Arrays.sort(arr);
    if (arr[n - 1] > target) return false;
    return fill(arr, n - 1, new int[k], target);
}
boolean fill(int[] arr, int idx, int[] bucket, int target) {
    if (idx < 0) return true;                 // ellaam podachu
    for (int b = 0; b < bucket.length; b++) {
        if (bucket[b] + arr[idx] > target) continue;
        bucket[b] += arr[idx];                // choose
        if (fill(arr, idx - 1, bucket, target)) return true;
        bucket[b] -= arr[idx];                // undo
        if (bucket[b] == 0) break;            // empty bucket fail = ellaa empty-um fail
    }
    return false;
}`,
      time: "O(k^n) worst, pruning-naala practical-a fast", space: "O(n + k)",
      followUp: "Bitmask DP: dp[mask] = current bucket fill, O(n · 2^n).",
    },
    {
      no: 16, title: "Remove Invalid Parentheses", source: "GFG: Remove Invalid Parentheses", difficulty: "Hard", pattern: "minimum removals + backtracking", scenario: "Minimum changes count first, apram adhukku ulla ellaa answers",
      companies: "Facebook, Amazon",
      question: "<p>'(' , ')' and letters irukura string. <b>Minimum</b> number of parentheses remove panni valid aakkanum. Ellaa unique valid results-um sorted-a return pannanum.</p>",
      example: "Input: s = \"()())()\"\nOutput: [(())(), ()()()]\nInput: s = \")(\"\nOutput: [\"\"]",
      approach: "<ol><li>First pass: extra '(' (openRem) and match illadha ')' (closeRem) count pannu. Idhu dhaan minimum removals.</li><li>Recursion index i-la: '(' and openRem &gt; 0 aana remove panni try. ')' and closeRem &gt; 0 aana remove panni try.</li><li>Keep option: append, balance update ('(' → +1, ')' → -1). balance &lt; 0 aana prune.</li><li>End-la openRem == closeRem == 0 and balance == 0 aana valid; TreeSet duplicates-a remove panni sort pannum.</li><li>BFS alternative: level by level ore oru char remove, first valid level-la stop.</li></ol>",
      code: `List<String> validParenthesis(String s) {
    int openRem = 0, closeRem = 0;
    for (char ch : s.toCharArray()) {
        if (ch == '(') openRem++;
        else if (ch == ')') { if (openRem > 0) openRem--; else closeRem++; }
    }
    Set<String> res = new TreeSet<>();
    rem(s, 0, openRem, closeRem, 0, new StringBuilder(), res);
    return new ArrayList<>(res);
}
void rem(String s, int i, int openRem, int closeRem, int bal, StringBuilder sb, Set<String> res) {
    if (bal < 0) return;                                   // prune
    if (i == s.length()) {
        if (openRem == 0 && closeRem == 0 && bal == 0) res.add(sb.toString());
        return;
    }
    char ch = s.charAt(i);
    if (ch == '(' && openRem > 0) rem(s, i + 1, openRem - 1, closeRem, bal, sb, res);   // remove
    if (ch == ')' && closeRem > 0) rem(s, i + 1, openRem, closeRem - 1, bal, sb, res);  // remove
    int len = sb.length();
    sb.append(ch);                                         // keep
    int nb = ch == '(' ? bal + 1 : ch == ')' ? bal - 1 : bal;
    rem(s, i + 1, openRem, closeRem, nb, sb, res);
    sb.setLength(len);                                     // undo
}`,
      time: "O(2^n · n)", space: "O(n) stack (+ output)",
    },
  ],
});
