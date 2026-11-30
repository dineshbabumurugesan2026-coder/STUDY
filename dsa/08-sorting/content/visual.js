/* Sorting visual: Merge Sort (split, merge with i/j/k pointers, recursion call stack). */
DSAKit.visual({
  title: "Merge Sort: split, merge, call stack",
  code: `void mergeSort(int[] arr, int lo, int hi) {
    if (lo >= hi) return;              // 1 element: already sorted
    int mid = lo + (hi - lo) / 2;
    mergeSort(arr, lo, mid);           // left paadhi sort
    mergeSort(arr, mid + 1, hi);       // right paadhi sort
    merge(arr, lo, mid, hi);           // rendu sorted paadhi-a join
}
void merge(int[] arr, int lo, int mid, int hi) {
    int[] tmp = new int[hi - lo + 1];
    int i = lo, j = mid + 1, k = 0;
    while (i <= mid && j <= hi) {
        if (arr[i] <= arr[j]) tmp[k++] = arr[i++]; // <= stable
        else tmp[k++] = arr[j++];
    }
    while (i <= mid) tmp[k++] = arr[i++];  // left meedhi
    while (j <= hi) tmp[k++] = arr[j++];   // right meedhi
    for (k = 0; k < tmp.length; k++) arr[lo + k] = tmp[k];
}`,
  scenarios: [
    {
      name: "Random array",
      tag: "average case",
      story: "<p>Kalandhu irukura 6 numbers. Array-a paadhi paadhi-a <b>split</b> panni 1 element aagura varaikkum pogrom (call stack valarum), apram <b>merge</b>-la i, j pointers compare panni chinna value-a tmp-la <code>k</code> position-la podrom. Call stack depth paarunga: log n dhaan.</p>",
      input: { arr: [38, 27, 43, 3, 9, 82] },
    },
    {
      name: "Already sorted",
      tag: "best case: still n log n",
      story: "<p>Array already sorted. Aana merge sort-ku adhu theriyaadhu: same splits, same merges nadakkum. Merge-la left side ellaam first-e tmp-ku poidum, right side <b>meedhi loop</b>-la copy aagum. Comparisons konjam kammi, aana time innum O(n log n) dhaan.</p>",
      input: { arr: [1, 2, 3, 4, 5, 6] },
    },
    {
      name: "Duplicates irukku",
      tag: "edge case: duplicates / stability",
      story: "<p>Same value pala thadava varudhu (<code>5</code>, <code>2</code>). <code>arr[i] &lt;= arr[j]</code>-la <b>&lt;=</b> irukuradhaala, equal aana left element first pogum. Adhanala merge sort <b>stable</b>: equal items-oda original order maaradhu. Interview-la idha kandippa sollunga.</p>",
      input: { arr: [5, 2, 5, 1, 2, 5] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const arr = Array.isArray(input && input.arr) ? input.arr.map(Number) : [];
    const n = arr.length;
    const stack = [];
    let ops = 0;
    const baseSpace = 1;
    const sp = (tmpLen = 0) => baseSpace + stack.length * 3 + tmpLen;

    const arrView = (lo, hi, extraHl = {}, ptr = {}) => {
      const hl = {};
      for (let x = 0; x < n; x++) hl[x] = x < lo || x > hi ? "dim" : "win";
      Object.assign(hl, extraHl);
      return { type: "array", label: lo <= hi ? `arr (range ${lo}..${hi})` : "arr", data: arr.slice(), ptr, hl };
    };
    const stackView = () => ({ type: "stack", label: "call stack (top = ippo odura call)", data: stack.slice() });
    const tmpView = (tmp, k, hlK) => {
      const hl = {};
      if (hlK != null && hlK >= 0) hl[hlK] = "ok";
      const ptr = {};
      if (k != null && k < tmp.length) ptr.k = k;
      return { type: "array", label: "tmp (merged result)", data: tmp.map((v) => (v == null ? "" : v)), ptr, hl };
    };

    S(1, `Start: <code>arr = [${arr.join(", ")}]</code>, n = ${n}. <code>mergeSort(arr, 0, ${n - 1})</code> call pannrom. Plan: paadhi paadhi-a udachu, sorted pieces-a merge pannuvom.`,
      { views: [arrView(0, n - 1), stackView()], vars: { n }, ops, space: sp() });

    function merge(lo, mid, hi) {
      const len = hi - lo + 1;
      const tmp = new Array(len).fill(null);
      let i = lo, j = mid + 1, k = 0, iter = 0;
      ops += 4;
      const L = `merge(${lo},${mid},${hi})`;
      stack.push(L);
      const mv = (hlArr = {}, hlK) => {
        const hl = {};
        for (let x = lo; x <= mid; x++) hl[x] = "win";
        for (let x = mid + 1; x <= hi; x++) hl[x] = "sel";
        Object.assign(hl, hlArr);
        const ptr = {};
        if (i <= mid) ptr.i = i;
        if (j <= hi) ptr.j = j;
        const a = arrView(lo, hi, {}, ptr);
        for (let x = lo; x <= hi; x++) a.hl[x] = hl[x];
        return [a, tmpView(tmp, k, hlK), stackView()];
      };
      S(10, `<code>${L}</code>: left <code>[${arr.slice(lo, mid + 1).join(", ")}]</code>, right <code>[${arr.slice(mid + 1, hi + 1).join(", ")}]</code> rendum already sorted. <code>tmp</code> size ${len}, <code>i = ${i}</code>, <code>j = ${j}</code>, <code>k = 0</code>. Tiffin box-la rendu queue-la irundhu chinna item-a edukura maadhiri.`,
        { views: mv(), vars: { lo, mid, hi, i, j, k }, ops, space: sp(len) });

      while (true) {
        iter++; ops += 2;
        const cond = i <= mid && j <= hi;
        S(11, `Loop check: <code>i(${i}) &lt;= mid(${mid}) &amp;&amp; j(${j}) &lt;= hi(${hi})</code> → <b>${cond}</b>. ${cond ? "Rendu side-layum element irukku, compare pannalaam." : (i > mid ? "Left side mudinjiduchu, meedhi right elements-a apdiye copy pannuvom." : "Right side mudinjiduchu, meedhi left elements-a apdiye copy pannuvom.")}`,
          { views: mv(), vars: { i, j, k }, loop: { label: "while (both)", iter, cond: "i <= mid && j <= hi", result: cond }, ops, space: sp(len) });
        if (!cond) break;
        ops += 2;
        if (arr[i] <= arr[j]) {
          const oi = i, ok = k;
          tmp[k] = arr[i]; k++; i++;
          S(12, `<code>arr[${oi}]=${arr[oi]} &lt;= arr[${j}]=${arr[j]}</code> → left value chinnadhu${arr[oi] === arr[j] ? " (equal! &lt;= naala left first pogudhu, adhu dhaan stability)" : ""}. <code>tmp[${ok}] = ${arr[oi]}</code>. <code>i</code>: ${oi} → ${i}, <code>k</code>: ${ok} → ${k}.`,
            { views: mv({ [oi]: "ok", [j]: "cur" }, ok), vars: { i, j, k }, loop: { label: "while (both)", iter, cond: "i <= mid && j <= hi", result: true }, ops, space: sp(len) });
        } else {
          const oj = j, ok = k;
          tmp[k] = arr[j]; k++; j++;
          S(13, `<code>arr[${i}]=${arr[i]} &gt; arr[${oj}]=${arr[oj]}</code> → right value chinnadhu. <code>tmp[${ok}] = ${arr[oj]}</code>. <code>j</code>: ${oj} → ${j}, <code>k</code>: ${ok} → ${k}.`,
            { views: mv({ [i]: "cur", [oj]: "ok" }, ok), vars: { i, j, k }, loop: { label: "while (both)", iter, cond: "i <= mid && j <= hi", result: true }, ops, space: sp(len) });
        }
      }
      let it2 = 0;
      while (i <= mid) {
        it2++; ops += 2;
        const oi = i, ok = k;
        tmp[k] = arr[i]; k++; i++;
        S(15, `Left meedhi: <code>tmp[${ok}] = arr[${oi}] = ${arr[oi]}</code>. Compare theva illa, idhu ellaam already sorted, right-la irukura ellaathaiyum vida perusu. <code>i</code>: ${oi} → ${i}, <code>k</code>: ${ok} → ${k}.`,
          { views: mv({ [oi]: "ok" }, ok), vars: { i, k }, loop: { label: "while (left rest)", iter: it2, cond: "i <= mid", result: true }, ops, space: sp(len) });
      }
      ops++;
      let it3 = 0;
      while (j <= hi) {
        it3++; ops += 2;
        const oj = j, ok = k;
        tmp[k] = arr[j]; k++; j++;
        S(16, `Right meedhi: <code>tmp[${ok}] = arr[${oj}] = ${arr[oj]}</code>. Left mudinjiduchu, so idhu apdiye correct order-la varum. <code>j</code>: ${oj} → ${j}, <code>k</code>: ${ok} → ${k}.`,
          { views: mv({ [oj]: "ok" }, ok), vars: { j, k }, loop: { label: "while (right rest)", iter: it3, cond: "j <= hi", result: true }, ops, space: sp(len) });
      }
      ops++;
      const before = arr.slice(lo, hi + 1).join(", ");
      for (let x = 0; x < len; x++) { arr[lo + x] = tmp[x]; ops += 2; }
      ops++;
      const okHl = {};
      for (let x = lo; x <= hi; x++) okHl[x] = "ok";
      S(17, `Copy back: <code>arr[${lo}..${hi}]</code>: [${before}] → <b>[${tmp.join(", ")}]</b>. Ippo indha range fully sorted. tmp (${len} units) free aagum.`,
        { views: [arrView(lo, hi, okHl), tmpView(tmp, null), stackView()], vars: { lo, hi }, loop: { label: "for copy", iter: len + 1, cond: `k < ${len}`, result: false }, ops, space: sp(len) });
      stack.pop();
    }

    function mergeSort(lo, hi) {
      const L = `mergeSort(${lo},${hi})`;
      stack.push(L);
      ops++;
      if (lo >= hi) {
        S(2, `<code>${L}</code>: <code>lo(${lo}) &gt;= hi(${hi})</code> → true. ${lo === hi ? `Single element <code>[${arr[lo]}]</code> already sorted` : "Empty range"}, return pannrom. Stack depth ${stack.length}.`,
          { views: [arrView(lo, hi, lo === hi ? { [lo]: "cur" } : {}), stackView()], vars: { lo, hi }, ops, space: sp() });
        stack.pop();
        return;
      }
      const mid = lo + Math.floor((hi - lo) / 2);
      ops++;
      S(3, `<code>${L}</code>: range-la ${hi - lo + 1} elements, so split pannanum. <code>mid = ${lo} + (${hi} - ${lo}) / 2 = ${mid}</code>. Left <code>[${lo}..${mid}]</code>, right <code>[${mid + 1}..${hi}]</code>. Stack depth ${stack.length}.`,
        { views: [arrView(lo, hi, { [mid]: "cur" }, { lo, mid, hi }), stackView()], vars: { lo, mid, hi }, ops, space: sp(), cx: "Ovvoru split-um size-a paadhi aakkum, adhanala depth log n." });
      mergeSort(lo, mid);
      mergeSort(mid + 1, hi);
      merge(lo, mid, hi);
      stack.pop();
    }

    mergeSort(0, n - 1);
    const fin = {};
    for (let x = 0; x < n; x++) fin[x] = "ok";
    S(1, `Mudinjiduchu! Sorted array: <b>[${arr.join(", ")}]</b>. Total ops ${ops}. Ovvoru level-layum merge O(n) work, log n levels, so O(n log n). Extra space tmp O(n) + stack O(log n).`,
      { views: [{ type: "array", label: "arr (sorted)", data: arr.slice(), ptr: {}, hl: fin }, stackView()], vars: { result: `[${arr.join(", ")}]` }, ops, space: baseSpace, cx: `n = ${n}: ~n·log₂n = ${n > 1 ? Math.round(n * Math.log2(n)) : n} comparisons/copies range-la.` });
    return S.frames;
  },
});
