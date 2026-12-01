/* Greedy & Intervals: important interview problems, Easy -> Medium -> Hard. */
DSAKit.problems([
  {
    no: 1, title: "Assign Cookies", source: "LeetCode 455", difficulty: "Easy", pattern: "sort both + two pointers", scenario: "Chinna demand-a chinna supply vachu first satisfy pannu", mustDo: true, companies: "Amazon",
    question: "<p>Kids-oda greed factor array <code>g</code>, cookies size array <code>s</code> kudupaanga. Oru kid-ku oru cookie mattum; <code>s[j] &gt;= g[i]</code> aana dhaan andha kid happy. Maximum evlo kids-a happy pannalaam nu return pannanum.</p>",
    example: "Input: g = [1,2,3], s = [1,1]\nOutput: 1\nWhy: rendu cookie-um size 1, greed 1 kid-ku mattum dhaan podhum.",
    approach: "<ol><li><b>Brute force:</b> ovvoru kid-ku ella cookie-um try panni best matching thedradhu: O(n·m), plus wrong choice panna periya cookie waste aagum.</li><li><b>Greedy idea:</b> rendu array-um sort pannu. Chinna greed kid-ku, avanai satisfy panra <b>chinna</b> cookie-a kudu. Periya cookie-a periya greed kid-ku save panrom. Tiffin box maadhiri: chinna pasi irukkuravanukku chinna box podhum.</li><li>Pointer <code>i</code> (kids), <code>j</code> (cookies). <code>s[j] &gt;= g[i]</code> na <code>i++</code> (kid happy), eppovume <code>j++</code> (cookie use aachu illa too small).</li><li><b>Dry run:</b> g=[1,2,3], s=[1,1]: s[0]=1 &gt;= g[0]=1, i 0→1. s[1]=1 &lt; g[1]=2, j mattum move. j end, answer i = 1.</li></ol>",
    code: `int findContentChildren(int[] g, int[] s) {
    Arrays.sort(g);
    Arrays.sort(s);
    int i = 0, j = 0;
    while (i < g.length && j < s.length) {
        if (s[j] >= g[i]) i++; // indha cookie podhum, kid happy
        j++;                    // cookie use aachu illa romba chinnadhu
    }
    return i;
}`,
    time: "O(n log n + m log m)", space: "O(1) extra (sort apart)",
    followUp: "Oru kid-ku multiple cookies sum panni kudukkalaam na? Apo idhu bin-packing maadhiri aagum, greedy guarantee illa.",
  },
  {
    no: 2, title: "Lemonade Change", source: "LeetCode 860", difficulty: "Easy", pattern: "greedy simulation", scenario: "Periya denomination-a first use pannu", mustDo: true, companies: "Amazon, Google",
    question: "<p>Lemonade price 5. Customers queue-la <code>bills[i]</code> (5, 10 illa 20) kudupaanga. Start-la kaila change illa. Ellarukkum correct change kudukka mudiyuma nu <code>true/false</code> return pannanum.</p>",
    example: "Input: bills = [5,5,5,10,20]\nOutput: true\nWhy: 10-ku oru 5 change; 20-ku 10 + 5 change.",
    approach: "<ol><li>5 and 10 notes count mattum track pannu (20 change-a use aagadhu).</li><li>5 vandha <code>five++</code>. 10 vandha oru 5 venum.</li><li>20 vandha 15 change: <b>greedy</b>-a first <code>10 + 5</code> try pannu, illana <code>5+5+5</code>. Yen? 5 rupee note dhaan flexible, adha save pannanum. Bus conductor kooda chillarai-a save pannuvaar!</li><li><b>Dry run:</b> [5,5,5,10,20]: five 0→1→2→3; 10 vandhadhu five 3→2, ten 0→1; 20 vandhadhu ten 1→0, five 2→1. Ellam ok, true.</li></ol>",
    code: `boolean lemonadeChange(int[] bills) {
    int five = 0, ten = 0;
    for (int b : bills) {
        if (b == 5) five++;
        else if (b == 10) {
            if (five == 0) return false;
            five--; ten++;
        } else {
            if (ten > 0 && five > 0) { ten--; five--; } // 10 + 5 first, 5-a save pannu
            else if (five >= 3) five -= 3;
            else return false;
        }
    }
    return true;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 3, title: "Meeting Rooms", source: "LeetCode 252", difficulty: "Easy", pattern: "sort by start + adjacent check", scenario: "Intervals overlap aagudha nu check", companies: "Amazon, Facebook, Google",
    question: "<p>Meeting time intervals <code>[start, end]</code> kudupaanga. Oru person ella meeting-um attend panna mudiyuma (no overlap) nu return pannanum. <code>[1,2]</code> and <code>[2,3]</code> overlap illa (end == start ok).</p>",
    example: "Input: [[0,30],[5,10],[15,20]]\nOutput: false\nWhy: [0,30] kulla [5,10] varudhu.",
    approach: "<ol><li><b>Brute force:</b> ovvoru pair-um compare: O(n²).</li><li><b>Optimal:</b> start time-ah sort pannu. Apo overlap irundha adhu <b>adjacent</b> meetings-kulla dhaan varum. <code>intervals[i][0] &lt; intervals[i-1][1]</code> na clash.</li><li><b>Dry run:</b> sorted [[0,30],[5,10],[15,20]]: 5 &lt; 30, clash, false.</li></ol>",
    code: `boolean canAttendMeetings(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) return false; // previous mudiyaradhukku munnadi start
    }
    return true;
}`,
    time: "O(n log n)", space: "O(log n) sort",
    followUp: "Evlo rooms venum nu kettaa? Adhu Meeting Rooms II (min-heap / sweep line).",
  },
  {
    no: 4, title: "Maximum Units on a Truck", source: "LeetCode 1710", difficulty: "Easy", pattern: "sort by value (fractional knapsack style)", scenario: "Best value per unit first edu", companies: "Amazon",
    question: "<p><code>boxTypes[i] = [numberOfBoxes, unitsPerBox]</code>. Truck-la maximum <code>truckSize</code> boxes mattum. Maximum total units return pannanum.</p>",
    example: "Input: boxTypes = [[1,3],[2,2],[3,1]], truckSize = 4\nOutput: 8\nWhy: 1×3 + 2×2 + 1×1 = 8",
    approach: "<ol><li>Ella box-um oru slot dhaan edukkum, so slot-ku adhiga units tharra box dhaan best. Units per box descending-a sort pannu.</li><li>Ovvoru type-la <code>min(count, remaining)</code> boxes edu, <code>remaining</code> kurai.</li><li><b>Dry run:</b> rem 4: [1,3] edu, units 0→3, rem 4→3; [2,2] edu, units 3→7, rem 3→1; [3,1]-la 1 edu, units 7→8, rem 1→0.</li><li>Idhu fractional knapsack maadhiri: weight ellam 1, adhanala greedy correct.</li></ol>",
    code: `int maximumUnits(int[][] boxTypes, int truckSize) {
    Arrays.sort(boxTypes, (a, b) -> b[1] - a[1]); // adhiga units first
    int units = 0, rem = truckSize;
    for (int[] bt : boxTypes) {
        if (rem == 0) break;
        int take = Math.min(bt[0], rem);
        units += take * bt[1];
        rem -= take;
    }
    return units;
}`,
    time: "O(n log n)", space: "O(log n)",
  },
  {
    no: 5, title: "Summary Ranges", source: "LeetCode 228", difficulty: "Easy", pattern: "build intervals from sorted values", scenario: "Continuous run-a interval-a group pannu", companies: "Google, Yandex",
    question: "<p>Sorted unique integer array <code>nums</code>. Continuous numbers-a ranges-a summarize panni <code>\"a->b\"</code> illa single <code>\"a\"</code> strings list return pannanum.</p>",
    example: "Input: nums = [0,1,2,4,5,7]\nOutput: [\"0->2\",\"4->5\",\"7\"]",
    approach: "<ol><li>Run start <code>start = nums[i]</code>. <code>nums[i+1] == nums[i] + 1</code> varaikkum <code>i</code> move pannu.</li><li>Break aana podhu <code>start == nums[i]</code> na single, illana <code>start->nums[i]</code>.</li><li><b>Edge:</b> <code>nums[i] + 1</code> overflow aagaama irukka <code>long</code> illa difference check use pannu (Integer.MAX_VALUE).</li></ol>",
    code: `List<String> summaryRanges(int[] nums) {
    List<String> res = new ArrayList<>();
    int i = 0, n = nums.length;
    while (i < n) {
        int start = nums[i];
        while (i + 1 < n && (long) nums[i + 1] == (long) nums[i] + 1) i++; // run continue aagudhu
        res.add(start == nums[i] ? String.valueOf(start) : start + "->" + nums[i]);
        i++;
    }
    return res;
}`,
    time: "O(n)", space: "O(1) extra",
  },
  {
    no: 6, title: "Jump Game", source: "LeetCode 55", difficulty: "Medium", pattern: "max reach (jump game reachability)", scenario: "Last index-a reach panna mudiyuma", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p><code>nums[i]</code> = index <code>i</code>-la irundhu maximum evlo jump pannalaam. Index 0-la start. Last index-a reach panna mudiyuma nu return pannanum.</p>",
    example: "Input: nums = [3,2,1,0,4]\nOutput: false\nWhy: ella path-um index 3 (value 0)-la maatikkum.",
    approach: "<ol><li><b>Brute force:</b> recursion / DP: ovvoru index-la irundhu ella jump-um try: O(n²).</li><li><b>Greedy:</b> <code>maxReach</code> = ippo varaikkum reach panna mudinja farthest index. Ovvoru <code>i</code>-la: <code>i &gt; maxReach</code> na indha index-ke vara mudiyaadhu, false. Illana <code>maxReach = max(maxReach, i + nums[i])</code>.</li><li>Yen correct? Reach panna mudinja ella index-um oru continuous prefix [0..maxReach]. Gap varave varaadhu.</li><li><b>Dry run</b> [3,2,1,0,4]: i0 reach 0→3; i1 3; i2 3; i3 3; i4: 4 &gt; 3, false.</li></ol>",
    code: `boolean canJump(int[] nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;          // indha index-ke vara mudiyala
        maxReach = Math.max(maxReach, i + nums[i]);
        if (maxReach >= nums.length - 1) return true;
    }
    return true;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Backward greedy kooda sollalaam: goal = n-1, right-la irundhu i + nums[i] &gt;= goal na goal = i. Last-la goal == 0 na true.",
  },
  {
    no: 7, title: "Jump Game II", source: "LeetCode 45", difficulty: "Medium", pattern: "BFS levels greedy (window of reach)", scenario: "Minimum jumps to reach end", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>Same Jump Game, aana end-a reach panna <b>minimum jumps</b> return pannanum. End reach aagum nu guarantee.</p>",
    example: "Input: nums = [2,3,1,1,4]\nOutput: 2\nWhy: 0 → 1 (jump 1), 1 → 4 (jump 2).",
    approach: "<ol><li><b>Brute force:</b> DP <code>dp[i] = min jumps to i</code>, ovvoru i-ku previous ellam check: O(n²).</li><li><b>Greedy (implicit BFS):</b> current jump-la reach aagura range <code>[.., curEnd]</code> oru BFS level. Andha level-la irukkura ovvoru index-la irundhu <code>farthest</code> update pannu. <code>i == curEnd</code> aana level mudinjiduchu: <code>jumps++</code>, <code>curEnd = farthest</code>.</li><li>Loop <code>n-1</code> varaikkum mattum (last index-la jump venaam).</li><li><b>Dry run</b> [2,3,1,1,4]: i0 far 2, i==curEnd 0 → jumps 1, curEnd 2. i1 far 4, i2 far 4, i==2 → jumps 2, curEnd 4. Answer 2.</li></ol>",
    code: `int jump(int[] nums) {
    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        if (i == curEnd) {      // indha level mudinjiduchu, oru jump edukkanum
            jumps++;
            curEnd = farthest;
        }
    }
    return jumps;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Reach aagaama irukka chance irundha? i &gt; curEnd aana -1 return pannu.",
  },
  {
    no: 8, title: "Gas Station", source: "LeetCode 134", difficulty: "Medium", pattern: "running balance reset", scenario: "Circular route-la valid start point", mustDo: true, companies: "Amazon, Google, Bloomberg",
    question: "<p>Circular route-la <code>n</code> stations. <code>gas[i]</code> fill pannalaam, <code>i</code> → <code>i+1</code> poga <code>cost[i]</code> venum. Empty tank-oda start panni full circle mudikka mudinja start index return pannu (unique), illana -1.</p>",
    example: "Input: gas = [1,2,3,4,5], cost = [3,4,5,1,2]\nOutput: 3",
    approach: "<ol><li><b>Brute force:</b> ovvoru start-um simulate: O(n²).</li><li><b>Fact 1:</b> <code>sum(gas) &lt; sum(cost)</code> na yaaraalayum mudiyaadhu, -1.</li><li><b>Fact 2:</b> start <code>s</code>-la irundhu <code>i</code>-la tank negative aana, s..i naduvula irukkura endha station-um start-a irukka mudiyaadhu (avanga tank inum kammi-a dhaan irukkum). Adhanala <code>start = i + 1</code>, <code>tank = 0</code>.</li><li><b>Dry run:</b> diff = [-2,-2,-2,3,3]. i0 tank -2 → reset start 1; i1 -2 → start 2; i2 -2 → start 3; i3 tank 3; i4 tank 6. total = 0 &gt;= 0, answer 3.</li></ol>",
    code: `int canCompleteCircuit(int[] gas, int[] cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {       // s..i yaarum start aaga mudiyaadhu
            start = i + 1;
            tank = 0;
        }
    }
    return total >= 0 ? start : -1;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 9, title: "Merge Intervals", source: "LeetCode 56", difficulty: "Medium", pattern: "sort by start + merge", scenario: "Overlapping intervals-a merge pannu", mustDo: true, companies: "Google, Amazon, Microsoft, Facebook, Flipkart",
    question: "<p>Intervals array <code>[start, end]</code>. Overlap aagura ellathayum merge panni non-overlapping list return pannanum. <code>[1,4]</code> and <code>[4,5]</code> overlap (touching merge aagum).</p>",
    example: "Input: [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru pair-um compare panni repeat-a merge: O(n²) or worse.</li><li><b>Optimal:</b> start-ah sort pannu. Apo merge aagura intervals ellam continuous-a varum.</li><li>Result-oda last interval <code>last</code>. Current <code>cur[0] &lt;= last[1]</code> na overlap: <code>last[1] = max(last[1], cur[1])</code>. Illana new interval add.</li><li><code>max</code> yen? [1,10] apram [2,3] vandha end 10-a dhaan irukkanum, 3 illa.</li><li><b>Dry run:</b> [1,3]; [2,6]: 2 &lt;= 3, end 3→6; [8,10]: 8 &gt; 6, add; [15,18] add.</li></ol>",
    code: `int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> res = new ArrayList<>();
    for (int[] cur : intervals) {
        if (res.isEmpty() || cur[0] > res.get(res.size() - 1)[1]) {
            res.add(new int[]{cur[0], cur[1]});            // gap irukku, pudhu interval
        } else {
            int[] last = res.get(res.size() - 1);
            last[1] = Math.max(last[1], cur[1]);         // overlap, end-a extend pannu
        }
    }
    return res.toArray(new int[0][]);
}`,
    time: "O(n log n)", space: "O(n) output",
    followUp: "Intervals stream-a vandha? TreeMap&lt;start,end&gt; vachu floor/ceiling check panni merge (LeetCode 352 Data Stream as Disjoint Intervals).",
  },
  {
    no: 10, title: "Insert Interval", source: "LeetCode 57", difficulty: "Medium", pattern: "three-phase scan (before / overlap / after)", scenario: "Already sorted list-la pudhu interval insert", mustDo: true, companies: "Google, Amazon, LinkedIn",
    question: "<p>Non-overlapping, start-ah sorted intervals list and oru <code>newInterval</code>. Adha insert panni, overlap irundha merge panni, sorted list return pannanum.</p>",
    example: "Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]\nOutput: [[1,2],[3,10],[12,16]]",
    approach: "<ol><li>Already sorted, so re-sort venaam: O(n) podhum.</li><li><b>Phase 1:</b> <code>end &lt; new.start</code> aana ellam munnadi, apdiye add.</li><li><b>Phase 2:</b> <code>start &lt;= new.end</code> varaikkum overlap: <code>new.start = min</code>, <code>new.end = max</code>. Apram merged interval add.</li><li><b>Phase 3:</b> meedhi ellam apdiye add.</li><li><b>Dry run:</b> [1,2] phase1. [3,5]: new 4,8 → 3,8. [6,7] → 3,8. [8,10] → 3,10. [12,16]: 12 &gt; 10 stop. Add [3,10], apram [12,16].</li></ol>",
    code: `int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> res = new ArrayList<>();
    int i = 0, n = intervals.length;
    int s = newInterval[0], e = newInterval[1];
    while (i < n && intervals[i][1] < s) res.add(intervals[i++]);   // munnadi irukkuravanga
    while (i < n && intervals[i][0] <= e) {                         // overlap, merge pannu
        s = Math.min(s, intervals[i][0]);
        e = Math.max(e, intervals[i][1]);
        i++;
    }
    res.add(new int[]{s, e});
    while (i < n) res.add(intervals[i++]);                          // pinnadi irukkuravanga
    return res.toArray(new int[0][]);
}`,
    time: "O(n)", space: "O(n) output",
  },
  {
    no: 11, title: "Non-overlapping Intervals", source: "LeetCode 435", difficulty: "Medium", pattern: "activity selection (sort by end)", scenario: "Minimum remove panni non-overlap aakku", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p>Intervals kudupaanga. Meedhi irukkura intervals non-overlapping-a irukka minimum evlo remove pannanum nu return pannanum. <code>[1,2]</code>, <code>[2,3]</code> overlap illa.</p>",
    example: "Input: [[1,2],[2,3],[3,4],[1,3]]\nOutput: 1\nWhy: [1,3]-a remove pannaa podhum.",
    approach: "<ol><li>Minimum remove = n - (maximum non-overlapping keep). Idhu classic <b>activity selection</b>.</li><li><b>Sort by end:</b> seekiram mudiyura meeting-a edutha, meedhi time adhigam. Exchange argument: optimal answer-la first interval-a, earliest-end interval-a replace pannaalum clash varaadhu.</li><li>Sort by start wrong aagum: [1,100], [2,3], [4,5]: start-ah eduththaa [1,100] keep panni rendu remove; correct answer 1.</li><li><b>Dry run:</b> sorted by end: [1,2],[2,3],[1,3],[3,4]. prevEnd 2. [2,3]: 2 &gt;= 2 keep, prevEnd 3. [1,3]: 1 &lt; 3 remove (count 1). [3,4] keep. Answer 1.</li></ol>",
    code: `int eraseOverlapIntervals(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1])); // end-ah sort
    int removed = 0, prevEnd = intervals[0][1];
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < prevEnd) removed++;   // clash, indha (late end) interval-a remove
        else prevEnd = intervals[i][1];             // keep pannu
    }
    return removed;
}`,
    time: "O(n log n)", space: "O(log n)",
    followUp: "Maximum meetings in one room (GFG N meetings in one room) same logic, kept count return pannu.",
  },
  {
    no: 12, title: "Minimum Number of Arrows to Burst Balloons", source: "LeetCode 452", difficulty: "Medium", pattern: "sort by end, shared point", scenario: "Minimum points to stab all intervals", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Balloons horizontal range <code>[xstart, xend]</code>. Oru vertical arrow <code>x</code>-la poana <code>xstart &lt;= x &lt;= xend</code> balloons ellam burst. Ellathayum burst panna minimum arrows. Touching ([1,2],[2,3]) oru arrow-la pogum. Values -2^31..2^31-1.</p>",
    example: "Input: [[10,16],[2,8],[1,6],[7,12]]\nOutput: 2\nWhy: x=6 → [2,8],[1,6]; x=11 → [10,16],[7,12].",
    approach: "<ol><li>End-ah sort pannu. First balloon-oda end-la arrow vidu: adhu dhaan maximum balloons cover panna best point (late-a vittaa first balloon miss).</li><li>Next balloon start &lt;= arrow na already burst. Illana pudhu arrow at its end.</li><li><b>Overflow trap:</b> <code>a[1] - b[1]</code> comparator overflow aagum (-2^31 values). <code>Integer.compare</code> use pannu.</li><li><b>Dry run:</b> sorted [1,6],[2,8],[7,12],[10,16]. arrow 6 (count 1). [2,8]: 2 &lt;= 6 ok. [7,12]: 7 &gt; 6, arrow 12 (count 2). [10,16]: ok. Answer 2.</li></ol>",
    code: `int findMinArrowShots(int[][] points) {
    if (points.length == 0) return 0;
    Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1])); // overflow safe
    int arrows = 1;
    long arrowAt = points[0][1];
    for (int i = 1; i < points.length; i++) {
        if (points[i][0] > arrowAt) {   // indha balloon-a ippo irukkura arrow touch pannala
            arrows++;
            arrowAt = points[i][1];
        }
    }
    return arrows;
}`,
    time: "O(n log n)", space: "O(log n)",
  },
