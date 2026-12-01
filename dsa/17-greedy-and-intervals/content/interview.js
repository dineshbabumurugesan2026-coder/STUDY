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
