/* Trie visual: insert words, then search / startsWith, drawn as a tree of character nodes. */
DSAKit.visual({
  title: "Trie: insert, search, startsWith",
  code: `class TrieNode { TrieNode[] next = new TrieNode[26]; boolean isEnd; }
class Trie {
    TrieNode root = new TrieNode();
    void insert(String word) {
        TrieNode cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode(); // pudhu node
            cur = cur.next[i];
        }
        cur.isEnd = true; // word inga mudiyudhu nu mark
    }
    TrieNode walk(String s) {
        TrieNode cur = root;
        for (char c : s.toCharArray()) {
            cur = cur.next[c - 'a'];
            if (cur == null) return null; // path illa
        }
        return cur;
    }
    boolean search(String word) {
        TrieNode node = walk(word);
        return node != null && node.isEnd; // full word venum
    }
    boolean startsWith(String prefix) { return walk(prefix) != null; }
}`,
  scenarios: [
    {
      name: "Common prefix share aagum + search hit",
      tag: "average case: shared prefix",
      story: "<p><code>cat</code>, <code>car</code>, <code>cart</code> insert pannrom. Moonu word-um <b>c → a</b> path-a share pannudhu, adhanala pudhu node konjam dhaan create aagum. Apram <code>search(\"car\")</code>: <code>r</code> node-la <code>isEnd</code> true (green), adhoda child <code>t</code> irundhaalum paravaala. <code>startsWith(\"ca\")</code> path irundha podhum.</p>",
      input: { words: ["cat", "car", "cart"], queries: [{ op: "search", word: "car" }, { op: "startsWith", word: "ca" }] },
    },
    {
      name: "Prefix mattum irukku / word illa",
      tag: "edge case: prefix-only + miss",
      story: "<p><code>apple</code>, <code>apt</code> mattum insert. <code>search(\"app\")</code>: path irukku aana <code>p</code> node-la <code>isEnd</code> false, so <b>false</b>. Idhu dhaan famous mistake: isEnd flag check pannalaina true nu solliduvom! <code>search(\"bat\")</code> first char-laye <code>null</code> aagi miss. Same <code>app</code>-ku <code>startsWith</code> <b>true</b>.</p>",
      input: { words: ["apple", "apt"], queries: [{ op: "search", word: "app" }, { op: "search", word: "bat" }, { op: "startsWith", word: "app" }] },
    },
    {
      name: "Single long word (chain)",
      tag: "edge case: single word, repeated letters",
      story: "<p>Oru word <code>banana</code> mattum. Trie oru neenda <b>chain</b> maadhiri aagidum, ovvoru char-um oru node. <code>a</code>, <code>n</code> repeat aanaalum different depth-la irukkradhaala share aagaadhu. <code>search(\"banana\")</code> full chain walk pannum (L steps), <code>startsWith(\"bank\")</code> kadaisi char <code>k</code>-la fail aagum.</p>",
      input: { words: ["banana"], queries: [{ op: "search", word: "banana" }, { op: "startsWith", word: "bank" }] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const clean = (w) => String(w == null ? "" : w).toLowerCase().replace(/[^a-z]/g, "");
    const words = (Array.isArray(input && input.words) ? input.words : []).map(clean);
    const queries = (Array.isArray(input && input.queries) ? input.queries : []).map((q) => ({
      op: q && q.op === "startsWith" ? "startsWith" : "search",
      word: clean(q && q.word),
    }));

    // trie model: id = "root" or "#" + path
    const nodes = { root: { id: "root", ch: "root", depth: 0, kids: {}, end: false } };
    let nodeCount = 1, ops = 0;
    const idOf = (path) => (path ? "#" + path : "root");
    const pathOf = (id) => (id === "root" ? "" : id.slice(1));

    const layout = () => {
      let leaf = 0, maxD = 0;
      const pos = {};
      const visit = (id) => {
        const nd = nodes[id];
        maxD = Math.max(maxD, nd.depth);
        const ks = Object.keys(nd.kids).sort();
        if (!ks.length) { pos[id] = { slot: leaf++ }; return pos[id].slot; }
        const xs = ks.map((k) => visit(nd.kids[k]));
        pos[id] = { slot: (xs[0] + xs[xs.length - 1]) / 2 };
        return pos[id].slot;
      };
      visit("root");
      const out = [], edges = [];
      for (const id of Object.keys(nodes)) {
        const nd = nodes[id];
        const x = leaf <= 1 ? 50 : 5 + (pos[id].slot / (leaf - 1)) * 90;
        const y = maxD === 0 ? 0 : (nd.depth / maxD) * 100;
        out.push({ id, x, y, label: id === "root" ? "•" : nd.ch });
        for (const k of Object.keys(nd.kids)) edges.push([id, nd.kids[k]]);
      }
      return { nodes: out, edges, maxD };
    };

    const graph = (curId, extraHl = {}, label = "Trie (green = isEnd true)") => {
      const L = layout();
      const hl = {};
      for (const id of Object.keys(nodes)) if (nodes[id].end) hl[id] = "ok";
      const ehl = {};
      if (curId && nodes[curId]) {
        hl[curId] = (hl[curId] ? hl[curId] + " " : "") + "cur";
        // path from root to cur highlight
        const p = pathOf(curId);
        for (let k = 0; k < p.length; k++) ehl[`${idOf(p.slice(0, k))}-${idOf(p.slice(0, k + 1))}`] = true;
      }
      for (const [k, c] of Object.entries(extraHl)) hl[k] = (hl[k] && c !== "bad" ? hl[k] + " " : "") + c;
      return { type: "graph", label, nodes: L.nodes, edges: L.edges, hl, ehl, height: Math.max(180, 60 + L.maxD * 55) };
    };
    const wordView = (w, idx, label, cls = "cur") => {
      const hl = {}, ptr = {};
      for (let k = 0; k < w.length; k++) hl[k] = k < idx ? "ok" : k === idx ? cls : "";
      if (idx >= 0 && idx < w.length) ptr.c = idx;
      return { type: "array", label, data: w.length ? w.split("") : ["(empty)"], ptr, hl };
    };
    const results = {};
    const resView = () => ({ type: "map", label: "Query results", data: { ...results }, hl: Object.fromEntries(Object.entries(results).map(([k, v]) => [k, v ? "ok" : "bad"])) });
    const views = (...vs) => (Object.keys(results).length ? [...vs, resView()] : vs);
    const sp = (extra) => nodeCount + extra;

    S(3, `Start: Trie-la <b>root</b> node mattum irukku (empty). Ovvoru node-um <code>next[26]</code> children array + <code>isEnd</code> flag vachirukkum. Dictionary-la first letter, second letter nu page thirupura maadhiri dhaan Trie walk.`,
      { views: [graph("root")], vars: { nodes: nodeCount, words: words.length }, ops, space: sp(0) });

    // ---------- inserts ----------
    words.forEach((word) => {
      let cur = "root"; ops++;
      S(5, `<code>insert("${word}")</code> start. <code>cur = root</code>. Root-la irundhu ovvoru char-ukkum oru level keela poga porom.`,
        { views: [graph(cur), wordView(word, 0, `word = "${word}"`)], vars: { word, cur: "root", nodes: nodeCount }, ops, space: sp(2) });
      let iter = 0;
      for (let k = 0; k <= word.length; k++) {
        iter++; ops++;
        const more = k < word.length;
        const loopInfo = { label: `for c in "${word}"`, iter, cond: more ? `c = '${word[k]}'` : "chars mudinjiduchu", result: more };
        if (!more) {
          S(6, `Loop check: <code>"${word}"</code>-la innum char illa → loop mudinjiduchu. <code>cur</code> ippo <code>'${word.slice(-1) || "root"}'</code> node-la nikkudhu.`,
            { views: [graph(cur), wordView(word, word.length, `word = "${word}"`)], vars: { word, cur: pathOf(cur) || "root", nodes: nodeCount }, loop: loopInfo, ops, space: sp(2) });
          break;
        }
        const c = word[k], i = c.charCodeAt(0) - 97;
        S(6, `Loop check: next char <code>c = '${c}'</code> irukku → continue. Index <code>i = '${c}' - 'a' = ${i}</code>.`,
          { views: [graph(cur), wordView(word, k, `word = "${word}"`)], vars: { word, c, i, cur: pathOf(cur) || "root", nodes: nodeCount }, loop: loopInfo, ops: ++ops, space: sp(3) });
        const nd = nodes[cur];
        ops++;
        const nextPath = pathOf(cur) + c, nid = idOf(nextPath);
        if (!nd.kids[c]) {
          nodes[nid] = { id: nid, ch: c, depth: nd.depth + 1, kids: {}, end: false };
          nd.kids[c] = nid;
          const old = nodeCount; nodeCount++; ops++;
          S(8, `<code>cur.next[${i}] == null</code> → '${c}' child illa, so <b>pudhu node create</b> pannrom (yellow). nodes: ${old} → <b>${nodeCount}</b>.`,
            { views: [graph(cur, { [nid]: "sel" }), wordView(word, k, `word = "${word}"`)], vars: { word, c, i, cur: pathOf(cur) || "root", nodes: nodeCount }, loop: { ...loopInfo }, ops, space: sp(3) });
        } else {
          S(8, `<code>cur.next[${i}] != null</code> → '${c}' child already irukku! Prefix <code>"${nextPath}"</code> share pannrom, pudhu node venaam. Memory save aagudhu.`,
            { views: [graph(cur, { [nid]: "win" }), wordView(word, k, `word = "${word}"`)], vars: { word, c, i, cur: pathOf(cur) || "root", nodes: nodeCount }, loop: { ...loopInfo }, ops, space: sp(3) });
        }
        const oldCur = pathOf(cur) || "root";
        cur = nid; ops++;
        S(9, `<code>cur = cur.next[${i}]</code>. cur: <code>${oldCur}</code> → <b><code>${nextPath}</code></b>. Oru level keela vandhachu.`,
          { views: [graph(cur), wordView(word, k, `word = "${word}"`, "ok")], vars: { word, c, i, cur: nextPath, nodes: nodeCount }, loop: { ...loopInfo }, ops, space: sp(3) });
      }
      const wasEnd = nodes[cur].end;
      nodes[cur].end = true; ops++;
      S(11, `<code>cur.isEnd = true</code>: isEnd ${wasEnd} → <b>true</b>. Node <code>"${pathOf(cur) || "root"}"</code> green aachu. Indha flag illana "${word}" oru full word-a illa verum prefix-a nu theriyaadhu!`,
        { views: [graph(cur), wordView(word, word.length, `word = "${word}"`)], vars: { word, cur: pathOf(cur) || "root", isEnd: true, nodes: nodeCount }, ops, space: sp(2), cx: `insert = O(L): "${word}"-ku ${word.length} steps mattum, trie-la evlo words irundhaalum.` });
    });

    // ---------- queries ----------
    queries.forEach(({ op, word }, qi) => {
      const key = `${qi + 1}. ${op}("${word}")`;
      const callLine = op === "search" ? 22 : 25;
      ops++;
      S(callLine, `<code>${op}("${word}")</code> call → adhu <code>walk("${word}")</code> call pannum. ${op === "search" ? "Path irukkanum, kadaisi node-la <code>isEnd</code> true-vum irukkanum." : "Path irundha mattum podhum, isEnd paaka vendaam."}`,
        { views: views(graph("root"), wordView(word, -1, `${op} "${word}"`)), vars: { op, word }, ops, space: sp(1) });
      let cur = "root"; ops++;
      S(14, `walk: <code>cur = root</code>. Insert maadhiri dhaan, aana ippo node create panna maattom, mattum padippom.`,
        { views: views(graph(cur), wordView(word, 0, `${op} "${word}"`)), vars: { op, word, cur: "root" }, ops, space: sp(2) });
      let iter = 0, found = true;
      for (let k = 0; k <= word.length; k++) {
        iter++; ops++;
        const more = k < word.length;
        const loopInfo = { label: `for c in "${word}"`, iter, cond: more ? `c = '${word[k]}'` : "chars mudinjiduchu", result: more };
        if (!more) {
          S(15, `Loop check: ella char-um match aachu → loop mudinjiduchu. Path <code>"${word}"</code> trie-la irukku.`,
            { views: views(graph(cur), wordView(word, word.length, `${op} "${word}"`)), vars: { op, word, cur: pathOf(cur) || "root" }, loop: loopInfo, ops, space: sp(2) });
          break;
        }
        const c = word[k], i = c.charCodeAt(0) - 97;
        S(15, `Loop check: <code>c = '${c}'</code> (index ${i}) → continue.`,
          { views: views(graph(cur), wordView(word, k, `${op} "${word}"`)), vars: { op, word, c, i, cur: pathOf(cur) || "root" }, loop: loopInfo, ops, space: sp(3) });
        const oldCur = pathOf(cur) || "root";
        const nid = nodes[cur].kids[c];
        ops += 2; // assignment + null compare
        if (!nid) {
          S(16, `<code>cur = cur.next[${i}]</code>: <code>${oldCur}</code>-ku '${c}' child illa, so cur: ${oldCur} → <b>null</b>.`,
            { views: views(graph(cur, { [cur]: "bad" }), wordView(word, k, `${op} "${word}"`, "bad")), vars: { op, word, c, i, cur: "null" }, loop: { ...loopInfo }, ops, space: sp(3) });
          S(17, `<code>cur == null</code> → path udainjiduchu, <code>walk</code> <b>null</b> return pannum. Meedhi chars paakave vendaam: early exit.`,
            { views: views(graph(null, { [pathOf(cur) ? cur : "root"]: "bad" }), wordView(word, k, `${op} "${word}"`, "bad")), vars: { op, word, c, cur: "null", walk: "null" }, loop: { ...loopInfo }, ops, space: sp(2) });
          found = false;
          break;
        }
        cur = nid;
        S(16, `<code>cur = cur.next[${i}]</code>: cur: <code>${oldCur}</code> → <b><code>${pathOf(cur)}</code></b>. <code>cur != null</code>, so continue.`,
          { views: views(graph(cur), wordView(word, k, `${op} "${word}"`, "ok")), vars: { op, word, c, i, cur: pathOf(cur) }, loop: { ...loopInfo }, ops, space: sp(3) });
      }
      let ans, why;
      ops++;
      if (!found) {
        ans = false; why = `walk null kuduthuchu, so path-e illa → <b>false</b>.`;
      } else if (op === "search") {
        ans = nodes[cur].end;
        why = ans
          ? `<code>node != null</code> and <code>node.isEnd</code> = true (green) → <b>true</b>. "${word}" full word-a insert aagirukku.`
          : `<code>node != null</code> aana <code>node.isEnd</code> = false → <b>false</b>. "${word}" verum prefix dhaan, full word illa!`;
      } else {
        ans = true; why = `<code>walk</code> null illa → <b>true</b>. "${word}"-la start aagura word kandippa irukku.`;
      }
      results[key] = ans;
      const endNode = found ? cur : null;
      S(found ? (op === "search" ? 23 : 25) : callLine, `${key}: ${why}`,
        { views: [graph(endNode, endNode ? { [endNode]: ans ? "ok" : "bad" } : {}), wordView(word, word.length, `${op} "${word}"`, ans ? "ok" : "bad"), resView()],
          vars: { op, word, result: ans }, ops, space: sp(1), cx: `${op} = O(L): "${word}"-ku max ${word.length} steps.` });
    });

    const summary = Object.entries(results).map(([k, v]) => `<code>${k}</code> = <b>${v}</b>`).join(", ");
    S(queries.length ? (queries[queries.length - 1].op === "search" ? 23 : 25) : 11,
      `Mudinjiduchu! Trie-la total <b>${nodeCount}</b> nodes. ${summary || "Query edhuvum illa."} Ovvoru operation-um word length L-ku O(L) dhaan, n words irundhaalum.`,
      { views: [graph(null), resView()], vars: { nodes: nodeCount, answers: Object.values(results).join(", ") }, ops, space: sp(0),
        cx: `Time: insert/search/startsWith O(L). Space: O(total chars × 26) worst case.` });
    return S.frames;
  },
});
