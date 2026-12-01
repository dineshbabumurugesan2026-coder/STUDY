/* Dynamic Programming visual: Longest Common Subsequence (bottom-up table + backtrack). */
DSAKit.visual({
  title: "Longest Common Subsequence: DP table fill + backtrack",
  code: `String lcs(String text1, String text2) {
    int m = text1.length(), n = text2.length();
    int[][] dp = new int[m + 1][n + 1]; // row 0, col 0 = empty string = 0
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1))
                dp[i][j] = dp[i - 1][j - 1] + 1;   // match: diagonal + 1
            else
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); // skip one
        }
    }
    // backtrack: dp[m][n]-la irundhu actual subsequence build pannrom
    StringBuilder sb = new StringBuilder();
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
            sb.append(text1.charAt(i - 1)); i--; j--;
        } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
        else j--;
    }
    return sb.reverse().toString(); // length = dp[m][n]
}`,
  scenarios: [
    {
      name: "Normal strings: ABCD vs BAD",
      tag: "average case",
      story: "<p><code>text1 = \"ABCD\"</code>, <code>text2 = \"BAD\"</code>. Ovvoru cell <code>dp[i][j]</code> = text1-oda first i chars, text2-oda first j chars-ku LCS length. Match aana <b>diagonal + 1</b>, illana <b>mel / idadhu max</b>. Last-la backtrack panni actual LCS <code>\"BD\"</code> eduppom (length 2).</p>",
      input: { text1: "ABCD", text2: "BAD" },
    },
    {
      name: "Common character onnum illa",
      tag: "worst case: answer 0",
      story: "<p><code>\"ABC\"</code> vs <code>\"XYZ\"</code>: oru match kooda illa. Table full-a fill aagum (m × n cells, work kammi aagala), aana ellaa cell-um <b>0</b> dhaan. Backtrack-la diagonal move onnum varaadhu, answer empty string.</p>",
      input: { text1: "ABC", text2: "XYZ" },
    },
    {
      name: "Identical strings",
      tag: "edge case: same string",
      story: "<p><code>\"ABC\"</code> vs <code>\"ABC\"</code>: diagonal-la ellaam match. <code>dp[i][i] = i</code> aagum, answer full string dhaan. Backtrack straight diagonal-a mel-idadhu corner-ku pogum.</p>",
      input: { text1: "ABC", text2: "ABC" },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const text1 = String((input && input.text1) ?? "");
    const text2 = String((input && input.text2) ?? "");
    const m = text1.length, n = text2.length;
    const detail = m * n <= 100; // periya input-na per-row frames mattum (ops count same dhaan)
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    const rowLabels = ['""'].concat(text1.split("").map((c, k) => `${k + 1}:${c}`));
    const colLabels = ['""'].concat(text2.split("").map((c, k) => `${k + 1}:${c}`));
    let ops = 0, sb = "";
    const space = () => (m + 1) * (n + 1) + 4 + sb.length;
    const views = (hl = {}, p1, p2, extra) => {
      const v = [];
      const a1 = { type: "array", label: "text1", data: text1.split(""), ptr: {}, hl: {} };
      const a2 = { type: "array", label: "text2", data: text2.split(""), ptr: {}, hl: {} };
      if (p1 != null && p1 >= 0 && p1 < m) { a1.ptr["i-1"] = p1; a1.hl[p1] = "cur"; }
      if (p2 != null && p2 >= 0 && p2 < n) { a2.ptr["j-1"] = p2; a2.hl[p2] = "cur"; }
      v.push(a1, a2);
      v.push({ type: "grid", label: "dp[i][j] (rows = text1 prefix, cols = text2 prefix)", data: dp.map((r) => r.slice()), hl, rowLabels, colLabels });
      if (extra) v.push({ type: "text", html: extra });
      return v;
    };

    ops += 3; // m, n, dp allocate
    S(3, `Start: <code>m = ${m}</code>, <code>n = ${n}</code>. <code>dp</code> table size ${m + 1} × ${n + 1}, ellaam 0. Row 0 / col 0 = empty string, adhanala LCS 0 dhaan (base case). Tiffin box maadhiri: chinna sub-problem answer-a box-la vechu, perusa build pannrom.`,
      { views: views(), vars: { m, n }, ops, space: space(), cx: `Table-la ${(m + 1) * (n + 1)} cells: idhu dhaan O(m·n) space.` });

    let iterI = 0;
    for (let i = 1; ; i++) {
      iterI++; ops++;
      const ci = i <= m;
      const outer = { label: "for i", iter: iterI, cond: `i <= m (${i} <= ${m})`, result: ci };
      if (detail || !ci) S(4, `Outer loop check: <code>${i} &lt;= ${m}</code> → <b>${ci}</b>. ${ci ? `Row ${i} (text1 char <code>${text1[i - 1]}</code>) fill panna porom.` : "Ellaa rows-um fill aayiduchu, table ready!"}`,
        { views: views({}, ci ? i - 1 : null), vars: { i }, loop: outer, ops, space: space() });
      if (!ci) break;
      let iterJ = 0;
      for (let j = 1; ; j++) {
        iterJ++; ops++;
        const cj = j <= n;
        const loops = [outer, { label: "for j", iter: iterJ, cond: `j <= n (${j} <= ${n})`, result: cj }];
        if (detail) S(5, `Inner loop check: <code>${j} &lt;= ${n}</code> → <b>${cj}</b>. ${cj ? `Cell <code>dp[${i}][${j}]</code> fill pannanum.` : `Row ${i} mudinjiduchu, adutha row-ku poga.`}`,
          { views: views(cj ? { [`${i},${j}`]: "cur" } : {}, i - 1, cj ? j - 1 : null), vars: { i, j }, loop: loops, ops, space: space() });
        if (!cj) break;
        const a = text1[i - 1], b = text2[j - 1];
        ops++;
        const match = a === b;
        if (detail) S(6, `Compare: <code>text1[${i - 1}] = '${a}'</code> vs <code>text2[${j - 1}] = '${b}'</code> → <b>${match ? "match!" : "match illa"}</b>. ${match ? "Rendu string-layum indha char-a edukkalaam, so diagonal-la irundhu +1." : "Ethaavadhu onna skip pannanum: mel cell (text1 char skip) or idadhu cell (text2 char skip), edhu perusu-nu paakkanum."}`,
          { views: views(match ? { [`${i},${j}`]: "cur", [`${i - 1},${j - 1}`]: "sel" } : { [`${i},${j}`]: "cur", [`${i - 1},${j}`]: "sel", [`${i},${j - 1}`]: "sel" }, i - 1, j - 1),
            vars: { i, j, "text1[i-1]": a, "text2[j-1]": b }, loop: loops, ops, space: space() });
        const old = dp[i][j];
        if (match) {
          dp[i][j] = dp[i - 1][j - 1] + 1; ops += 2;
          if (detail) S(7, `<code>dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = ${dp[i - 1][j - 1]} + 1</code>. <code>dp[${i}][${j}]</code>: ${old} → <b>${dp[i][j]}</b>. '${a}' common char, LCS oru length grow aachu.`,
            { views: views({ [`${i},${j}`]: "ok", [`${i - 1},${j - 1}`]: "sel" }, i - 1, j - 1), vars: { i, j, [`dp[${i}][${j}]`]: dp[i][j] }, loop: loops, ops, space: space() });
        } else {
          const up = dp[i - 1][j], left = dp[i][j - 1];
          dp[i][j] = Math.max(up, left); ops += 3;
          if (detail) S(9, `<code>dp[${i}][${j}] = max(mel dp[${i - 1}][${j}] = ${up}, idadhu dp[${i}][${j - 1}] = ${left})</code>. <code>dp[${i}][${j}]</code>: ${old} → <b>${dp[i][j]}</b>. Match illadhadhaala best answer-a carry forward pannrom.`,
            { views: views({ [`${i},${j}`]: "win", [`${i - 1},${j}`]: up >= left ? "sel" : "dim", [`${i},${j - 1}`]: left > up ? "sel" : "dim" }, i - 1, j - 1), vars: { i, j, [`dp[${i}][${j}]`]: dp[i][j] }, loop: loops, ops, space: space() });
        }
      }
      if (!detail) S(9, `Row ${i} (text1 char <code>${text1[i - 1]}</code>) full-a fill aachu. Periya input adhanala row-wise mattum kaattrom.`,
        { views: views({}, i - 1), vars: { i }, loop: outer, ops, space: space() });
    }

    // backtrack
    let i = m, j = n; ops += 3;
    const path = {};
    const bt = (extra = {}) => Object.assign({}, path, extra);
    S(14, `Table ready: <code>dp[${m}][${n}] = ${dp[m][n]}</code> dhaan LCS length. Ippo actual subsequence venum-na bottom-right corner-la irundhu backtrack pannrom. <code>i = ${m}</code>, <code>j = ${n}</code>, <code>sb = ""</code>.`,
      { views: views(bt({ [`${i},${j}`]: "cur" }), i - 1, j - 1), vars: { i, j, sb: '""' }, ops, space: space() });
    let it = 0;
    while (true) {
      it++; ops++;
      const c = i > 0 && j > 0;
      const loop = { label: "while backtrack", iter: it, cond: `i > 0 && j > 0 (${i} > 0 && ${j} > 0)`, result: c };
      if (detail || !c) S(15, `Backtrack check: <code>${i} &gt; 0 && ${j} &gt; 0</code> → <b>${c}</b>. ${c ? "Innum table-oda edge-ku varala, continue." : "Edge-ku vandhachu (empty prefix), stop."}`,
        { views: views(bt(c ? { [`${i},${j}`]: "cur" } : {}), c ? i - 1 : null, c ? j - 1 : null), vars: { i, j, sb: `"${sb}"` }, loop, ops, space: space() });
      if (!c) break;
      ops++;
      if (text1[i - 1] === text2[j - 1]) {
        const ch = text1[i - 1];
        path[`${i},${j}`] = "ok";
        const oi = i, oj = j, osb = sb;
        sb += ch; i--; j--; ops += 3;
        if (detail) S(17, `'${ch}' == '${ch}' match, so idhu LCS-la irukku. <code>sb</code>: "${osb}" → <b>"${sb}"</b>. Diagonal move: <code>i</code>: ${oi} → ${i}, <code>j</code>: ${oj} → ${j}.`,
          { views: views(bt(i > 0 && j > 0 ? { [`${i},${j}`]: "cur" } : {}), i - 1, j - 1), vars: { i, j, sb: `"${sb}"` }, loop, ops, space: space() });
      } else {
        ops++;
        path[`${i},${j}`] = "sel";
        const up = dp[i - 1][j], left = dp[i][j - 1];
        if (up >= left) {
          const oi = i; i--; ops++;
          if (detail) S(18, `'${text1[oi - 1]}' vs '${text2[j - 1]}' match illa. Mel <code>dp[${oi - 1}][${j}] = ${up}</code> &gt;= idadhu <code>dp[${oi}][${j - 1}] = ${left}</code>, so answer mel-la irundhu vandhadhu. <code>i</code>: ${oi} → <b>${i}</b>.`,
            { views: views(bt(i > 0 && j > 0 ? { [`${i},${j}`]: "cur" } : {}), i - 1, j - 1), vars: { i, j, sb: `"${sb}"` }, loop, ops, space: space() });
        } else {
          const oj = j; j--; ops++;
          if (detail) S(19, `'${text1[i - 1]}' vs '${text2[oj - 1]}' match illa. Idadhu <code>dp[${i}][${oj - 1}] = ${left}</code> &gt; mel <code>dp[${i - 1}][${oj}] = ${up}</code>, so idadhu pakkam move. <code>j</code>: ${oj} → <b>${j}</b>.`,
            { views: views(bt(i > 0 && j > 0 ? { [`${i},${j}`]: "cur" } : {}), i - 1, j - 1), vars: { i, j, sb: `"${sb}"` }, loop, ops, space: space() });
        }
      }
    }
    const ans = sb.split("").reverse().join(""); ops++;
    const fin = Object.assign({}, path, { [`${m},${n}`]: "ok" });
    S(21, `<code>sb</code> reverse pannina <b>"${ans}"</b> (backtrack kadaisi-la irundhu pogudhu, adhanala reverse). LCS length = <code>dp[${m}][${n}]</code> = <b>${dp[m][n]}</b>. ${dp[m][n] === 0 ? "Common char onnum illa, so empty string." : ""}`,
      { views: views(fin, null, null, `<b>LCS = "${ans}"</b>, length ${dp[m][n]}`), vars: { result: `"${ans}"`, length: dp[m][n] }, ops, space: space(),
        cx: `${m} × ${n} = ${m * n} cells, ovvonnum O(1): time O(m·n), space O(m·n) (2 rows vechaa O(n)).` });
    return S.frames;
  },
});
