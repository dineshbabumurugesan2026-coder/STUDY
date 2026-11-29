/* Array Visualizer — renderer & controls */
(function () {
  const $ = (id) => document.getElementById(id);
  const GAP = 6;
  const PTR_COLORS = {
    i: '#d97706', j: '#7c3aed', k: '#7c3aed', l: '#2563eb', r: '#db2777', s: '#7c3aed',
    low: '#16a34a', mid: '#d97706', high: '#ea580c', slow: '#7c3aed', fast: '#db2777',
    buy: '#7c3aed', idx: '#db2777', seat: '#16a34a', pos: '#2563eb',
  };
  const ptrColor = (name) => PTR_COLORS[name] || '#475569';

  const state = { p: null, frames: [], idx: 0, prevIdx: -1, timer: null, ptrPos: {} };

  /* ---------- solved progress (per-viewer convenience) ---------- */
  let solved = new Set();
  try { solved = new Set(JSON.parse(localStorage.getItem('arrayViz.solved') || '[]')); } catch (e) { /* storage blocked */ }
  const saveSolved = () => { try { localStorage.setItem('arrayViz.solved', JSON.stringify([...solved])); } catch (e) { /* ignore */ } };
  const updateSolvedCount = () => { $('solvedCount').textContent = `${solved.size} / ${PROBLEMS.length} solved`; };

  /* ---------- sidebar ---------- */
  function buildSidebar() {
    const nav = $('sidebar');
    nav.innerHTML = '';
    const intro = document.createElement('button');
    intro.dataset.id = 'intro';
    intro.innerHTML = '<span class="num">📘</span> Array Basics (start here)';
    intro.onclick = () => go('intro');
    nav.appendChild(intro);
    let group = null;
    PROBLEMS.forEach((p, k) => {
      if (p.group !== group) {
        group = p.group;
        const g = document.createElement('div');
        g.className = 'group';
        g.textContent = group;
        nav.appendChild(g);
      }
      const b = document.createElement('button');
      b.dataset.id = p.id;
      b.innerHTML = `<span class="num">${k + 1}</span><span>${p.title}</span>${solved.has(p.id) ? '<span class="tick">✓</span>' : ''}`;
      b.onclick = () => go(p.id);
      nav.appendChild(b);
    });
  }
  function markActive(id) {
    document.querySelectorAll('#sidebar button').forEach((b) => b.classList.toggle('active', b.dataset.id === id));
  }

  /* ---------- routing ---------- */
  function go(id) {
    if (location.hash.slice(1) !== id) location.hash = id;
    else route();
    document.body.classList.remove('nav-open');
  }
  function route() {
    stop();
    const id = location.hash.slice(1) || 'intro';
    const p = PROBLEMS.find((x) => x.id === id);
    markActive(p ? p.id : 'intro');
    if (p) showProblem(p); else showIntro();
    window.scrollTo({ top: 0 });
  }

  /* ---------- intro page ---------- */
  function showIntro() {
    $('problemView').hidden = true;
    const v = $('introView');
    v.hidden = false;
    const demo = [12, 45, 7, 23, 56, 9];
    v.innerHTML = `
      <div class="hero">
        <span class="badge basic">Topic 01</span>
        <h2>Arrays — Tanglish-la full explanation 🚀</h2>
        <p class="muted">Product-based company interviews-la most asked topic. Concept → pattern → problem, ellaamey step by step animation-oda.</p>
      </div>

      <div class="card idea">
        <h3>🤔 Array na enna?</h3>
        <p>Array = <b>same type</b> data-vai <b>memory-la pakkathu pakkathula (contiguous)</b> store panra data structure.
        Ovvoru box-kum oru <b>index</b> irukku — adhu <b>0</b>-la irundhu start aagum.</p>
        <div class="box">🧠 Train coaches maadhiri: coach number theriyum na, direct-aa andha coach-ku poidalaam. Ellaa coach-aiyum thaandi poga vendiyadhilla!</div>
        <p>Adhanaala dhaan <code>arr[i]</code> access <b>O(1)</b>: <code>address = base + i × size</code>. Kezha irukkura box-ai tap pannunga 👇</p>
        <div id="memDemo" class="mem-demo"></div>
        <div id="memMsg" class="msg">Oru box-ai tap pannunga — andha element-oda memory address eppadi calculate aagudhu nu paakalaam.</div>
      </div>

      <div class="card">
        <h3>⏱ Operations & complexity</h3>
        <table class="ops">
          <tr><th>Operation</th><th>Time</th><th>Yen?</th></tr>
          <tr><td>Access <code>arr[i]</code></td><td><b>O(1)</b></td><td>Address formula — direct jump</td></tr>
          <tr><td>Search (unsorted)</td><td>O(n)</td><td>Ovvoru element-aiyum paakkanum</td></tr>
          <tr><td>Search (sorted)</td><td>O(log n)</td><td>Binary search</td></tr>
          <tr><td>Insert / delete at end</td><td>O(1)*</td><td>*Dynamic array-la amortized</td></tr>
          <tr><td>Insert / delete in middle</td><td>O(n)</td><td>Shifting venum — <a href="#insert">animation paarunga</a></td></tr>
        </table>
      </div>

      <div class="card">
        <h3>🎨 Colors-oda meaning</h3>
        <div class="legend">
          <span><i style="border-color:var(--cur);background:var(--cur-bg)"></i> Ippo paakkura element</span>
          <span><i style="border-color:var(--ok);background:var(--ok-bg)"></i> Done / answer</span>
          <span><i style="border-color:var(--sel);background:var(--sel-bg)"></i> Window / selected range</span>
          <span><i style="border-color:var(--swap);background:var(--swap-bg)"></i> Swap / write aagudhu</span>
          <span><i style="border-color:var(--bad);background:var(--bad-bg)"></i> Skip / problem point</span>
        </div>
        <p class="hint">Ovvoru problem-lum: Idea padinga → ▶ Play pannunga (or → key) → ovvoru step-la code-la endha line run aagudhu, variables eppadi maarudhu nu paarunga → apram unga own input try pannunga.</p>
      </div>

      <div class="card">
        <h3>🧩 Array patterns — idhu therinjaa 80% problems crack pannalaam</h3>
        <table class="ops">
          <tr><th>Question-la indha clue irundhaa…</th><th>Use pannunga</th></tr>
          <tr><td>Pair with target sum</td><td>HashMap (unsorted) / Two pointers (sorted)</td></tr>
          <tr><td>Max/min sum subarray</td><td>Kadane</td></tr>
          <tr><td>In-place, order maintain</td><td>Read/write two pointers</td></tr>
          <tr><td>0/1/2 or 3 groups</td><td>Dutch National Flag (3 pointers)</td></tr>
          <tr><td>Values range 1..n, O(1) space</td><td>Cyclic sort / index marking / Floyd</td></tr>
          <tr><td>"Without division", left & right info</td><td>Prefix / suffix</td></tr>
          <tr><td>Element &gt; n/2 or n/3 times</td><td>Boyer–Moore voting</td></tr>
          <tr><td>Rotate in place</td><td>Reversal trick</td></tr>
        </table>
      </div>

      <div class="card">
        <h3>📚 Problems (${PROBLEMS.length})</h3>
        <div class="topic-grid">
          ${PROBLEMS.map((p, k) => `<button data-go="${p.id}"><b>${k + 1}. ${p.title}</b><small>${p.diff} · ${p.pattern}${solved.has(p.id) ? ' · ✓ solved' : ''}</small></button>`).join('')}
        </div>
      </div>

      <div class="card">
        <h3>🎯 Interview tips for arrays</h3>
        <ul>
          <li>Mudhalla <b>clarify</b>: sorted-aa? negatives irukka? duplicates? empty array? in-place-aa?</li>
          <li>Brute force solli complexity sollunga → apram optimise. Silent-aa code panna koodadhu!</li>
          <li>Edge cases test: <code>[]</code>, <code>[x]</code>, all same, all negative, already sorted.</li>
          <li>Overflow: sum/product periya aagum na <code>long</code> use pannunga.</li>
        </ul>
      </div>`;
    const md = $('memDemo');
    md.innerHTML = `<div class="cells">${demo.map((x, i) => `<div class="cell-wrap"><div class="cell" data-i="${i}">${x}</div><div class="idx">[${i}]</div><div class="addr">${1000 + i * 4}</div></div>`).join('')}</div>`;
    md.style.setProperty('--bw', '50px');
    md.querySelectorAll('.cell').forEach((c) => {
      c.onclick = () => {
        md.querySelectorAll('.cell').forEach((x) => x.classList.remove('cur'));
        c.classList.add('cur', 'pop');
        setTimeout(() => c.classList.remove('pop'), 500);
        const i = +c.dataset.i;
        $('memMsg').innerHTML = `<code>arr[${i}]</code> address = base 1000 + ${i} × 4 bytes = <b>${1000 + i * 4}</b> → value <b>${demo[i]}</b>. Loop illa, direct calculation → <b>O(1)</b> ⚡`;
      };
    });
    v.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => go(b.dataset.go); });
  }

  /* ---------- problem page ---------- */
  function showProblem(p) {
    state.p = p;
    $('introView').hidden = true;
    $('problemView').hidden = false;
    const k = PROBLEMS.indexOf(p);
    $('pTitle').textContent = `${k + 1}. ${p.title}`;
    const d = $('pDiff');
    d.textContent = p.diff;
    d.className = 'badge ' + p.diff.toLowerCase();
    $('pPattern').textContent = p.pattern;
    const link = $('pLink');
    if (p.lc) { link.hidden = false; link.href = `https://leetcode.com/problems/${p.lc}/`; } else link.hidden = true;
    $('pSolved').checked = solved.has(p.id);
    $('pIdea').innerHTML = p.idea;
    $('pComplexity').innerHTML = `<div class="cx"><span>Time: ${p.complexity.time}</span><span>Space: ${p.complexity.space}</span></div><ul>${p.complexity.notes.map((n) => `<li>${n}</li>`).join('')}</ul>`;
    renderCode(p.code);
    buildInputs(p);
    $('prevProblem').disabled = k === 0;
    $('prevProblem').style.visibility = k === 0 ? 'hidden' : 'visible';
    $('nextProblem').style.visibility = k === PROBLEMS.length - 1 ? 'hidden' : 'visible';
    runWith(defaults(p));
  }

  function defaults(p) {
    const o = {};
    p.inputs.forEach((f) => { o[f.key] = parseField(f, f.def).value; });
    return o;
  }

  function buildInputs(p) {
    const form = $('inputForm');
    form.innerHTML = p.inputs.map((f) => `<label class="${f.type === 'number' ? 'small' : ''}">${f.label}<input name="${f.key}" value="${f.def}" inputmode="${f.type === 'number' ? 'numeric' : 'text'}" autocomplete="off" spellcheck="false"></label>`).join('')
      + '<button type="submit" class="btn">▶ Run</button><button type="button" id="resetInput" class="btn ghost">Default</button>';
    $('inputError').hidden = true;
    form.onsubmit = (e) => {
      e.preventDefault();
      const vals = {};
      for (const f of p.inputs) {
        const r = parseField(f, form.elements[f.key].value);
        if (r.error) return showError(`${f.label}: ${r.error}`);
        vals[f.key] = r.value;
      }
      const err = p.validate && p.validate(vals);
      if (err) return showError(err);
      $('inputError').hidden = true;
      runWith(vals);
    };
    $('resetInput').onclick = () => { buildInputs(p); runWith(defaults(p)); };
  }
  function showError(msg) { const e = $('inputError'); e.textContent = '⚠️ ' + msg; e.hidden = false; }

  function parseField(f, raw) {
    const nums = (s) => s.split(/[\s,]+/).filter(Boolean).map(Number);
    if (f.type === 'number') {
      const v = Number(String(raw).trim());
      if (!Number.isInteger(v)) return { error: 'integer kudunga' };
      return { value: v };
    }
    if (f.type === 'array') {
      const a = nums(raw);
      if (!a.length || a.some((x) => !Number.isInteger(x))) return { error: 'comma separated integers kudunga (eg: 1, 2, 3)' };
      if (a.length > 12) return { error: 'max 12 elements (screen-la clear-aa theriya)' };
      if (a.some((x) => Math.abs(x) > 999)) return { error: 'values −999 to 999 kulla irukkanum' };
      return { value: a };
    }
    const rows = raw.split(';').map((r) => nums(r)).filter((r) => r.length);
    if (!rows.length || rows.some((r) => r.length !== rows[0].length)) return { error: 'ellaa rows-um same length venum (eg: 1,2; 3,4)' };
    if (rows.length > 6 || rows[0].length > 6) return { error: 'max 6 × 6' };
    if (rows.flat().some((x) => !Number.isInteger(x))) return { error: 'integers mattum' };
    return { value: rows };
  }

  function runWith(vals) {
    stop();
    try {
      state.frames = state.p.gen(JSON.parse(JSON.stringify(vals)));
    } catch (e) {
      console.error(e);
      return showError('Indha input-ku simulation fail aachu. Vera input try pannunga.');
    }
    state.idx = 0;
    state.prevIdx = -1;
    state.ptrPos = {};
    $('scrub').max = state.frames.length - 1;
    show(0);
  }

  /* ---------- code panel ---------- */
  function renderCode(code) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const kw = /\b(int|void|for|while|if|else|return|new|do|boolean|List|Map|ArrayList|HashMap|Integer|Math)\b/g;
    $('code').innerHTML = code.split('\n').map((line, k) => {
      const c = line.indexOf('//');
      let body = esc(c >= 0 ? line.slice(0, c) : line);
      const cm = c >= 0 ? `<span class="cm">${esc(line.slice(c))}</span>` : '';
      body = body.replace(/\b(\d+)\b/g, '<span class="nb">$1</span>').replace(kw, '<span class="kw">$1</span>');
      return `<span class="ln" data-n="${k + 1}">${body}${cm}</span>`;
    }).join('');
  }
  function highlightLine(n) {
    const pre = $('code');
    pre.querySelectorAll('.ln').forEach((l) => l.classList.toggle('hl', +l.dataset.n === n));
    const el = pre.querySelector('.ln.hl');
    if (el) {
      const top = el.offsetTop - pre.clientHeight / 2 + el.clientHeight / 2;
      pre.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  /* ---------- stage rendering ---------- */
  function show(i) {
    state.prevIdx = state.idx;
    state.idx = Math.max(0, Math.min(i, state.frames.length - 1));
    const f = state.frames[state.idx];
    const prev = state.frames[state.idx - 1];
    const forward = state.idx === state.prevIdx + 1;
    renderStage(f, forward ? prev : null, forward);
    $('msg').innerHTML = f.msg;
    $('msg').classList.toggle('done', !!f.done);
    $('stepCounter').textContent = `Step ${state.idx + 1} / ${state.frames.length}`;
    $('scrub').value = state.idx;
    renderVars(f.vars || {}, forward && prev ? prev.vars || {} : null);
    highlightLine(f.line);
    if (f.done && state.timer) stop();
  }

  function renderStage(f, prev, animate) {
    const stage = $('stage');
    const avail = Math.max(240, stage.clientWidth - 4);
    stage.innerHTML = '';

    if (f.matrix) {
      const m = f.matrix.data;
      const C = m[0].length;
      const mw = Math.max(32, Math.min(54, Math.floor((avail - (C - 1) * GAP) / C)));
      const grid = document.createElement('div');
      grid.className = 'matrix';
      grid.style.gridTemplateColumns = `repeat(${C}, ${mw}px)`;
      grid.style.setProperty('--mw', mw + 'px');
      const pm = prev && prev.matrix ? prev.matrix.data : null;
      m.forEach((row, r) => row.forEach((v, c) => {
        const cell = document.createElement('div');
        cell.className = 'cell ' + (f.matrix.hl[`${r},${c}`] || '');
        if (animate && pm && pm[r][c] !== v) cell.classList.add('pop');
        cell.textContent = v;
        cell.title = `[${r}][${c}]`;
        grid.appendChild(cell);
      }));
      stage.appendChild(grid);
    }

    (f.rows || []).forEach((row, ri) => {
      const n = Math.max(row.data.length, 1);
      const tight = (avail - (n - 1) * GAP) / n < 32;
      const gap = tight ? 3 : GAP;
      const bw = Math.max(22, Math.min(54, Math.floor((avail - (n - 1) * gap) / n)));
      const wrap = document.createElement('div');
      wrap.className = 'row';
      wrap.style.setProperty('--bw', bw + 'px');
      wrap.style.setProperty('--gap', gap + 'px');
      wrap.innerHTML = `<div class="row-label">${row.label}</div>`;
      const cells = document.createElement('div');
      cells.className = 'cells' + (row.view === 'bars' ? ' bars' : '');
      const prow = prev && prev.rows ? prev.rows[ri] : null;
      const maxV = Math.max(1, ...row.data.map((x, k) => (x || 0) + (row.water ? row.water[k] : 0)));
      row.data.forEach((v, k) => {
        const cw = document.createElement('div');
        cw.className = 'cell-wrap';
        const cls = row.hl[k] || '';
        if (row.view === 'bars') {
          const water = row.water ? row.water[k] : 0;
          cw.innerHTML = `<div class="bar-stack"><div class="water" style="height:${(water / maxV) * 140}px"></div><div class="bar ${cls}" style="height:${Math.max(2, (v / maxV) * 140)}px"></div></div><div class="bar-val">${v}</div><div class="idx">${k}</div>`;
        } else {
          const empty = v === null || v === undefined;
          cw.innerHTML = `<div class="cell ${cls}${empty ? ' empty' : ''}">${empty ? '' : v}</div><div class="idx">${k}</div>${row.addr ? `<div class="addr">${1000 + k * 4}</div>` : ''}`;
          if (animate && prow && prow.label === row.label && prow.data[k] !== v) cw.firstChild.classList.add('pop');
        }
        cells.appendChild(cw);
      });
      wrap.appendChild(cells);

      // pointers
      const ptrs = Object.entries(row.ptr || {}).filter(([, ix]) => Number.isInteger(ix) && ix >= 0 && ix < row.data.length);
      if (ptrs.length) {
        const layer = document.createElement('div');
        layer.className = 'ptr-layer';
        const levels = {};
        let maxLevel = 0;
        ptrs.forEach(([name, ix]) => {
          const lvl = levels[ix] || 0;
          levels[ix] = lvl + 1;
          maxLevel = Math.max(maxLevel, lvl);
          const el = document.createElement('div');
          el.className = 'ptr';
          const left = ix * (bw + gap) + bw / 2;
          const key = `${ri}:${row.label}:${name}`;
          const from = state.ptrPos[key];
          el.style.top = lvl * 22 + 'px';
          el.style.left = (animate && from !== undefined ? from : left) + 'px';
          el.innerHTML = `<span class="arrow" style="color:${ptrColor(name)}">▲</span><span class="name" style="background:${ptrColor(name)}">${name}</span>`;
          layer.appendChild(el);
          state.ptrPos[key] = left;
          if (animate && from !== undefined && from !== left) {
            requestAnimationFrame(() => requestAnimationFrame(() => { el.style.left = left + 'px'; }));
          }
        });
        if (maxLevel === 1) layer.classList.add('h2');
        if (maxLevel >= 2) layer.classList.add('h3');
        wrap.appendChild(layer);
      }
      stage.appendChild(wrap);

      // value-moving animation (FLIP)
      if (animate && f.moves) {
        f.moves.filter((mv) => mv.row === ri).forEach((mv) => {
          const target = cells.children[mv.to] && cells.children[mv.to].firstChild;
          if (!target) return;
          target.style.transition = 'none';
          target.style.transform = `translateX(${(mv.from - mv.to) * (bw + gap)}px)`;
          target.style.zIndex = 2;
          requestAnimationFrame(() => requestAnimationFrame(() => {
            target.style.transition = 'transform .45s cubic-bezier(.3,.7,.4,1), background .35s, border-color .35s';
            target.style.transform = '';
          }));
        });
      }
    });
  }

  function renderVars(vars, prevVars) {
    const box = $('vars');
    const entries = Object.entries(vars);
    if (!entries.length) { box.innerHTML = '<span class="muted">—</span>'; return; }
    box.innerHTML = entries.map(([k, v]) => {
      const changed = prevVars && String(prevVars[k]) !== String(v);
      return `<span class="var${changed ? ' changed' : ''}"><b>${k}</b> = ${v}</span>`;
    }).join('');
  }

  /* ---------- playback ---------- */
  function play() {
    if (state.idx >= state.frames.length - 1) show(0);
    $('playBtn').textContent = '⏸ Pause';
    const tick = () => {
      if (state.idx >= state.frames.length - 1) return stop();
      show(state.idx + 1);
      state.timer = setTimeout(tick, 1500 / Number($('speed').value));
    };
    state.timer = setTimeout(tick, 350);
  }
  function stop() {
    clearTimeout(state.timer);
    state.timer = null;
    $('playBtn').textContent = '▶ Play';
  }
  const toggle = () => (state.timer ? stop() : play());

  $('playBtn').onclick = toggle;
  $('nextBtn').onclick = () => { stop(); show(state.idx + 1); };
  $('prevBtn').onclick = () => { stop(); show(state.idx - 1); };
  $('firstBtn').onclick = () => { stop(); show(0); };
  $('lastBtn').onclick = () => { stop(); show(state.frames.length - 1); };
  $('scrub').oninput = (e) => { stop(); show(+e.target.value); };

  document.addEventListener('keydown', (e) => {
    if ($('problemView').hidden || /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== 'range') return;
    if (e.key === 'ArrowRight') { stop(); show(state.idx + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { stop(); show(state.idx - 1); e.preventDefault(); }
    else if (e.key === ' ') { toggle(); e.preventDefault(); }
    else if (e.key === 'Home') { stop(); show(0); }
    else if (e.key === 'End') { stop(); show(state.frames.length - 1); }
  });

  $('pSolved').onchange = (e) => {
    if (e.target.checked) solved.add(state.p.id); else solved.delete(state.p.id);
    saveSolved();
    updateSolvedCount();
    buildSidebar();
    markActive(state.p.id);
  };
  $('prevProblem').onclick = () => { const k = PROBLEMS.indexOf(state.p); if (k > 0) go(PROBLEMS[k - 1].id); };
  $('nextProblem').onclick = () => { const k = PROBLEMS.indexOf(state.p); if (k < PROBLEMS.length - 1) go(PROBLEMS[k + 1].id); };
  $('menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  $('scrim').onclick = () => document.body.classList.remove('nav-open');

  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      if (!$('problemView').hidden && state.frames.length) {
        state.ptrPos = {};
        renderStage(state.frames[state.idx], null, false);
      }
    }, 150);
  });
  window.addEventListener('hashchange', route);

  buildSidebar();
  updateSolvedCount();
  route();
})();
