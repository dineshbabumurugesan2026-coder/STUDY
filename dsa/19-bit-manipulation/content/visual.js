/* Bit Manipulation visual: Brian Kernighan set-bit count (n &= n - 1). */
DSAKit.visual({
  title: "Count set bits: Brian Kernighan trick (n & (n - 1))",
  code: `int countSetBits(int n) {
    int count = 0;
    while (n != 0) {
        n = n & (n - 1);   // lowest set bit-a remove pannu
        count++;           // oru 1 bit kaanaama pochu, count pannu
    }
    return count;
}`,
  scenarios: [
    {
      name: "Konjam set bits mattum (44 = 101100)",
      tag: "average case",
      story: "<p><code>44</code>-la 6 bits irundhaalum, 1-ga irukkuradhu 3 bits mattum dhaan. Kernighan trick ovvoru round-layum <b>lowest set bit</b>-a (orange) mattum thookidum. Adhanala loop 6 thadava illa, 3 thadava dhaan odum. Ovvoru step-layum <code>n - 1</code> eppadi bits-a flip pannudhu nu paarunga.</p>",
      input: { n: 44 },
    },
    {
      name: "Ellaam 1 (255 = 11111111)",
      tag: "worst case: all ones",
      story: "<p><code>255</code>-la 8 bits-um 1. Ippo set bits = total bits, adhanala loop 8 thadava odum. Idhu dhaan worst case: O(number of bits). Aana idhuvum normal bit-by-bit check-ai vida slow illa, equal dhaan.</p>",
      input: { n: 255 },
    },
    {
      name: "Power of two (64 = 1000000)",
      tag: "edge case: power of two",
      story: "<p><code>64</code>-la oru 1 bit mattum dhaan. Oru <code>n &amp; (n - 1)</code>-ilaye n 0 aayidum, loop 1 iteration-la mudinjidum. Idhey trick dhaan <b>power of two check</b>: <code>n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code>. Input-a <code>0</code>-nu maathi paarunga: loop orudhadavai kooda odaadhu.</p>",
      input: { n: 64 },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    let n = Number(input && input.n) | 0; // Java int maadhiri 32-bit
    const orig = n;
    // bit width: negative-ku 32, illana kuraindhadhu 8, 4-oda multiple
    let width = 8;
    if (n < 0) width = 32;
    else { let len = 0, t = n; while (t > 0) { len++; t = Math.floor(t / 2); } width = Math.max(8, Math.ceil(len / 4) * 4); }
    const bits = (x) => { const r = []; for (let i = width - 1; i >= 0; i--) r.push((x >>> i) & 1); return r; };
    const bin = (x) => bits(x).join("");
    const colLabels = Array.from({ length: width }, (_, k) => String(width - 1 - k));
    const lowBit = (x) => { if (x === 0) return -1; let i = 0; while (((x >>> i) & 1) === 0) i++; return i; };
    const col = (bitPos) => width - 1 - bitPos;
    const grid = (rows, labels, hl) => ({ type: "grid", label: "Bits (column = bit position)", data: rows.map(bits), rowLabels: labels, colLabels, hl: hl || {} });
    const onesHl = (row, x, cls) => { const h = {}; for (let i = 0; i < width; i++) if ((x >>> i) & 1) h[`${row},${col(i)}`] = cls; return h; };
    const note = (count) => ({ type: "text", html: `<code>n = ${n}</code> (binary <code>${bin(n)}</code>), <code>count = ${count}</code>` });

    let ops = 0, iter = 0, count;
    const lb0 = lowBit(n);
    const h0 = onesHl(0, n, "sel");
    if (lb0 >= 0) h0[`0,${col(lb0)}`] = "cur";
    S(1, `Start: <code>n = ${n}</code>, binary-la <code>${bin(n)}</code>. Green bits = set bits (1). Orange = lowest set bit, adha dhaan first-a remove pannuvom.`,
      { views: [grid([n], ["n"], h0), { type: "text", html: `Input <code>n = ${orig}</code>` }], vars: { n }, ops, space: 1 });
    count = 0; ops++;
    S(2, `<code>count = 0</code>. Idhu evvalavu set bits remove pannom nu ennum counter. Extra space O(1) dhaan, oru int mattum.`,
      { views: [grid([n], ["n"], h0), note(count)], vars: { n, count }, ops, space: 2 });

    while (true) {
      iter++; ops++;
      const cond = n !== 0;
      const hl = onesHl(0, n, "sel");
      const lb = lowBit(n);
      if (lb >= 0) hl[`0,${col(lb)}`] = "cur";
      S(3, `Loop check: <code>n != 0</code> → <code>${n} != 0</code> → <b>${cond}</b>. ${cond ? `Innum set bits irukku (green), adhanala innoru round.` : `n-la oru 1 bit kooda illa, ellaam remove aayiduchu. Loop mudinjiduchu.`}`,
        { views: [grid([n], ["n"], hl), note(count)], vars: { n, count }, loop: { label: "while", iter, cond: `n != 0 (${n} != 0)`, result: cond }, ops, space: 2 });
      if (!cond) break;

      const m = (n - 1) | 0; ops++;
      const h1 = onesHl(0, n, "sel");
      h1[`0,${col(lb)}`] = "cur";
      for (let i = 0; i <= lb; i++) h1[`1,${col(i)}`] = "swap";
      S(4, `First <code>n - 1 = ${m}</code> (<code>${bin(m)}</code>). Paarunga: lowest set bit (position ${lb}) 1 → 0 aagudhu, adhukku keezha irundha ${lb} zero-s ellaam 0 → 1 aagudhu (purple). Mela irukkura bits maaradhu. Bus stop-la last passenger iranguna, pinnaadi irukkura seats ellaam flip aagura maadhiri.`,
        { views: [grid([n, m], ["n", "n - 1"], h1), note(count)], vars: { n, "n - 1": m, count }, loop: { label: "while", iter, cond: "n != 0", result: true }, ops, space: 3 });

      const old = n;
      n = (n & m) | 0; ops += 2;
      const h2 = onesHl(0, old, "sel");
      h2[`0,${col(lb)}`] = "cur";
      for (let i = 0; i <= lb; i++) h2[`1,${col(i)}`] = "swap";
      Object.assign(h2, onesHl(2, n, "ok"));
      h2[`2,${col(lb)}`] = "bad";
      S(4, `<code>n = n &amp; (n - 1)</code>: rendu rows-um 1-a irukkura idathula mattum 1 varum. Flip aana part-la (position ${lb} and keezha) common 1 illa, adhanala adhu ellaam 0. <code>n</code>: ${old} → <b>${n}</b> (<code>${bin(old)}</code> → <code>${bin(n)}</code>). Lowest set bit (red) kaanaama pochu!`,
        { views: [grid([old, m, n], ["n (old)", "n - 1", "n & (n-1)"], h2), note(count)], vars: { n, count }, loop: { label: "while", iter, cond: "n != 0", result: true }, ops, space: 2 });

      const oc = count; count++; ops++;
      const h3 = onesHl(0, n, "sel");
      const nb = lowBit(n);
      if (nb >= 0) h3[`0,${col(nb)}`] = "cur";
      S(5, `Oru set bit remove pannom, adhanala <code>count</code>: ${oc} → <b>${count}</b>. ${n !== 0 ? `Adutha lowest set bit position ${nb} (orange).` : `Ippo n = 0, innum bits illa.`}`,
        { views: [grid([n], ["n"], h3), note(count)], vars: { n, count }, loop: { label: "while", iter, cond: "n != 0", result: true }, ops, space: 2,
          cx: `Loop ovvoru set bit-kum oru thadava mattum odum: ippo varaikkum ${count} iteration.` });
    }
    const hEnd = {};
    for (let i = 0; i < width; i++) if ((orig >>> i) & 1) hEnd[`0,${col(i)}`] = "ok";
    S(7, `Answer: <code>${orig}</code> (<code>${bin(orig)}</code>)-la <b>${count}</b> set bits. Loop ${count} thadava dhaan odichu, total bits ${width} illa. Adhanala time O(set bits) ≤ O(32), space O(1).`,
      { views: [grid([orig], ["original n"], hEnd), { type: "text", html: `<b>count = ${count}</b>` }], vars: { n, count, result: count }, ops, space: 2,
        cx: `Bit-by-bit loop 32 checks pannum; Kernighan ${count} iterations mattum.` });
    return S.frames;
  },
});
