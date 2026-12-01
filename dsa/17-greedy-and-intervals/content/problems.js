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
    question: "<p>Sorted unique integer array <code>nums</code>. Continuous numbers-a ranges-a summarize panni <code>\"a-&gt;b\"</code> illa single <code>\"a\"</code> strings list return pannanum.</p>",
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
  {
    no: 13, title: "Meeting Rooms II", source: "LeetCode 253", difficulty: "Medium", pattern: "sort by start + min-heap of ends / sweep line", scenario: "Minimum rooms = maximum overlap at any time", mustDo: true, companies: "Google, Amazon, Facebook, Microsoft, Uber",
    question: "<p>Meeting intervals <code>[start, end]</code>. Ellathayum nadathha minimum evlo conference rooms venum nu return pannanum. Oru meeting end aagura same time-la innoru start aana, adhe room use pannalaam.</p>",
    example: "Input: [[0,30],[5,10],[15,20]]\nOutput: 2",
    approach: "<ol><li><b>Brute force:</b> ovvoru time point-la evlo meetings running nu count: O(n · range).</li><li><b>Heap way:</b> start-ah sort pannu. Min-heap-la ovvoru busy room-oda end time. Pudhu meeting start &gt;= heap.peek() na andha room free aachu, poll pannu. Apram indha meeting end-a offer pannu. Heap size max = answer.</li><li><b>Sweep line way:</b> starts[] and ends[] separate-a sort. Two pointers: start &lt; end[e] na rooms++, illana oru meeting mudinjiduchu e++. Hospital bed maadhiri: oruthar discharge aanaa dhaan bed free.</li><li><b>Dry run (heap):</b> [0,30]: heap {30}. [5,10]: 5 &lt; 30, heap {10,30} size 2. [15,20]: 15 &gt;= 10 poll, heap {20,30} size 2. Answer 2.</li></ol>",
    code: `int minMeetingRooms(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> ends = new PriorityQueue<>(); // busy rooms-oda end time
    int rooms = 0;
    for (int[] m : intervals) {
        if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll(); // room free aachu, reuse
        ends.offer(m[1]);
        rooms = Math.max(rooms, ends.size());
    }
    return rooms;
}

int minMeetingRoomsSweep(int[][] intervals) {
    int n = intervals.length;
    int[] starts = new int[n], endsArr = new int[n];
    for (int i = 0; i < n; i++) { starts[i] = intervals[i][0]; endsArr[i] = intervals[i][1]; }
    Arrays.sort(starts);
    Arrays.sort(endsArr);
    int rooms = 0, best = 0, e = 0;
    for (int s = 0; s < n; s++) {
        while (e < n && endsArr[e] <= starts[s]) { e++; rooms--; } // mudinja meetings room-a vidudhu
        rooms++;
        best = Math.max(best, rooms);
    }
    return best;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Endha room-ku endha meeting nu assign pannanum na? Meeting Rooms III (LeetCode 2402): free rooms heap + busy rooms heap.",
  },
  {
    no: 14, title: "Partition Labels", source: "LeetCode 763", difficulty: "Medium", pattern: "last occurrence + extend window", scenario: "String-a max pieces-a cut, ovvoru letter oru piece-la mattum", mustDo: true, companies: "Amazon",
    question: "<p>String <code>s</code>-a maximum number of parts-a split pannanum, ovvoru letter oru part-la mattum dhaan varanum. Parts-oda sizes list return pannanum.</p>",
    example: "Input: s = \"ababcbacadefegdehijhklij\"\nOutput: [9,7,8]",
    approach: "<ol><li>Ovvoru letter-oda <b>last index</b> first pass-la store pannu.</li><li>Second pass: <code>end = max(end, last[c])</code>. Ippo part-la vandha letter ellam end varaikkum varum, adhanala end-ku munnadi cut panna mudiyaadhu.</li><li><code>i == end</code> aana cut safe: size <code>end - start + 1</code> add, <code>start = i + 1</code>.</li><li>Idhu hidden interval problem: ovvoru letter oru interval [first, last]; merge intervals panna adhe answer.</li><li><b>Dry run:</b> 'a' last 8. i0 end 8, 'b' last 5, 'c' last 7... i8 == end 8, size 9.</li></ol>",
    code: `List<Integer> partitionLabels(String s) {
    int[] last = new int[26];
    for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
    List<Integer> res = new ArrayList<>();
    int start = 0, end = 0;
    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, last[s.charAt(i) - 'a']); // indha letter end varaikkum part extend
        if (i == end) {                               // ippo cut pannalaam
            res.add(end - start + 1);
            start = i + 1;
        }
    }
    return res;
}`,
    time: "O(n)", space: "O(1) (26 letters)",
  },
  {
    no: 15, title: "Hand of Straights", source: "LeetCode 846", difficulty: "Medium", pattern: "smallest first + TreeMap counts", scenario: "Consecutive groups-a split panna mudiyuma", mustDo: true, companies: "Google",
    question: "<p>Cards array <code>hand</code> and <code>groupSize</code>. Ella cards-um size <code>groupSize</code> consecutive groups-a (eg 1,2,3) arrange panna mudiyuma nu return pannanum. (Same as LeetCode 1296.)</p>",
    example: "Input: hand = [1,2,3,6,2,3,4,7,8], groupSize = 3\nOutput: true\nWhy: [1,2,3], [2,3,4], [6,7,8]",
    approach: "<ol><li><code>n % groupSize != 0</code> na direct false.</li><li><b>Greedy:</b> ippo irukkura <b>smallest</b> card kandippa oru group-oda start-a dhaan irukkanum (adhukku munnadi number illa). So smallest x-la irundhu x, x+1, ..., x+k-1 ellam count-la irundhu kurai.</li><li>TreeMap sorted counts tharum. Smallest card count c na, c groups adhula start aagum: ovvoru next number count-um c kurai; c-a vida kammi na false.</li><li><b>Dry run:</b> counts {1:1,2:2,3:2,4:1,6:1,7:1,8:1}. 1 start: 1,2,3 kurai → {2:1,3:1,4:1,...}. 2 start: 2,3,4 → {6,7,8}. 6 start → empty. true.</li></ol>",
    code: `boolean isNStraightHand(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) return false;
    TreeMap<Integer, Integer> count = new TreeMap<>();
    for (int c : hand) count.merge(c, 1, Integer::sum);
    while (!count.isEmpty()) {
        int first = count.firstKey();
        int need = count.get(first);              // ivlo groups first-la start aaganum
        for (int x = first; x < first + groupSize; x++) {
            int have = count.getOrDefault(x, 0);
            if (have < need) return false;        // consecutive card shortage
            if (have == need) count.remove(x);
            else count.put(x, have - need);
        }
    }
    return true;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 16, title: "Interval List Intersections", source: "LeetCode 986", difficulty: "Medium", pattern: "two pointers on two sorted interval lists", scenario: "Rendu list-oda common time", companies: "Facebook, Uber, Google",
    question: "<p>Rendu lists, ovvondrum sorted and pairwise disjoint closed intervals. Rendukkum common intersection intervals list return pannanum.</p>",
    example: "Input: A = [[0,2],[5,10],[13,23],[24,25]], B = [[1,5],[8,12],[15,24],[25,26]]\nOutput: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
    approach: "<ol><li>Two pointers <code>i</code>, <code>j</code>. Intersection = <code>[max(starts), min(ends)]</code>, <code>lo &lt;= hi</code> na valid.</li><li>Yaaroda end chinnadho, avanga pointer move: adhu inimel B-la endha interval kooda overlap aagaadhu.</li><li><b>Dry run:</b> [0,2] & [1,5] → [1,2]; 2 &lt; 5 so i++. [5,10] & [1,5] → [5,5]; j++. [5,10] & [8,12] → [8,10]; i++ ...</li></ol>",
    code: `int[][] intervalIntersection(int[][] A, int[][] B) {
    List<int[]> res = new ArrayList<>();
    int i = 0, j = 0;
    while (i < A.length && j < B.length) {
        int lo = Math.max(A[i][0], B[j][0]);
        int hi = Math.min(A[i][1], B[j][1]);
        if (lo <= hi) res.add(new int[]{lo, hi}); // common part irukku
        if (A[i][1] < B[j][1]) i++;              // seekiram mudiyuravan move
        else j++;
    }
    return res.toArray(new int[0][]);
}`,
    time: "O(m + n)", space: "O(m + n) output",
  },
  {
    no: 17, title: "Maximum Subarray", source: "LeetCode 53", difficulty: "Medium", pattern: "Kadane (drop negative prefix)", scenario: "Running sum negative aana throw away", companies: "Amazon, Microsoft, Google, Apple",
    question: "<p>Integer array <code>nums</code>. Non-empty contiguous subarray-oda maximum sum return pannanum.</p>",
    example: "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nWhy: [4,-1,2,1]",
    approach: "<ol><li><b>Brute force:</b> ella subarray-um: O(n²).</li><li><b>Greedy (Kadane):</b> running sum <code>cur</code> negative aana, adha carry panradhu future-a kammi dhaan pannum. Adhanala throw away: <code>cur = max(x, cur + x)</code>.</li><li><b>Edge:</b> all negative: best = max element. <code>best</code>-a <code>nums[0]</code>-la start pannu, 0 illa.</li><li><b>Dry run:</b> cur: -2, 1, -2, 4, 3, 5, 6, 1, 5. best 6.</li></ol>",
    code: `int maxSubArray(int[] nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]); // negative prefix-a drop pannu
        best = Math.max(best, cur);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Subarray indexes venum na? cur reset aagura podhu tempStart = i, best update aagum podhu start/end save pannu.",
  },
  {
    no: 18, title: "Best Time to Buy and Sell Stock II", source: "LeetCode 122", difficulty: "Medium", pattern: "collect every positive difference", scenario: "Unlimited transactions", companies: "Amazon, Microsoft, Bloomberg",
    question: "<p><code>prices[i]</code> = i-th day price. Evlo transactions venaalum pannalaam, aana oru time-la oru share mattum hold. Maximum profit return pannanum.</p>",
    example: "Input: prices = [7,1,5,3,6,4]\nOutput: 7\nWhy: 1→5 (+4), 3→6 (+3)",
    approach: "<ol><li>Endha rising stretch-um small daily climbs-a split pannalaam: 1→3→5 profit = (3-1)+(5-3) = 5-1.</li><li>Adhanala <code>prices[i] &gt; prices[i-1]</code> aana ella difference-um add pannu. Local best choice = global best.</li><li><b>Dry run:</b> diffs -6, +4, -2, +3, -2 → 4 + 3 = 7.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int profit = 0;
    for (int i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1]; // ovvoru climb-um edu
    }
    return profit;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Transaction fee / cooldown / at most k transactions vandha greedy podhaadhu, DP venum.",
  },
  {
    no: 19, title: "Valid Parenthesis String", source: "LeetCode 678", difficulty: "Medium", pattern: "track range [lo, hi] of open count", scenario: "Wildcard irukkum podhu possibilities range-a track", companies: "Amazon, Facebook",
    question: "<p>String-la <code>(</code>, <code>)</code>, <code>*</code> mattum. <code>*</code> = '(' illa ')' illa empty. String valid-a aakka mudiyuma nu return pannanum.</p>",
    example: "Input: s = \"(*))\"\nOutput: true\nWhy: * = '(' aana \"(())\".",
    approach: "<ol><li><b>Brute force:</b> ovvoru * -ku 3 choice: O(3^n).</li><li><b>Greedy:</b> open brackets count oru single number illa, oru <b>range</b> <code>[lo, hi]</code>. '(' → lo++, hi++. ')' → lo--, hi--. '*' → lo-- (adhu ')' aana), hi++ (adhu '(' aana).</li><li><code>hi &lt; 0</code> na eppadi pannaalum close adhigam: false. <code>lo &lt; 0</code> na 0-ku clamp (negative open count possible illa).</li><li>Last-la <code>lo == 0</code> na valid.</li><li><b>Dry run</b> \"(*))\": ( → [1,1]; * → [0,2]; ) → [-1→0,1]; ) → [-1→0,0]. lo 0, true.</li></ol>",
    code: `boolean checkValidString(String s) {
    int lo = 0, hi = 0; // possible open count range
    for (char c : s.toCharArray()) {
        if (c == '(') { lo++; hi++; }
        else if (c == ')') { lo--; hi--; }
        else { lo--; hi++; }       // * : ')' or '(' or empty
        if (hi < 0) return false;  // close romba adhigam
        if (lo < 0) lo = 0;
    }
    return lo == 0;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 20, title: "Merge Triplets to Form Target Triplet", source: "LeetCode 1899", difficulty: "Medium", pattern: "filter bad candidates, then OR coverage", scenario: "Target-a thaandura candidate-a skip pannu", companies: "Google",
    question: "<p>Triplets list and <code>target = [x,y,z]</code>. Operation: rendu triplets-a element-wise max panni update. Target triplet create panna mudiyuma nu return pannanum.</p>",
    example: "Input: triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]\nOutput: true\nWhy: [2,5,3] and [1,7,5] max = [2,7,5]",
    approach: "<ol><li>Max operation value-a kammi panna mudiyaadhu. Adhanala endha triplet-la target-a vida periya value irundhaalum, adha use panna mudiyaadhu: skip.</li><li>Meedhi 'safe' triplets ellathayum merge pannalaam, harm illa. Ovvoru position-la target value-a exact-a ethavadhu safe triplet tharudha nu check.</li><li><b>Dry run:</b> [1,8,4]: 8 &gt; 7 skip. [2,5,3] → pos0 ok. [1,7,5] → pos1, pos2 ok. All 3 found, true.</li></ol>",
    code: `boolean mergeTriplets(int[][] triplets, int[] target) {
    boolean[] found = new boolean[3];
    for (int[] t : triplets) {
        if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue; // target thaandudhu, use panna koodadhu
        for (int k = 0; k < 3; k++) if (t[k] == target[k]) found[k] = true;
    }
    return found[0] && found[1] && found[2];
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 21, title: "Car Pooling", source: "LeetCode 1094", difficulty: "Medium", pattern: "sweep line / difference array", scenario: "Any point-la load capacity thaandudha", companies: "Amazon, Google, Lyft",
    question: "<p><code>trips[i] = [numPassengers, from, to]</code>. Car east direction mattum pogum, capacity <code>capacity</code>. Ella trips-um mudikka mudiyuma nu return pannanum. Locations 0..1000. <code>to</code>-la passengers irangiduvaanga.</p>",
    example: "Input: trips = [[2,1,5],[3,3,7]], capacity = 4\nOutput: false\nWhy: location 3-4 la 2 + 3 = 5 passengers.",
    approach: "<ol><li><b>Brute force:</b> ovvoru trip-ku from..to ella location-um +num: O(n · range).</li><li><b>Sweep line:</b> <code>diff[from] += num</code>, <code>diff[to] -= num</code>. Apram left-to-right prefix sum = ovvoru point-la car load. Bus stop maadhiri: ovvoru stop-la yaaru eranguraanga, yaaru eruraanga nu mattum note pannrom.</li><li>Load &gt; capacity endha point-laiyum aana false.</li><li><b>Dry run:</b> diff[1]+=2, diff[5]-=2, diff[3]+=3, diff[7]-=3. Load: loc1 2, loc3 5 &gt; 4 → false.</li></ol>",
    code: `boolean carPooling(int[][] trips, int capacity) {
    int[] diff = new int[1002];
    for (int[] t : trips) {
        diff[t[1]] += t[0]; // ivlo per eraanga
        diff[t[2]] -= t[0]; // ivlo per eranguraanga
    }
    int load = 0;
    for (int x = 0; x < diff.length; x++) {
        load += diff[x];
        if (load > capacity) return false;
    }
    return true;
}`,
    time: "O(n + R), R = range", space: "O(R)",
    followUp: "Range romba periya (10^9) na? Events-a (point, delta) list-a sort panni sweep pannu, illa TreeMap use pannu: O(n log n).",
  },
  {
    no: 22, title: "Remove Covered Intervals", source: "LeetCode 1288", difficulty: "Medium", pattern: "sort by start asc, end desc", scenario: "Oru interval innoru interval kulla fully irukka", companies: "Google",
    question: "<p>Intervals list. <code>[a,b]</code> fully <code>[c,d]</code> kulla (<code>c &lt;= a</code> and <code>b &lt;= d</code>) irundha adhu covered, remove pannu. Meedhi count return pannanum.</p>",
    example: "Input: [[1,4],[3,6],[2,8]]\nOutput: 2\nWhy: [3,6] is covered by [2,8].",
    approach: "<ol><li>Start ascending, same start-ku end <b>descending</b> sort. Same start-la periya interval first vandhaa, chinnadhu adhula covered nu correct-a detect aagum.</li><li><code>maxEnd</code> = ippo varaikkum paatha max end. Current end &lt;= maxEnd na covered (start already &gt;= previous start). Illana count++, maxEnd update.</li><li><b>Dry run:</b> sorted [1,4],[2,8],[3,6]. [1,4] count 1, maxEnd 4. [2,8] count 2, maxEnd 8. [3,6]: 6 &lt;= 8 covered. Answer 2.</li></ol>",
    code: `int removeCoveredIntervals(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
    int count = 0, maxEnd = Integer.MIN_VALUE;
    for (int[] in : intervals) {
        if (in[1] > maxEnd) {   // munnadi yaarum idha cover pannala
            count++;
            maxEnd = in[1];
        }
    }
    return count;
}`,
    time: "O(n log n)", space: "O(log n)",
  },
  {
    no: 23, title: "Task Scheduler", source: "LeetCode 621", difficulty: "Medium", pattern: "most frequent first (count formula)", scenario: "Cooldown irukkum podhu minimum time", companies: "Facebook, Amazon, Microsoft",
    question: "<p>CPU tasks (letters A-Z) and cooldown <code>n</code>: same task rendu time naduvula at least n slots gap venum (idle allowed). Ella tasks-um mudikka minimum time slots return pannanum.</p>",
    example: "Input: tasks = [A,A,A,B,B,B], n = 2\nOutput: 8\nWhy: A B idle A B idle A B",
    approach: "<ol><li>Most frequent task (count <code>maxF</code>) dhaan bottleneck. Adha first arrange panna <code>maxF - 1</code> frames, ovvondrum size <code>n + 1</code>, plus last frame.</li><li>Last frame-la maxF count irukkura ella tasks-um (<code>maxCount</code>) varum.</li><li>Formula: <code>(maxF - 1) * (n + 1) + maxCount</code>. Aana tasks romba adhigam na idle venave venaam, answer <code>tasks.length</code>. So <code>max</code> edu.</li><li><b>Dry run:</b> maxF 3, maxCount 2 (A,B): (3-1)*3 + 2 = 8. max(8, 6) = 8.</li></ol>",
    code: `int leastInterval(char[] tasks, int n) {
    int[] freq = new int[26];
    for (char t : tasks) freq[t - 'A']++;
    int maxF = 0, maxCount = 0;
    for (int f : freq) {
        if (f > maxF) { maxF = f; maxCount = 1; }
        else if (f == maxF) maxCount++;
    }
    int frames = (maxF - 1) * (n + 1) + maxCount; // bottleneck task vachu frame
    return Math.max(frames, tasks.length);        // idle venaam na tasks count dhaan
}`,
    time: "O(T)", space: "O(1)",
    followUp: "Actual order venum na? Max-heap + cooldown queue simulation (Reorganize String LeetCode 767 maadhiri).",
  },
  {
    no: 24, title: "Boats to Save People", source: "LeetCode 881", difficulty: "Medium", pattern: "sort + two pointers (heaviest with lightest)", scenario: "Pairing with a limit", companies: "Amazon, Google",
    question: "<p><code>people[i]</code> = weight. Ovvoru boat-la max 2 per, total weight &lt;= <code>limit</code>. Ellarayum kondu poga minimum boats.</p>",
    example: "Input: people = [3,2,2,1], limit = 3\nOutput: 3\nWhy: (1,2), (2), (3)",
    approach: "<ol><li>Sort pannu. Heaviest person kandippa oru boat edukkanum. Avan kooda yaaravadhu fit aana adhu <b>lightest</b> dhaan best chance.</li><li><code>people[l] + people[r] &lt;= limit</code> na l++ (pair). Eppovume r--, boats++.</li><li><b>Dry run</b> [1,2,2,3]: 1+3=4 &gt; 3, boat 3 alone (1). 1+2 ok, boat (2). 2 alone (3).</li></ol>",
    code: `int numRescueBoats(int[] people, int limit) {
    Arrays.sort(people);
    int l = 0, r = people.length - 1, boats = 0;
    while (l <= r) {
        if (people[l] + people[r] <= limit) l++; // lightest heaviest kooda pogalaam
        r--;                                     // heaviest eppovume pogiraan
        boats++;
    }
    return boats;
}`,
    time: "O(n log n)", space: "O(log n)",
  },
  {
    no: 25, title: "Queue Reconstruction by Height", source: "LeetCode 406", difficulty: "Medium", pattern: "sort tallest first + insert at k", scenario: "Two-key sort then greedy placement", companies: "Google, Amazon",
    question: "<p><code>people[i] = [h, k]</code>: height h, avanukku munnadi height &gt;= h irukkura k per. Shuffle aana list-la irundhu original queue reconstruct pannanum.</p>",
    example: "Input: [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]\nOutput: [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
    approach: "<ol><li>Height descending, same height-ku k ascending sort.</li><li>Tallest first insert pannumbodhu, chinna aalunga apram vandhu edhula insert aanaalum tall aalunga-oda k change aagaadhu (avanga chinnavangala count panna maattanga).</li><li>Adhanala ovvoru person-ayum list-la index <code>k</code>-la insert pannu: munnadi exactly k tall/equal people irupaanga.</li><li><b>Dry run:</b> sorted [7,0],[7,1],[6,1],[5,0],[5,2],[4,4]. Insert: [7,0] → [[7,0]]; [7,1] → [[7,0],[7,1]]; [6,1] → [[7,0],[6,1],[7,1]]; [5,0] at 0; [5,2] at 2; [4,4] at 4.</li></ol>",
    code: `int[][] reconstructQueue(int[][] people) {
    Arrays.sort(people, (a, b) -> a[0] != b[0] ? b[0] - a[0] : a[1] - b[1]);
    List<int[]> q = new ArrayList<>();
    for (int[] p : people) q.add(p[1], p); // k index-la insert
    return q.toArray(new int[0][]);
}`,
    time: "O(n²) (list insert)", space: "O(n)",
  },
  {
    no: 26, title: "Largest Number", source: "LeetCode 179", difficulty: "Medium", pattern: "custom comparator greedy (a+b vs b+a)", scenario: "Ordering greedy with exchange argument", companies: "Amazon, Microsoft, Zoho",
    question: "<p>Non-negative integers list. Avangala arrange panni form aagura largest number-a String-a return pannanum.</p>",
    example: "Input: nums = [3,30,34,5,9]\nOutput: \"9534330\"",
    approach: "<ol><li>Simple descending sort wrong: 3 vs 30 → \"330\" &gt; \"303\", so 3 first varanum.</li><li>Comparator: <code>a + b</code> vs <code>b + a</code> string compare. Periyadhu varra order-a vai. Exchange argument: adjacent swap panni better aagum na swap pannanum, sort adha ella pairs-kum pannudhu.</li><li><b>Edge:</b> [0,0] → \"00\" illa, \"0\". First char '0' na \"0\" return.</li></ol>",
    code: `String largestNumber(int[] nums) {
    String[] arr = new String[nums.length];
    for (int i = 0; i < nums.length; i++) arr[i] = String.valueOf(nums[i]);
    Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b)); // periya concatenation first
    if (arr[0].equals("0")) return "0";                   // ellam zero
    StringBuilder sb = new StringBuilder();
    for (String s : arr) sb.append(s);
    return sb.toString();
}`,
    time: "O(n log n · L)", space: "O(n · L)",
  },
  {
    no: 27, title: "Two City Scheduling", source: "LeetCode 1029", difficulty: "Medium", pattern: "sort by cost difference", scenario: "Exactly half-half split with minimum cost", companies: "Bloomberg, Amazon",
    question: "<p><code>2n</code> people, <code>costs[i] = [aCost, bCost]</code>. Exactly n per city A, n per city B. Minimum total cost.</p>",
    example: "Input: costs = [[10,20],[30,200],[400,50],[30,20]]\nOutput: 110\nWhy: A: 10 + 30, B: 50 + 20",
    approach: "<ol><li>Ellarayum B-ku anuppina maadhiri start panni, A-ku move panna extra <code>a - b</code>. Andha extra chinnadha irukkura n peru-a A-ku anuppu.</li><li>So <code>a - b</code> ascending sort; first n → A, meedhi → B.</li><li><b>Dry run:</b> diffs -10, -170, 350, 10. Sorted: [30,200](-170), [10,20](-10), [30,20](10), [400,50](350). A: 30 + 10, B: 20 + 50 = 110.</li></ol>",
    code: `int twoCitySchedCost(int[][] costs) {
    Arrays.sort(costs, (x, y) -> Integer.compare(x[0] - x[1], y[0] - y[1])); // A-ku save adhigam first
    int n = costs.length / 2, total = 0;
    for (int i = 0; i < costs.length; i++) total += i < n ? costs[i][0] : costs[i][1];
    return total;
}`,
    time: "O(n log n)", space: "O(log n)",
  },
  {
    no: 28, title: "Maximum Number of Events That Can Be Attended", source: "LeetCode 1353", difficulty: "Medium", pattern: "sort by start + min-heap of deadlines", scenario: "Ovvoru day-ku earliest deadline event-a attend pannu", companies: "Google, Amazon",
    question: "<p><code>events[i] = [startDay, endDay]</code>. Oru day-la oru event mattum attend pannalaam, event-oda range-la endha day-um pogalaam. Maximum events count.</p>",
    example: "Input: events = [[1,2],[2,3],[3,4],[1,2]]\nOutput: 4",
    approach: "<ol><li>Start-ah sort pannu. Day by day pogrom. Indha day start aagura events-oda end days-a min-heap-la podu.</li><li>Expire aana events (end &lt; day) heap-la irundhu remove. Apram <b>earliest end</b> event-a attend pannu: adhu dhaan seekiram miss aagum (deadline first, exam prep maadhiri).</li><li><b>Dry run:</b> day1: heap {2,2} → attend one (count 1). day2: add 3, heap {2,3} → attend 2 (count 2). day3: add 4, heap {3,4} → attend 3 (3). day4: attend 4 (4).</li></ol>",
    code: `int maxEvents(int[][] events) {
    Arrays.sort(events, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> ends = new PriorityQueue<>();
    int i = 0, n = events.length, count = 0, day = 0;
    while (i < n || !ends.isEmpty()) {
        if (ends.isEmpty()) day = Math.max(day, events[i][0]); // gap-a skip pannu
        while (i < n && events[i][0] <= day) ends.offer(events[i++][1]);
        while (!ends.isEmpty() && ends.peek() < day) ends.poll(); // expire aanavanga
        if (!ends.isEmpty()) { ends.poll(); count++; }            // earliest deadline attend
        day++;
    }
    return count;
}`,
    time: "O(n log n + D)", space: "O(n)",
  },
  {
    no: 29, title: "Candy", source: "LeetCode 135", difficulty: "Hard", pattern: "two-pass greedy (left and right neighbours)", scenario: "Rendu side constraint-um satisfy pannanum", mustDo: true, companies: "Amazon, Microsoft, Flipkart",
    question: "<p>Line-la children, <code>ratings[i]</code>. Ovvoruthan-kum at least 1 candy. Neighbour-a vida higher rating irundha adhigam candy venum. Minimum total candies.</p>",
    example: "Input: ratings = [1,0,2]\nOutput: 5\nWhy: candies [2,1,2]",
    approach: "<ol><li><b>Brute force:</b> ellarukkum 1, apram rule break aagura varaikkum repeat-a fix: O(n²).</li><li><b>Two pass:</b> Left pass: <code>ratings[i] &gt; ratings[i-1]</code> na <code>c[i] = c[i-1] + 1</code> (left rule mattum). Right pass: <code>ratings[i] &gt; ratings[i+1]</code> na <code>c[i] = max(c[i], c[i+1] + 1)</code>. <code>max</code> yen? Left rule-a break panna koodadhu.</li><li><b>Dry run</b> [1,0,2]: start [1,1,1]. Left: i2 2 &gt; 0 → c[2] = 2 → [1,1,2]. Right: i0 1 &gt; 0 → c[0] = max(1, 2) = 2 → [2,1,2]. Sum 5.</li><li><b>Edge:</b> equal ratings-ku extra venaam: [1,2,2] → [1,2,1] = 4.</li></ol>",
    code: `int candy(int[] ratings) {
    int n = ratings.length;
    int[] c = new int[n];
    Arrays.fill(c, 1);
    for (int i = 1; i < n; i++)
        if (ratings[i] > ratings[i - 1]) c[i] = c[i - 1] + 1;           // left neighbour rule
    for (int i = n - 2; i >= 0; i--)
        if (ratings[i] > ratings[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1); // right rule, left-a break pannaama
    int total = 0;
    for (int x : c) total += x;
    return total;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) space: up-slope / down-slope lengths count panni single pass-la pannalaam (peak-a longer slope-ku match).",
  },
  {
    no: 30, title: "Minimum Number of Taps to Open to Water a Garden", source: "LeetCode 1326", difficulty: "Hard", pattern: "interval covering = Jump Game II", scenario: "[0, n] range-a minimum intervals vachu cover", companies: "Google, Amazon",
    question: "<p>Garden 0..n. Tap i, <code>[i - ranges[i], i + ranges[i]]</code> area water pannum. Full garden cover panna minimum taps, mudiyaadhu na -1. (Video Stitching LeetCode 1024 same pattern.)</p>",
    example: "Input: n = 5, ranges = [3,4,1,1,0,0]\nOutput: 1\nWhy: tap 1 covers [-3,5].",
    approach: "<ol><li>Ovvoru tap-um oru interval. Ovvoru left point-ku adhilirundhu farthest right-a <code>reach[left]</code>-la store pannu: ippo idhu Jump Game II array.</li><li>Jump Game II maadhiri: <code>curEnd</code> varaikkum covered. Adhukkulla irukkura points-la irundhu <code>farthest</code> update. <code>i == curEnd</code> aana pudhu tap open (taps++), <code>curEnd = farthest</code>. <code>farthest &lt;= i</code> na gap: -1.</li><li><b>Dry run:</b> reach[0] = max(3, 5) = 5 (tap1 left clamp 0). i0: far 5, i == curEnd 0 → taps 1, curEnd 5. Loop end (i &lt; n). Answer 1.</li></ol>",
    code: `int minTaps(int n, int[] ranges) {
    int[] reach = new int[n + 1];
    for (int i = 0; i <= n; i++) {
        int l = Math.max(0, i - ranges[i]), r = Math.min(n, i + ranges[i]);
        reach[l] = Math.max(reach[l], r); // l-la irundhu evlo dhooram pogalaam
    }
    int taps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < n; i++) {
        farthest = Math.max(farthest, reach[i]);
        if (i == curEnd) {
            if (farthest <= i) return -1;  // gap, cover panna mudiyala
            taps++;
            curEnd = farthest;
        }
    }
    return taps;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 31, title: "Employee Free Time", source: "LeetCode 759", difficulty: "Hard", pattern: "merge all + find gaps", scenario: "Ellarukkum common free intervals", companies: "Google, Airbnb, Uber",
    question: "<p>Ovvoru employee-kum sorted non-overlapping working intervals list. Ella employees-kum common-a free-a irukkura finite positive-length intervals return pannanum. (Original-la Interval class; inga <code>int[][][]</code> use pannrom.)</p>",
    example: "Input: schedule = [[[1,3],[6,7]],[[2,4]],[[2,5],[9,12]]]\nOutput: [[5,6],[7,9]]",
    approach: "<ol><li>Ella intervals-um oru list-la podu, start-ah sort (illa k sorted lists-a min-heap vachu merge).</li><li>Merge Intervals maadhiri scan: <code>prevEnd</code> track. Current start &gt; prevEnd na <code>[prevEnd, start]</code> free gap. Apram <code>prevEnd = max(prevEnd, end)</code>.</li><li><b>Dry run:</b> sorted [1,3],[2,4],[2,5],[6,7],[9,12]. prevEnd 3 → 4 → 5. 6 &gt; 5 gap [5,6], prevEnd 7. 9 &gt; 7 gap [7,9].</li></ol>",
    code: `int[][] employeeFreeTime(int[][][] schedule) {
    List<int[]> all = new ArrayList<>();
    for (int[][] emp : schedule) for (int[] in : emp) all.add(in);
    all.sort((a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> free = new ArrayList<>();
    if (all.isEmpty()) return new int[0][];
    int prevEnd = all.get(0)[1];
    for (int[] in : all) {
        if (in[0] > prevEnd) free.add(new int[]{prevEnd, in[0]}); // yaarum work pannala
        prevEnd = Math.max(prevEnd, in[1]);
    }
    return free.toArray(new int[0][]);
}`,
    time: "O(N log N), N = total intervals", space: "O(N)",
    followUp: "k lists already sorted, so min-heap of (employee, index) vachu O(N log k)-la pannalaam.",
  },
  {
    no: 32, title: "Course Schedule III", source: "LeetCode 630", difficulty: "Hard", pattern: "sort by deadline + max-heap swap out longest", scenario: "Deadline irukkura jobs-la maximum count", companies: "Google, Amazon",
    question: "<p><code>courses[i] = [duration, lastDay]</code>. Day 1-la start, oru time-la oru course. Course lastDay-kulla mudiyanum. Maximum evlo courses edukkalaam?</p>",
    example: "Input: [[100,200],[200,1300],[1000,1250],[2000,3200]]\nOutput: 3",
    approach: "<ol><li>Deadline (lastDay) ascending sort: earliest deadline first edukkanum (EDF).</li><li>Course add pannu: <code>time += duration</code>, max-heap-la duration podu. <code>time &gt; lastDay</code> aana, ippo edutha courses-la <b>longest</b> ondra drop pannu. Count same aana time kammi aagum: future-ku better.</li><li><b>Dry run:</b> sorted by deadline: [100,200] t100; [1000,1250] t1100; [200,1300] t1300 ok; [2000,3200] t3300 &gt; 3200 → drop 2000, t1300. Heap size 3.</li></ol>",
    code: `int scheduleCourse(int[][] courses) {
    Arrays.sort(courses, (a, b) -> Integer.compare(a[1], b[1]));
    PriorityQueue<Integer> taken = new PriorityQueue<>(Collections.reverseOrder());
    int time = 0;
    for (int[] c : courses) {
        time += c[0];
        taken.offer(c[0]);
        if (time > c[1]) time -= taken.poll(); // deadline miss, longest course-a drop
    }
    return taken.size();
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 33, title: "IPO", source: "LeetCode 502", difficulty: "Hard", pattern: "two heaps: unlock by capital, pick max profit", scenario: "Budget-kulla best project repeat-a pick", companies: "Amazon, Google",
    question: "<p>Start capital <code>w</code>, at most <code>k</code> projects. Project i-ku <code>capital[i]</code> venum, mudinja <code>profits[i]</code> pure profit add aagum. Final maximum capital.</p>",
    example: "Input: k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]\nOutput: 4\nWhy: project 0 (w 0→1), apram project 2 (w 1→4).",
    approach: "<ol><li>Projects-a capital-ah sort. <code>w</code> &gt;= capital aana ellathayum profit max-heap-la unlock pannu.</li><li>Heap top (max profit) edu, w increase. k times repeat. Heap empty na stop.</li><li>Yen greedy? Profit ellam positive, edutha capital kammi aagaadhu; adhigam profit edutha adhigam projects unlock aagum.</li><li><b>Dry run:</b> w0: unlock p0 → heap {1}, take, w 1. Unlock p1, p2 → heap {2,3}, take 3, w 4.</li></ol>",
    code: `int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {
    int n = profits.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (a, b) -> Integer.compare(capital[a], capital[b]));
    PriorityQueue<Integer> best = new PriorityQueue<>(Collections.reverseOrder());
    int i = 0;
    while (k-- > 0) {
        while (i < n && capital[idx[i]] <= w) best.offer(profits[idx[i++]]); // afford pannalaam
        if (best.isEmpty()) break;
        w += best.poll();
    }
    return w;
}`,
    time: "O(n log n + k log n)", space: "O(n)",
  },
  {
    no: 34, title: "Minimum Interval to Include Each Query", source: "LeetCode 1851", difficulty: "Hard", pattern: "offline queries + sweep + min-heap by size", scenario: "Ovvoru point-ku covering smallest interval", companies: "Google",
    question: "<p>Intervals <code>[l, r]</code> and queries. Ovvoru query q-ku, <code>l &lt;= q &lt;= r</code> aagura intervals-la smallest size (<code>r - l + 1</code>) return, illana -1.</p>",
    example: "Input: intervals = [[1,4],[2,4],[3,6],[4,4]], queries = [2,3,4,5]\nOutput: [3,3,1,4]",
    approach: "<ol><li><b>Brute force:</b> ovvoru query-kum ella intervals: O(n·q).</li><li><b>Offline sweep:</b> intervals start-ah sort, queries-um sort (original index save). Query q-ku: start &lt;= q aana intervals-a heap-la <code>(size, end)</code> push.</li><li>Heap top end &lt; q na adhu q-a cover pannala, inimel kooda pannadhu (queries increasing): poll. Top = answer.</li><li><b>Dry run:</b> q2: push [1,4](4),[2,4](3) → top 3. q3: push [3,6](4) → top 3. q4: push [4,4](1) → 1. q5: pop 1, 3, 4(end 4) → [3,6] size 4.</li></ol>",
    code: `int[] minInterval(int[][] intervals, int[] queries) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    int q = queries.length;
    Integer[] order = new Integer[q];
    for (int i = 0; i < q; i++) order[i] = i;
    Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    int[] ans = new int[q];
    int i = 0;
    for (int qi : order) {
        int x = queries[qi];
        while (i < intervals.length && intervals[i][0] <= x) {
            pq.offer(new int[]{intervals[i][1] - intervals[i][0] + 1, intervals[i][1]});
            i++;
        }
        while (!pq.isEmpty() && pq.peek()[1] < x) pq.poll(); // x-a cover pannala
        ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];
    }
    return ans;
}`,
    time: "O((n + q) log n + q log q)", space: "O(n + q)",
  },
]);
