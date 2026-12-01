/* Strings visual: Longest Palindromic Substring (expand around center). */
DSAKit.visual({
  title: "Longest Palindromic Substring: expand around center",
  code: `String longestPalindrome(String s) {
    int n = s.length();
    if (n < 2) return s;               // empty / single char: adhuve answer
    int start = 0, maxLen = 1;
    for (int i = 0; i < n; i++) {
        int len1 = expand(s, i, i);     // odd: center oru char
        int len2 = expand(s, i, i + 1); // even: center rendu char
        int len = Math.max(len1, len2);
        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;  // center-la irundhu left edge
        }
    }
    return s.substring(start, start + maxLen);
}

int expand(String s, int l, int r) {
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
        l--;                            // match aachu, rendu pakkamum virichu
        r++;
    }
    return r - l - 1;                   // l, r ippo oru step thaandi irukku
}`,
  scenarios: [
    {
      name: "Odd palindrome naduvula",
      tag: "average case: odd length",
      story: "<p><code>\"babad\"</code>-la ovvoru index-um center-a vechu rendu pakkamum virikrom. Index 1 (<code>'a'</code>) center-la <b>\"bab\"</b> kidaikum. Apram <code>\"aba\"</code> kooda length 3 dhaan, aana <code>len &gt; maxLen</code> strict-a irukkradhala first answer-e nikkum.</p>",
      input: { s: "babad" },
    },
    {
      name: "Even palindrome (center rendu char)",
      tag: "edge case: even length",
      story: "<p><code>\"cbbd\"</code>-la odd center mattum paatha answer <code>\"b\"</code> nu thappa varum. <code>expand(s, i, i + 1)</code> dhaan <b>\"bb\"</b>-a pidikkum. Idhu dhaan interview-la most common miss, kavanama paarunga.</p>",
      input: { s: "cbbd" },
    },
    {
      name: "Ellaame same character",
      tag: "worst case: all same",
      story: "<p><code>\"aaaa\"</code>: ovvoru center-um mudinja varaikkum virinjikitte pogum, edge-la dhaan nikkum. Adhanala ops count n² maadhiri valarudhu. Idhu dhaan O(n²) worst case. Answer full string <b>\"aaaa\"</b>.</p>",
      input: { s: "aaaa" },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const s = String(input && input.s != null ? input.s : "");
    const chars = s.split("");
    const n = chars.length;
    let ops = 0, start = 0, maxLen = 1, iter = 0;
    const BASE = 6; // n, start, maxLen, i, len1/len2/len
    const q = (c) => `'${DSAKit.esc ? DSAKit.esc(c) : c}'`;
    const sub = (a, b) => s.substring(a, b).replace(/&/g, "&amp;").replace(/</g, "&lt;");

    const view = (o = {}) => {
      const hl = {}, ptr = {};
      if (o.best) for (let k = start; k < start + maxLen; k++) hl[k] = "ok";
      if (o.lo != null) for (let k = o.lo; k <= o.hi; k++) if (k >= 0 && k < n) hl[k] = "win";
      if (o.cmp) for (const k of o.cmp) if (k >= 0 && k < n) hl[k] = o.cmpCls || "cur";
      if (o.i != null && o.i < n) ptr.i = o.i;
      if (o.l != null && o.l >= 0 && o.l < n) ptr.l = o.l;
      if (o.r != null && o.r >= 0 && o.r < n) ptr.r = o.r;
      const views = [{ type: "array", label: `s = "${s}"`, data: chars, ptr, hl }];
      const bestTxt = n ? `"${sub(start, start + maxLen)}"` : '""';
      views.push({ type: "text", html: `Best so far: <code>start = ${start}</code>, <code>maxLen = ${maxLen}</code> → <b>${bestTxt}</b>` });
      return views;
    };
    const forLoop = (res) => ({ label: "for i", iter, cond: `i < n (${iter - 1 < 0 ? 0 : iter - 1} < ${n})`, result: res });

    ops += 1;
    S(2, `Start: <code>n = s.length() = ${n}</code>. Idea: palindrome-oda center-la irundhu rendu pakkamum virichaa, mirror maadhiri same char-a irukkanum.`, { views: view(), vars: { n }, ops, space: 1 });
    ops += 1;
    if (n < 2) {
      S(3, `<code>n = ${n} &lt; 2</code> → string-e palindrome dhaan. Direct-a <b>"${sub(0, n)}"</b> return. Empty input-ku crash aagama handle pannrom.`, { views: view({ best: true }), vars: { n, result: s }, ops, space: 1, cx: "Edge case: O(1)" });
      return S.frames;
    }
    S(3, `<code>n = ${n} &lt; 2</code>? Illa → false. Normal flow-ku poravom.`, { views: view(), vars: { n }, ops, space: 1 });
    ops += 2;
    S(4, `<code>start = 0</code>, <code>maxLen = 1</code>. Single char eppovum palindrome, adhanala minimum answer length 1.`, { views: view({ best: true }), vars: { n, start, maxLen }, ops, space: 3 });

    const expand = (i, l0, r0, line, kind) => {
      let l = l0, r = r0, it = 0;
      const lbl = `while (${kind})`;
      while (true) {
        it++; ops += 1;
        const inL = l >= 0, inR = r < n;
        const eq = inL && inR && chars[l] === chars[r];
        if (inL && inR) ops += 1;
        let why;
        if (!inL) why = `<code>l = ${l}</code> &lt; 0, left edge thaandiyaachu`;
        else if (!inR) why = `<code>r = ${r}</code> == n, right edge thaandiyaachu`;
        else if (eq) why = `<code>s[${l}] = ${q(chars[l])}</code> == <code>s[${r}] = ${q(chars[r])}</code>, match!`;
        else why = `<code>s[${l}] = ${q(chars[l])}</code> != <code>s[${r}] = ${q(chars[r])}</code>, mirror udainjiduchu`;
        S(18, `${kind} expand (center i = ${i}): check l = ${l}, r = ${r}. ${why} → <b>${eq}</b>.${eq ? " Innum virikkalaam." : " Stop pannrom."}`,
          { views: view({ i, l, r, lo: l + 1, hi: r - 1, cmp: [l, r], cmpCls: eq ? "ok" : "bad" }), vars: { i, l, r, start, maxLen },
            loop: [forLoop(true), { label: lbl, iter: it, cond: "l >= 0 && r < n && s[l] == s[r]", result: eq }], ops, space: BASE + 2 });
        if (!eq) break;
        const ol = l, or = r; l--; r++; ops += 2;
        S(19, `Match aanadhala window virikrom: <code>l: ${ol} → ${l}</code>, <code>r: ${or} → ${r}</code>. Ippo palindrome <code>"${sub(ol, or + 1)}"</code> (length ${or - ol + 1}).`,
          { views: view({ i, l, r, lo: ol, hi: or }), vars: { i, l, r, start, maxLen }, loop: [forLoop(true), { label: lbl, iter: it, cond: "l >= 0 && r < n && s[l] == s[r]", result: true }], ops, space: BASE + 2 });
      }
      ops += 1;
      return { len: r - l - 1, l, r };
    };

    for (let i = 0; ; i++) {
      iter++; ops += 1;
      const c = i < n;
      S(5, `Loop check: <code>i = ${i} &lt; ${n}</code> → <b>${c}</b>. ${c ? `Index ${i} (${q(chars[i])})-a center-a vechu try pannrom.` : "Ella center-um paathaachu, loop mudinjiduchu."}`,
        { views: view({ i, best: !c }), vars: { i, start, maxLen }, loop: { label: "for i", iter, cond: `i < n (${i} < ${n})`, result: c }, ops, space: BASE });
      if (!c) break;
      const a = expand(i, i, i, 6, "odd");
      const len1 = a.len; ops += 1;
      S(6, `Odd expand return: <code>r - l - 1 = ${a.r} - (${a.l}) - 1 = ${len1}</code>. So <code>len1 = ${len1}</code>.`,
        { views: view({ i, lo: a.l + 1, hi: a.r - 1 }), vars: { i, len1, start, maxLen }, loop: forLoop(true), ops, space: BASE });
      const b = expand(i, i, i + 1, 7, "even");
      const len2 = b.len; ops += 1;
      S(7, `Even expand return: <code>r - l - 1 = ${b.r} - (${b.l}) - 1 = ${len2}</code>. So <code>len2 = ${len2}</code>.${len2 === 0 ? " (s[i] != s[i+1], even palindrome illa.)" : ""}`,
        { views: view({ i, lo: b.l + 1, hi: b.r - 1 }), vars: { i, len1, len2, start, maxLen }, loop: forLoop(true), ops, space: BASE });
      const len = Math.max(len1, len2); ops += 2;
      const better = len > maxLen;
      S(9, `<code>len = max(${len1}, ${len2}) = ${len}</code>. <code>${len} &gt; maxLen (${maxLen})</code>? → <b>${better}</b>. ${better ? "Pudhu best kidaichiduchu!" : "Best maaralai, adutha center-ku polaam."}`,
        { views: view({ i, best: true }), vars: { i, len1, len2, len, start, maxLen }, loop: forLoop(true), ops, space: BASE });
      if (better) {
        const om = maxLen, os = start;
        maxLen = len; start = i - Math.floor((len - 1) / 2); ops += 2;
        S(11, `Update: <code>maxLen: ${om} → ${maxLen}</code>, <code>start = i - (len - 1) / 2 = ${i} - ${Math.floor((len - 1) / 2)}</code>: <code>${os} → ${start}</code>. Best ippo <b>"${sub(start, start + maxLen)}"</b>.`,
          { views: view({ i, best: true }), vars: { i, len, start, maxLen }, loop: forLoop(true), ops, space: BASE });
      }
    }
    ops += 1;
    const ans = s.substring(start, start + maxLen);
    S(14, `Answer: <code>s.substring(${start}, ${start + maxLen})</code> = <b>"${sub(start, start + maxLen)}"</b>. ${2 * n - 1} centers paathom, extra array edhuvum illa.`,
      { views: view({ best: true }), vars: { start, maxLen, result: ans }, ops, space: BASE,
        cx: `n = ${n}, ops = ${ops}. Worst case (all same) O(n²) time, O(1) extra space.` });
    return S.frames;
  },
});
