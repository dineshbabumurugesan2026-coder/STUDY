/* Segment tree range sum: build + query, showing full cover / partial overlap / outside nodes. */
DSAKit.visual({
  title: "Segment tree: range sum query (build + query)",
  code: `int[] tree; // size 4 * n, node 1 = root
void build(int[] arr, int node, int lo, int hi) {
    if (lo == hi) { tree[node] = arr[lo]; return; } // leaf
    int mid = (lo + hi) / 2;
    build(arr, 2 * node, lo, mid);                  // left child
    build(arr, 2 * node + 1, mid + 1, hi);          // right child
    tree[node] = tree[2 * node] + tree[2 * node + 1];
}
int query(int node, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return 0;            // outside: overlap illa
    if (l <= lo && hi <= r) return tree[node]; // full cover: direct answer
    int mid = (lo + hi) / 2;                   // partial overlap: split
    int leftSum = query(2 * node, lo, mid, l, r);
    int rightSum = query(2 * node + 1, mid + 1, hi, l, r);
    return leftSum + rightSum;
}`,
  scenarios: [
    {
      name: "Query pala nodes-la split aagudhu",
      tag: "average case: partial overlaps",
      story: "<p>Range <code>[1..6]</code> sum venum. Idhu entha oru node range-kum exact-a match aagala, adhanala root-la irundhu <b>partial overlap</b> (blue) nodes split aagi, <b>full cover</b> (green) nodes-la direct-a sum edukkrom, <b>outside</b> (grey) nodes 0 return pannum.</p><p>Paarunga: 15 nodes irundhaalum ~11 nodes mattum dhaan touch pannrom, ovvoru level-layum max 4 nodes.</p>",
      input: { arr: [5, 8, 6, 3, 2, 7, 2, 6], l: 1, r: 6 },
    },
    {
      name: "Query full array cover pannudhu",
      tag: "best case: root full cover",
      story: "<p>Range <code>[0..5]</code> = full array. Root node-e full-a cover aagudhu, so <b>oru step-la</b> <code>tree[1]</code> return. Recursion kooda illa!</p><p>Bonus: n = 6 (power of 2 illa), so tree-la sila gaps (null) irukkum. Adhanaala dhaan size <code>4 * n</code> allocate pannrom.</p>",
      input: { arr: [2, 4, 1, 7, 3, 5], l: 0, r: 5 },
    },
    {
      name: "Single element query (l == r)",
      tag: "edge case: one leaf, deep path",
      story: "<p>Range <code>[5..5]</code>, oru element mattum. Root-la irundhu leaf varaikkum oru path-la keezha poganum, side-la irukkura nodes ellam <b>outside</b> aagi udane 0 return pannum.</p><p>Depth = log n, adhanala recursion stack kooda O(log n) dhaan.</p>",
      input: { arr: [5, 8, 6, 3, 2, 7, 2, 6], l: 5, r: 5 },
    },
  ],
  generate(input) {
    const S0 = DSAKit.rec();
    let curLoop = { label: "setup", iter: 0, cond: "arr.length > 0", result: true };
    const S = (line, msg, o = {}) => S0(line, msg, { loop: curLoop, ...o });
    S.frames = S0.frames;
    const arr = Array.isArray(input && input.arr) ? input.arr.map((x) => Number(x) || 0) : [];
    const n = arr.length;
    let ops = 0;
    if (n === 0) {
      S(1, "Array empty, adhanala segment tree build panna onnum illa. Sum = <b>0</b>.", { views: [{ type: "text", html: "<b>arr = []</b>: empty input, answer 0." }], vars: { n: 0, answer: 0 }, ops, space: 0 });
      curLoop = { label: "setup", iter: 1, cond: "arr.length > 0", result: false };
      S(15, "Empty array-ku range sum <b>0</b> dhaan. Edge case-a interview-la mention pannunga.", { views: [{ type: "text", html: "Answer: <b>0</b>" }], vars: { answer: 0 }, ops, space: 0 });
      return S.frames;
    }
    let l = Math.trunc(Number(input.l)), r = Math.trunc(Number(input.r));
    if (!Number.isFinite(l)) l = 0;
    if (!Number.isFinite(r)) r = n - 1;
    let note = "";
    if (l > r) { const t = l; l = r; r = t; note = " (l &gt; r irundhudhu, swap pannitom)"; }
    if (l < 0 || r > n - 1) { l = Math.max(0, l); r = Math.min(n - 1, r); note += " (range-a array bounds-kulla clamp pannitom)"; }
    if (l > r) { l = 0; r = n - 1; }

    // ---- build (precomputed, but shown level by level) ----
    const tree = {};              // node -> sum
    const range = {};             // node -> [lo, hi]
    const depthOf = {};
    let maxDepth = 0;
    const build = (node, lo, hi, d) => {
      range[node] = [lo, hi]; depthOf[node] = d; maxDepth = Math.max(maxDepth, d);
      if (lo === hi) { tree[node] = arr[lo]; return; }
      const mid = Math.floor((lo + hi) / 2);
      build(2 * node, lo, mid, d + 1);
      build(2 * node + 1, mid + 1, hi, d + 1);
      tree[node] = tree[2 * node] + tree[2 * node + 1];
    };
    build(1, 0, n - 1, 0);
    const nodes = Object.keys(tree).map(Number);
    const maxNode = Math.max(...nodes);

    const status = {};            // node -> "ok" | "dim" | "win"
    const ehl = {};
    const callStack = [];
    const shown = new Set();      // nodes visible in the tree view

    const treeView = (cur, label) => {
      const data = [];
      for (let k = 1; k <= maxNode; k++) data.push(shown.has(k) ? tree[k] : null);
      const hl = {};
      for (const [k, c] of Object.entries(status)) hl[k - 1] = c;
      if (cur != null) hl[cur - 1] = (hl[cur - 1] ? hl[cur - 1] + " " : "") + "cur";
      return { type: "tree", label: label || "segment tree (node-la range sum)", data, hl, ehl: { ...ehl } };
    };
    const arrView = (lo, hi, final) => {
      const hl = {};
      arr.forEach((_, i) => { if (i >= l && i <= r) hl[i] = final ? "ok" : "win"; });
      if (lo != null) for (let i = lo; i <= hi; i++) hl[i] = (hl[i] ? hl[i] + " " : "") + "cur";
      const ptr = l === r ? { "l,r": l } : { l, r };
      return { type: "array", label: `arr (query [${l}..${r}])`, data: arr, ptr, hl };
    };
    const stackView = () => ({ type: "stack", label: "call stack (query)", data: callStack.slice() });
    const views = (cur, lo, hi, final) => [treeView(cur), arrView(lo, hi, final), stackView()];

    // build frames: one per level, bottom-up
    const sz = 4 * n;
    S(1, `Start: <code>arr</code>-la ${n} elements. Segment tree-ku <code>tree = new int[4 * n]</code> = ${sz} slots allocate pannrom (node 1 = root, node i-oda children = 2i, 2i+1).${note}`,
      { views: views(null), vars: { n, l, r, "tree.length": sz }, ops, space: 0, cx: "Build O(n) one-time cost. Ippo chart query ops mattum count pannudhu." });
    for (let d = maxDepth; d >= 0; d--) {
      curLoop = { label: "build level (bottom-up)", iter: maxDepth - d + 1, cond: `level ${d} >= 0`, result: true };
      const level = nodes.filter((k) => depthOf[k] === d).sort((a, b) => a - b);
      level.forEach((k) => shown.add(k));
      const leaves = level.filter((k) => range[k][0] === range[k][1]);
      const inner = level.filter((k) => range[k][0] !== range[k][1]);
      const parts = [];
      if (leaves.length) parts.push(`leaves: ${leaves.map((k) => `tree[${k}] = arr[${range[k][0]}] = ${tree[k]}`).join(", ")}`);
      if (inner.length) parts.push(inner.map((k) => `tree[${k}] [${range[k][0]}..${range[k][1]}] = ${tree[2 * k]} + ${tree[2 * k + 1]} = ${tree[k]}`).join(", "));
      S(inner.length ? 7 : 3, `Build level ${d}: ${parts.join("; ")}. ${inner.length ? "Parent = left child sum + right child sum, bottom-up-a fill aagudhu." : "Leaf-la <code>lo == hi</code>, so array value-ae node value."}`,
        { views: views(null), vars: { n, l, r, level: d }, ops, space: 0 });
    }
    S(9, `Build mudinjachu: root <code>tree[1] = ${tree[1]}</code> = full array sum. Ippo <code>query(1, 0, ${n - 1}, ${l}, ${r})</code> call pannrom. Color code: <b>green</b> = full cover, <b>blue</b> = partial overlap, <b>grey</b> = outside.`,
      { views: views(null), vars: { l, r }, ops, space: 0 });

    let visited = 0;
    const query = (node, lo, hi, parent) => {
      visited++; ops++;
      if (parent) ehl[`${parent - 1}-${node - 1}`] = true;
      callStack.push(`query(${node}, [${lo}..${hi}])`);
      const depth = callStack.length;
      const ov = !(r < lo || hi < l);
      curLoop = [{ label: `query(${node}, [${lo}..${hi}])`, iter: visited, cond: `[${lo}..${hi}] overlap with [${l}..${r}]?`, result: ov },
        { label: "recursion depth", iter: depth, cond: lo === hi ? "leaf (lo == hi)" : "lo < hi", result: lo !== hi }];
      const sp = () => callStack.length * 3;
      S(9, `<code>query(node=${node}, lo=${lo}, hi=${hi})</code> call aachu. Indha node <code>arr[${lo}..${hi}]</code>-oda sum <b>${tree[node]}</b> vechirukku. Stack depth = ${depth}.`,
        { views: views(node, lo, hi), vars: { node, lo, hi, l, r, "tree[node]": tree[node] }, ops, space: sp() });
      ops++;
      const outside = r < lo || hi < l;
      if (outside) {
        status[node] = "dim";
        S(10, `Check outside: <code>${r} &lt; ${lo} || ${hi} &lt; ${l}</code> → <b>true</b>. Node range [${lo}..${hi}] query [${l}..${r}]-oda overlap aagala, so <b>0</b> return. Keezha pogavae vendam, full subtree skip!`,
          { views: views(node, lo, hi), vars: { node, lo, hi, l, r, ret: 0 }, ops, space: sp() });
        callStack.pop();
        return 0;
      }
      ops++;
      const full = l <= lo && hi <= r;
      if (full) {
        status[node] = "ok";
        S(11, `Outside illa. Full cover check: <code>${l} &lt;= ${lo} &amp;&amp; ${hi} &lt;= ${r}</code> → <b>true</b>. Node range query-kulla muzhusa irukku, so <code>tree[${node}] = ${tree[node]}</code> direct-a return. Children-a paakka vendam, idhu dhaan segment tree-oda speed secret.`,
          { views: views(node, lo, hi), vars: { node, lo, hi, l, r, ret: tree[node] }, ops, space: sp() });
        callStack.pop();
        return tree[node];
      }
      status[node] = "win";
      const mid = Math.floor((lo + hi) / 2); ops++;
      S(12, `Outside illa, full cover-um illa → <b>partial overlap</b>. Split pannanum: <code>mid = (${lo} + ${hi}) / 2 = ${mid}</code>. Left [${lo}..${mid}], right [${mid + 1}..${hi}].`,
        { views: views(node, lo, hi), vars: { node, lo, hi, mid, l, r }, ops, space: sp() });
      const myLoop = curLoop;
      const leftSum = query(2 * node, lo, mid, node); ops++;
      curLoop = myLoop;
      S(13, `Left child (node ${2 * node}) return pannudhu: <code>leftSum</code>: ? → <b>${leftSum}</b>. Ippo right child-ku poren.`,
        { views: views(node, lo, hi), vars: { node, lo, hi, mid, leftSum }, ops, space: sp() });
      const rightSum = query(2 * node + 1, mid + 1, hi, node); ops++;
      curLoop = myLoop;
      S(14, `Right child (node ${2 * node + 1}) return pannudhu: <code>rightSum</code>: ? → <b>${rightSum}</b>.`,
        { views: views(node, lo, hi), vars: { node, lo, hi, mid, leftSum, rightSum }, ops, space: sp() });
      const ret = leftSum + rightSum; ops++;
      S(15, `<code>return ${leftSum} + ${rightSum} = ${ret}</code>. Node ${node} [${lo}..${hi}]-la query part sum ${ret}, parent-ku anuprom.`,
        { views: views(node, lo, hi), vars: { node, lo, hi, leftSum, rightSum, ret }, ops, space: sp() });
      callStack.pop();
      return ret;
    };
    const ans = query(1, 0, n - 1, 0);
    curLoop = { label: "query recursion", iter: visited, cond: "call stack empty?", result: false };
    const okNodes = Object.entries(status).filter(([, c]) => c === "ok").map(([k]) => `tree[${k}]=${tree[k]}`);
    S(15, `Final answer: <code>sum(arr[${l}..${r}])</code> = <b>${ans}</b>. Green nodes ${okNodes.join(" + ")} add aachu. ${visited} nodes mattum visit pannom (total ${nodes.length} nodes) — O(log n) per query.`,
      { views: [treeView(null), arrView(null, null, true), stackView()], vars: { l, r, answer: ans, visited }, ops, space: 0,
        cx: `Query: ovvoru level-la max 4 nodes, depth ≈ log₂(${n}) → O(log n). Brute force loop ${r - l + 1} steps edukkum.` });
    return S.frames;
  },
});
