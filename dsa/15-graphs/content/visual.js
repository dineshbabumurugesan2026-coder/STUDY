/* Graphs visual: BFS shortest path on an unweighted, undirected graph. */
DSAKit.visual({
  title: "BFS shortest path (unweighted graph)",
  code: `int shortestPath(int n, int[][] edges, int src, int target) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);       // undirected: rendu side-um
    }
    int[] dist = new int[n];
    Arrays.fill(dist, -1);             // -1 = innum visit pannala
    Deque<Integer> queue = new ArrayDeque<>();
    dist[src] = 0;
    queue.offer(src);
    while (!queue.isEmpty()) {
        int node = queue.poll();
        if (node == target) return dist[node];
        for (int nb : adj.get(node)) {
            if (dist[nb] == -1) {      // first time paakrom
                dist[nb] = dist[node] + 1;
                queue.offer(nb);
            }
        }
    }
    return -1;                         // target-ku path illa
}`,
  scenarios: [
    {
      name: "Connected graph, rendu path irukku",
      tag: "average case: path found",
      story: "<p>0-la irundhu 5-ku poga rendu vazhi irukku (0→1→3→5, 0→2→4→5). BFS level by level (ripple maadhiri) pogum, adhanala target-a <b>first time</b> poll pannumbodhu varra <code>dist</code> dhaan shortest. Queue-la nodes distance order-la irukkradha paarunga.</p>",
      input: { n: 6, edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]], src: 0, target: 5, pos: [[5, 50], [35, 12], [35, 88], [65, 12], [65, 88], [95, 50]] },
    },
    {
      name: "Cycle irukkura graph",
      tag: "edge case: cycle",
      story: "<p>Pentagon cycle 0-1-2-3-4-0. Visited check (<code>dist[nb] == -1</code>) illana BFS cycle-la suthi suthi infinite loop aagum. Node 2 and 3 oruthara oruthar paakumbodhu already visited nu skip aagradha paarunga. Target 3-ku 0→4→3 = <b>2</b> steps.</p>",
      input: { n: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], src: 0, target: 3, pos: [[50, 5], [95, 38], [78, 95], [22, 95], [5, 38]] },
    },
    {
      name: "Disconnected graph, target reach aagadhu",
      tag: "worst case: unreachable",
      story: "<p>Nodes 4-5 thani island. Source 0-oda component muzhusaa BFS explore pannum, apram queue empty aagum. Target 5-a eppovume touch panna mudiyaadhu, so answer <b>-1</b>. Idhu dhaan worst case: reachable ellaa node + edge-um process aagum.</p>",
      input: { n: 6, edges: [[0, 1], [1, 2], [2, 0], [2, 3], [4, 5]], src: 0, target: 5, pos: [[8, 20], [40, 8], [30, 70], [60, 90], [70, 30], [95, 55]] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const n = Math.max(0, Math.min(40, Number(input.n) | 0));
    const inRange = (v) => Number.isInteger(v) && v >= 0 && v < n;
    const edges = (Array.isArray(input.edges) ? input.edges : []).filter((e) => Array.isArray(e) && inRange(e[0]) && inRange(e[1]));
    const src = Number(input.src), target = Number(input.target);
    const pos = Array.isArray(input.pos) ? input.pos : [];
    const nodes = Array.from({ length: n }, (_, i) => {
      const p = pos[i];
      if (Array.isArray(p) && isFinite(p[0]) && isFinite(p[1])) return { id: i, x: Math.max(0, Math.min(100, p[0])), y: Math.max(0, Math.min(100, p[1])) };
      const a = (2 * Math.PI * i) / Math.max(1, n) - Math.PI / 2;
      return { id: i, x: Math.round(50 + 45 * Math.cos(a)), y: Math.round(50 + 45 * Math.sin(a)) };
    });

    let ops = 0;
    const adj = [];
    let dist = null;
    const queue = [];
    const parent = {}; // display only: BFS tree edges kaatta
    const done = new Set();

    const space = () => adj.reduce((s, l) => s + 1 + l.length, 0) + (dist ? n : 0) + queue.length + 2;
    const views = (o = {}) => {
      const hl = {}, ehl = {};
      for (const [c, p] of Object.entries(parent)) ehl[`${p}-${c}`] = true;
      done.forEach((v) => { hl[v] = "sel"; });
      queue.forEach((v) => { hl[v] = "win"; });
      if (o.cur != null) hl[o.cur] = "cur";
      if (o.nb != null) hl[o.nb] = (hl[o.nb] ? hl[o.nb] + " " : "") + (o.nbCls || "cur");
      if (o.path) { for (const k of Object.keys(ehl)) delete ehl[k]; o.path.forEach((v, i) => { hl[v] = "ok"; if (i) ehl[`${o.path[i - 1]}-${v}`] = true; }); }
      if (o.bad != null) hl[o.bad] = "bad";
      const out = [{ type: "graph", label: `graph (src = ${src}, target = ${target}); orange = queue-la, purple = process aachu`, nodes, edges, directed: false, hl, ehl }];
      const adjData = {};
      adj.forEach((l, i) => { adjData[i] = "[" + l.join(", ") + "]"; });
      out.push({ type: "map", label: "adj (adjacency list)", data: adjData, hl: o.cur != null && adj[o.cur] ? { [o.cur]: "cur" } : {} });
      if (dist) {
        const d = {}, dh = {};
        dist.forEach((v, i) => { d[i] = v; });
        if (o.changed != null) dh[o.changed] = "ok";
        if (o.path) o.path.forEach((v) => { dh[v] = "ok"; });
        out.push({ type: "map", label: "dist[] (-1 = unvisited)", data: d, hl: dh });
      }
      out.push({ type: "queue", label: "queue (front → rear)", data: queue.slice(), hl: {} });
      return out;
    };
    const vars = (extra = {}) => ({ src, target, "queue.size": queue.length, ...extra });

    S(1, `Start: <b>${n}</b> nodes, <b>${edges.length}</b> edges. Source <code>${src}</code>-la irundhu target <code>${target}</code>-ku minimum edges evlo nu kandupidikkanum. Edges-ku weight illa, so BFS podhum.`, { views: views(), vars: vars(), ops, space: space() });

    for (let i = 0; i < n; i++) { adj.push([]); ops++; }
    S(3, `Ovvoru node-kkum oru empty list create pannrom: <code>adj</code> size 0 → ${n}. Idhu adjacency list, phone contacts list maadhiri: ovvoru node-um yaar yaar kooda connect aagirukku nu.`, { views: views(), vars: vars(), ops, space: space(), cx: "Adjacency list build: O(V + E) time and space." });

    edges.forEach((e, k) => {
      adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); ops += 2;
      S(5, `Edge ${k + 1}: <code>${e[0]} - ${e[1]}</code>. Undirected, so <code>adj[${e[0]}]</code>-la ${e[1]} add, <code>adj[${e[1]}]</code>-la ${e[0]} add pannrom.`, { views: views(), vars: vars({ e: `[${e[0]}, ${e[1]}]` }), ops, space: space() });
    });

    dist = new Array(n).fill(-1); ops += n;
    S(9, `<code>dist[]</code> ellaam -1 aa fill pannrom. -1 na "innum yaarum indha node-a paakala" nu artham; idhe dhaan namma visited array kooda.`, { views: views(), vars: vars(), ops, space: space() });

    if (!inRange(src)) {
      S(24, `Source <code>${src}</code> valid node illa (0..${n - 1}), so path illa: <b>-1</b>.`, { views: views({ bad: null }), vars: vars({ result: -1 }), ops, space: space() });
      return S.frames;
    }

    dist[src] = 0; ops++;
    S(11, `<code>dist[${src}]</code>: -1 → <b>0</b>. Source-ku distance 0, adhu dhaan starting point.`, { views: views({ changed: src }), vars: vars(), ops, space: space() });
    queue.push(src); ops++;
    S(12, `<code>queue.offer(${src})</code>. Queue: [${queue.join(", ")}]. Cinema ticket queue maadhiri: first vandhavanga first process aaguvaanga (FIFO), adhanala level order varum.`, { views: views(), vars: vars(), ops, space: space() });

    let iter = 0;
    while (true) {
      iter++; ops++;
      const cond = queue.length > 0;
      S(13, `Loop check: <code>!queue.isEmpty()</code> → <b>${cond}</b>. ${cond ? `Queue-la ${queue.length} node irukku, continue.` : "Queue empty aayiduchu, reach panna mudinja ellaa node-um mudinjiduchu."}`,
        { views: views(), vars: vars(), loop: { label: "while queue", iter, cond: `!queue.isEmpty() (size ${queue.length})`, result: cond }, ops, space: space() });
      if (!cond) break;
      const loop = { label: "while queue", iter, cond: "!queue.isEmpty()", result: true };

      const node = queue.shift(); ops++;
      S(14, `<code>queue.poll()</code> → node <b>${node}</b> (dist = ${dist[node]}). Queue ippo: [${queue.join(", ")}].`, { views: views({ cur: node }), vars: vars({ node, "dist[node]": dist[node] }), loop, ops, space: space() });

      ops++;
      if (node === target) {
        const path = [target];
        while (parent[path[0]] != null) path.unshift(parent[path[0]]);
        S(15, `<code>${node} == ${target}</code> → target kedaichiduchu! Return <b>${dist[node]}</b>. Path: ${path.join(" → ")}. BFS level order-la varradhala first time target poll aagumbodhe adhu shortest distance.`,
          { views: views({ path }), vars: vars({ node, result: dist[node] }), loop, ops, space: space(), cx: "Worst case-la ellaa node-um (V) and ellaa edge-um (E) oru dhaba process aagum: O(V + E)." });
        return S.frames;
      }
      S(15, `<code>${node} == ${target}</code>? Illa. So ${node}-oda neighbours [${adj[node].join(", ")}]-a paakrom.`, { views: views({ cur: node }), vars: vars({ node }), loop, ops, space: space() });

      const inner = adj[node].length;
      let j = 0;
      for (const nb of adj[node]) {
        j++; ops++;
        const iloop = [loop, { label: "for nb", iter: j, cond: `nb = ${nb} (${j}/${inner})`, result: true }];
        if (dist[nb] === -1) {
          S(17, `Neighbour <code>${nb}</code>: <code>dist[${nb}] == -1</code> → true. Idhu new node, munnaadi yaarum paakala.`, { views: views({ cur: node, nb }), vars: vars({ node, nb, "dist[nb]": -1 }), loop: iloop, ops, space: space() });
          dist[nb] = dist[node] + 1; parent[nb] = node; ops++;
          queue.push(nb); ops++;
          S(18, `<code>dist[${nb}]</code>: -1 → <b>${dist[nb]}</b> (dist[${node}] + 1). Apram <code>queue.offer(${nb})</code>, queue: [${queue.join(", ")}]. Visited-a ippove mark pannrom, so vera yaarum ${nb}-a thirumba add panna maattaanga.`,
            { views: views({ cur: node, changed: nb }), vars: vars({ node, nb, "dist[nb]": dist[nb] }), loop: iloop, ops, space: space() });
        } else {
          S(17, `Neighbour <code>${nb}</code>: <code>dist[${nb}] = ${dist[nb]}</code>, already visited. Skip! Idhu dhaan cycle-la suthaama kaappathum check${dist[nb] <= dist[node] ? "; already shorter / same distance-la reach aagiduchu" : ""}.`,
            { views: views({ cur: node, nb, nbCls: "dim" }), vars: vars({ node, nb, "dist[nb]": dist[nb] }), loop: iloop, ops, space: space() });
        }
      }
      done.add(node);
      if (inner === 0) {
        S(16, `Node ${node}-ku neighbours yaarum illa, adhanala for loop odala.`, { views: views(), vars: vars({ node }), loop, ops, space: space() });
      }
    }
    S(24, `Target <code>${target}</code> ${inRange(target) ? `source ${src}-oda component-la illa (dist[${target}] innum -1)` : "valid node illa"}. Path-e illa, so <b>-1</b> return pannrom.`,
      { views: views({ bad: inRange(target) ? target : null }), vars: vars({ result: -1 }), ops, space: space(), cx: "Unreachable target dhaan worst case: reachable component muzhusaa O(V + E) explore aagum." });
    return S.frames;
  },
});
