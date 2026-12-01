/* Recursion & Backtracking visual: Subsets II (choose -> explore -> un-choose, duplicates skip). */
DSAKit.visual({
  title: "Subsets via backtracking (choose → explore → un-choose)",
  code: `List<List<Integer>> subsetsWithDup(int[] nums) {
    Arrays.sort(nums);  // duplicates pakkathula varanum
    List<List<Integer>> res = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), res);
    return res;
}

void backtrack(int[] nums, int start, List<Integer> path,
               List<List<Integer>> res) {
    res.add(new ArrayList<>(path));  // copy podu, reference illa
    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;  // same level duplicate skip
        path.add(nums[i]);                  // choose
        backtrack(nums, i + 1, path, res);  // explore
        path.remove(path.size() - 1);       // un-choose (backtrack)
    }
}`,
  scenarios: [
    {
      name: "Distinct elements [1,2,3]",
      tag: "average case: all 2ⁿ subsets",
      story: "<p>Ellaa elements-um different. Ovvoru call-um vandha udane current <b>path</b>-a result-la copy pannum, apram <code>start</code>-la irundhu ovvoru element-ayum choose → explore → un-choose pannum. <b>Call stack</b> eppadi valarudhu, eppadi surungudhu nu paarunga: 3 elements-ku 2³ = 8 subsets varum.</p>",
      input: { nums: [1, 2, 3] },
    },
    {
      name: "Duplicates [2,1,2]",
      tag: "edge case: duplicates",
      story: "<p>Input-la <code>2</code> rendu dhadava irukku. Mudhalla sort panni <code>[1,2,2]</code> aakkrom. Apram <b>same level</b>-la (<code>i &gt; start</code>) previous element same-a irundha skip pannrom. Adhanala <code>[2]</code>, <code>[1,2]</code> rendu dhadava varaadhu: 8 illa, 6 subsets mattum.</p>",
      input: { nums: [2, 1, 2] },
    },
    {
      name: "All same [4,4,4]",
      tag: "edge case: all duplicates (heavy pruning)",
      story: "<p>Ellaa elements-um <code>4</code>. Skip rule illana 8 subsets-la neraya repeat varum. Skip rule-oda ovvoru level-layum first <code>4</code> mattum dhaan explore aagum, so recursion oru straight line maadhiri pogum: <code>[] [4] [4,4] [4,4,4]</code> = 4 subsets mattum. Pruning eppadi tree-a vettudhu nu paarunga.</p>",
      input: { nums: [4, 4, 4] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const raw = Array.isArray(input && input.nums) ? input.nums.map(Number) : [];
    const nums = raw.slice();
    const n = nums.length;
    let ops = 0;
    const res = [];
    const path = [];
    const stack = [];            // call stack labels
    const fmtList = (a) => "[" + a.join(",") + "]";
    const space = () => stack.length + path.length + 1;

    const views = (start, i, extra = {}) => {
      const hl = {};
      nums.forEach((_, k) => { hl[k] = start != null && k < start ? "dim" : "win"; });
      if (i != null && i < n) hl[i] = extra.cls || "cur";
      const ptr = {};
      if (start != null && start < n) ptr.start = start;
      if (i != null && i < n) { if (i === start) { delete ptr.start; ptr["start,i"] = i; } else ptr.i = i; }
      const rhl = {};
      if (extra.newRes) rhl[res.length - 1] = "ok";
      if (extra.allOk) res.forEach((_, k) => { rhl[k] = "ok"; });
      return [
        { type: "array", label: "nums (sorted)", data: nums, ptr, hl },
        { type: "stack", label: "Call stack (depth " + stack.length + ")", data: stack.slice() },
        { type: "array", label: "path (current choice)", data: path.slice(), hl: extra.pathHl || {} },
        { type: "array", label: "res (" + res.length + " subsets)", data: res.map(fmtList), hl: rhl, hideIndex: true },
      ];
    };

    S(1, `Start: <code>nums = ${fmtList(raw)}</code>. Namma goal: ellaa unique subsets-um kandupidikkanum. Idhu oru <b>tree of choices</b> maadhiri: ovvoru level-la "adutha element yaaru?" nu decide pannrom.`,
      { views: views(null, null), vars: { n }, ops, space: 1 });

    nums.sort((a, b) => a - b);
    ops += n > 1 ? n * Math.ceil(Math.log2(n)) : n;
    S(2, `<code>Arrays.sort</code>: <code>${fmtList(raw)}</code> → <code>${fmtList(nums)}</code>. Sort pannadhaan same values pakkathula varum, appo dhaan <code>nums[i] == nums[i-1]</code> check-la duplicate pidikka mudiyum.`,
      { views: views(null, null), vars: { n }, ops, space: 1, cx: "Sort O(n log n): 2ⁿ munnaadi idhu onnume illa." });

    ops++;
    S(3, `<code>res</code> = empty list create pannrom. Ellaa subsets-um inga dhaan serum.`, { views: views(null, null), vars: { n, "res.size()": 0 }, ops, space: 1 });

    const bt = (start) => {
      stack.push(`bt(start=${start}, path=${fmtList(path)})`);
      ops++;
      S(start === 0 ? 4 : 14, `Call <code>backtrack(start = ${start})</code> stack-la push aagudhu. Depth: ${stack.length - 1} → <b>${stack.length}</b>. Ippo path = <code>${fmtList(path)}</code>.`,
        { views: views(start, null), vars: { start, path: fmtList(path), depth: stack.length, "res.size()": res.length }, ops, space: space() });

      res.push(path.slice());
      ops += 1 + path.length;   // copy cost = path length
      S(10, `Ovvoru node-um oru valid subset dhaan! <code>${fmtList(path)}</code>-oda <b>copy</b>-a res-la add pannrom. res.size(): ${res.length - 1} → <b>${res.length}</b>. (Reference add pannina, later un-choose-la adhu maarum: copy mukkiyam.)`,
        { views: views(start, null, { newRes: true }), vars: { start, path: fmtList(path), "res.size()": res.length }, ops, space: space() });

      let iter = 0;
      for (let i = start; ; i++) {
        iter++; ops++;
        const cond = i < n;
        S(11, cond
          ? `Loop check: <code>i = ${i} &lt; ${n}</code> → <b>true</b>. <code>nums[${i}] = ${nums[i]}</code>-a choose pannalaama nu paakrom.`
          : `Loop check: <code>i = ${i} &lt; ${n}</code> → <b>false</b>. Indha level-la innum choice illa, so <code>backtrack(start = ${start})</code> mudiyudhu.`,
          { views: views(start, cond ? i : null), vars: { start, i, path: fmtList(path), "res.size()": res.length }, loop: { label: `for i (start=${start})`, iter, cond: `i < n (${i} < ${n})`, result: cond }, ops, space: space() });
        if (!cond) break;

        ops++;
        if (i > start && nums[i] === nums[i - 1]) {
          S(12, `<code>i = ${i} &gt; start = ${start}</code> and <code>nums[${i}] == nums[${i - 1}] == ${nums[i]}</code> → <b>skip</b>! Same level-la ${nums[i]}-a already explore pannittom; thirumba panna adhe subsets repeat aagum.`,
            { views: views(start, i, { cls: "bad" }), vars: { start, i, "nums[i]": nums[i], "nums[i-1]": nums[i - 1] }, loop: { label: `for i (start=${start})`, iter, cond: `i < n`, result: true }, ops, space: space(), cx: "Pruning: indha branch full-a vettiyachu, adhanala ops kammi." });
          continue;
        }
        const why = i > start ? `nums[${i}] = ${nums[i]} ≠ nums[${i - 1}] = ${nums[i - 1]}` : `i == start, so idhu indha level-oda first choice`;
        path.push(nums[i]); ops++;
        S(13, `Duplicate illa (${why}). <b>Choose</b>: <code>path.add(${nums[i]})</code>. path: ${fmtList(path.slice(0, -1))} → <b>${fmtList(path)}</b>.`,
          { views: views(start, i, { pathHl: { [path.length - 1]: "sel" } }), vars: { start, i, path: fmtList(path) }, loop: { label: `for i (start=${start})`, iter, cond: `i < n`, result: true }, ops, space: space() });

        bt(i + 1);   // explore

        const removed = path.pop(); ops++;
        S(15, `Return aagi <code>start = ${start}</code> level-ku vandhuttom. <b>Un-choose</b>: <code>${removed}</code>-a remove pannrom. path: ${fmtList(path.concat([removed]))} → <b>${fmtList(path)}</b>. Idhu dhaan backtrack: adutha choice-ku clean state venum.`,
          { views: views(start, i), vars: { start, i, path: fmtList(path), "res.size()": res.length }, loop: { label: `for i (start=${start})`, iter, cond: `i < n`, result: true }, ops, space: space() });
      }
      stack.pop();
    };
    bt(0);

    S(5, `Mudinjiduchu! Call stack empty. <b>${res.length} subsets</b>: ${res.map(fmtList).join(" ")}. ${n && res.length < Math.pow(2, n) ? `2<sup>${n}</sup> = ${Math.pow(2, n)} illa, duplicates skip pannadhala ${res.length} mattum.` : `n = ${n}, so 2<sup>${n}</sup> = ${res.length} subsets.`}`,
      { views: views(null, null, { allOk: true }), vars: { "res.size()": res.length, answer: res.map(fmtList).join(" ") }, ops, space: 1, cx: "Time O(n · 2ⁿ): 2ⁿ subsets, ovvonnum copy panna O(n). Space O(n) recursion depth + path (output thavira)." });
    return S.frames;
  },
});
