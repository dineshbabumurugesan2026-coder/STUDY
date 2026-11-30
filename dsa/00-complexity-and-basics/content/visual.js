/* Complexity & Basics visual: Pow(x, n) with fast exponentiation (O(log n) vs naive O(n)). */
DSAKit.visual({
  title: "Pow(x, n): fast exponentiation, O(n) loop-a O(log n) aakkuradhu",
  code: `double myPow(double x, int n) {
    long N = n;                 // int overflow avoid panna long
    if (N < 0) {
        x = 1 / x;              // negative power: 1/x ^ |n|
        N = -N;
    }
    double result = 1;
    while (N > 0) {             // N ovvoru round-um paadhi aagum
        if ((N & 1) == 1)       // last bit 1-a?
            result *= x;        // andha bit-oda power-a serthukko
        x *= x;                 // x, x^2, x^4, x^8 ...
        N >>= 1;                // N = N / 2
    }
    return result;
}`,
  scenarios: [
    {
      name: "2^10: normal power",
      tag: "average case",
      story: "<p><code>2^10</code>-a naive-a 10 thadava multiply pannuvom (O(n)). Inga <b>N-oda binary</b> (1010) paarunga: ovvoru round-um N paadhi aagudhu, adhanala 4 rounds mattum dhaan. Bit 1-a irundha mattum <code>result</code>-la multiply pannrom.</p>",
      input: { x: 2, n: 10 },
    },
    {
      name: "2^-3: negative exponent",
      tag: "edge case: negative n",
      story: "<p>n negative-a irundha <code>x = 1/x</code>, <code>N = -N</code> pannittu same loop. <code>long N</code> yen? <code>n = Integer.MIN_VALUE</code>-a <code>-n</code> pannina int overflow aagidum. Answer <code>0.125</code> varudha paarunga.</p>",
      input: { x: 2, n: -3 },
    },
    {
      name: "3^15: ella bit-um 1",
      tag: "worst case: all bits set",
      story: "<p><code>15 = 1111</code> binary. Ovvoru round-um bit 1, adhanala ovvoru round-um <code>result *= x</code> nadakkum. Idhu dhaan indha algorithm-oda worst case, aana adhuvum 4 rounds dhaan: log₂(15) + 1. Naive loop-ku 15 multiplications venum.</p>",
      input: { x: 3, n: 15 },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    let x = Number(input && input.x);
    if (!Number.isFinite(x)) x = 2;
    let n = Math.trunc(Number(input && input.n));
    if (!Number.isFinite(n)) n = 0;
    n = Math.max(-2147483648, Math.min(2147483647, n));
    const f = (v) => (Number.isInteger(v) && Math.abs(v) < 1e15 ? String(v) : String(+Number(v).toPrecision(8)));
    let ops = 0, iter = 0;

    // bits of |n| (MSB first). done = how many low bits already processed.
    const bits = Math.abs(n).toString(2).split("").map(Number);
    const L = bits.length;
    const view = (done, curCls, extraRes) => {
      const hl = {};
      for (let i = 0; i < L; i++) {
        const fromRight = L - 1 - i;
        if (fromRight < done) hl[i] = "dim";
        else if (fromRight === done && curCls) hl[i] = curCls;
      }
      const ptr = {};
      if (done < L) ptr["N & 1"] = L - 1 - done;
      return [
        { type: "array", label: `|n| = ${Math.abs(n)} binary-la (right-most bit dhaan N & 1)`, data: bits, ptr, hl },
        { type: "text", html: extraRes },
      ];
    };
    const status = (N, xv, res) =>
      `<b>N</b> = ${f(N)} &nbsp; | &nbsp; <b>x</b> = ${f(xv)} &nbsp; | &nbsp; <b>result</b> = ${f(res)} &nbsp; | &nbsp; rounds so far = ${iter}`;
    const loopInfo = (N, r) => ({ label: "while N", iter, cond: `N > 0 (${f(N)} > 0)`, result: r });

    let N = n; ops++;
    S(2, `Start: <code>x = ${f(x)}</code>, <code>n = ${n}</code>. <code>long N = ${N}</code>. Long yen-na, <code>-Integer.MIN_VALUE</code> int-la fit aagadhu, overflow aagidum.`,
      { views: view(0, null, status(N, x, "-")), vars: { x: f(x), n, N }, ops, space: 2, cx: "Naive way: n thadava multiply = O(n). Namma target O(log n)." });

    ops++;
    const neg = N < 0;
    S(3, `Check <code>N &lt; 0</code> → <code>${N} &lt; 0</code> = <b>${neg}</b>. ${neg ? "Negative power, so flip pannanum." : "Positive (or zero) power, flip venam."}`,
      { views: view(0, null, status(N, x, "-")), vars: { x: f(x), n, N }, ops, space: 2 });
    if (neg) {
      const ox = x; x = 1 / x; ops++;
      S(4, `<code>x</code>: ${f(ox)} → <b>${f(x)}</b>. Yen-na x^(-k) = (1/x)^k. Base-a reciprocal aakkitom.`,
        { views: view(0, null, status(N, x, "-")), vars: { x: f(x), n, N }, ops, space: 2 });
      const oN = N; N = -N; ops++;
      S(5, `<code>N</code>: ${oN} → <b>${N}</b>. Ippo power positive, same loop-a use pannalaam.`,
        { views: view(0, null, status(N, x, "-")), vars: { x: f(x), n, N }, ops, space: 2 });
    }

    let result = 1; ops++;
    S(7, `<code>result = 1</code>. Multiplication-ku identity 1 dhaan (sum-ku 0 maadhiri).`,
      { views: view(0, null, status(N, x, result)), vars: { x: f(x), N, result: f(result) }, ops, space: 3 });

    let done = 0;
    while (true) {
      iter++; ops++;
      const c = N > 0;
      S(8, `Loop check: <code>${f(N)} &gt; 0</code> → <b>${c}</b>. ${c ? "Innum bits irukku, continue." : `N zero aayiduchu, ella bits-um mudinjiduchu. Total ${iter - 1} rounds = log₂(|n|) + 1.`}`,
        { views: view(done, c ? "cur" : null, status(N, x, result)), vars: { x: f(x), N, result: f(result) }, loop: loopInfo(N, c), ops, space: 3 });
      if (!c) break;

      ops++;
      const bit = N % 2;
      S(9, `<code>N &amp; 1</code> = <code>${f(N)} &amp; 1</code> = <b>${bit}</b>. ${bit ? "Last bit 1, so indha x power answer-la venum." : "Last bit 0, indha x power answer-la venam, skip."}`,
        { views: view(done, bit ? "ok" : "bad", status(N, x, result)), vars: { x: f(x), N, "N & 1": bit, result: f(result) }, loop: loopInfo(N, true), ops, space: 3 });
      if (bit === 1) {
        const or = result; result *= x; ops++;
        S(10, `<code>result *= x</code>: ${f(or)} × ${f(x)} → result: ${f(or)} → <b>${f(result)}</b>.`,
          { views: view(done, "ok", status(N, x, result)), vars: { x: f(x), N, result: f(result) }, loop: loopInfo(N, true), ops, space: 3 });
      }

      const ox = x; x *= x; ops++;
      S(11, `<code>x *= x</code>: x: ${f(ox)} → <b>${f(x)}</b>. Adutha bit-oda value double power, adhanala square pannrom (x, x², x⁴, x⁸...).`,
        { views: view(done, "sel", status(N, x, result)), vars: { x: f(x), N, result: f(result) }, loop: loopInfo(N, true), ops, space: 3 });

      const oN = N; N = Math.floor(N / 2); ops++; done++;
      S(12, `<code>N &gt;&gt;= 1</code>: N: ${f(oN)} → <b>${f(N)}</b>. Last bit-a thooki pottachu, N paadhi aayiduchu. Idhu dhaan log n-ku kaaranam.`,
        { views: view(done, null, status(N, x, result)), vars: { x: f(x), N, result: f(result) }, loop: loopInfo(N, true), ops, space: 3,
          cx: "Ovvoru round-um N paadhi aagudhu → rounds = log₂(n) + 1 → O(log n) time." });
    }

    const okHl = {};
    for (let i = 0; i < L; i++) okHl[i] = bits[i] ? "ok" : "dim";
    S(13, `Return <b>${f(result)}</b>. ${iter - 1} rounds mattum; naive loop-ku ${Math.abs(n)} multiplications aagirukkum. Space O(1): N, x, result mattum.`,
      { views: [
          { type: "array", label: `|n| = ${Math.abs(n)}: green bits dhaan result-la multiply aanavai`, data: bits, hl: okHl },
          { type: "text", html: `<b>answer</b> = ${f(result)} &nbsp; | &nbsp; rounds = ${iter - 1} vs naive ${Math.abs(n)}` },
        ],
        vars: { x: f(x), N, result: f(result) }, ops, space: 3,
        cx: `Time O(log n): ${iter - 1} rounds. Space O(1).` });
    return S.frames;
  },
});
