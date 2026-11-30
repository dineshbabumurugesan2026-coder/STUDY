/* Binary Search Tree: insert values one by one, then search a target (path highlighted). */
DSAKit.visual({
  title: "BST insert + search (path highlight)",
  code: `TreeNode insert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);   // empty tree-na idhu dhaan root
    TreeNode cur = root;
    while (true) {
        if (val < cur.val) {                        // chinna value: left side
            if (cur.left == null) { cur.left = new TreeNode(val); break; }
            cur = cur.left;
        } else {                                    // perusu / equal: right side
            if (cur.right == null) { cur.right = new TreeNode(val); break; }
            cur = cur.right;
        }
    }
    return root;
}

TreeNode search(TreeNode root, int target) {
    TreeNode cur = root;
    while (cur != null && cur.val != target) {
        // target chinnadhu-na left, perusu-na right: oru side mattum
        cur = target < cur.val ? cur.left : cur.right;
    }
    return cur;                                     // null-na target illa
}`,
  scenarios: [
    {
      name: "Balanced BST-la target irukku",
      tag: "average case: found",
      story: "<p>Values <code>50 30 70 20 40 60 80</code> insert panni oru balanced BST build pannrom, apram <code>60</code>-a thedrom. Ovvoru node-layum <b>chinnadhu-na left, perusu-na right</b> nu oru side mattum pogrom, adhanala height h = log n steps dhaan. Green path-a paarunga.</p>",
      input: { values: [50, 30, 70, 20, 40, 60, 80], target: 60 },
    },
    {
      name: "Target illa: leaf-ku apram null",
      tag: "worst case (balanced): not found",
      story: "<p><code>35</code> tree-la illa. 40 → 20 → 30 nu keezha poi, 30-oda right child <code>null</code> aagum. Null-a reach pannina dhaan 'illa' nu solla mudiyum, so root-to-leaf full height odum.</p>",
      input: { values: [40, 20, 60, 10, 30, 50, 70], target: 35 },
    },
    {
      name: "Sorted inserts: skewed BST",
      tag: "edge case: skewed = O(n)",
      story: "<p>Already sorted <code>10 20 30 40 50</code> insert pannina ovvoru value-um right-la mattum pogum, tree oru linked list maadhiri aayidum. Apram <code>50</code> thedina ellaa node-um touch pannanum: height h = n, so O(n). Idhanaala dhaan AVL / Red-Black (TreeMap) balanced tree venum.</p>",
      input: { values: [10, 20, 30, 40, 50], target: 50 },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const values = Array.isArray(input && input.values) ? input.values.map(Number).filter((x) => Number.isFinite(x)) : [];
    const target = Number(input && input.target);
    let ops = 0, nodes = 0, root = null;
    const MAX_IDX = 2047;

    const view = (hl = {}, ehl = {}, label = "BST") => {
      const arr = [];
      let tooDeep = false;
      const walk = (n) => {
        if (!n) return;
        if (n.idx > MAX_IDX) { tooDeep = true; return; }
        arr[n.idx] = n.val; walk(n.left); walk(n.right);
      };
      walk(root);
      for (let i = 0; i < arr.length; i++) if (arr[i] === undefined) arr[i] = null;
      const vs = [{ type: "tree", label, data: arr, hl, ehl }];
      if (tooDeep) vs.push({ type: "text", html: "Tree romba deep aayiduchu (skewed), keezha irukkura nodes draw panna mudiyala. Steps / vars paarunga." });
      return vs;
    };
    const edge = (p, c) => `${p.idx}-${c.idx}`;

    S(1, `Start: empty tree. Values <code>[${values.join(", ")}]</code> ovvonna insert pannrom, apram <code>${target}</code>-a search pannrom.`,
      { views: view({}, {}, "BST (empty)"), vars: { nodes: 0, target }, ops, space: 0 });

    // ---------- build phase ----------
    values.forEach((val, k) => {
      ops++;
      if (root == null) {
        root = { val, left: null, right: null, idx: 0 }; nodes++; ops++;
        S(2, `Insert <code>${val}</code>: <code>root == null</code> → true. Tree empty, so <b>${val}</b> dhaan root. root: null → ${val}.`,
          { views: view({ 0: "ok" }), vars: { val, root: val, nodes }, ops, space: nodes });
        return;
      }
      let cur = root; ops++;
      const path = { [cur.idx]: "sel" }, ehl = {};
      let iter = 0;
      while (true) {
        iter++; ops++;
        const loop = { label: "while (insert)", iter, cond: "true", result: true };
        const goLeft = val < cur.val;
        if (goLeft) {
          ops++;
          if (cur.left == null) {
            cur.left = { val, left: null, right: null, idx: 2 * cur.idx + 1 }; nodes++; ops++;
            ehl[edge(cur, cur.left)] = true;
            S(6, `<code>${val} &lt; ${cur.val}</code> → left. <code>${cur.val}.left == null</code>, so inga dhaan idam! ${cur.val}.left: null → <b>${val}</b>. break.`,
              { views: view({ ...path, [cur.idx]: "cur", [cur.left.idx]: "ok" }, ehl, `BST (insert ${val})`), vars: { val, cur: cur.val, "cur.left": val, nodes }, loop, ops, space: nodes + 2 });
            break;
          }
          S(5, `<code>${val} &lt; ${cur.val}</code> → true. Chinna value, so left subtree-ku pogrom (right side-a muzhusa skip).`,
            { views: view({ ...path, [cur.idx]: "cur" }, ehl, `BST (insert ${val})`), vars: { val, cur: cur.val }, loop, ops, space: nodes + 2 });
          const old = cur.val; ehl[edge(cur, cur.left)] = true; cur = cur.left; ops++; path[cur.idx] = "sel";
          S(7, `cur: ${old} → <b>${cur.val}</b>. Oru level keezha vandhom.`,
            { views: view({ ...path, [cur.idx]: "cur" }, ehl, `BST (insert ${val})`), vars: { val, cur: cur.val }, loop, ops, space: nodes + 2 });
        } else {
          ops++;
          if (cur.right == null) {
            cur.right = { val, left: null, right: null, idx: 2 * cur.idx + 2 }; nodes++; ops++;
            ehl[edge(cur, cur.right)] = true;
            S(9, `<code>${val} &gt;= ${cur.val}</code> → right. <code>${cur.val}.right == null</code>, so inga attach pannrom. ${cur.val}.right: null → <b>${val}</b>. break.`,
              { views: view({ ...path, [cur.idx]: "cur", [cur.right.idx]: "ok" }, ehl, `BST (insert ${val})`), vars: { val, cur: cur.val, "cur.right": val, nodes }, loop, ops, space: nodes + 2 });
            break;
          }
          S(8, `<code>${val} &lt; ${cur.val}</code> → false. Perusu (or equal), so right subtree-ku pogrom.`,
            { views: view({ ...path, [cur.idx]: "cur" }, ehl, `BST (insert ${val})`), vars: { val, cur: cur.val }, loop, ops, space: nodes + 2 });
          const old = cur.val; ehl[edge(cur, cur.right)] = true; cur = cur.right; ops++; path[cur.idx] = "sel";
          S(10, `cur: ${old} → <b>${cur.val}</b>. Oru level keezha vandhom.`,
            { views: view({ ...path, [cur.idx]: "cur" }, ehl, `BST (insert ${val})`), vars: { val, cur: cur.val }, loop, ops, space: nodes + 2 });
        }
      }
      if (k === values.length - 1) {
        S(13, `Ellaa ${nodes} values-um insert aayiduchu. Inorder (left, root, right) padicha sorted order varum: idhu dhaan BST property.`,
          { views: view({}, {}, "BST ready"), vars: { nodes }, ops, space: nodes, cx: "Ovvoru insert-um O(h): balanced-na log n, skewed-na n." });
      }
    });

    // ---------- search phase ----------
    let cur = root; ops++;
    const path = {}, ehl = {};
    if (cur) path[cur.idx] = "sel";
    S(17, `Search start: <code>cur = root</code> → ${cur ? cur.val : "null"}. Target = <b>${target}</b>.`,
      { views: view(cur ? { [cur.idx]: "cur" } : {}, {}, `search ${target}`), vars: { target, cur: cur ? cur.val : "null" }, ops, space: nodes + 1 });
    let iter = 0, depth = 0;
    while (true) {
      iter++; ops += 2;
      const cond = cur != null && cur.val !== target;
      const why = cur == null ? "cur null aayiduchu: inga node-e illa, target tree-la illa."
        : cur.val === target ? `cur.val == ${target}: kandupidichitom!` : `${cur.val} != ${target}, innum keezha poganum.`;
      S(18, `Loop check: <code>cur != null &amp;&amp; cur.val != target</code> → <b>${cond}</b>. ${why}`,
        { views: view(cur ? { ...path, [cur.idx]: cond ? "cur" : "ok" } : path, ehl, `search ${target}`), vars: { target, cur: cur ? cur.val : "null" },
          loop: { label: "while (search)", iter, cond: `cur != null && cur.val != target (${cur ? cur.val : "null"})`, result: cond }, ops, space: nodes + 1 });
      if (!cond) break;
      ops++;
      const left = target < cur.val;
      const nxt = left ? cur.left : cur.right;
      const old = cur.val;
      if (nxt) ehl[edge(cur, nxt)] = true;
      path[cur.idx] = "sel";
      cur = nxt; ops++; depth++;
      if (cur) path[cur.idx] = "sel";
      S(20, `<code>${target} ${left ? "&lt;" : "&gt;"} ${old}</code>, so ${left ? "left" : "right"} pogrom. cur: ${old} → <b>${cur ? cur.val : "null"}</b>. ${left ? "Right" : "Left"} subtree full-a skip, adhu dhaan BST power.`,
        { views: view(cur ? { ...path, [cur.idx]: "cur" } : path, ehl, `search ${target}`), vars: { target, cur: cur ? cur.val : "null" },
          loop: { label: "while (search)", iter, cond: "cur != null && cur.val != target", result: true }, ops, space: nodes + 1 });
    }
    if (cur) {
      S(22, `Return node <b>${cur.val}</b>. Found! Root-la irundhu ${depth} edges keezha, ${depth + 1} nodes mattum touch pannom (total ${nodes} nodes).`,
        { views: view({ ...path, [cur.idx]: "ok" }, ehl, `search ${target}: found`), vars: { target, result: cur.val, depth }, ops, space: nodes + 1,
          cx: `Search cost = height + 1 = ${depth + 1} comparisons, O(h).` });
    } else {
      S(22, `Return <b>null</b>: ${target} tree-la illa. ${depth} nodes check panni null-ku vandhom; leaf thaandi poyiduchu.`,
        { views: view(Object.fromEntries(Object.keys(path).map((k) => [k, "bad"])), ehl, `search ${target}: not found`), vars: { target, result: "null", depth }, ops, space: nodes + 1,
          cx: "Not found-na root to leaf full height odum: O(h)." });
    }
    return S.frames;
  },
});
