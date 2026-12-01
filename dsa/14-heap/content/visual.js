/* Heap visual: min-heap insert (sift-up) for every number, then one poll (sift-down). */
DSAKit.visual({
  title: "Min-heap: insert (sift-up) + poll (sift-down)",
  code: `int pollAfterInserts(int[] nums) {
    if (nums.length == 0) return -1;           // empty heap
    int[] heap = new int[nums.length];
    int size = 0;
    for (int x : nums) {
        heap[size] = x;                        // last slot-la podu
        int i = size++;
        while (i > 0 && heap[(i - 1) / 2] > heap[i]) {
            swap(heap, i, (i - 1) / 2);        // parent periya, mela yeththu
            i = (i - 1) / 2;
        }
    }
    int min = heap[0];                         // root = minimum
    heap[0] = heap[--size];                    // last element root-ku
    int i = 0;
    while (2 * i + 1 < size) {
        int c = 2 * i + 1;                     // left child
        if (c + 1 < size && heap[c + 1] < heap[c]) c++;
        if (heap[i] <= heap[c]) break;         // heap property ok
        swap(heap, i, c);                      // chinna child mela varum
        i = c;
    }
    return min;
}
void swap(int[] h, int a, int b) { int t = h[a]; h[a] = h[b]; h[b] = t; }`,
  scenarios: [
    {
      name: "Random order inserts",
      tag: "average case",
      story: "<p>Hospital emergency queue maadhiri: yaar romba urgent (chinna number) avanga dhaan root-la irukkanum. Random order-la numbers varum; sila insert-ku swap venum, sila-ku venaam. <b>Tree</b> view-um <b>array</b> view-um ore heap dhaan: index i-oda parent <code>(i-1)/2</code>, children <code>2i+1</code>, <code>2i+2</code>.</p>",
      input: { nums: [7, 3, 9, 1, 5, 8, 2] },
    },
    {
      name: "Descending sorted inserts",
      tag: "worst case: every insert root varaikkum",
      story: "<p>Numbers periya-la irundhu chinna-ku varudhu. Ovvoru pudhu number-um ella elements-ai vida chinnadhu, adhanala sift-up root varaikkum pogum: height = log n swaps. Idhu dhaan insert-oda worst case O(log n).</p>",
      input: { nums: [9, 8, 7, 6, 5, 4, 3] },
    },
    {
      name: "Neraiya duplicates",
      tag: "edge case: duplicates",
      story: "<p>Same value pala thadava varudhu. Condition <code>heap[parent] &gt; heap[i]</code> strict-a irukkuradhala, equal value-ku swap nadakkaadhu, loop seekiram nikkum. Poll-layum <code>heap[i] &lt;= heap[c]</code> equal-a irundha break. Duplicates heap-la perfectly ok.</p>",
      input: { nums: [4, 2, 4, 2, 2, 4, 1] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const nums = Array.isArray(input && input.nums) ? input.nums.map(Number) : [];
    const n = nums.length;
    let ops = 0;
    const heap = new Array(n).fill(null);
    let size = 0;
    const views = (hl = {}, ehl = {}, ptr = {}) => {
      const ahl = {};
      for (let k = 0; k < n; k++) if (k >= size) ahl[k] = "dim";
      Object.assign(ahl, hl);
      const shown = heap.slice(0, size);
      return [
        { type: "tree", label: `Min-heap tree (size = ${size})`, data: shown.length ? shown : [], hl, ehl },
        { type: "array", label: "heap[] backing array (dim = size-ku veliya)", data: heap.slice(), ptr, hl: ahl },
      ];
    };
    const sp = () => n + 3;

    if (n === 0) {
      ops++;
      S(1, "Start: <code>nums</code> empty. Heap-la edhuvum illa.", { views: [{ type: "text", html: "Empty input" }], vars: { n: 0 }, ops, space: 0 });
      S(2, "<code>nums.length == 0</code>, so poll panna edhuvum illa: <b>-1</b> return pannrom. Edge case-a mudhalla handle pannanum!", { views: [{ type: "text", html: "Answer: <b>-1</b>" }], vars: { result: -1 }, ops, space: 0 });
      return S.frames;
    }

    ops += 2;
    S(1, `Start: <code>nums = [${nums.join(", ")}]</code>. Ovvoru number-aiyum min-heap-la insert pannuvom, apram oru thadava poll pannuvom (minimum edukkurom).`, { views: views(), vars: { n, size }, ops, space: sp() });
    S(4, `<code>heap</code> array size ${n} create pannrom, <code>size = 0</code>. Ippo heap empty, ella slots-um dim-a irukku.`, { views: views(), vars: { n, size }, ops, space: sp() });

    let iter = 0;
    for (const x of nums) {
      iter++;
      ops += 2;
      const oldSize = size;
      heap[size] = x;
      let i = size++;
      const loopFor = { label: "for x : nums", iter, cond: `insert #${iter} (x = ${x})`, result: true };
      S(7, `Insert <b>${x}</b>: complete tree-a maintain panna last free slot <code>heap[${i}]</code>-la podrom. <code>i = ${i}</code>, <code>size</code>: ${oldSize} → <b>${size}</b>.`,
        { views: views({ [i]: "cur" }, {}, { i }), vars: { x, i, size }, loop: loopFor, ops, space: sp() });
      let w = 0;
      while (true) {
        w++;
        ops += 2;
        const p = Math.floor((i - 1) / 2);
        const cond = i > 0 && heap[p] > heap[i];
        const why = i === 0 ? `<code>i = 0</code>, root-ku vandhachu, mela parent illa.`
          : cond ? `parent <code>heap[${p}] = ${heap[p]}</code> &gt; <code>heap[${i}] = ${heap[i]}</code>: parent periyadhu, min-heap rule break aagudhu, swap venum.`
          : `parent <code>heap[${p}] = ${heap[p]}</code> &lt;= <code>${heap[i]}</code>: ${heap[p] === heap[i] ? "equal value, swap venaam (strict &gt;)." : "parent already chinnadhu, correct place."}`;
        S(8, `Sift-up check: ${why} → <b>${cond}</b>.`,
          { views: views(i > 0 ? { [i]: "cur", [p]: cond ? "bad" : "ok" } : { [i]: "cur" }, i > 0 ? { [`${p}-${i}`]: true } : {}, i > 0 ? { i, parent: p } : { i }),
            vars: { x, i, size }, loop: [loopFor, { label: "while sift-up", iter: w, cond: `i > 0 && heap[(i-1)/2] > heap[i]`, result: cond }], ops, space: sp() });
        if (!cond) break;
        ops += 4;
        const a = heap[i], b = heap[p];
        heap[i] = b; heap[p] = a;
        S(9, `Swap: <code>heap[${p}]</code>: ${b} → <b>${a}</b>, <code>heap[${i}]</code>: ${a} → <b>${b}</b>. Chinna value mela yeri pogudhu.`,
          { views: views({ [p]: "swap", [i]: "swap" }, { [`${p}-${i}`]: true }, { i, parent: p }), vars: { x, i, size }, loop: [loopFor, { label: "while sift-up", iter: w, cond: "swap", result: true }], ops, space: sp() });
        ops++;
        const oi = i; i = p;
        S(10, `<code>i</code>: ${oi} → <b>${i}</b>. Ippo parent position-la irundhu thirumba check pannrom.`,
          { views: views({ [i]: "cur" }, {}, { i }), vars: { x, i, size }, loop: [loopFor, { label: "while sift-up", iter: w, cond: "move up", result: true }], ops, space: sp() });
      }
    }
    ops++;
    S(5, `Ella ${n} numbers-um insert aayiduchu. <code>for</code> loop mudinjiduchu. Root <code>heap[0] = ${heap[0]}</code> dhaan minimum.`,
      { views: views({ 0: "ok" }), vars: { size }, loop: { label: "for x : nums", iter: iter + 1, cond: "innum elements irukka?", result: false }, ops, space: sp(), cx: "Ovvoru insert O(log n), n inserts = O(n log n)." });

    ops++;
    const min = heap[0];
    S(13, `<code>min = heap[0] = ${min}</code>. Min-heap-la root eppovume chinna value, O(1)-la kidaikkum.`,
      { views: views({ 0: "ok" }), vars: { min, size }, ops, space: sp() + 1 });
    ops += 2;
    const oldSize = size;
    size--;
    const last = heap[size];
    const oldRoot = heap[0];
    heap[0] = last;
    heap[size] = null;
    S(14, `Last element <code>${last}</code>-a root-ku kondu varom: <code>heap[0]</code>: ${oldRoot} → <b>${last}</b>, <code>size</code>: ${oldSize} → <b>${size}</b>. Tree shape complete-a irukkum, aana order break aagalaam, adhanala sift-down.`,
      { views: views({ 0: "cur" }), vars: { min, size }, ops, space: sp() + 1 });
    let i = 0;
    ops++;
    S(15, `<code>i = 0</code>: root-la irundhu keezha thallurom (sift-down).`, { views: views({ 0: "cur" }, {}, { i }), vars: { min, i, size }, ops, space: sp() + 2 });
    let w = 0;
    while (true) {
      w++;
      ops++;
      const cond = 2 * i + 1 < size;
      S(16, `Sift-down check: <code>2*${i}+1 = ${2 * i + 1} &lt; ${size}</code> → <b>${cond}</b>. ${cond ? "Left child irukku, compare pannanum." : "Child illa, leaf-ku vandhachu, stop."}`,
        { views: views({ [i]: "cur" }, {}, { i }), vars: { min, i, size }, loop: { label: "while sift-down", iter: w, cond: `2*i+1 < size (${2 * i + 1} < ${size})`, result: cond }, ops, space: sp() + 2 });
      if (!cond) break;
      ops++;
      let c = 2 * i + 1;
      S(17, `<code>c = ${c}</code> (left child, value ${heap[c]}).`, { views: views({ [i]: "cur", [c]: "sel" }, { [`${i}-${c}`]: true }, { i, c }), vars: { min, i, c, size }, loop: { label: "while sift-down", iter: w, cond: "2*i+1 < size", result: true }, ops, space: sp() + 3 });
      ops += 2;
      const r = c + 1;
      if (r < size && heap[r] < heap[c]) {
        const oc = c; c = r; ops++;
        S(18, `Right child <code>heap[${r}] = ${heap[r]}</code> &lt; left <code>${heap[oc]}</code>, so <code>c</code>: ${oc} → <b>${c}</b>. Chinna child kooda dhaan swap pannanum, illana heap rule break aagum.`,
          { views: views({ [i]: "cur", [c]: "sel" }, { [`${i}-${c}`]: true }, { i, c }), vars: { min, i, c, size }, loop: { label: "while sift-down", iter: w, cond: "2*i+1 < size", result: true }, ops, space: sp() + 3 });
      } else {
        S(18, r < size ? `Right child <code>${heap[r]}</code> &gt;= left <code>${heap[c]}</code>, so left child <code>c = ${c}</code> dhaan chinnadhu.` : `Right child illa (index ${r} &gt;= size), so <code>c = ${c}</code> dhaan.`,
          { views: views({ [i]: "cur", [c]: "sel" }, { [`${i}-${c}`]: true }, { i, c }), vars: { min, i, c, size }, loop: { label: "while sift-down", iter: w, cond: "2*i+1 < size", result: true }, ops, space: sp() + 3 });
      }
      ops++;
      if (heap[i] <= heap[c]) {
        S(19, `<code>heap[${i}] = ${heap[i]}</code> &lt;= <code>heap[${c}] = ${heap[c]}</code>: parent already chinnadhu${heap[i] === heap[c] ? " (equal-um ok)" : ""}. Heap property correct, <b>break</b>.`,
          { views: views({ [i]: "ok", [c]: "ok" }, { [`${i}-${c}`]: true }, { i, c }), vars: { min, i, c, size }, loop: { label: "while sift-down", iter: w, cond: "heap[i] <= heap[c] → break", result: false }, ops, space: sp() + 3 });
        break;
      }
      ops += 4;
      const a = heap[i], b = heap[c];
      heap[i] = b; heap[c] = a;
      S(20, `<code>${a} &gt; ${b}</code>, swap: <code>heap[${i}]</code>: ${a} → <b>${b}</b>, <code>heap[${c}]</code>: ${b} → <b>${a}</b>. Chinna child mela varudhu, periya value keezha pogudhu.`,
        { views: views({ [i]: "swap", [c]: "swap" }, { [`${i}-${c}`]: true }, { i, c }), vars: { min, i, c, size }, loop: { label: "while sift-down", iter: w, cond: "swap", result: true }, ops, space: sp() + 3 });
      ops++;
      const oi = i; i = c;
      S(21, `<code>i</code>: ${oi} → <b>${i}</b>. Keezha poi thirumba check pannrom.`,
        { views: views({ [i]: "cur" }, {}, { i }), vars: { min, i, size }, loop: { label: "while sift-down", iter: w, cond: "move down", result: true }, ops, space: sp() + 2 });
    }
    const okHl = {};
    for (let k = 0; k < size; k++) okHl[k] = "ok";
    S(23, `Poll mudinjiduchu! Return <b>${min}</b> (minimum). Meedhi ${size} elements innum valid min-heap, root ippo <code>${size ? heap[0] : "-"}</code>.`,
      { views: views(okHl), vars: { result: min, size }, ops, space: sp() + 1, cx: "Poll = O(log n): oru path mattum root-la irundhu leaf varaikkum." });
    return S.frames;
  },
});
