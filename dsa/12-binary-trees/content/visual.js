/* Binary Trees visual: level-order traversal (BFS with a queue). Tree input = heap-style array (index i -> children 2i+1, 2i+2), null = node illa. */
DSAKit.visual({
  title: "Level order traversal (BFS with queue)",
  code: `List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int size = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        res.add(level);
    }
    return res;
}`,
  scenarios: [
    {
      name: "Full balanced tree",
      tag: "average case: balanced",
      story: "<p>7 nodes, 3 levels, ellaa slot-um fill aagi irukku. Cinema queue maadhiri: munnaadi ninnavanga first ticket vaanguvaanga. Watch pannunga: <b>while</b> loop start-la <code>size = q.size()</code> eduthu, exactly andha level nodes-a mattum dhaan for loop process pannum.</p>",
      input: { tree: [1, 2, 3, 4, 5, 6, 7] },
    },
    {
      name: "Right skewed tree (linked list maadhiri)",
      tag: "edge case: skewed",
      story: "<p>Ovvoru node-kum right child mattum dhaan. Tree paakka linked list maadhiri irukku. Ovvoru level-layum oru node dhaan, adhanala queue size eppovume 1. Height = n, aana BFS time innum O(n) dhaan.</p>",
      input: { tree: [10, null, 20, null, null, null, 30, null, null, null, null, null, null, null, 40] },
    },
    {
      name: "Null gaps irukura tree",
      tag: "edge case: missing children",
      story: "<p>Sila children <code>null</code>. <code>node.left != null</code> check illaama offer panna, queue-la null pōyi <b>NullPointerException</b> varum. Indha checks yen mukkiyam nu inga paarunga: null child-a skip pannrom.</p>",
      input: { tree: [1, 2, 3, null, 4, null, 5, null, null, 6] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const tree = Array.isArray(input && input.tree) ? input.tree : [];
    const has = (i) => i < tree.length && tree[i] != null;
    // reachable nodes mattum (parent null-na child-a ignore pannrom)
    const exists = (i) => { if (!has(i)) return false; let j = i; while (j > 0) { j = Math.floor((j - 1) / 2); if (!has(j)) return false; } return true; };
    let ops = 0;
    const res = [];
    let q = [], level = [], done = new Set(), cur = -1, edge = null;
    const show = (v) => (v == null ? "null" : String(v));
    const views = (extraHl = {}) => {
      const hl = {};
      for (let i = 0; i < tree.length; i++) if (exists(i)) hl[i] = done.has(i) ? "ok" : "";
      q.forEach((i) => { hl[i] = "sel"; });
      if (cur >= 0) hl[cur] = "cur";
      Object.assign(hl, extraHl);
      const ehl = {};
      if (edge) ehl[edge] = true;
      const resHtml = res.length ? res.map((l, k) => `L${k}: [${l.join(", ")}]`).join("<br>") : "(innum empty)";
      return [
        { type: "tree", label: "Tree (yellow = current, blue = queue-la irukku, green = process aachu)", data: tree.map((x, i) => (exists(i) ? x : null)), hl, ehl },
        { type: "queue", label: "Queue q (front → rear)", data: q.map((i) => tree[i]) },
        { type: "array", label: "level (current level list)", data: level.slice(), hl: Object.fromEntries(level.map((_, k) => [k, "win"])) },
        { type: "text", html: `<b>res</b>:<br>${resHtml}` },
      ];
    };
    const sp = () => 2 + q.length + level.length + res.reduce((s, l) => s + l.length, 0);

    ops++;
    S(2, "Start: <code>res</code> empty list create pannrom. Idhula ovvoru level-oda values-um oru list-a store aagum.", { views: views(), vars: { "res.size": 0 }, ops, space: sp() });
    ops++;
    if (!exists(0)) {
      S(3, "<code>root == null</code> → true. Empty tree-ku ondhum process panna venaam, empty <code>res</code> return pannrom. Idhu dhaan base edge case.", { views: views(), vars: { root: "null", result: "[]" }, ops, space: sp(), cx: "Empty tree: O(1)" });
      return S.frames;
    }
    S(3, `<code>root == null</code>? Illa, root = <b>${tree[0]}</b>. Adhanala BFS start pannalaam.`, { views: views(), vars: { root: tree[0] }, ops, space: sp() });
    ops++;
    S(4, "Empty queue <code>q</code> create pannrom. Bus stop queue maadhiri: first vandhavan first pōvaan (FIFO).", { views: views(), vars: { root: tree[0], "q.size": 0 }, ops, space: sp() });
    q.push(0); ops++;
    S(5, `Root <b>${tree[0]}</b>-a queue-la offer pannrom. <code>q.size</code>: 0 → 1.`, { views: views(), vars: { root: tree[0], "q.size": 1 }, ops, space: sp() });

    let wIter = 0;
    while (true) {
      wIter++; ops++;
      const wc = q.length > 0;
      const wl = { label: "while", iter: wIter, cond: `!q.isEmpty() (size ${q.length})`, result: wc };
      S(6, `While check: queue-la ${q.length} node(s) irukku → <b>${wc}</b>. ${wc ? `Level ${res.length} process panna pōrom.` : "Queue empty aayiduchu, ellaa node-um visit aachu. Loop mudinjiduchu."}`,
        { views: views(), vars: { "q.size": q.length, "res.size": res.length }, loop: wl, ops, space: sp() });
      if (!wc) break;
      const size = q.length; ops++;
      S(7, `<code>size = q.size() = ${size}</code>. Idhu dhaan trick: ippo queue-la irukura ${size} node-um <b>same level</b> (level ${res.length}). Indha count-a fix pannidrom, apram add aagura children next level-ku.`,
        { views: views(), vars: { size, "q.size": q.length }, loop: wl, ops, space: sp() });
      level = []; ops++;
      S(8, `Puthu <code>level</code> list create pannrom (empty). Level ${res.length}-oda values idhula sērum.`, { views: views(), vars: { size, "level": "[]" }, loop: wl, ops, space: sp() });
      let i = 0;
      while (true) {
        ops++;
        const fc = i < size;
        const fl = [wl, { label: "for i", iter: i + 1, cond: `i < size (${i} < ${size})`, result: fc }];
        S(9, `For check: <code>${i} &lt; ${size}</code> → <b>${fc}</b>. ${fc ? "Indha level-la innum node irukku." : `Level ${res.length}-oda ${size} node-um mudinjiduchu.`}`,
          { views: views(), vars: { i, size, "q.size": q.length }, loop: fl, ops, space: sp() });
        if (!fc) break;
        const node = q.shift(); cur = node; edge = null; ops++;
        S(10, `<code>node = q.poll()</code> → front-la irundha <b>${tree[node]}</b> veliya edukkrom. <code>q.size</code>: ${q.length + 1} → ${q.length}.`,
          { views: views(), vars: { i, size, node: tree[node], "q.size": q.length }, loop: fl, ops, space: sp() });
        const oldL = `[${level.join(", ")}]`;
        level.push(tree[node]); ops++;
        S(11, `<code>level.add(${tree[node]})</code>. level: ${oldL} → [${level.join(", ")}].`,
          { views: views(), vars: { i, node: tree[node], level: `[${level.join(", ")}]` }, loop: fl, ops, space: sp() });
        const L = 2 * node + 1, R = 2 * node + 2;
        ops++;
        if (exists(L)) {
          q.push(L); ops++; edge = `${node}-${L}`;
          S(12, `<code>node.left</code> = ${tree[L]}, null illa → queue-la offer pannrom. Idhu next level-ku. <code>q.size</code>: ${q.length - 1} → ${q.length}.`,
            { views: views(), vars: { node: tree[node], left: tree[L], "q.size": q.length }, loop: fl, ops, space: sp() });
        } else {
          S(12, `<code>node.left == null</code> (${tree[node]}-ku left child illa) → skip. Null-a queue-la podakoodaadhu.`,
            { views: views(), vars: { node: tree[node], left: "null", "q.size": q.length }, loop: fl, ops, space: sp() });
        }
        ops++;
        if (exists(R)) {
          q.push(R); ops++; edge = `${node}-${R}`;
          S(13, `<code>node.right</code> = ${tree[R]}, null illa → queue-la offer. <code>q.size</code>: ${q.length - 1} → ${q.length}. Left first, right apram: adhanala order left-to-right varum.`,
            { views: views(), vars: { node: tree[node], right: tree[R], "q.size": q.length }, loop: fl, ops, space: sp() });
        } else {
          S(13, `<code>node.right == null</code> (${tree[node]}-ku right child illa) → skip.`,
            { views: views(), vars: { node: tree[node], right: "null", "q.size": q.length }, loop: fl, ops, space: sp() });
        }
        done.add(node); cur = -1; edge = null;
        i++; ops++;
      }
      res.push(level.slice()); ops++;
      S(15, `<code>res.add(level)</code> → level ${res.length - 1} = [${level.join(", ")}] sērthaachu. <code>res.size</code>: ${res.length - 1} → ${res.length}.`,
        { views: views(), vars: { "res.size": res.length, "q.size": q.length }, loop: wl, ops, space: sp() });
      level = [];
    }
    const ans = `[${res.map((l) => `[${l.join(",")}]`).join(",")}]`;
    const okHl = {}; done.forEach((i) => { okHl[i] = "ok"; });
    S(17, `Answer: <b>${ans}</b>. ${done.size} nodes, ${res.length} levels. Ovvoru node-um oru thadavai mattum queue-la pōyi vandhuchu → O(n) time.`,
      { views: views(okHl), vars: { result: ans }, ops, space: sp(), cx: `n = ${done.size}: O(n) time, queue max width O(w) ≤ O(n) space` });
    return S.frames;
  },
});
