/* Greedy & Intervals: interview questions + GFG problem cards (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>Greedy question-la code chinnadhaa irukkum, aana interviewer kekuradhu <b>\"yen indha choice correct?\"</b> nu dhaan. Ovvoru question-kum mudhalla neengale answer sollunga (sort by start-aa end-aa? counter-example enna?), apram open panni check pannunga. Kadaisila GFG classics: activity selection, fractional knapsack, job sequencing, minimum platforms, Huffman coding ellam irukku.</p>",
  questions: [
    { q: "Greedy algorithm-na enna? Eppo adhu correct-a work aagum?", level: "Easy",
      a: `<p>Greedy-na ovvoru step-layum <b>ippo best-a theriyura choice</b>-a eduthutu, thirumba poi maathama munnaadi poradhu. Cinema queue-la mudhalla mudiyura show-ku ticket edukura maadhiri.</p>
<p>Correct-a irukka rendu property venum: (1) <b>Greedy choice property</b>: local best choice-a eduthaalum oru optimal answer kandippa irukkum. (2) <b>Optimal substructure</b>: andha choice apram meedhi irukura sub-problem-um adhe maadhiri solve aagum. Rendum illana greedy thappu answer kudukkum, appo DP venum.</p>` },
    { q: "Greedy vs Dynamic Programming: eppadi decide pannuvinga?", level: "Medium", askedBy: "Amazon",
      a: `<p>Greedy oru choice mattum eduthu munnaadi pogum (O(n log n) usually). DP ella choices-um try panni best-a store pannum (O(n·W) maadhiri).</p>
<p>Decide panna: 2-3 chinna tricky input-la greedy-a dry run pannunga. Counter-example kidaichaa DP. Example: fractional knapsack greedy (value/weight sort), aana 0/1 knapsack greedy fail aagum: W = 50, items (60,10), (100,20), (120,30). Ratio greedy 60+100 = 160 edukkum, aana optimal 100+120 = 220. Adhanala 0/1-ku DP.</p>` },
    { q: "Coin change-la greedy (periya coin first) eppo fail aagum? Example sollunga.", level: "Medium", askedBy: "Google",
      a: `<p>Indian / US coins {1,2,5,10,20,50,100...} maadhiri <b>canonical</b> system-la greedy correct. Aana arbitrary coins-la fail aagum.</p>
<p>Coins {1,3,4}, amount 6: greedy 4 + 1 + 1 = <b>3 coins</b>. Optimal 3 + 3 = <b>2 coins</b>. Adhanala generic coin change (LeetCode 322) DP dhaan: <code>dp[x] = min(dp[x - c] + 1)</code>. Interviewer \"greedy podhuma?\" nu ketta indha counter-example-a sollunga.</p>` },
    { q: "Greedy correct nu interview-la eppadi prove pannuvinga? (exchange argument)", level: "Hard", askedBy: "Google",
      a: `<p><b>Exchange argument</b>: \"Oru optimal answer O irukku nu vachukonga. Adhula first choice greedy choice illa na, adha greedy choice-a <i>swap</i> panni paarunga. Answer worse aagadhu. Adhanala greedy choice-oda oru optimal answer irukku.\"</p>
<p>Activity selection-ku: O-la first meeting-a earliest-ending meeting-a replace pannalam, yena adhu innum seekiram mudiyudhu, so meedhi meetings-ku clash varadhu. Count maaradhu. Idhe argument-a meedhi meetings-ku repeat (induction). 3-4 line-la idha sonnaa interviewer happy.</p>` },
    { q: "Interval problems-la sort by start vs sort by end: eppo edhu?", level: "Medium", askedBy: "Microsoft",
      a: `<p><b>Sort by start</b>: intervals-a <i>merge / combine</i> pannanum na (Merge Intervals, Insert Interval, meeting rooms count). Start order-la pona, current group-oda end-a mattum track pannina podhum.</p>
<p><b>Sort by end</b>: <i>maximum non-overlapping select</i> pannanum, or <i>minimum remove / arrows</i> (Activity Selection, Non-overlapping Intervals, Burst Balloons). Seekiram mudiyuradha select panna meedhi time adhigama irukkum.</p>
<p>Shortcut: \"evlo keep pannalam / remove pannanum\" = end. \"merge pannu / overlap group\" = start.</p>` },
    { q: "Activity selection-la yen earliest END-a choose pannrom? Earliest start or shortest duration yen thappu?", level: "Medium",
      a: `<p><b>Earliest start</b> counter-example: [1,100], [2,3], [4,5]. Start greedy [1,100] edukkum, count 1. Optimal 2.</p>
<p><b>Shortest duration</b> counter-example: [1,5], [4,7], [6,10]. Shortest [4,7] (length 3) rendaiyum block pannum, count 1. Optimal [1,5],[6,10] = 2.</p>
<p><b>Earliest end</b>-ku counter-example illa: exchange argument vachu prove aagudhu. Adhanala sort by end.</p>` },
    { q: "[1,2] and [2,3] overlap aagudha?", level: "Easy",
      a: `<p>Problem-ku problem maarum, adhanala <b>interviewer kitta clarify pannunga</b>. Merge Intervals (LC 56)-la touching = overlap, so <code>start &lt;= lastEnd</code> merge. Non-overlapping Intervals (LC 435)-la touching ok, so <code>start &gt;= lastEnd</code> keep. GFG Activity Selection / N meetings-la strict: <code>start &gt; lastEnd</code> venum. Minimum Platforms-la arrival == departure aana rendu platform venum.</p>
<p>Indha oru comparison (<code>&lt;</code> vs <code>&lt;=</code>) dhaan interval bugs-oda number one reason.</p>` },
    { q: "Comparator-la (a, b) -> a[1] - b[1] use panna enna problem?", level: "Medium", askedBy: "Amazon",
      a: `<p>Values -2<sup>31</sup> pakkathula irundha subtraction <b>overflow</b> aagi sign flip aagum, sort order thappaagum. Burst Balloons (LC 452)-la idhu exact-a test case-la varum.</p>
<pre class="kit-code"><code>// safe
Arrays.sort(points, (a, b) -&gt; Integer.compare(a[1], b[1]));
// illana
Arrays.sort(points, Comparator.comparingInt(a -&gt; a[1]));</code></pre>` },
    { q: "Merge Intervals-la edge cases enna?", level: "Easy",
      a: `<ul><li>Empty / single interval: adhe return.</li><li>Unsorted input: mudhalla sort by start, illana miss aagum.</li><li>Fully contained [1,10],[2,3]: end = <code>Math.max(lastEnd, end)</code>, just <code>end</code> potta 10 → 3 aagi thappu.</li><li>Touching [1,2],[2,3]: <code>&lt;=</code> vachu merge.</li><li>Duplicates: problem illa, merge aagidum.</li></ul>` },
    { q: "Meeting Rooms II: min-heap vs sweep line (two sorted arrays), edhu better?", level: "Medium", askedBy: "Google, Facebook",
      a: `<p><b>Min-heap</b>: sort by start, heap-la ovvoru room-oda end time. Top end &lt;= current start aana adha poll (room free). Apram current end push. Answer = heap size. O(n log n), O(n).</p>
<p><b>Sweep line</b>: starts[] and ends[] thaniya sort. Two pointers: <code>starts[i] &lt; ends[j]</code> aana rooms++, illana j++ (oru meeting mudinjidhu). Max rooms-a track. Same O(n log n), but code simple, constants kammi.</p>
<p>Heap-oda advantage: <i>edhu room</i> nu assign pannanum na (Meeting Rooms III) heap dhaan venum.</p>` },
    { q: "Sweep line technique-na enna? Maximum overlap count eppadi kandupidippinga?", level: "Medium",
      a: `<p>Ovvoru interval-ayum rendu events-a maathunga: start-la +1, end-la -1. Events-a time order-la sort panni running sum edunga; max running sum = max overlap. Bus stop-la yaar yaar eppo eranguraanga / yeruraanga nu count panra maadhiri.</p>
<pre class="kit-code"><code>int maxOverlap(int[][] iv) {
    List&lt;int[]&gt; ev = new ArrayList&lt;&gt;();
    for (int[] x : iv) { ev.add(new int[]{x[0], 1}); ev.add(new int[]{x[1], -1}); }
    // same time-la end (-1) first, touching overlap illa
    ev.sort((a, b) -&gt; a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    int cur = 0, best = 0;
    for (int[] e : ev) { cur += e[1]; best = Math.max(best, cur); }
    return best;
}</code></pre>
<p>Time range chinnadhaa irundha (0..10<sup>6</sup>) difference array + prefix sum, O(n + range).</p>` },
    { q: "Non-overlapping Intervals (min remove) and Activity Selection-kku enna connection?", level: "Medium",
      a: `<p>Rendum ore problem. Min remove = <code>n - (max non-overlapping keep)</code>. Max keep = activity selection (sort by end, greedy). Burst Balloons (min arrows) kooda adhe: ovvoru selected non-overlapping group-ku oru arrow. Interviewer \"pattern recognise pannuraangala\" nu dhaan check pannuvaanga.</p>` },
    { q: "Insert Interval-la sort pannama O(n)-la eppadi pannuvinga?", level: "Medium", askedBy: "Google",
      a: `<p>Input already sorted and non-overlapping. Moonu phase: (1) newInterval-ku munnaadi mudiyuradhu (<code>end &lt; newStart</code>) ellam add. (2) overlap aagura ellathayum newInterval-la merge: <code>newStart = min, newEnd = max</code>. (3) meedhi ellam add. Ore pass, O(n). Sort panna O(n log n) aagum, adhu interviewer-ku pidikkadhu.</p>` },
    { q: "Rendu sorted interval lists-oda intersection (LC 986) eppadi?", level: "Medium", askedBy: "Facebook",
      a: `<p>Two pointers i, j. Intersection = <code>[max(a.start, b.start), min(a.end, b.end)]</code>, lo &lt;= hi aana add. Apram <b>yaaru seekiram mudiyuraangalo avanga pointer-a move</b> pannunga, yena adhu meedhi intervals-oda overlap aagadhu.</p>
<pre class="kit-code"><code>if (A[i][1] &lt; B[j][1]) i++; else j++;</code></pre>
<p>O(m + n), extra space output mattum.</p>` },
    { q: "Jump Game: DP vs greedy. Greedy eppadi O(n)?", level: "Medium", askedBy: "Amazon",
      a: `<p>DP: <code>can[i]</code> = edhavadhu j &lt; i reach panni i-a thoda mudiyuma, O(n<sup>2</sup>). Greedy: <code>maxReach</code> mattum track pannunga. Ovvoru i-la <code>i &gt; maxReach</code> aana stuck, false. Illana <code>maxReach = max(maxReach, i + nums[i])</code>. maxReach &gt;= n-1 aana true. O(n), O(1).</p>
<p>Jump Game II (min jumps): BFS levels maadhiri. <code>curEnd</code> varaikum current jump-la reach pannalam; adha thaandum podhu jumps++ and <code>curEnd = farthest</code>.</p>` },
    { q: "Gas Station-la yen failure point-ku apram (i+1) irundhu start pannrom?", level: "Hard", askedBy: "Amazon",
      a: `<p>Start s-la irundhu i varaikum tank negative aachu nu vachukonga. s and i-ku naduvula edhu start pannaalum, adhu varaikum tank &gt;= 0 irundhuchu (positive contribution), adha vittutu start panna innum kammi tank. Adhanala s..i edhuvum valid start illa, direct-a i+1-ku jump pannalam.</p>
<p>Plus: <code>sum(gas) &gt;= sum(cost)</code> aana answer kandippa irukkum. Rendum serndhu O(n), O(1).</p>` },
    { q: "Fractional knapsack vs 0/1 knapsack: yen onnu greedy, onnu DP?", level: "Medium",
      a: `<p>Fractional-la item-a udaikkalam (arisi moota maadhiri, venum alavu alli edukkalam). Adhanala best value/weight ratio-a full-a fill pannrom; last item partial. Exchange argument work aagum.</p>
<p>0/1-la udaikka mudiyadhu, so high ratio item edutha meedhi space waste aagalam. Counter-example irukku (W=50 example), adhanala DP O(n·W).</p>` },
    { q: "Huffman coding yen optimal? Prefix-free-na enna?", level: "Hard", askedBy: "Microsoft",
      a: `<p><b>Prefix-free</b>: endha code-um innoru code-oda prefix illa (a=0, b=10, c=11). Adhanala decode panna separator venam.</p>
<p>Greedy: rendu <b>least frequent</b> nodes-a min-heap-la irundhu edhuthu merge pannrom. Kammi frequency chars deep-a (long code) pogum, adhigama varuradhu short code. Exchange argument: optimal tree-la deepest siblings-a least frequent rendu chars-a swap panna cost increase aagadhu. O(n log n).</p>` },
    { q: "Job Sequencing-la slot kandupidikka O(n·maxDeadline) slow. Optimize eppadi?", level: "Hard",
      a: `<p>Profit descending sort, ovvoru job-ayum adhoda deadline-ku munnaadi irukura <b>latest free slot</b>-la podrom. Naive-a backward loop = O(n·D).</p>
<p><b>DSU (Disjoint Set)</b>: <code>parent[t]</code> = t-la or adhuku munnaadi latest free slot. Slot use pannina <code>parent[t] = t - 1</code> union. find with path compression, almost O(1). Total O(n log n) (sort dominate pannum). Alternative: TreeSet of free slots, <code>floor(deadline)</code>.</p>` },
    { q: "Lemonade Change-la customer 20 kudutha yen 10+5 first, 5+5+5 later?", level: "Easy",
      a: `<p>5 rupees note dhaan ellarukkum (10 and 20 customers) change kudukka use aagum, 10 note 20-ku mattum. Adhanala more flexible aana 5-a save pannrom, 10-a mudhalla spend pannrom. Idhu dhaan greedy choice: \"less useful resource-a first use pannu\".</p>` },
    { q: "Candy (LC 135) yen two pass? Ore pass podhadha?", level: "Hard", askedBy: "Amazon",
      a: `<p>Ovvoru child-um left neighbour and right neighbour rendu condition-um satisfy pannanum. Left → right pass: <code>rating[i] &gt; rating[i-1]</code> aana <code>c[i] = c[i-1] + 1</code>. Right → left pass: <code>rating[i] &gt; rating[i+1]</code> aana <code>c[i] = max(c[i], c[i+1] + 1)</code>. Ore pass-la decreasing slope-oda length theriyadhu, so second pass venum. O(n), O(n). O(1) space slope-counting version kooda irukku (follow-up).</p>` },
    { q: "Intervals stream-a vandha (Data Stream as Disjoint Intervals) enna data structure?", level: "Hard", askedBy: "Google",
      a: `<p>Ovvoru add-kum full sort pannina O(n log n) per op. Better: <code>TreeMap&lt;Integer, Integer&gt;</code> start → end. Pudhu value/interval vandha <code>floorKey</code> and <code>ceilingKey</code> paathu left and right neighbours-oda merge pannunga. Add O(log n), list return O(k).</p>` },
    { q: "Dry run: Minimum Platforms, arr = [900, 940, 950], dep = [910, 1200, 1120]. Answer?", level: "Easy",
      a: `<p>Sort: arr = [900,940,950], dep = [910,1120,1200]. 900 vandhuchu, platforms 0→1. 940 &gt; 910, so oru train poiduchu: 1→0, then 940 varudhu 0→1. 950 &lt;= 1120, 1→2. Max = <b>2</b>.</p>` },
    { q: "Partition Labels greedy eppadi work aagudhu?", level: "Medium", askedBy: "Amazon",
      a: `<p>First pass: ovvoru char-oda <code>last[c]</code> index. Second pass: <code>end = max(end, last[s[i]])</code>. <code>i == end</code> aana current partition close, size add. Idhu actually oru intervals merge dhaan: ovvoru char = [first, last] interval, overlapping intervals merge panna partitions kidaikkum. O(n), O(26).</p>` },
    { q: "Greedy solution-la common bugs enna?", level: "Easy",
      a: `<ul><li>Sort pannave marandhuduvaanga, or thappu key-la sort.</li><li><code>&lt;</code> vs <code>&lt;=</code> touching case.</li><li>Comparator subtraction overflow.</li><li>Merge-la <code>Math.max</code> illama end overwrite.</li><li>Counter-example check pannama greedy apply pannradhu (coin change, 0/1 knapsack).</li><li>Sum overflow (ropes cost, profits): <code>long</code> use pannunga.</li></ul>` },
    { q: "Greedy problem-a interview-la 30 second-la eppadi explain pannuvinga?", level: "Easy",
      a: `<p>\"Brute force-na ella subsets / orders try pannanum, exponential. Aana inga oru greedy choice irukku: <i>[sort key]</i>-la sort panni ovvoru step-la <i>[choice]</i> edukkalam. Yen correct-na, optimal answer-la vera choice irundhaa adha idhoda swap panna answer worse aagadhu. Sort O(n log n), scan O(n), extra space O(1) or heap O(n). Edge cases: empty, touching intervals, duplicates, overflow.\"</p>` },
  ],
  gfg: [
    {
      no: 1, title: "Activity Selection", source: "GFG: Activity Selection", difficulty: "Easy", pattern: "sort by end", scenario: "Maximum non-overlapping intervals select pannanum", mustDo: true, companies: "Amazon, Flipkart, Microsoft",
      question: "<p><code>start[]</code> and <code>finish[]</code> kudupaanga. Oru aal ore time-la oru activity dhaan pannalam. Maximum evlo activities pannalam? Next activity-oda start, previous finish-a vida <b>strictly periya</b>-va irukkanum.</p>",
      example: "Input: start = [1,3,0,5,8,5], finish = [2,4,6,7,9,9]\nOutput: 4\nWhy: (1,2), (3,4), (5,7), (8,9)",
      approach: "<ol><li>Brute force: ella subsets check, O(2^n).</li><li>Greedy: finish time-la sort. Seekiram mudiyura activity-a eduthaa meedhi time maximum.</li><li><code>lastEnd = -1</code>. Ovvoru activity-kum <code>start &gt; lastEnd</code> aana count++, <code>lastEnd = finish</code>.</li><li>Dry run: sorted (1,2),(3,4),(0,6),(5,7),(8,9),(5,9). lastEnd -1→2→4, (0,6) skip, 4→7, 7→9. Count 4.</li></ol>",
      code: `int activitySelection(int[] start, int[] finish) {
    int n = start.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    // finish time-la sort pannrom
    Arrays.sort(idx, (a, b) -> Integer.compare(finish[a], finish[b]));
    int count = 0, lastEnd = -1;
    for (int i : idx) {
        if (start[i] > lastEnd) { // clash illa, eduthukko
            count++;
            lastEnd = finish[i];
        }
    }
    return count;
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "Weighted activity (ovvoru activity-kum profit) na greedy fail: sort by end + binary search + DP (Weighted Job Scheduling).",
    },
    {
      no: 2, title: "N meetings in one room", source: "GFG: N meetings in one room", difficulty: "Easy", pattern: "sort by end", scenario: "Selected meetings-oda order-um venum", mustDo: true, companies: "Amazon, Microsoft, Flipkart",
      question: "<p>Oru meeting room, N meetings (<code>S[i]</code>, <code>F[i]</code>). Maximum meetings nadathanum; edhu edhu nadakkum nu 1-based index list return pannunga (finish order-la). Same finish-na chinna index first.</p>",
      example: "Input: S = [1,3,0,5,8,5], F = [2,4,6,7,9,9]\nOutput: [1,2,4,5]",
      approach: "<ol><li>Activity selection adhe; ippo count-ku badhila index store pannrom.</li><li>Sort (finish, index). Tie-la index chinnadhu first: stable answer.</li><li><code>S[i] &gt; lastEnd</code> aana list-la <code>i + 1</code> add.</li></ol>",
      code: `List<Integer> maxMeetings(int[] S, int[] F) {
    int n = S.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (a, b) -> F[a] != F[b] ? Integer.compare(F[a], F[b]) : Integer.compare(a, b));
    List<Integer> res = new ArrayList<>();
    int lastEnd = -1;
    for (int i : idx) {
        if (S[i] > lastEnd) {
            res.add(i + 1); // 1-based index
            lastEnd = F[i];
        }
    }
    return res;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 3, title: "Minimum number of Coins", source: "GFG: Minimum number of Coins", difficulty: "Easy", pattern: "largest first", scenario: "Canonical coin system-la greedy", companies: "Paytm, Amazon",
      question: "<p>Indian currency {1, 2, 5, 10, 20, 50, 100, 200, 500, 2000} unlimited-a irukku. Value <code>N</code>-a minimum notes/coins-la kudukkanum; use panna denominations-a descending order-la return pannunga.</p>",
      example: "Input: N = 43\nOutput: [20, 20, 2, 1]",
      approach: "<ol><li>Periya denomination-la irundhu start. <code>N &gt;= coin</code> irukkura varaikkum adha eduthu N-la kazhikkalam.</li><li>Indha set canonical, adhanala greedy optimal. {1,3,4} maadhiri set-la DP venum (interview-la idha sollunga).</li><li>Dry run 43: 20 → 23, 20 → 3, 2 → 1, 1 → 0.</li></ol>",
      code: `List<Integer> minPartition(int N) {
    int[] coins = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};
    List<Integer> res = new ArrayList<>();
    for (int c : coins) {
        while (N >= c) { // indha coin evlo mudiyumo avlo
            res.add(c);
            N -= c;
        }
    }
    return res;
}`,
      time: "O(N / smallest) worst, practically O(answer)", space: "O(1) extra",
      followUp: "Arbitrary coins-na? DP: dp[x] = min(dp[x - c] + 1), O(N·k).",
    },
    {
      no: 4, title: "Maximize Toys", source: "GFG: Maximize Toys", difficulty: "Easy", pattern: "cheapest first", scenario: "Budget-kulla maximum items", 
      question: "<p>Toys-oda prices <code>arr[]</code>, budget <code>K</code>. Maximum evlo toys vaangalam?</p>",
      example: "Input: arr = [1,12,5,111,200,1000,10], K = 50\nOutput: 4\nWhy: 1 + 5 + 10 + 12 = 28 <= 50",
      approach: "<ol><li>Count maximize pannanum, so cheapest toys first. Sort ascending.</li><li>Running sum <code>K</code>-a thaandura varaikkum count++.</li><li>Exchange: costly toy-a cheap toy-oda replace panna budget kammi aagum, count maaradhu.</li></ol>",
      code: `int toyCount(int[] arr, int K) {
    Arrays.sort(arr);
    long spent = 0;
    int count = 0;
    for (int p : arr) {
        if (spent + p > K) break; // budget thaandudhu
        spent += p;
        count++;
    }
    return count;
}`,
      time: "O(n log n)", space: "O(1)",
    },
    {
      no: 5, title: "Shop in Candy Store", source: "GFG: Shop in Candy Store", difficulty: "Easy", pattern: "two ends greedy", scenario: "Buy one, get K free offer", companies: "Microsoft",
      question: "<p>N candies, prices <code>candies[]</code>. Ovvoru candy vaangum podhu, K vera candies free-a edukkalam. Ella candies-um vaanga <b>minimum</b> and <b>maximum</b> cost enna?</p>",
      example: "Input: candies = [3,2,1,4], K = 2\nOutput: [3, 7]\nWhy: min: 1 vaangu (3,4 free), 2 vaangu = 3. max: 4 vaangu (1,2 free), 3 vaangu = 7.",
      approach: "<ol><li>Sort. Min-ku: left-la irundhu cheapest vaangu, right end-la irundhu K costly free. <code>i++</code>, <code>j -= K</code>.</li><li>Max-ku: right-la irundhu costliest vaangu, left-la irundhu K cheap free.</li><li><code>i &lt;= j</code> irukkura varaikkum loop.</li></ol>",
      code: `int[] candyStore(int[] candies, int K) {
    int[] a = candies.clone();
    Arrays.sort(a);
    int n = a.length;
    int minCost = 0;
    for (int i = 0, j = n - 1; i <= j; i++, j -= K) minCost += a[i]; // cheap vaangu, costly free
    int maxCost = 0;
    for (int i = 0, j = n - 1; i <= j; j--, i += K) maxCost += a[j]; // costly vaangu, cheap free
    return new int[]{minCost, maxCost};
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 6, title: "Minimum Cost of ropes", source: "GFG: Minimum Cost of ropes", difficulty: "Easy", pattern: "min-heap greedy", scenario: "Rendu chinnadha merge pannu (Huffman style)", mustDo: true, companies: "Amazon, Google, Microsoft",
      question: "<p>N ropes-oda lengths. Rendu ropes join panna cost = rendoda length sum. Ella ropes-ayum ore rope-a join panna minimum total cost?</p>",
      example: "Input: arr = [4,3,2,6]\nOutput: 29\nWhy: 2+3=5, 4+5=9, 6+9=15; 5+9+15 = 29",
      approach: "<ol><li>Mudhalla join panna rope-oda length aduthaduthu ella join-layum thirumba add aagum. Adhanala chinna ropes-a first join pannanum.</li><li>Min-heap: rendu smallest poll, sum cost-la add, sum-a thirumba push.</li><li>Heap size 1 aagura varaikkum. Sum overflow aagalam, <code>long</code>.</li></ol>",
      code: `long minCost(long[] arr) {
    PriorityQueue<Long> pq = new PriorityQueue<>();
    for (long x : arr) pq.add(x);
    long cost = 0;
    while (pq.size() > 1) {
        long a = pq.poll(), b = pq.poll(); // rendu chinna ropes
        cost += a + b;
        pq.add(a + b);
    }
    return cost;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 7, title: "Chocolate Distribution Problem", source: "GFG: Chocolate Distribution Problem", difficulty: "Easy", pattern: "sort + fixed window", scenario: "Max - min difference minimize", companies: "Flipkart",
      question: "<p>N packets-la chocolates <code>a[]</code>. M students-ku ovvoruthanukkum oru packet. Kudutha packets-la max - min minimum-a irukkanum. Adha return pannunga.</p>",
      example: "Input: a = [3,4,1,9,56,7,9,12], M = 5\nOutput: 6\nWhy: sorted [1,3,4,7,9,9,12,56], window [3,4,7,9,9] -> 9 - 3",
      approach: "<ol><li>Sort pannina, best M packets kandippa <b>continuous</b> window-a irukkum (naduvula oru value-a skip panna difference kurayadhu).</li><li>Size M window ellathayum paarunga: <code>a[i + M - 1] - a[i]</code>, min edunga.</li></ol>",
      code: `int findMinDiff(int[] a, int M) {
    if (M == 0 || a.length == 0) return 0;
    int[] b = a.clone();
    Arrays.sort(b);
    int best = Integer.MAX_VALUE;
    for (int i = 0; i + M - 1 < b.length; i++) {
        best = Math.min(best, b[i + M - 1] - b[i]); // window max - min
    }
    return best;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 8, title: "Largest number possible", source: "GFG: Largest number possible", difficulty: "Easy", pattern: "digit greedy", scenario: "Digits sum fixed, number maximize", companies: "Amazon",
      question: "<p>N digits and digit sum S kudupaanga. Adha satisfy pannura <b>largest</b> N-digit number return pannunga; mudiyalana \"-1\".</p>",
      example: "Input: N = 2, S = 9\nOutput: 90\nInput: N = 3, S = 20\nOutput: 992",
      approach: "<ol><li>S &gt; 9·N aana impossible. S == 0 aana N == 1-ku mattum \"0\" (illana leading zero), else \"-1\".</li><li>Left-la irundhu ovvoru position-layum <code>min(9, S)</code> podunga, S kurainjidum. Left digit periyadhaa irundha number periyadhu.</li></ol>",
      code: `String findLargest(int N, int S) {
    if (S == 0) return N == 1 ? "0" : "-1";
    if (S > 9 * N) return "-1";
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < N; i++) {
        int d = Math.min(9, S); // mudinja alavu periya digit
        sb.append(d);
        S -= d;
    }
    return sb.toString();
}`,
      time: "O(N)", space: "O(N)",
    },
    {
      no: 9, title: "Fractional Knapsack", source: "GFG: Fractional Knapsack", difficulty: "Medium", pattern: "sort by ratio", scenario: "Items-a udaikkalam", mustDo: true, companies: "Amazon, Microsoft, Flipkart",
      question: "<p><code>val[]</code>, <code>wt[]</code>, bag capacity W. Item-a fraction-a edukkalam. Maximum total value enna?</p>",
      example: "Input: val = [60,100,120], wt = [10,20,30], W = 50\nOutput: 240.0\nWhy: 60 + 100 + (20/30)·120 = 240",
      approach: "<ol><li>Value/weight ratio descending sort: per kg best item first.</li><li>Full-a podhum na full edu, W kurai. Illana meedhi W alavu fraction edu, break.</li><li>Ratio compare panna division badhila cross multiply (<code>val[a]·wt[b]</code>) safe, long use.</li></ol>",
      code: `double fractionalKnapsack(int[] val, int[] wt, int W) {
    int n = val.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    // ratio descending: val[a]/wt[a] > val[b]/wt[b]
    Arrays.sort(idx, (a, b) -> Long.compare((long) val[b] * wt[a], (long) val[a] * wt[b]));
    double total = 0;
    int cap = W;
    for (int i : idx) {
        if (cap == 0) break;
        if (wt[i] <= cap) { total += val[i]; cap -= wt[i]; }
        else { total += (double) val[i] * cap / wt[i]; cap = 0; } // fraction
    }
    return total;
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "0/1 version-na greedy fail, DP O(n·W).",
    },
    {
      no: 10, title: "Minimum Platforms", source: "GFG: Minimum Platforms", difficulty: "Medium", pattern: "sweep line (two sorted arrays)", scenario: "Ore time-la evlo overlap", mustDo: true, companies: "Amazon, Microsoft, Goldman Sachs, Walmart",
      question: "<p>Railway station-la trains-oda <code>arr[]</code> and <code>dep[]</code> times. Endha train-um wait pannama irukka minimum evlo platforms venum? Oru train arrival time == innoru train departure time aana rendukkum thaniya platform venum.</p>",
      example: "Input: arr = [900,940,950,1100,1500,1800], dep = [910,1200,1120,1130,1900,2000]\nOutput: 3",
      approach: "<ol><li>Brute force: ovvoru train-kum evlo trains overlap nu count, O(n^2).</li><li>Arrival and departure thaniya sort. Endha train edhu nu mukkiyam illa, count mattum podhum.</li><li>Two pointers: <code>arr[i] &lt;= dep[j]</code> aana pudhu train vandhuchu, platforms++, i++. Illana oru train poiduchu, platforms--, j++.</li><li>Max platforms track. <code>&lt;=</code> yena same time-la arrival first count aaganum.</li></ol>",
      code: `int findPlatform(int[] arr, int[] dep) {
    int[] a = arr.clone(), d = dep.clone();
    Arrays.sort(a);
    Arrays.sort(d);
    int n = a.length, i = 0, j = 0, cur = 0, best = 0;
    while (i < n) {
        if (a[i] <= d[j]) { cur++; i++; } // pudhu train, platform venum
        else { cur--; j++; }             // oru train kilambiduchu
        best = Math.max(best, cur);
    }
    return best;
}`,
      time: "O(n log n)", space: "O(n) (clone; in-place sort panna O(1))",
      followUp: "Times 0..2359 range-la mattum na difference array, O(n + 2400).",
    },
    {
      no: 11, title: "Job Sequencing Problem", source: "GFG: Job Sequencing Problem", difficulty: "Medium", pattern: "profit sort + latest free slot (DSU)", scenario: "Deadline-kulla profit maximize", mustDo: true, companies: "Amazon, Microsoft, Flipkart",
      question: "<p>Ovvoru job-kum <code>deadline[i]</code> and <code>profit[i]</code>. Ovvoru job-um 1 unit time; ore time-la oru job dhaan. Deadline-kulla mudicha mattum profit. Maximum jobs count and maximum profit <code>[count, profit]</code> return pannunga.</p>",
      example: "Input: deadline = [4,1,1,1], profit = [20,10,40,30]\nOutput: [2, 60]\nWhy: profit 40 job slot 1-la, profit 20 job slot 4-la",
      approach: "<ol><li>Profit descending sort: periya profit job-ku first chance.</li><li>Andha job-a adhoda deadline-ku munnaadi irukkura <b>latest free slot</b>-la podunga, so early slots matra jobs-ku meedhi irukkum.</li><li>Free slot fast-a kandupidikka DSU: <code>parent[t]</code> = t or adhuku munnaadi latest free slot. Use pannina <code>parent[t] = t - 1</code>. Slot 0 = free slot illa.</li></ol>",
      code: `int[] jobSequencing(int[] deadline, int[] profit) {
    int n = deadline.length, maxD = 0;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) { idx[i] = i; maxD = Math.max(maxD, deadline[i]); }
    Arrays.sort(idx, (a, b) -> Integer.compare(profit[b], profit[a])); // profit desc
    int[] parent = new int[maxD + 1];
    for (int t = 0; t <= maxD; t++) parent[t] = t;
    int count = 0, total = 0;
    for (int i : idx) {
        int slot = find(parent, deadline[i]);
        if (slot > 0) {               // free slot kidaichudhu
            count++;
            total += profit[i];
            parent[slot] = slot - 1;  // adutha murai munnaadi slot-ku po
        }
    }
    return new int[]{count, total};
}
int find(int[] parent, int x) {
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
}`,
      time: "O(n log n)", space: "O(n + maxDeadline)",
    },
    {
      no: 12, title: "Huffman Encoding", source: "GFG: Huffman Encoding", difficulty: "Medium", pattern: "min-heap merge", scenario: "Optimal prefix-free code", companies: "Amazon, Microsoft, Morgan Stanley",
      question: "<p>String S-oda distinct chars and avanga frequencies <code>f[]</code>. Huffman tree build panni, <b>preorder</b> traversal-la ovvoru leaf-oda code (left = 0, right = 1) list return pannunga. Same frequency-na munnaadi vandhadhu left-la.</p>",
      example: "Input: S = \"abcdef\", f = [5,9,12,13,16,45]\nOutput: [0, 100, 101, 1100, 1101, 111]",
      approach: "<ol><li>Ovvoru char-um oru leaf node, min-heap-la podunga (freq, apram insertion order).</li><li>Rendu smallest poll: first = left, second = right; pudhu node freq = sum, push.</li><li>Oru node mattum aagura varaikkum repeat. Apram preorder DFS, path string-a code-a add.</li><li>Kammi freq chars deep-a pogum, so total bits minimum.</li></ol>",
      code: `static class HNode {
    int freq, order;
    HNode left, right;
    HNode(int freq, int order) { this.freq = freq; this.order = order; }
}
List<String> huffmanCodes(String S, int[] f) {
    int n = f.length;
    PriorityQueue<HNode> pq = new PriorityQueue<>((a, b) ->
        a.freq != b.freq ? Integer.compare(a.freq, b.freq) : Integer.compare(a.order, b.order));
    for (int i = 0; i < n; i++) pq.add(new HNode(f[i], i));
    int order = n;
    while (pq.size() > 1) {
        HNode l = pq.poll(), r = pq.poll(); // rendu chinna freq
        HNode p = new HNode(l.freq + r.freq, order++);
        p.left = l; p.right = r;
        pq.add(p);
    }
    List<String> res = new ArrayList<>();
    HNode root = pq.poll();
    if (root != null && root.left == null) res.add("0"); // ore char mattum
    else preorder(root, "", res);
    return res;
}
void preorder(HNode node, String code, List<String> res) {
    if (node == null) return;
    if (node.left == null && node.right == null) { res.add(code); return; }
    preorder(node.left, code + "0", res);
    preorder(node.right, code + "1", res);
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 13, title: "Smallest number", source: "GFG: Smallest number", difficulty: "Medium", pattern: "digit greedy from right", scenario: "Digits sum fixed, number minimize", companies: "Amazon",
      question: "<p>Digit sum S and digits count D. Adha satisfy pannura <b>smallest</b> D-digit number (leading zero illa). Mudiyalana \"-1\".</p>",
      example: "Input: S = 9, D = 2\nOutput: 18\nInput: S = 20, D = 3\nOutput: 299",
      approach: "<ol><li>S &gt; 9·D aana impossible.</li><li>First digit-ku kandippa 1 reserve pannunga (<code>S -= 1</code>).</li><li>Right side-la irundhu ovvoru position-layum <code>min(9, S)</code>: periya digits right-la pona number chinnadhaa irukkum.</li><li>Meedhi S + 1 first digit.</li><li>Dry run S=20, D=3: S=19, last 9 (S=10), middle 9 (S=1), first 1+1=2 → 299.</li></ol>",
      code: `String smallestNumber(int S, int D) {
    if (S == 0) return D == 1 ? "0" : "-1";
    if (S > 9 * D) return "-1";
    int[] digits = new int[D];
    S -= 1; // first digit-ku 1 reserve
    for (int i = D - 1; i > 0; i--) {
        int d = Math.min(9, S);
        digits[i] = d;
        S -= d;
    }
    digits[0] = S + 1;
    StringBuilder sb = new StringBuilder();
    for (int d : digits) sb.append(d);
    return sb.toString();
}`,
      time: "O(D)", space: "O(D)",
    },
    {
      no: 14, title: "Max length chain", source: "GFG: Max length chain", difficulty: "Medium", pattern: "sort by end", scenario: "Pairs chain (activity selection disguise)", companies: "Amazon",
      question: "<p>N pairs (a, b), a &lt; b. Pair (c, d) chain-la (a, b)-ku apram varalam if <code>b &lt; c</code>. Longest chain length enna? Endha order-la venaa edukkalam.</p>",
      example: "Input: pairs = [[5,24],[39,60],[15,28],[27,40],[50,90]]\nOutput: 3\nWhy: [5,24] -> [27,40] -> [50,90]",
      approach: "<ol><li>DP (LIS style) O(n^2) work aagum, aana idhu activity selection dhaan.</li><li>Second value (end)-la sort. <code>pair[0] &gt; lastEnd</code> aana chain-la add, <code>lastEnd = pair[1]</code>.</li></ol>",
      code: `int maxChainLen(int[][] pairs) {
    int[][] p = pairs.clone();
    Arrays.sort(p, (x, y) -> Integer.compare(x[1], y[1])); // end-la sort
    int count = 0;
    long lastEnd = Long.MIN_VALUE;
    for (int[] pr : p) {
        if (pr[0] > lastEnd) { count++; lastEnd = pr[1]; }
    }
    return count;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 15, title: "Police and Thieves", source: "GFG: Police and Thieves", difficulty: "Medium", pattern: "two pointers greedy", scenario: "Nearest match pairing", companies: "Amazon, Flipkart",
      question: "<p>Array-la ovvoru cell 'P' (police) or 'T' (thief). Oru police oru thief-a mattum pidikkalam, distance <code>&lt;= K</code> irundha. Maximum evlo thieves pidikkalam?</p>",
      example: "Input: arr = ['P','T','T','P','T'], K = 1\nOutput: 2",
      approach: "<ol><li>Police indices and thief indices thaniya list (rendum sorted aagidum).</li><li>Two pointers: <code>|pol[i] - thf[j]| &lt;= K</code> aana catch, i++, j++.</li><li>Illana yaaru left-la irukkaangalo avanga pointer move: avangaluku right-la matra yaarum match aaga maattaanga.</li></ol>",
      code: `int catchThieves(char[] arr, int K) {
    List<Integer> pol = new ArrayList<>(), thf = new ArrayList<>();
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == 'P') pol.add(i); else thf.add(i);
    }
    int i = 0, j = 0, caught = 0;
    while (i < pol.size() && j < thf.size()) {
        int p = pol.get(i), t = thf.get(j);
        if (Math.abs(p - t) <= K) { caught++; i++; j++; }
        else if (p < t) i++;   // police romba left-la, adutha police
        else j++;              // thief romba left-la, adutha thief
    }
    return caught;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 16, title: "Minimize the Heights II", source: "GFG: Minimize the Heights II", difficulty: "Medium", pattern: "sort + split point", scenario: "Ovvoru element-kum +K or -K, range minimize", mustDo: true, companies: "Adobe, Microsoft",
      question: "<p>Towers heights <code>arr[]</code> and K. Ovvoru tower-um kandippa K increase or K decrease pannanum; height negative aaga koodadhu. Max - min minimum enna?</p>",
      example: "Input: arr = [1,5,8,10], K = 2\nOutput: 5\nWhy: [3,3,6,8] -> 8 - 3",
      approach: "<ol><li>Sort. Optimal-la oru split point i irukkum: left part (0..i-1) ellam +K, right part (i..n-1) ellam -K.</li><li>Appo min = <code>min(a[0] + K, a[i] - K)</code>, max = <code>max(a[i-1] + K, a[n-1] - K)</code>.</li><li><code>a[i] - K &lt; 0</code> aana skip (negative height). Initial ans = <code>a[n-1] - a[0]</code> (ellarum same direction).</li></ol>",
      code: `int getMinDiff(int[] arr, int K) {
    int n = arr.length;
    if (n <= 1) return 0;
    int[] a = arr.clone();
    Arrays.sort(a);
    int ans = a[n - 1] - a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] - K < 0) continue; // negative aaga koodadhu
        int mn = Math.min(a[0] + K, a[i] - K);
        int mx = Math.max(a[i - 1] + K, a[n - 1] - K);
        ans = Math.min(ans, mx - mn);
    }
    return ans;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 17, title: "Minimum Cost to cut a board into squares", source: "GFG: Minimum Cost to cut a board into squares", difficulty: "Medium", pattern: "costliest cut first", scenario: "Cut cost pieces count-ala multiply aagum", companies: "Amazon",
      question: "<p>m × n board. <code>X[]</code> = vertical cut costs (m-1), <code>Y[]</code> = horizontal cut costs (n-1). Oru cut-oda cost = adhoda cost × adhu cross pannura pieces count. 1×1 squares aakka minimum total cost?</p>",
      example: "Input: m = 6, n = 4, X = [2,1,3,1,4], Y = [4,1,2]\nOutput: 42",
      approach: "<ol><li>Oru cut late-a pannina adhu adhigama pieces-a cross pannum, cost multiply aagum. Adhanala <b>costliest cut first</b>.</li><li>Rendu arrays-um descending sort, merge maadhiri compare.</li><li>Vertical cut = cost × horizontal pieces, apram vertical pieces++. Horizontal-ku opposite.</li></ol>",
      code: `long minimumCostOfBreaking(int[] X, int[] Y) {
    int[] x = X.clone(), y = Y.clone();
    Arrays.sort(x);
    Arrays.sort(y);
    int i = x.length - 1, j = y.length - 1; // periya cost-la irundhu
    long hPieces = 1, vPieces = 1, cost = 0;
    while (i >= 0 || j >= 0) {
        if (j < 0 || (i >= 0 && x[i] >= y[j])) {
            cost += (long) x[i--] * hPieces; // vertical cut
            vPieces++;
        } else {
            cost += (long) y[j--] * vPieces; // horizontal cut
            hPieces++;
        }
    }
    return cost;
}`,
      time: "O(m log m + n log n)", space: "O(m + n)",
    },
    {
      no: 18, title: "Water the plants", source: "GFG: Water the plants", difficulty: "Hard", pattern: "interval covering (jump game II style)", scenario: "Minimum intervals vachu full range cover", companies: "Amazon",
      question: "<p>Gallery length n. <code>gallery[i]</code> = position i-la irukkura sprinkler-oda range (-1 na sprinkler illa). Range r-na adhu [i - r, i + r] water pannum. 0..n-1 full-a cover panna minimum sprinklers? Mudiyalana -1.</p>",
      example: "Input: gallery = [-1,2,2,-1,0,0]\nOutput: 2\nWhy: index 2 covers [0,4], index 5 covers [5,5]",
      approach: "<ol><li>Ovvoru sprinkler-um oru interval. <code>reach[l]</code> = l-la start aagura intervals-la farthest right end.</li><li>Jump Game II maadhiri: <code>target</code> = innum cover aagadha first index. <code>l &lt;= target</code> irukkura ella intervals-layum best right end edu.</li><li><code>best &lt; target</code> aana gap, -1. Illana count++, <code>target = best + 1</code>.</li></ol>",
      code: `int minSprinklers(int[] gallery) {
    int n = gallery.length;
    int[] reach = new int[n];
    Arrays.fill(reach, -1);
    for (int i = 0; i < n; i++) {
        if (gallery[i] < 0) continue;
        int l = Math.max(0, i - gallery[i]);
        int r = Math.min(n - 1, i + gallery[i]);
        reach[l] = Math.max(reach[l], r);
    }
    int target = 0, i = 0, count = 0;
    while (target < n) {
        int best = -1;
        while (i < n && i <= target) { best = Math.max(best, reach[i]); i++; }
        if (best < target) return -1; // gap irukku
        count++;
        target = best + 1;
    }
    return count;
}`,
      time: "O(n)", space: "O(n)",
      followUp: "LeetCode 1326 (Minimum Number of Taps) idhe problem.",
    },
  ],
});
