/* Binary Search on Answer: Koko Eating Bananas (minimum speed to finish in h hours). */
DSAKit.visual({
  title: "Binary search on answer: Koko Eating Bananas",
  code: `int minEatingSpeed(int[] piles, int h) {
    int lo = 1, hi = 0;
    for (int p : piles) hi = Math.max(hi, p);   // max pile = max speed
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canFinish(piles, h, mid)) hi = mid; // mid work aagudhu, chinna try pannu
        else lo = mid + 1;                      // mid slow, speed yethanum
    }
    return lo;
}

boolean canFinish(int[] piles, int h, int speed) {
    long hours = 0;                             // long: overflow aagama
    for (int p : piles) hours += (p + speed - 1) / speed;  // ceil(p / speed)
    return hours <= h;
}`,
  scenarios: [
    {
      name: "Normal case: answer range naduvula",
      tag: "average case",
      story: "<p>Piles <code>[3,6,7,11]</code>, <code>h = 8</code>. Speed range <code>1..11</code>. Ovvoru <b>mid</b> speed-kum <code>canFinish</code> hours count pannum: work aana <code>hi = mid</code> (innum chinna speed try), illana <code>lo = mid + 1</code>. Paarunga: <code>canFinish</code> = F F F T T T maadhiri monotonic, adhanala dhaan binary search work aagudhu. Answer <b>4</b>.</p>",
      input: { piles: [3, 6, 7, 11], h: 8 },
    },
    {
      name: "h == piles count: max pile dhaan answer",
      tag: "worst case: lo keeps rising",
      story: "<p><code>h = 4</code>, 4 piles. Oru mani neram-ku oru pile mattum dhaan mudiyum, adhanala speed = biggest pile (<b>10</b>) venum. Ovvoru mid-um fail aagum, <code>lo</code> mattum right side-ku move aagi <code>hi</code>-a touch pannum. Range-oda upper boundary correct-a vaikkanum nu idhu kaatum.</p>",
      input: { piles: [8, 3, 10, 5], h: 4 },
    },
    {
      name: "Neraya time irukku: speed 1 podhum",
      tag: "edge case: lower boundary",
      story: "<p><code>h = 10</code>, total bananas 9 dhaan. Speed 1-la kooda 9 hours-la mudinjidum. Ovvoru mid-um pass aagum, <code>hi</code> mattum left-ku shrink aagi <code>lo = 1</code>-la meet aagum. <code>lo = 0</code> vechaa divide-by-zero varum, adhanala <code>lo = 1</code> mukkiyam.</p>",
      input: { piles: [4, 2, 3], h: 10 },
    },
  ],
  generate(input) {
    const piles = Array.isArray(input && input.piles) ? input.piles.map((x) => Math.max(1, Math.floor(Number(x) || 1))) : [];
    const h = Math.floor(Number(input && input.h) || 0);
    const n = piles.length;
    const S = DSAKit.rec();
    let ops = 0, iter = 0;
    let lo = 1, hi = 0, mid = null;
    let hoursArr = piles.map(() => "-");
    const SPACE = 3; // lo, hi, mid (+ hours, p inside canFinish)

    const rangeView = (extra = {}) => {
      const top = Math.max(hi, lo, 1);
      if (top > 40) {
        return { type: "text", html: `<b>Speed range:</b> lo = <code>${lo}</code>, hi = <code>${hi}</code>${mid != null ? `, mid = <code>${mid}</code>` : ""} (range romba periyadhu, array-a kaatala)` };
      }
      const data = Array.from({ length: top }, (_, i) => i + 1);
      const hl = {}, ptr = {};
      data.forEach((s, i) => { hl[i] = s < lo || s > hi ? "dim" : "win"; });
      if (mid != null && mid >= 1 && mid <= top) hl[mid - 1] = "cur";
      Object.assign(hl, extra);
      if (lo >= 1 && lo <= top) ptr.lo = lo - 1;
      if (hi >= 1 && hi <= top) { if (hi === lo) { delete ptr.lo; ptr["lo,hi"] = hi - 1; } else ptr.hi = hi - 1; }
      if (mid != null && mid >= 1 && mid <= top) ptr.mid = mid - 1;
      return { type: "array", label: "candidate speeds (bananas / hour)", data, ptr, hl };
    };
    const pilesView = (cur = -1, cls = "cur") => {
      const hl = {}; if (cur >= 0) hl[cur] = cls;
      return { type: "array", label: `piles (h = ${h})`, data: piles, ptr: cur >= 0 ? { p: cur } : {}, hl };
    };
    const hoursView = (cur = -1) => {
      const hl = {}; if (cur >= 0) hl[cur] = "cur";
      return { type: "array", label: mid != null ? `hours per pile @ speed ${mid}` : "hours per pile", data: hoursArr, hl };
    };
    const views = (o = {}) => [pilesView(o.p ?? -1, o.pcls), hoursView(o.p ?? -1), rangeView(o.rhl)];
    const loopW = (res = true) => ({ label: "while", iter, cond: `lo < hi (${lo} < ${hi})`, result: res });

    ops += 2;
    S(2, `Start: <code>lo = 1</code> (speed 0 vechaa saapida mudiyaadhu, divide-by-zero kooda), <code>hi = 0</code>. Ippo max pile kandupidikkanum, adhu dhaan maximum useful speed.`,
      { views: views(), vars: { lo, hi, h }, ops, space: SPACE });

    for (let i = 0; i < n; i++) {
      ops += 2;
      const old = hi; hi = Math.max(hi, piles[i]);
      S(3, `Pile <code>${piles[i]}</code>: <code>hi = max(${old}, ${piles[i]})</code> → hi: ${old} → <b>${hi}</b>. ${hi === old ? "Maaradhu." : "Pudhu max kidaichuchu."}`,
        { views: views({ p: i }), vars: { lo, hi, p: piles[i] }, loop: { label: "for p (max)", iter: i + 1, cond: `p = piles[${i}]`, result: true }, ops, space: SPACE + 1 });
    }
    S(3, `Max pile = <b>${hi}</b>. Answer kandippa <code>[${lo}, ${hi}]</code> range-kulla dhaan irukkum: ${hi} speed-la ovvoru pile-um 1 hour-la mudiyum, adhukku mela speed waste.`,
      { views: views(), vars: { lo, hi }, ops, space: SPACE, cx: `Range size ${Math.max(hi, 1)}: binary search ≈ log₂(${Math.max(hi, 1)}) ≈ ${Math.ceil(Math.log2(Math.max(hi, 2)))} rounds dhaan.` });

    while (true) {
      iter++; ops++;
      const cond = lo < hi;
      S(4, `Loop check: <code>${lo} &lt; ${hi}</code> → <b>${cond}</b>. ${cond ? "Range-la innum oru speed-ku mela irukku, continue pannrom." : "lo == hi aayiduchu, range oru single speed-a shrink aayiduchu. Adhu dhaan answer."}`,
        { views: views(), vars: { lo, hi, mid }, loop: loopW(cond), ops, space: SPACE });
      if (!cond) break;

      const oldMid = mid;
      mid = lo + Math.floor((hi - lo) / 2); ops++;
      hoursArr = piles.map(() => "-");
      S(5, `<code>mid = ${lo} + (${hi} - ${lo}) / 2 = ${mid}</code> (mid: ${oldMid == null ? "-" : oldMid} → <b>${mid}</b>). Speed ${mid} bananas/hour-la ${h} hours-kulla mudiyuma nu check pannuvom.`,
        { views: views(), vars: { lo, hi, mid }, loop: loopW(), ops, space: SPACE });

      // canFinish(piles, h, mid)
      let hours = 0; ops++;
      S(13, `<code>canFinish(speed = ${mid})</code> call. <code>hours = 0</code>. Ovvoru pile-kum <code>ceil(p / ${mid})</code> hours aagum.`,
        { views: views(), vars: { lo, hi, mid, hours }, loop: loopW(), ops, space: SPACE + 2 });
      for (let i = 0; i < n; i++) {
        const p = piles[i];
        const t = Math.floor((p + mid - 1) / mid);
        const old = hours; hours += t; ops += 2;
        hoursArr[i] = t;
        S(14, `Pile <code>${p}</code> @ speed ${mid}: <code>(${p} + ${mid} - 1) / ${mid} = ${t}</code> hour${t > 1 ? "s" : ""}. hours: ${old} → <b>${hours}</b>.`,
          { views: views({ p: i }), vars: { lo, hi, mid, p, hours }, loop: [loopW(), { label: "for p (hours)", iter: i + 1, cond: `p = piles[${i}]`, result: true }], ops, space: SPACE + 2 });
      }
      ops++;
      const ok = hours <= h;
      S(15, `<code>hours ${hours} &lt;= h ${h}</code> → <b>${ok}</b>. ${ok ? `Speed ${mid} podhum! Aana idhu minimum-a nu theriyadhu.` : `Speed ${mid} romba slow, ${hours - h} hour${hours - h > 1 ? "s" : ""} adhigama aagudhu.`}`,
        { views: views({ rhl: { [mid - 1]: ok ? "ok" : "bad" } }), vars: { lo, hi, mid, hours, "canFinish": ok }, loop: loopW(), ops, space: SPACE + 2 });

      ops++;
      if (ok) {
        const old = hi; hi = mid;
        S(6, `canFinish true → <code>hi = mid</code>. hi: ${old} → <b>${hi}</b>. <code>mid - 1</code> illa, yen na ${mid} kooda answer-a irukkalaam; adhanala adha range-la vechikrom, right side (${mid + 1}..${old}) thooki podrom.`,
          { views: views(), vars: { lo, hi, mid }, loop: loopW(), ops, space: SPACE });
      } else {
        const old = lo; lo = mid + 1;
        S(7, `canFinish false → <code>lo = mid + 1</code>. lo: ${old} → <b>${lo}</b>. ${mid} work aagala na adhukku keezha irukkura ellaa speed-um kooda fail dhaan (monotonic), adhanala ${old}..${mid} full-a thooki podrom.`,
          { views: views(), vars: { lo, hi, mid }, loop: loopW(), ops, space: SPACE });
      }
    }
    const top = Math.max(hi, lo, 1);
    S(9, `Return <b>${lo}</b>. Koko-ku minimum speed <b>${lo}</b> bananas/hour podhum, ${h} hours-kulla ellaa pile-um mudinjidum. ${iter - 1} binary search rounds mattum aachu.`,
      { views: [pilesView(), hoursView(), rangeView(top <= 40 ? { [lo - 1]: "ok" } : {})], vars: { lo, hi, result: lo }, ops, space: SPACE,
        cx: `Time O(n · log(maxPile)): ${iter - 1} rounds × ${n} piles. Space O(1).` });
    return S.frames;
  },
});
