/* Example visual (Binary Search): copy this structure for every topic. */
DSAKit.visual({
  title: "Binary search on a sorted array",
  code: `int binarySearch(int[] arr, int target) {
    int lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
  scenarios: [
    {
      name: "Target naduvula irukku",
      tag: "average case: found",
      story: "<p>Sorted array-la <code>23</code>-a thedrom. Ovvoru step-layum <b>mid</b> paathu, paadhi array-a thooki podrom. 10 elements irundhaalum 3 steps-la kandupidichiduvom!</p>",
      input: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target: 23 },
    },
    {
      name: "Target illa",
      tag: "worst case: not found",
      story: "<p><code>40</code> array-la illa. Search space empty aagura varaikkum (<code>lo &gt; hi</code>) loop odum, apram <code>-1</code> return aagum. Idhu dhaan worst case, full log n steps.</p>",
      input: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target: 40 },
    },
    {
      name: "Target first element",
      tag: "edge case: boundary",
      story: "<p>Target array-oda first element (<code>2</code>). <code>hi</code> left-ku move aagi aagi index 0-la meet aagum. Boundary-la off-by-one mistake varudha nu check panna indha case mukkiyam.</p>",
      input: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target: 2 },
    },
  ],
  generate({ arr, target }) {
    const S = DSAKit.rec();
    let ops = 0, iter = 0;
    const view = (lo, hi, mid, extra = {}) => {
      const hl = {};
      arr.forEach((_, i) => { hl[i] = i < lo || i > hi ? "dim" : "win"; });
      if (mid != null && mid >= 0) hl[mid] = "cur";
      Object.assign(hl, extra);
      const ptr = {};
      if (lo < arr.length) ptr.lo = lo;
      if (hi >= 0) ptr[hi === lo ? "lo,hi" : "hi"] = hi;
      if (hi === lo) delete ptr.lo;
      if (mid != null && mid >= 0) ptr.mid = mid;
      return [{ type: "array", label: `arr (target = ${target})`, data: arr, ptr, hl }];
    };
    let lo = 0, hi = arr.length - 1;
    ops += 2;
    S(2, `Start: <code>lo = 0</code>, <code>hi = ${hi}</code>. Full array dhaan ippo search space (blue).`, { views: view(lo, hi), vars: { lo, hi, target }, ops, space: 3 });
    while (true) {
      iter++; ops++;
      const cond = lo <= hi;
      S(3, `Loop check: <code>${lo} &lt;= ${hi}</code> → <b>${cond}</b>. ${cond ? "Search space innum irukku, continue pannrom." : "Search space empty aayiduchu, loop-a vittu veliya varom."}`,
        { views: view(lo, hi), vars: { lo, hi, target }, loop: { label: "while", iter, cond: `lo <= hi (${lo} <= ${hi})`, result: cond }, ops, space: 3 });
      if (!cond) break;
      const mid = lo + Math.floor((hi - lo) / 2); ops++;
      S(4, `<code>mid = ${lo} + (${hi} - ${lo}) / 2 = ${mid}</code>. <code>arr[${mid}] = ${arr[mid]}</code>.`, { views: view(lo, hi, mid), vars: { lo, hi, mid, "arr[mid]": arr[mid], target }, loop: { label: "while", iter, cond: "lo <= hi", result: true }, ops, space: 4 });
      ops++;
      if (arr[mid] === target) {
        S(5, `<code>arr[${mid}] == ${target}</code> → match! Index <b>${mid}</b> return pannrom. 🎉 Total ${iter} iteration dhaan aachu.`,
          { views: view(lo, hi, mid, { [mid]: "ok" }), vars: { lo, hi, mid, result: mid }, loop: { label: "while", iter, cond: "lo <= hi", result: true }, ops, space: 4, cx: `${arr.length} elements-ku ${iter} steps mattum: log₂(${arr.length}) ≈ ${Math.ceil(Math.log2(arr.length))}` });
        return S.frames;
      }
      ops++;
      if (arr[mid] < target) {
        const old = lo; lo = mid + 1;
        S(6, `<code>${arr[mid]} &lt; ${target}</code>, so target right side-la dhaan irukkum. <code>lo</code>: ${old} → <b>${lo}</b>. Left paadhi ellaam thooki pottachu.`, { views: view(lo, hi, mid, { [mid]: "bad" }), vars: { lo, hi, mid, target }, loop: { label: "while", iter, cond: "lo <= hi", result: true }, ops, space: 4 });
      } else {
        const old = hi; hi = mid - 1;
        S(7, `<code>${arr[mid]} &gt; ${target}</code>, so target left side-la dhaan irukkum. <code>hi</code>: ${old} → <b>${hi}</b>. Right paadhi ellaam thooki pottachu.`, { views: view(lo, hi, mid, { [mid]: "bad" }), vars: { lo, hi, mid, target }, loop: { label: "while", iter, cond: "lo <= hi", result: true }, ops, space: 4 });
      }
    }
    S(9, `Target <code>${target}</code> array-la illa, so <b>-1</b> return pannrom. ${iter - 1} iterations-la mudinjiduchu.`, { views: view(lo, hi), vars: { lo, hi, result: -1 }, ops, space: 3, cx: "Not found dhaan worst case: full log n iterations odum." });
    return S.frames;
  },
});
