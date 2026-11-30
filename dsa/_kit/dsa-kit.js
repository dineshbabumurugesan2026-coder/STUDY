/* =====================================================================
 * DSA Kit: the shared engine behind every topic page.
 *
 * A topic page (dsa/<slug>/index.html) loads topics.js + this file, then
 * its content files call:
 *   DSAKit.visual({...})      -> section #visual      (3-scenario animated player)
 *   DSAKit.complexity({...})  -> section #complexity  (live time/space flow)
 *   DSAKit.problems([...])    -> section #problems    (curated problem list)
 *   DSAKit.interview({...})   -> sections #interview + #gfg
 * The Tanglish script (#script) is plain HTML in the page.
 * Topic links (#topics + top bar) are built from window.DSA_TOPICS.
 *
 * Contract details: dsa/_kit/CONTRACT.md
 * ===================================================================== */
(function () {
  "use strict";

  // dsa/ root, derived from where this script is served (dsa/_kit/dsa-kit.js), so links work from any page depth
  const KIT_SRC = (document.currentScript && document.currentScript.src) || "";
  const DSA_ROOT = KIT_SRC ? new URL("../", KIT_SRC).href : "../";
  const registry = { visual: null, complexity: null, problems: null, interview: null, errors: [] };
  const listeners = [];
  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : String(k));
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmt = (v) => {
    if (v === null) return "null";
    if (v === undefined) return "–";
    if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]";
    if (typeof v === "object") return "{" + Object.entries(v).map(([k, x]) => `${k}:${fmt(x)}`).join(", ") + "}";
    return String(v);
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const clone = (o) => (typeof structuredClone === "function" ? structuredClone(o) : JSON.parse(JSON.stringify(o)));

  /** Frame recorder for generate(): S(line, msg, {views, vars, loop, ops, space}) */
  function rec() {
    const frames = [];
    const S = (line, msg, o = {}) => { frames.push(clone({ line, msg, ...o })); };
    S.frames = frames;
    return S;
  }

  /* ------------------------------------------------------------------ */
  /* Topic navigation                                                     */
  /* ------------------------------------------------------------------ */
  const topics = () => window.DSA_TOPICS || [];
  const currentSlug = () => document.body.dataset.topic || "";
  function topicHref(t) {
    return t.ready ? `${DSA_ROOT}${t.slug}/index.html` : `${window.DSA_REPO_URL || DSA_ROOT}${t.slug}/README.md`;
  }

  function renderTopBar() {
    if ($(".kit-top")) return;
    const here = currentSlug();
    const hub = DSA_ROOT + "index.html";
    const sel = el("select", { "aria-label": "Jump to topic", onchange: (e) => { if (e.target.value) location.href = e.target.value; } },
      el("option", { value: "" }, "📚 Topic maathu…"),
      topics().map((t) => el("option", { value: topicHref(t), selected: t.slug === here }, `${t.slug.slice(0, 2)} · ${t.title}${t.ready ? "" : " (README)"}`)));
    const theme = el("button", { class: "kit-btn", type: "button", title: "Light / dark", onclick: () => {
      const cur = document.documentElement.dataset.theme
        || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next; store.set("dsa-theme", next);
    } }, "🌓");
    document.body.prepend(el("header", { class: "kit-top" },
      el("a", { class: "brand", href: hub }, "🧠 ", el("span", {}, "DSA Tanglish")), sel, theme));
  }

  function renderTopics() {
    const box = $("#topics");
    if (!box) return;
    const here = currentSlug();
    const list = topics();
    const i = list.findIndex((t) => t.slug === here);
    const grid = el("div", { class: "nav-grid" }, list.map((t) => el("a", {
      class: "nav-card" + (t.slug === here ? " current" : ""), href: topicHref(t), "data-slug": t.slug,
    }, el("span", { class: "ic" }, t.icon || "📘"),
      el("span", {}, `${t.slug.slice(0, 2)} · ${t.title}`, el("small", {}, t.slug === here ? "Neenga ippo inga irukeenga" : t.ready ? `Week ${t.week} · page ready` : `Week ${t.week} · README`)))));
    const body = $(".kit-body", box) || box;
    body.append(grid);
    if (i >= 0) {
      const prev = list[i - 1], next = list[i + 1];
      body.append(el("div", { class: "nav-pager" },
        prev ? el("a", { class: "kit-btn", href: topicHref(prev) }, `← ${prev.title}`) : el("span"),
        next ? el("a", { class: "kit-btn primary", href: topicHref(next) }, `Next: ${next.title} →`) : el("span")));
    }
  }

  /* ------------------------------------------------------------------ */
  /* View renderers                                                       */
  /* ------------------------------------------------------------------ */
  const hlClass = (cls) => (cls ? cls.split(" ").map((c) => "hl-" + c).join(" ") : "");

  function changedKeys(prev, cur) {
    const out = new Set();
    if (!prev) return out;
    if (Array.isArray(cur)) cur.forEach((v, i) => { if (fmt(v) !== fmt(prev[i])) out.add(String(i)); });
    else if (cur && typeof cur === "object") for (const k of Object.keys(cur)) if (fmt(cur[k]) !== fmt(prev[k])) out.add(k);
    return out;
  }

  const renderers = {
    array(v, prev) {
      const ptrs = {};
      for (const [name, idx] of Object.entries(v.ptr || {})) (ptrs[idx] = ptrs[idx] || []).push(name);
      const changed = changedKeys(prev && prev.data, v.data);
      return el("div", { class: "vz-row" }, v.data.map((x, i) => el("div", { class: "vz-cell" },
        el("div", { class: "vz-box " + hlClass((v.hl || {})[i]) + (changed.has(String(i)) ? " changed" : "") }, x == null ? "" : fmt(x)),
        v.hideIndex ? null : el("div", { class: "vz-idx" }, i),
        el("div", { class: "vz-ptr" }, (ptrs[i] || []).map((p) => "↑" + p).join(" ")))));
    },
    map(v, prev) {
      const changed = changedKeys(prev && prev.data, v.data);
      const entries = Object.entries(v.data || {});
      if (!entries.length) return el("div", { class: "vz-label" }, "(empty)");
      return el("div", { class: "vz-map" }, entries.map(([k, x]) => el("div", { class: "vz-pair vz-box " + hlClass((v.hl || {})[k]) + (changed.has(k) ? " changed" : ""), style: "height:auto;padding:0" },
        el("span", {}, k), el("span", {}, fmt(x)))));
    },
    set(v, prev) { return renderers.map({ ...v, data: Object.fromEntries((v.data || []).map((x) => [x, "✓"])) }, prev && { data: Object.fromEntries((prev.data || []).map((x) => [x, "✓"])) }); },
    stack(v) {
      const items = (v.data || []).slice().reverse();
      return el("div", {}, el("div", { class: "vz-stack" },
        items.length ? items.map((x, i) => el("div", { class: "vz-box " + (i === 0 ? "hl-cur" : "") }, fmt(x))) : el("div", { class: "vz-idx" }, "empty")),
        el("div", { class: "vz-idx" }, "↑ top"));
    },
    queue(v) {
      const d = v.data || [];
      if (!d.length) return el("div", { class: "vz-label" }, "(empty queue)");
      return el("div", { class: "vz-row" }, d.map((x, i) => el("div", { class: "vz-cell" },
        el("div", { class: "vz-box " + hlClass((v.hl || {})[i]) }, fmt(x)),
        el("div", { class: "vz-ptr" }, [i === 0 ? "front" : "", i === d.length - 1 ? "rear" : ""].filter(Boolean).join("/")))));
    },
    list(v, prev) {
      const ptrs = {};
      for (const [name, idx] of Object.entries(v.ptr || {})) (ptrs[idx] = ptrs[idx] || []).push(name);
      const changed = changedKeys(prev && prev.data, v.data);
      const kids = [];
      (v.data || []).forEach((x, i) => {
        kids.push(el("div", { class: "vz-cell" },
          el("div", { class: "vz-ptr top" }, (ptrs[i] || []).join(" ")),
          el("div", { class: "vz-box " + hlClass((v.hl || {})[i]) + (changed.has(String(i)) ? " changed" : "") }, fmt(x))));
        kids.push(el("span", { class: "vz-arrow" }, "→"));
      });
      kids.push(el("span", { class: "vz-idx" }, "null"));
      return el("div", { class: "vz-list" }, kids);
    },
    grid(v) {
      const rows = v.data || [];
      const table = el("table", { class: "vz-table" });
      if (v.colLabels) table.append(el("tr", {}, v.rowLabels ? el("th") : null, v.colLabels.map((c) => el("th", {}, c))));
      rows.forEach((r, ri) => table.append(el("tr", {}, v.rowLabels ? el("th", {}, v.rowLabels[ri]) : null,
        r.map((x, ci) => el("td", { class: hlClass((v.hl || {})[`${ri},${ci}`]) }, x == null ? "" : fmt(x))))));
      return table;
    },
    tree(v) {
      // level-order array with nulls: [1,2,3,null,4]
      const a = v.data || [];
      const pos = {}; const W = 640, levelH = 64;
      const place = (i, depth, lo, hi) => {
        if (i >= a.length || a[i] == null) return;
        pos[i] = { x: (lo + hi) / 2, y: 30 + depth * levelH };
        place(2 * i + 1, depth + 1, lo, (lo + hi) / 2);
        place(2 * i + 2, depth + 1, (lo + hi) / 2, hi);
      };
      place(0, 0, 0, W);
      const H = Math.max(80, ...Object.values(pos).map((p) => p.y + 34));
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "vz-svg");
      const add = (tag, attrs, text) => { const n = document.createElementNS(ns, tag); for (const [k, x] of Object.entries(attrs)) n.setAttribute(k, x); if (text != null) n.textContent = text; svg.append(n); return n; };
      for (const i of Object.keys(pos)) { const p = Math.floor((i - 1) / 2); if (i > 0 && pos[p]) add("line", { x1: pos[p].x, y1: pos[p].y, x2: pos[i].x, y2: pos[i].y, class: "edge" + ((v.ehl || {})[`${p}-${i}`] ? " hl" : "") }); }
      for (const [i, p] of Object.entries(pos)) { add("circle", { cx: p.x, cy: p.y, r: 20, class: hlClass((v.hl || {})[i]) }); add("text", { x: p.x, y: p.y }, fmt(a[i])); }
      return svg;
    },
    graph(v) {
      // nodes: [{id, x, y, label?}] x/y in 0..100 ; edges: [[from,to,weight?]]
      const W = 640, H = Number(v.height || 320), ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "vz-svg");
      const add = (tag, attrs, text) => { const n = document.createElementNS(ns, tag); for (const [k, x] of Object.entries(attrs)) n.setAttribute(k, x); if (text != null) n.textContent = text; svg.append(n); return n; };
      const P = Object.fromEntries((v.nodes || []).map((n) => [n.id, { x: 30 + (n.x / 100) * (W - 60), y: 30 + (n.y / 100) * (H - 60) }]));
      if (v.directed) {
        const defs = add("defs", {}); const m = document.createElementNS(ns, "marker");
        for (const [k, x] of Object.entries({ id: "vzArrow", viewBox: "0 0 10 10", refX: 28, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" })) m.setAttribute(k, x);
        const path = document.createElementNS(ns, "path"); path.setAttribute("d", "M0,0 L10,5 L0,10 z"); path.setAttribute("fill", "currentColor"); m.append(path); defs.append(m);
      }
      for (const [a, b, w] of v.edges || []) {
        if (!P[a] || !P[b]) continue;
        const key = `${a}-${b}`, rkey = `${b}-${a}`;
        add("line", { x1: P[a].x, y1: P[a].y, x2: P[b].x, y2: P[b].y, class: "edge" + ((v.ehl || {})[key] || (!v.directed && (v.ehl || {})[rkey]) ? " hl" : ""), ...(v.directed ? { "marker-end": "url(#vzArrow)" } : {}) });
        if (w != null) add("text", { x: (P[a].x + P[b].x) / 2, y: (P[a].y + P[b].y) / 2 - 8, class: "w" }, w);
      }
      for (const n of v.nodes || []) { add("circle", { cx: P[n.id].x, cy: P[n.id].y, r: 20, class: hlClass((v.hl || {})[n.id]) }); add("text", { x: P[n.id].x, y: P[n.id].y }, n.label ?? n.id); }
      return svg;
    },
    text(v) { return el("div", { class: "vz-msg", style: "border-left-color:var(--accent);margin:0", html: v.html ?? esc(v.text ?? "") }); },
  };

  function renderView(v, prev) {
    const fn = renderers[v.type];
    const box = el("div", { class: "vz-view" });
    if (v.label) box.append(el("div", { class: "vz-label" }, v.label));
    try { box.append(fn ? fn(v, prev) : el("div", { class: "vz-err" }, `Unknown view type "${v.type}"`)); }
    catch (e) { box.append(el("div", { class: "vz-err" }, "View error: " + e.message)); }
    return box;
  }

  /* ------------------------------------------------------------------ */
  /* Visual player                                                        */
  /* ------------------------------------------------------------------ */
  function mountVisual(def) {
    const host = $("#visual .kit-body") || $("#visual");
    if (!host) return;
    host.innerHTML = "";
    const codeLines = String(def.code || "").replace(/\s+$/, "").split("\n");
    const codeView = el("div", { class: "kit-code-view", "aria-label": "Java code" },
      codeLines.map((line, i) => el("span", { class: "ln", "data-n": i + 1 }, line || " ")));
    const tabs = el("div", { class: "vz-tabs", role: "tablist" });
    const story = el("div", { class: "vz-story" });
    const msg = el("div", { class: "vz-msg", "aria-live": "polite" });
    const stage = el("div", { class: "vz-stage" });
    const vars = el("div", { class: "vz-vars" });
    const loop = el("div", { class: "vz-loop" });
    const count = el("span", { class: "vz-count" });
    const scrub = el("input", { type: "range", class: "vz-scrub", min: 0, max: 0, value: 0, "aria-label": "Step" });
    const btn = (label, title, fn, cls = "kit-btn") => el("button", { class: cls, type: "button", title, onclick: fn }, label);
    const playBtn = btn("▶ Play", "Play / pause (Space)", () => (timer ? pause() : play()), "kit-btn primary vz-play");
    const speed = el("input", { type: "range", min: 0, max: 5, step: 1, value: store.get("dsa-speed", 2), "aria-label": "Speed" });
    const speedLbl = el("span");
    const SPEEDS = [0.25, 0.5, 1, 1.5, 2, 3];
    const inputBox = el("textarea", { class: "vz-input", spellcheck: "false", "aria-label": "Scenario input (JSON)" });
    const inputErr = el("div", { class: "vz-err" });

    host.append(
      tabs, story,
      el("div", { class: "vz-grid" },
        el("div", {}, msg, stage,
          el("div", { class: "vz-controls" },
            btn("⏮", "Restart", () => go(0)), btn("◀ Step", "Previous step (←)", () => { pause(); go(idx - 1); }),
            playBtn, btn("Step ▶", "Next step (→)", () => { pause(); go(idx + 1); }), btn("⏭", "Last step", () => { pause(); go(frames.length - 1); }),
            el("label", { class: "speed" }, "🐢", speed, "🐇", speedLbl), count),
          scrub),
        el("div", { class: "vz-side" },
          el("div", { class: "vz-panel" }, el("h4", {}, "☕ Java code (current line highlight)"), codeView),
          el("div", { class: "vz-panel" }, el("h4", {}, "🔁 Loop status"), loop),
          el("div", { class: "vz-panel" }, el("h4", {}, "📦 Variables (value eppadi maarudhu)"), vars),
          el("div", { class: "vz-panel" }, el("h4", {}, "✏️ Unga input try pannunga (JSON)"), inputBox,
            el("div", { class: "vz-controls" }, btn("Run my input", "Run", () => runCustom())), inputErr))));

    let frames = [], idx = 0, timer = null, scenario = 0;
    const updSpeed = () => { speedLbl.textContent = SPEEDS[speed.value] + "x"; store.set("dsa-speed", Number(speed.value)); if (timer) { pause(); play(); } };
    speed.addEventListener("input", updSpeed); updSpeed();
    scrub.addEventListener("input", () => { pause(); go(Number(scrub.value)); });

    function build(input) {
      const out = def.generate(clone(input));
      const list = Array.isArray(out) ? out : out && out.frames;
      if (!list || !list.length) throw new Error("generate() returned no frames");
      return list;
    }
    function selectScenario(i) {
      scenario = i;
      [...tabs.children].forEach((t, j) => { t.classList.toggle("active", j === i); t.setAttribute("aria-selected", j === i); });
      const sc = def.scenarios[i];
      story.innerHTML = sc.story || "";
      inputBox.value = JSON.stringify(sc.input);
      inputErr.textContent = "";
      load(sc.input);
    }
    function load(input) {
      pause();
      try { frames = build(input); }
      catch (e) { frames = [{ line: 0, msg: `<span class="kit-missing">⚠ generate() error: ${esc(e.message)}</span>` }]; registry.errors.push("visual: " + e.message); }
      scrub.max = frames.length - 1; go(0);
    }
    function runCustom() {
      try { const input = JSON.parse(inputBox.value); inputErr.textContent = ""; load(input); }
      catch (e) { inputErr.textContent = "JSON thappu: " + e.message; }
    }
    function go(i) {
      idx = Math.max(0, Math.min(frames.length - 1, i));
      const f = frames[idx] || {}, prev = frames[idx - 1] || null;
      msg.innerHTML = f.msg || "";
      stage.innerHTML = "";
      (f.views || []).forEach((v, k) => stage.append(renderView(v, prev && prev.views && prev.views[k] && prev.views[k].type === v.type ? prev.views[k] : null)));
      [...codeView.children].forEach((ln, k) => ln.classList.toggle("active", k + 1 === f.line));
      const active = codeView.children[(f.line || 0) - 1];
      if (active && timer) active.scrollIntoView({ block: "nearest" });
      vars.innerHTML = "";
      const pv = (prev && prev.vars) || {};
      const fv = f.vars || {};
      if (!Object.keys(fv).length) vars.append(el("span", { class: "vz-idx" }, "–"));
      for (const [k, v] of Object.entries(fv)) {
        const ch = prev && k in pv && fmt(pv[k]) !== fmt(v);
        vars.append(el("span", { class: "vz-var" + (ch || (prev && !(k in pv)) ? " changed" : "") },
          `${k} = `, ch ? el("span", { class: "old" }, fmt(pv[k])) : null, fmt(v)));
      }
      loop.innerHTML = "";
      const loops = f.loop ? [].concat(f.loop) : [];
      if (!loops.length) loop.append(el("span", {}, "loop-ku veliya"));
      loops.forEach((l) => loop.append(
        el("span", {}, l.label || "loop"),
        l.iter != null ? el("span", {}, `iteration #${l.iter}`) : null,
        l.cond ? el("span", {}, l.cond, " → ", el("b", { class: l.result === false ? "f" : "t" }, l.result === false ? "false (exit)" : "true")) : null));
      count.textContent = `Step ${idx + 1} / ${frames.length}`;
      scrub.value = idx;
      listeners.forEach((fn) => fn({ frame: f, index: idx, frames, scenario }));
    }
    function play() {
      if (idx >= frames.length - 1) go(0);
      playBtn.textContent = "⏸ Pause";
      const tick = () => {
        if (idx >= frames.length - 1) { pause(); return; }
        go(idx + 1);
        timer = setTimeout(tick, 1100 / SPEEDS[speed.value]);
      };
      timer = setTimeout(tick, 1100 / SPEEDS[speed.value]);
    }
    function pause() { clearTimeout(timer); timer = null; playBtn.textContent = "▶ Play"; }

    def.scenarios.forEach((sc, i) => tabs.append(el("button", { class: "vz-tab", type: "button", role: "tab", onclick: () => selectScenario(i) },
      `${i + 1}. ${sc.name}`, el("small", {}, sc.tag || ""))));
    document.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName)) return;
      const r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === "ArrowRight") { pause(); go(idx + 1); } else if (e.key === "ArrowLeft") { pause(); go(idx - 1); }
      else if (e.key === " ") { e.preventDefault(); timer ? pause() : play(); }
    });
    selectScenario(0);
  }

  /* ------------------------------------------------------------------ */
  /* Complexity                                                           */
  /* ------------------------------------------------------------------ */
  const CURVES = {
    "1": { label: "O(1)", f: () => 1 },
    logn: { label: "O(log n)", f: (n) => Math.max(1, Math.log2(n)) },
    n: { label: "O(n)", f: (n) => n },
    nlogn: { label: "O(n log n)", f: (n) => n * Math.max(1, Math.log2(n)) },
    n2: { label: "O(n²)", f: (n) => n * n },
    n3: { label: "O(n³)", f: (n) => n * n * n },
    "2n": { label: "O(2ⁿ)", f: (n) => Math.pow(2, n) },
    nfact: { label: "O(n!)", f: (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; } },
  };

  function svgChart(series, { w = 420, h = 200, xLabel = "", yLabel = "" } = {}) {
    // series: [{points:[[x,y]], color, dashed, label}]
    const all = series.flatMap((s) => s.points);
    const maxX = Math.max(1, ...all.map((p) => p[0])), maxY = Math.max(1, ...all.map((p) => p[1]));
    const L = 40, B = 26, T = 10, R = 10;
    const X = (x) => L + (x / maxX) * (w - L - R), Y = (y) => h - B - (y / maxY) * (h - B - T);
    let s = `<svg class="cx-svg" viewBox="0 0 ${w} ${h}" role="img"><line class="axis" x1="${L}" y1="${h - B}" x2="${w - R}" y2="${h - B}"/><line class="axis" x1="${L}" y1="${T}" x2="${L}" y2="${h - B}"/>`;
    s += `<text x="${w - R}" y="${h - 6}" text-anchor="end">${esc(xLabel)}</text><text x="${L - 4}" y="${h - B}" text-anchor="end">0</text><text x="${L - 4}" y="${T + 8}" text-anchor="end">${Math.round(maxY)}</text><text x="${w - R}" y="${T + 8}" text-anchor="end">${esc(yLabel)} ↑</text>`;
    for (const se of series) {
      if (!se.points.length) continue;
      const d = se.points.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
      s += `<path d="${d}" fill="none" stroke="${se.color}" stroke-width="${se.width || 2.5}" ${se.dashed ? 'stroke-dasharray="5 4"' : ""}/>`;
      if (se.dots) for (const p of se.points) s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="${se.color}"/>`;
    }
    let ly = T + 4;
    for (const se of series) if (se.label) { s += `<rect x="${L + 8}" y="${ly}" width="10" height="3" fill="${se.color}"/><text x="${L + 22}" y="${ly + 4}">${esc(se.label)}</text>`; ly += 14; }
    return s + "</svg>";
  }

  function mountComplexity(def) {
    const host = $("#complexity .kit-body") || $("#complexity");
    if (!host) return;
    host.innerHTML = "";
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#3867d6";
    const ok = getComputedStyle(document.documentElement).getPropertyValue("--ok").trim() || "#20bf6b";
    const cur = getComputedStyle(document.documentElement).getPropertyValue("--cur").trim() || "#f7b731";

    host.append(el("div", { class: "cx-badges" },
      el("div", { class: "cx-badge" }, el("b", {}, def.time), el("small", {}, "Time")),
      el("div", { class: "cx-badge" }, el("b", {}, def.space), el("small", {}, "Extra space")),
      def.cases ? Object.entries(def.cases).map(([k, v]) => el("div", { class: "cx-badge" }, el("b", { style: "font-size:16px" }, v), el("small", {}, k))) : null));
    if (def.intro) host.append(el("div", { html: def.intro }));

    // 1. live flow from the visual player
    const liveOps = el("b", {}, "0"), liveSpace = el("b", {}, "0"), liveChart = el("div"), liveNote = el("div", { class: "vz-idx" });
    const liveCard = el("div", { class: "cx-card" }, el("h3", {}, "⚡ Live flow (mela irukura animation kooda sync aagum)"),
      el("div", { class: "cx-live" }, el("span", {}, "Operations: ", liveOps), el("span", {}, "Extra space: ", liveSpace)), liveChart, liveNote);

    // 2. growth explorer
    const nSlider = el("input", { type: "range", min: 1, max: 64, value: 16, "aria-label": "n" });
    const nLbl = el("b"); const bars = el("div", { class: "cx-bars" });
    const growCard = el("div", { class: "cx-card" }, el("h3", {}, "📈 n periya aana enna aagum?"), el("div", { class: "vz-idx" }, "Bars log scale-la irukku (illana 2ⁿ mattum dhaan theriyum)"),
      el("div", { class: "vz-controls" }, "n = ", nLbl, nSlider), bars);

    // 3. measured vs theory
    const raceCard = el("div", { class: "cx-card" }, el("h3", {}, "🏁 Measured vs Theory (unga algorithm-a real-ah run panni)"));

    host.append(el("div", { class: "cx-grid" }, liveCard, growCard, raceCard));
    if (def.why) host.append(el("div", { class: "kit-box", html: "<b>⏱ Time eppadi vandhuchu?</b>" + def.why }));
    if (def.spaceWhy) host.append(el("div", { class: "kit-box tip", html: "<b>📦 Space eppadi vandhuchu?</b>" + def.spaceWhy }));
    if (def.table) {
      const t = el("table", { class: "cx-cases" }, el("tr", {}, el("th", {}, "Approach"), el("th", {}, "Time"), el("th", {}, "Space"), el("th", {}, "Eppo use pannalam")));
      def.table.forEach((r) => t.append(el("tr", {}, el("td", { html: r.approach }), el("td", {}, el("code", {}, r.time)), el("td", {}, el("code", {}, r.space)), el("td", { html: r.note || "" }))));
      host.append(el("h3", {}, "⚖️ Approaches compare"), el("div", { class: "pb-wrap" }, t));
    }

    onFrame(({ frame, index, frames }) => {
      liveOps.textContent = frame.ops ?? "–";
      liveSpace.textContent = frame.space ?? "–";
      const upto = frames.slice(0, index + 1);
      liveChart.innerHTML = svgChart([
        { points: upto.map((f, i) => [i + 1, f.ops || 0]), color: accent, label: "operations" },
        { points: upto.map((f, i) => [i + 1, f.space || 0]), color: ok, label: "extra space", dashed: true },
      ], { xLabel: "step", yLabel: "count" });
      liveNote.textContent = frame.cx || "";
    });

    const curveKey = def.curve || "n";
    const keys = ["1", "logn", "n", "nlogn", "n2", "2n"].concat(CURVES[curveKey] && !["1", "logn", "n", "nlogn", "n2", "2n"].includes(curveKey) ? [curveKey] : []);
    const updBars = () => {
      const n = Number(nSlider.value); nLbl.textContent = n;
      const vals = keys.map((k) => [k, CURVES[k].f(n)]);
      const max = Math.max(...vals.map((v) => Math.min(v[1], 1e7)));
      bars.innerHTML = "";
      for (const [k, v] of vals) bars.append(el("div", { class: "cx-bar" + (k === curveKey ? " me" : "") },
        el("span", {}, CURVES[k].label + (k === curveKey ? " ★" : "")),
        el("div", { class: "track" }, el("div", { class: "fill", style: `width:${Math.max(2, (Math.log10(Math.min(v, 1e7) + 1) / Math.log10(max + 1)) * 100)}%` })),
        el("span", {}, v > 1e7 ? ">10M" : Math.round(v).toLocaleString())));
    };
    nSlider.addEventListener("input", updBars); updBars();

    const vis = registry.visual;
    if (def.makeInput && vis) {
      const sizes = def.sizes || [2, 4, 8, 16, 32, 64];
      try {
        const pts = sizes.map((n) => { const fr = vis.generate(clone(def.makeInput(n))); const list = Array.isArray(fr) ? fr : fr.frames; return [n, list[list.length - 1].ops || 0]; });
        const last = pts[pts.length - 1];
        const theory = CURVES[curveKey] || CURVES.n;
        const k = last[1] / Math.max(1e-9, theory.f(last[0]));
        raceCard.insertAdjacentHTML("beforeend", svgChart([
          { points: pts, color: accent, dots: true, label: "measured ops" },
          { points: sizes.map((n) => [n, theory.f(n) * k]), color: cur, dashed: true, label: theory.label + " curve" },
        ], { xLabel: "n (input size)", yLabel: "ops" }));
        raceCard.append(el("div", { class: "vz-idx" }, pts.map(([n, o]) => `n=${n}: ${o} ops`).join(" · ")));
      } catch (e) {
        raceCard.append(el("div", { class: "vz-err" }, "makeInput error: " + e.message));
        registry.errors.push("complexity: " + e.message);
      }
    } else raceCard.append(el("div", { class: "vz-idx" }, "makeInput(n) illa, so measured chart skip."));
  }

  /* ------------------------------------------------------------------ */
  /* Problem cards (question + Tanglish answer + Java solution, no links)  */
  /* ------------------------------------------------------------------ */
  function problemCards(host, list, storeKey, { label = "problems" } = {}) {
    host.innerHTML = "";
    const done = new Set(store.get(storeKey, []));
    const idOf = (p) => `${p.no}-${p.title}`;
    let filter = "All", query = "";
    const filters = el("div", { class: "pb-filters" });
    const prog = el("span", { class: "pb-progress" });
    const search = el("input", { type: "search", class: "pb-search", placeholder: "🔎 Problem thedunga…", "aria-label": "Search " + label });
    const box = el("div", { class: "pb-cards" });
    const levels = ["All", "Must do", "Easy", "Medium", "Hard"];
    const draw = () => {
      const q = query.toLowerCase();
      const rows = list.filter((p) => (filter === "All" || p.difficulty === filter || (filter === "Must do" && p.mustDo))
        && (!q || [p.title, p.source, p.pattern, p.scenario, p.companies].join(" ").toLowerCase().includes(q)));
      box.innerHTML = "";
      if (!rows.length) box.append(el("p", { class: "vz-idx" }, "Match aagura problem illa."));
      rows.forEach((p) => {
        const id = idOf(p);
        const cb = el("input", { type: "checkbox", checked: done.has(id), "aria-label": "Mudinjiduchu", onclick: (e) => e.stopPropagation(),
          onchange: (e) => { e.target.checked ? done.add(id) : done.delete(id); store.set(storeKey, [...done]); card.classList.toggle("done", e.target.checked); upd(); } });
        const code = p.code ? el("pre", { class: "kit-code" }, el("code", {}, String(p.code).replace(/\s+$/, ""))) : null;
        const card = el("details", { class: "pb-card" + (done.has(id) ? " done" : "") },
          el("summary", {},
            cb,
            el("span", { class: "pb-no" }, `#${p.no}`),
            el("span", { class: "pb-title" }, p.title, el("small", {}, [p.source, p.pattern].filter(Boolean).join(" · "))),
            p.mustDo ? el("span", { class: "must" }, "★ MUST DO") : null,
            el("span", { class: "diff " + p.difficulty }, p.difficulty)),
          el("div", { class: "pb-body" },
            p.scenario || p.companies ? el("div", { class: "pb-meta" }, p.scenario ? el("span", {}, "🎯 Scenario: ", p.scenario) : null, p.companies ? el("span", {}, "🏢 ", p.companies) : null) : null,
            el("h4", {}, "❓ Question"), el("div", { html: p.question || "" }),
            p.example ? el("div", { class: "pb-example" }, el("b", {}, "Example"), el("pre", {}, p.example)) : null,
            el("h4", {}, "💡 Eppadi solve pannuradhu"), el("div", { html: p.approach || "" }),
            code ? el("h4", {}, "☕ Java solution") : null, code,
            p.time || p.space ? el("div", { class: "pb-cx" }, "⏱ Time ", el("code", {}, p.time || "?"), "  📦 Space ", el("code", {}, p.space || "?")) : null,
            p.followUp ? el("div", { class: "kit-box tip", html: "<b>🔁 Follow-up:</b> " + p.followUp }) : null));
        box.append(card);
      });
      enhanceCode();
      upd();
    };
    const upd = () => { prog.textContent = `Mudichadhu: ${list.filter((p) => done.has(idOf(p))).length} / ${list.length}`; };
    levels.forEach((f) => filters.append(el("button", { class: "pb-chip" + (f === filter ? " active" : ""), type: "button", onclick: (e) => {
      filter = f; [...filters.querySelectorAll(".pb-chip")].forEach((c) => c.classList.toggle("active", c === e.target)); draw();
    } }, f)));
    filters.append(
      el("button", { class: "pb-chip", type: "button", onclick: () => box.querySelectorAll("details").forEach((d) => (d.open = true)) }, "Ellam open"),
      el("button", { class: "pb-chip", type: "button", onclick: () => box.querySelectorAll("details").forEach((d) => (d.open = false)) }, "Ellam close"),
      search, prog);
    search.addEventListener("input", () => { query = search.value; draw(); });
    host.append(filters, box);
    draw();
  }

  function mountProblems(list) {
    const host = $("#problems .kit-body") || $("#problems");
    if (host) problemCards(host, list, "dsa-done-" + currentSlug());
  }

  /* ------------------------------------------------------------------ */
  /* Interview + GFG                                                      */
  /* ------------------------------------------------------------------ */
  function mountInterview(def) {
    const iq = $("#interview .kit-body") || $("#interview");
    if (iq) {
      iq.innerHTML = "";
      if (def.intro) iq.append(el("div", { html: def.intro }));
      (def.questions || []).forEach((q, i) => iq.append(el("details", { class: "iq" },
        el("summary", {}, el("span", { class: "n" }, `Q${i + 1}.`), el("span", {}, q.q), q.level ? el("span", { class: "diff " + q.level, style: "margin-left:auto" }, q.level) : null),
        el("div", { class: "ans", html: q.a + (q.askedBy ? `<div class="vz-idx">Asked at: ${esc(q.askedBy)}</div>` : "") }))));
    }
    const g = $("#gfg .kit-body") || $("#gfg");
    if (g) problemCards(g, def.gfg || [], "dsa-gfg-" + currentSlug(), { label: "GFG problems" });
  }

  /* ------------------------------------------------------------------ */
  /* Page helpers                                                         */
  /* ------------------------------------------------------------------ */
  function enhanceCode() {
    document.querySelectorAll("pre.kit-code").forEach((pre) => {
      if (pre.querySelector(".kit-copy")) return;
      pre.append(el("button", { class: "kit-copy", type: "button", onclick: async (e) => {
        try { await navigator.clipboard.writeText(pre.querySelector("code")?.innerText ?? pre.innerText); e.target.textContent = "Copied!"; }
        catch { e.target.textContent = "Select & copy"; }
        setTimeout(() => (e.target.textContent = "Copy"), 1500);
      } }, "Copy"));
    });
  }

  function markMissing() {
    for (const id of ["visual", "complexity", "problems", "interview", "gfg"]) {
      const sec = document.getElementById(id);
      const body = sec && ($(".kit-body", sec) || sec);
      if (body && !body.children.length && !registry[id === "gfg" ? "interview" : id]) {
        body.append(el("p", { class: "kit-missing" }, "⚠ Indha part innum generate aagala. /dsaagent run pannunga."));
      }
    }
  }

  function onFrame(fn) { listeners.push(fn); }

  function boot() {
    const t = store.get("dsa-theme", null);
    if (t) document.documentElement.dataset.theme = t;
    renderTopBar();
    try { if (registry.visual) mountVisual(registry.visual); } catch (e) { registry.errors.push("visual: " + e.message); console.error(e); }
    try { if (registry.complexity) mountComplexity(registry.complexity); } catch (e) { registry.errors.push("complexity: " + e.message); console.error(e); }
    // complexity subscribes after the visual mounted, so replay the current frame
    try { if (registry.visual && registry.complexity) $("#visual .vz-tab.active")?.click(); } catch { /* ignore */ }
    try { if (registry.problems) mountProblems(registry.problems); } catch (e) { registry.errors.push("problems: " + e.message); console.error(e); }
    try { if (registry.interview) mountInterview(registry.interview); } catch (e) { registry.errors.push("interview: " + e.message); console.error(e); }
    renderTopics();
    enhanceCode();
    markMissing();
    document.body.dataset.kitReady = "1";
  }

  window.DSAKit = {
    registry, rec, clone, fmt, esc, CURVES, onFrame,
    visual(def) { registry.visual = def; },
    complexity(def) { registry.complexity = def; },
    problems(list) { registry.problems = list; },
    interview(def) { registry.interview = def; },
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 0);
})();
