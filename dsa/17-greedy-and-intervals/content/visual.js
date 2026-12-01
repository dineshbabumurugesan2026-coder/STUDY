/* Greedy & Intervals visual: Merge Intervals (sort by start, then extend or close the current interval). */
DSAKit.visual({
  title: "Merge overlapping intervals (sort by start + greedy extend)",
  code: `int[][] merge(int[][] intervals) {
    if (intervals.length <= 1) return intervals;
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> res = new ArrayList<>();
    int[] cur = intervals[0];
    res.add(cur);
    for (int i = 1; i < intervals.length; i++) {
        int[] next = intervals[i];
        if (next[0] <= cur[1]) {
            // overlap: cur-oda end-a extend pannu
            cur[1] = Math.max(cur[1], next[1]);
        } else {
            // gap irukku: pudhu interval start pannu
            cur = next;
            res.add(cur);
        }
    }
    return res.toArray(new int[res.size()][]);
}`,
  scenarios: [
    {
      name: "Overlap chain (unsorted input)",
      tag: "average case: overlaps merge",
      story: "<p>Input unsorted-a irukku. First <b>start</b> vachu sort pannrom, apram <code>[1,3]</code>, <code>[2,6]</code>, <code>[5,7]</code> oru chain maadhiri overlap aagi <code>[1,7]</code> aagum. Paarunga: <code>cur</code>-oda end mattum dhaan maarudhu, res-la pudhu entry varala.</p>",
      input: { intervals: [[8, 10], [1, 3], [2, 6], [15, 18], [5, 7]] },
    },
    {
      name: "Onnum overlap aagala",
      tag: "worst case for res size: no overlaps",
      story: "<p>Ella intervals-um thanithani. Ovvoru <code>next[0] &gt; cur[1]</code> check-um false varum, so ovvoru interval-um res-la pudhusa add aagum. Output size = n, adhanala output space O(n).</p>",
      input: { intervals: [[6, 7], [1, 2], [3, 4], [9, 12]] },
    },
    {
      name: "Periya interval swallow + touching ends",
      tag: "edge case: contained + touching",
      story: "<p><code>[1,10]</code> ulla <code>[2,3]</code>, <code>[4,8]</code> full-a irukku. Ingadhaan <code>Math.max</code> mukkiyam: illana end 10-la irundhu 3-ku kuranjidum! <code>[10,12]</code> touch pannudhu (<code>10 &lt;= 10</code>), so merge aagum. <code>[13,14]</code>-ku gap irukku.</p>",
      input: { intervals: [[1, 10], [2, 3], [4, 8], [10, 12], [13, 14]] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const raw = Array.isArray(input && input.intervals) ? input.intervals : [];
    // copy so the scenario input is never mutated
    const intervals = raw
      .filter((p) => Array.isArray(p) && p.length >= 2)
      .map((p) => [Number(p[0]) || 0, Number(p[1]) || 0]);
    const n = intervals.length;
    const fmtI = (p) => `[${p[0]},${p[1]}]`;
    let ops = 0;

    // optional number-line view (only when the coordinate range is small)
    const timeline = (arr, curIdx, nextIdx, resList) => {
      if (!arr.length) return [];
      let lo = Infinity, hi = -Infinity;
      arr.forEach((p) => { lo = Math.min(lo, p[0], p[1]); hi = Math.max(hi, p[0], p[1]); });
      if (hi - lo > 30) return [];
      const cols = [];
      for (let x = lo; x <= hi; x++) cols.push(x);
      const rows = arr.map((p) => cols.map((x) => (x >= Math.min(p[0], p[1]) && x <= Math.max(p[0], p[1]) ? "■" : "")));
      const rowLabels = arr.map((p, i) => `${i}: ${fmtI(p)}`);
      const hl = {};
      arr.forEach((p, i) => cols.forEach((x, c) => {
        if (rows[i][c]) hl[`${i},${c}`] = i === nextIdx ? "cur" : i === curIdx ? "win" : "";
      }));
      Object.keys(hl).forEach((k) => { if (!hl[k]) delete hl[k]; });
      if (resList) {
        const r = resList.map((p) => cols.map((x) => (x >= p[0] && x <= p[1] ? "■" : "")));
        r.forEach((row, ri) => row.forEach((v, c) => { if (v) hl[`${arr.length + ri},${c}`] = "ok"; }));
        return [{ type: "grid", label: "Number line (■ = covered)", data: rows.concat(r), rowLabels: rowLabels.concat(resList.map((p, ri) => `res ${ri}: ${fmtI(p)}`)), colLabels: cols, hl }];
      }
      return [{ type: "grid", label: "Number line (■ = covered)", data: rows, rowLabels, colLabels: cols, hl }];
    };

    const views = (arr, o = {}) => {
      const { i = null, curIdx = null, res = null, hl = {}, label = "intervals (sorted by start)", final = false } = o;
      const ptr = {};
      if (i != null && i < arr.length) ptr.i = i;
      const v = [{ type: "array", label, data: arr.map(fmtI), ptr, hl }];
      if (res) {
        const rhl = {};
        if (res.length) rhl[res.length - 1] = final ? "ok" : "cur";
        if (final) res.forEach((_, k) => { rhl[k] = "ok"; });
        v.push({ type: "array", label: "res (merged list)", data: res.map(fmtI), hl: rhl });
      }
      return v.concat(timeline(arr, curIdx, i, final ? res : null));
    };

    S(1, `Start: ${n} intervals vandhirukku. Goal: overlap aagura ellathayum onna merge panni, overlap illadha list return pannanum. Cinema hall booking maadhiri: time slots overlap aana onna join pannidrom.`,
      { views: views(intervals, { label: "intervals (input)" }), vars: { n }, ops, space: 0 });

    ops++;
    if (n <= 1) {
      S(2, `<code>intervals.length = ${n}</code> &lt;= 1, so merge panna onnum illa. Input-a appadiye return pannrom.`,
        { views: views(intervals, { label: "intervals (input)", hl: Object.fromEntries(intervals.map((_, k) => [k, "ok"])) }), vars: { n, result: intervals.map(fmtI).join(" ") || "[]" }, ops, space: 0, cx: "Edge case: O(1) dhaan." });
      return S.frames;
    }
    S(2, `<code>intervals.length = ${n}</code> &gt; 1, so merge logic-ku pogalaam.`,
      { views: views(intervals, { label: "intervals (input)" }), vars: { n }, ops, space: 0 });

    let cmp = 0;
    intervals.sort((a, b) => { cmp++; return a[0] - b[0]; });
    ops += cmp;
    S(3, `Start value vachu sort pannrom (${cmp} comparisons). Yen? Sort pannina apram overlap aagura intervals <b>pakkathu pakkathula</b> varum, so oru single pass podhum. Idhu dhaan O(n log n) part.`,
      { views: views(intervals), vars: { n, sortComparisons: cmp }, ops, space: 0, cx: "Sort = O(n log n), idhu dhaan total time-a decide pannudhu." });

    const res = [];
    ops++;
    S(4, `Empty <code>res</code> list create pannrom. Merged intervals ellam inga dhaan serum.`,
      { views: views(intervals, { res }), vars: { n }, ops, space: 1 });

    const cur = [intervals[0][0], intervals[0][1]];
    let curIdx = 0;
    ops++;
    S(5, `<code>cur = ${fmtI(cur)}</code>: first interval-a current-a vachukrom. <code>cur</code> = ippo grow aagura interval.`,
      { views: views(intervals, { res, curIdx, hl: { 0: "win" } }), vars: { cur: fmtI(cur) }, ops, space: 2 });

    // res holds a reference to cur in Java; we mirror it by updating the last entry
    res.push(cur.slice());
    ops++;
    S(6, `<code>res.add(cur)</code> → res = [${res.map(fmtI).join(", ")}]. Note: res-la irukkuradhu <b>same array reference</b>, so apram <code>cur[1]</code> maathina res-layum maarum.`,
      { views: views(intervals, { res, curIdx, hl: { 0: "win" } }), vars: { cur: fmtI(cur), "res.size": res.length }, ops, space: 2 + res.length });

    let iter = 0;
    let i = 1;
    ops++;
    for (; ; i++) {
      iter++; ops++;
      const cond = i < n;
      const baseHl = {};
      intervals.forEach((_, k) => { if (k < i && k !== curIdx) baseHl[k] = "dim"; });
      baseHl[curIdx] = "win";
      S(7, `Loop check: <code>i &lt; n</code> → <code>${i} &lt; ${n}</code> → <b>${cond}</b>. ${cond ? `Innum interval irukku, index ${i}-a paakalaam.` : "Ella intervals-um paathaachu, loop mudinjiduchu."}`,
        { views: views(intervals, { i: cond ? i : null, res, curIdx, hl: baseHl }), vars: { i, cur: fmtI(cur), "res.size": res.length },
          loop: { label: "for i", iter, cond: `i < n (${i} < ${n})`, result: cond }, ops, space: 3 + res.length });
      if (!cond) break;

      const next = intervals[i];
      ops++;
      const lp = { label: "for i", iter, cond: `i < n (${i} < ${n})`, result: true };
      S(8, `<code>next = intervals[${i}] = ${fmtI(next)}</code>.`,
        { views: views(intervals, { i, res, curIdx, hl: { ...baseHl, [i]: "cur" } }), vars: { i, cur: fmtI(cur), next: fmtI(next) }, loop: lp, ops, space: 4 + res.length });

      ops++;
      const overlap = next[0] <= cur[1];
      if (overlap) {
        S(9, `Check: <code>next[0] &lt;= cur[1]</code> → <code>${next[0]} &lt;= ${cur[1]}</code> → <b>true</b>. ${next[0] === cur[1] ? "Endpoints touch pannudhu (same point), adhuvum overlap dhaan inga." : "Next start cur mudiyaradhukku munnadiye aarambikudhu, so overlap!"}`,
          { views: views(intervals, { i, res, curIdx, hl: { ...baseHl, [i]: "cur" } }), vars: { i, cur: fmtI(cur), next: fmtI(next) }, loop: lp, ops, space: 4 + res.length });
        const old = cur[1];
        cur[1] = Math.max(cur[1], next[1]);
        res[res.length - 1] = cur.slice();
        ops += 2;
        const swallowed = next[1] <= old;
        S(11, `<code>cur[1] = max(${old}, ${next[1]})</code>: ${old} → <b>${cur[1]}</b>. ${swallowed ? `${fmtI(next)} full-a cur ulla irukku (swallowed), so end maaradhu. Max podalana end ${next[1]}-ku kuranjirukkum, adhu bug!` : `End ${cur[1]} varaikkum extend aachu.`} res last entry: ${fmtI(cur)}.`,
          { views: views(intervals, { i, res, curIdx, hl: { ...baseHl, [i]: "dim" } }), vars: { i, cur: fmtI(cur), next: fmtI(next), "cur[1]": cur[1] }, loop: lp, ops, space: 4 + res.length });
      } else {
        S(9, `Check: <code>next[0] &lt;= cur[1]</code> → <code>${next[0]} &lt;= ${cur[1]}</code> → <b>false</b>. Gap irukku (${cur[1]} kku apram ${next[0]}), so cur-a close pannidrom.`,
          { views: views(intervals, { i, res, curIdx, hl: { ...baseHl, [i]: "cur" } }), vars: { i, cur: fmtI(cur), next: fmtI(next) }, loop: lp, ops, space: 4 + res.length });
        const oldCur = fmtI(cur);
        cur[0] = next[0]; cur[1] = next[1];
        curIdx = i;
        ops++;
        S(15, `<code>cur</code>: ${oldCur} → <b>${fmtI(cur)}</b>. Pazhaya cur res-la already final-a irukku; ini pudhu interval grow aagum.`,
          { views: views(intervals, { i, res, curIdx, hl: { ...baseHl, [i]: "win" } }), vars: { i, cur: fmtI(cur), next: fmtI(next) }, loop: lp, ops, space: 4 + res.length });
        res.push(cur.slice());
        ops++;
        S(16, `<code>res.add(cur)</code> → res size ${res.length - 1} → <b>${res.length}</b>. res = [${res.map(fmtI).join(", ")}].`,
          { views: views(intervals, { i, res, curIdx, hl: { ...baseHl, [i]: "win" } }), vars: { i, cur: fmtI(cur), "res.size": res.length }, loop: lp, ops, space: 4 + res.length });
      }
      ops++; // i++
    }

    ops++;
    S(19, `Answer: <b>[${res.map(fmtI).join(", ")}]</b>. ${n} intervals → ${res.length} merged intervals. Sort O(n log n) + oru pass O(n) = <b>O(n log n)</b>.`,
      { views: views(intervals, { res, final: true, hl: Object.fromEntries(intervals.map((_, k) => [k, "dim"])) }), vars: { result: res.map(fmtI).join(" "), "res.size": res.length }, ops, space: 1 + res.length,
        cx: `Time O(n log n) (sort), extra space O(n) for res (output) + sort space.` });
    return S.frames;
  },
});
