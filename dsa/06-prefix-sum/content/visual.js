/* Prefix Sum visual: build pre[] once, then answer every range-sum query in O(1). */
DSAKit.visual({
  title: "Prefix sum array build + O(1) range sum queries",
  code: `int[] rangeSums(int[] arr, int[][] queries) {
    int n = arr.length;
    int[] pre = new int[n + 1];          // pre[0] = 0, size n+1
    for (int i = 0; i < n; i++) {
        pre[i + 1] = pre[i] + arr[i];    // running total
    }
    int[] ans = new int[queries.length];
    for (int q = 0; q < queries.length; q++) {
        int l = queries[q][0], r = queries[q][1];
        ans[q] = pre[r + 1] - pre[l];    // O(1) per query
    }
    return ans;
}`,
  scenarios: [
    {
      name: "Normal case: positive numbers, 3 queries",
      tag: "average case",
      story: "<p>Mudhalla <code>pre[]</code>-a oru dhadava build pannrom (O(n)). Apram ovvoru query-kum loop podaama, <code>pre[r+1] - pre[l]</code> nu oru subtraction-la answer varum. Bus ticket-la 'starting stop-la irundhu ivlo km' nu ezhudhi vechcha maadhiri: rendu stop distance = rendu number-oda difference.</p>",
      input: { arr: [3, 1, 4, 1, 5, 9, 2], queries: [[1, 3], [2, 5], [0, 6]] },
    },
    {
      name: "Negatives irukku: sum 0 aagura range",
      tag: "edge case: negatives",
      story: "<p>Negative numbers irundhaa running total <b>keezha irangum</b>, adhanala <code>pre[]</code> sorted-a irukkaadhu. Aana formula appadiye work aagum. <code>pre[3] == pre[0]</code> nu paarunga: adhanaala range [0..2] sum = 0. Sliding window inga fail aagum, prefix sum fail aagaadhu.</p>",
      input: { arr: [2, -3, 1, 4, -4], queries: [[0, 2], [1, 4], [3, 4]] },
    },
    {
      name: "Boundary queries: l = 0, l == r, full range",
      tag: "edge case: boundary / duplicates",
      story: "<p>All same values + boundary queries. <code>l = 0</code> aana <code>pre[0] = 0</code> use aagum (idhukku dhaan size n+1). <code>r = n-1</code> aana <code>pre[n]</code> use aagum. <code>l == r</code> aana single element dhaan answer. Off-by-one mistake catch panna indha case mukkiyam.</p>",
      input: { arr: [5, 5, 5, 5], queries: [[0, 0], [3, 3], [0, 3]] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const arr = Array.isArray(input && input.arr) ? input.arr.map(Number) : [];
    const queries = Array.isArray(input && input.queries) ? input.queries : [];
    const n = arr.length;
    let ops = 0;
    const pre = new Array(n + 1).fill(0);
    const ans = [];
    const fmt = (v) => (v === undefined || Number.isNaN(v) ? "?" : v);

    const arrView = (hl = {}, ptr = {}) => ({ type: "array", label: "arr", data: arr.slice(), hl, ptr });
    const preView = (hl = {}, ptr = {}, upto = n) => ({
      type: "array", label: "pre (size n+1)", data: pre.map((v, k) => (k <= upto ? v : "")), hl, ptr,
    });
    const ansView = (hl = {}) => ({ type: "array", label: "ans", data: ans.map(fmt), hl });

    // line 1: start
    S(1, `Start: <code>arr = [${arr.join(", ")}]</code>, ${queries.length} queries. Plan: <b>pre[]</b>-a oru dhadava build panni, apram ovvoru query-um O(1)-la mudikkalaam.`,
      { views: [arrView()], vars: { "queries.length": queries.length }, ops, space: 0 });

    ops++;
    S(2, `<code>n = ${n}</code>. Array length-a store pannrom.`, { views: [arrView()], vars: { n }, ops, space: 1 });

    ops += n + 1;
    S(3, `<code>pre = new int[${n + 1}]</code>, ellaam 0. Size <b>n+1</b> yen na, <code>pre[0] = 0</code> "onnum add pannala" nu artham. Idhanaala l = 0 query-kum special case venaam.`,
      { views: [arrView(), preView({ 0: "ok" }, {}, 0)], vars: { n, "pre.length": n + 1 }, ops, space: n + 2, cx: "Extra space O(n): pre[] array n+1 size." });

    // build loop
    let iter = 0;
    for (let i = 0; ; i++) {
      iter++; ops++;
      const cond = i < n;
      S(4, `Loop check: <code>i = ${i} &lt; ${n}</code> → <b>${cond}</b>. ${cond ? "Innum elements irukku, running total-a extend pannrom." : "Ellaa elements-um add aayiduchu. pre[] ready!"}`,
        { views: [arrView(cond ? { [i]: "cur" } : {}, cond ? { i } : {}), preView(cond ? { [i]: "sel" } : {}, {}, i)],
          vars: { n, i }, loop: { label: "for i (build)", iter, cond: `i < n (${i} < ${n})`, result: cond }, ops, space: n + 3 });
      if (!cond) break;
      const old = pre[i + 1];
      pre[i + 1] = pre[i] + arr[i];
      ops += 2;
      S(5, `<code>pre[${i + 1}] = pre[${i}] + arr[${i}] = ${pre[i]} + ${arr[i]} = ${pre[i + 1]}</code>. pre[${i + 1}]: ${old} → <b>${pre[i + 1]}</b>. Idhu arr[0..${i}] ellaathoda total. Mundhaiya total-a reuse pannrom, adhanaala thirumba add panna venaam.`,
        { views: [arrView({ ...Object.fromEntries(arr.slice(0, i).map((_, k) => [k, "win"])), [i]: "cur" }, { i }), preView({ [i]: "sel", [i + 1]: "ok" }, {}, i + 1)],
          vars: { n, i, "pre[i]": pre[i], "arr[i]": arr[i], "pre[i+1]": pre[i + 1] },
          loop: { label: "for i (build)", iter, cond: `i < n`, result: true }, ops, space: n + 3 });
    }

    ops += queries.length;
    S(7, `<code>ans = new int[${queries.length}]</code>. Build phase mudinjiduchu (O(n)). Ippo <code>pre = [${pre.join(", ")}]</code>. Ini ovvoru query-um just oru subtraction.`,
      { views: [arrView(), preView(), ansView()], vars: { n, "ans.length": queries.length }, ops, space: n + 2 + queries.length, cx: "Build O(n) oru dhadava mattum; queries ellaam O(1) each." });
    for (let k = 0; k < queries.length; k++) ans.push(0);

    // query loop
    iter = 0;
    for (let q = 0; ; q++) {
      iter++; ops++;
      const cond = q < queries.length;
      S(8, `Loop check: <code>q = ${q} &lt; ${queries.length}</code> → <b>${cond}</b>. ${cond ? "Innum query irukku." : "Ellaa queries-um answer aayiduchu."}`,
        { views: [arrView(), preView(), ansView(cond ? { [q]: "cur" } : {})], vars: { q }, loop: { label: "for q (queries)", iter, cond: `q < queries.length (${q} < ${queries.length})`, result: cond }, ops, space: n + 4 + queries.length });
      if (!cond) break;
      const qq = Array.isArray(queries[q]) ? queries[q] : [];
      const l = Number(qq[0]), r = Number(qq[1]);
      ops += 2;
      const range = {};
      arr.forEach((_, k) => { range[k] = k >= l && k <= r ? "win" : "dim"; });
      S(9, `Query ${q}: <code>l = ${l}, r = ${r}</code>. arr[${l}..${r}] range sum venum (blue). Brute force-na ${Math.max(0, r - l + 1)} elements loop pannanum; namma 2 lookups mattum pannrom.`,
        { views: [arrView(range, { l, r }), preView(), ansView({ [q]: "cur" })], vars: { q, l, r }, loop: { label: "for q (queries)", iter, cond: "q < queries.length", result: true }, ops, space: n + 6 + queries.length });
      const hiV = pre[r + 1], loV = pre[l];
      const old = ans[q];
      ans[q] = hiV - loV;
      ops += 3;
      const valid = hiV !== undefined && loV !== undefined;
      S(10, valid
        ? `<code>ans[${q}] = pre[${r + 1}] - pre[${l}] = ${hiV} - ${loV} = ${ans[q]}</code>. ans[${q}]: ${old} → <b>${ans[q]}</b>. pre[${r + 1}] = arr[0..${r}] total, pre[${l}] = arr[0..${l - 1}] total; kazhicha, arr[${l}..${r}] mattum micham.`
        : `Query [${l}, ${r}] array bounds-ku veliya irukku! Java-la idhu ArrayIndexOutOfBoundsException. Valid range 0..${n - 1} kudunga.`,
        { views: [arrView(range, { l, r }), preView(valid ? { [l]: "bad", [r + 1]: "ok" } : {}, valid ? (l === r + 1 ? { "l=r+1": l } : { l, "r+1": r + 1 }) : {}), ansView({ [q]: valid ? "ok" : "bad" })],
          vars: { q, l, r, "pre[r+1]": fmt(hiV), "pre[l]": fmt(loV), "ans[q]": fmt(ans[q]) }, loop: { label: "for q (queries)", iter, cond: "q < queries.length", result: true }, ops, space: n + 6 + queries.length, cx: "Ovvoru query-um O(1): range evlo periya irundhaalum 2 lookups + 1 subtraction." });
    }

    const allHl = {};
    ans.forEach((_, k) => { allHl[k] = "ok"; });
    S(12, `Return <code>ans = [${ans.map(fmt).join(", ")}]</code>. Total work = O(n) build + O(1) × ${queries.length} queries = <b>O(n + q)</b>. Brute force-na O(n × q) aagiyirukkum.`,
      { views: [arrView(), preView(), ansView(allHl)], vars: { result: `[${ans.map(fmt).join(", ")}]` }, ops, space: n + 2 + queries.length, cx: `n = ${n}, q = ${queries.length}: time O(n + q), extra space O(n).` });
    return S.frames;
  },
});
