/* Arrays visual: Kadane's algorithm (maximum subarray sum), with the best window tracked. */
DSAKit.visual({
  title: "Kadane's algorithm: maximum subarray sum",
  code: `int maxSubArray(int[] arr) {
    int curSum = 0;
    int maxSum = Integer.MIN_VALUE;
    int start = 0, bestL = 0, bestR = 0;
    for (int i = 0; i < arr.length; i++) {
        if (curSum < 0) {
            curSum = 0;      // negative baggage-a drop pannu
            start = i;       // pudhu subarray inga start
        }
        curSum += arr[i];
        if (curSum > maxSum) {
            maxSum = curSum; // pudhu best kidaichiduchu
            bestL = start; bestR = i;
        }
    }
    return maxSum;
}`,
  scenarios: [
    {
      name: "Mixed positive + negative",
      tag: "average case: reset + best window",
      story: "<p>Classic example. <code>curSum</code> negative aana udane adha thooki pottu (reset) pudhu subarray start pannrom. Paarunga: <b>start</b> pointer eppo jump aagudhu, <b>maxSum</b> eppo update aagudhu. Answer <code>[4,-1,2,1]</code> = 6.</p>",
      input: { arr: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
    },
    {
      name: "Ellaame negative",
      tag: "edge case: all negatives",
      story: "<p>Ellaa numbers-um negative. <code>maxSum</code>-a 0-la start pannirundhaa thappa 0 return aagum! Adhanala <code>Integer.MIN_VALUE</code>-la start pannrom. Answer = biggest single element <code>-1</code>.</p>",
      input: { arr: [-3, -1, -2, -4] },
    },
    {
      name: "Ellaame positive",
      tag: "edge case: whole array is the answer",
      story: "<p>Ellaam positive na <code>curSum</code> eppavum negative aagadhu, so reset nadakkave nadakkadhu. Full array dhaan answer. Ovvoru step-layum <b>maxSum</b> update aagum, idhu maximum assignments case.</p>",
      input: { arr: [2, 3, 1, 4] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const arr = Array.isArray(input && input.arr) ? input.arr.map(Number) : [];
    const n = arr.length;
    const MIN = -2147483648;
    let ops = 0, iter = 0;
    let curSum = 0, maxSum = MIN, start = 0, bestL = 0, bestR = 0;
    const show = (v) => (v === MIN ? "MIN_VALUE" : v);
    const view = (i, extra = {}, final = false) => {
      const hl = {};
      const ptr = {};
      if (final) {
        if (maxSum !== MIN) for (let k = 0; k < n; k++) hl[k] = k >= bestL && k <= bestR ? "ok" : "dim";
        if (maxSum !== MIN) {
          if (bestL === bestR) ptr["bestL,bestR"] = bestL;
          else { ptr.bestL = bestL; ptr.bestR = bestR; }
        }
      } else {
        for (let k = 0; k < n; k++) {
          if (k < start) hl[k] = "dim";
          else if (i != null && k <= i && k >= start) hl[k] = "win";
        }
        if (i != null && i < n) { hl[i] = "cur"; }
        if (i != null && i < n && i === start) ptr["start,i"] = i;
        else {
          if (start < n) ptr.start = start;
          if (i != null && i < n) ptr.i = i;
        }
      }
      Object.assign(hl, extra);
      const best = maxSum === MIN ? "innum illa" : `arr[${bestL}..${bestR}] = ${maxSum}`;
      return [
        { type: "array", label: "arr (blue = current subarray, grey = drop pannadhu)", data: arr, ptr, hl },
        { type: "text", html: `<b>curSum</b> = ${curSum} &nbsp;|&nbsp; <b>maxSum</b> = ${show(maxSum)} &nbsp;|&nbsp; best so far: ${best}` },
      ];
    };
    const vars = (i) => {
      const v = { curSum, maxSum: show(maxSum), start, bestL, bestR };
      if (i != null) { v.i = i; if (i < n) v["arr[i]"] = arr[i]; }
      return v;
    };

    ops += 1;
    S(2, `Start: <code>curSum = 0</code>. Idhu "ippo odra subarray-oda sum". Array size n = ${n}.`, { views: view(null), vars: vars(null), ops, space: 1 });
    ops += 1;
    S(3, `<code>maxSum = Integer.MIN_VALUE</code>. Yen 0 illa? Ellaam negative-a irundha answer negative dhaan, 0 vechaa thappu answer varum.`, { views: view(null), vars: vars(null), ops, space: 2 });
    ops += 3;
    S(4, `<code>start = 0, bestL = 0, bestR = 0</code>: best subarray enga irundhu enga varai nu track panna. Extra space ellaam O(1) variables mattum.`, { views: view(null), vars: vars(null), ops, space: 5, cx: "Extra array illa, 5 variables mattum: O(1) space." });

    let i = 0;
    ops += 1;
    for (;;) {
      iter++; ops++;
      const cond = i < n;
      S(5, `Loop check: <code>i &lt; n</code> → <code>${i} &lt; ${n}</code> → <b>${cond}</b>. ${cond ? `Element <code>arr[${i}] = ${arr[i]}</code>-a process pannrom.` : "Ellaa elements-um paathachu, loop mudinjiduchu."}`,
        { views: view(cond ? i : null), vars: vars(i), loop: { label: "for i", iter, cond: `i < n (${i} < ${n})`, result: cond }, ops, space: 6 });
      if (!cond) break;
      const lp = { label: "for i", iter, cond: `i < n (${i} < ${n})`, result: true };

      ops++;
      const neg = curSum < 0;
      S(6, `Check <code>curSum &lt; 0</code> → <code>${curSum} &lt; 0</code> → <b>${neg}</b>. ${neg ? "Previous subarray-oda sum negative, adhu namakku baaram (baggage) dhaan. Adha thooki podalaam." : "Previous sum negative illa, adhanala adha continue panni extend pannalaam."}`,
        { views: view(i), vars: vars(i), loop: lp, ops, space: 6 });
      if (neg) {
        const old = curSum; curSum = 0; ops++;
        S(7, `<code>curSum</code>: ${old} → <b>0</b>. Negative sum-oda start panradha vida zero-la start panradhu eppavum better. Bus-la heavy luggage-a drop panra maadhiri!`,
          { views: view(i), vars: vars(i), loop: lp, ops, space: 6 });
        const oldS = start; start = i; ops++;
        S(8, `<code>start</code>: ${oldS} → <b>${start}</b>. Pudhu subarray index ${start}-la irundhu start aagudhu. Left side grey aayiduchu (dropped).`,
          { views: view(i), vars: vars(i), loop: lp, ops, space: 6 });
      }
      const oldC = curSum; curSum += arr[i]; ops++;
      S(10, `<code>curSum += arr[${i}]</code> → <code>curSum</code>: ${oldC} → <b>${curSum}</b>. Current element-a subarray-la serthachu.`,
        { views: view(i), vars: vars(i), loop: lp, ops, space: 6 });
      ops++;
      const better = curSum > maxSum;
      S(11, `Check <code>curSum &gt; maxSum</code> → <code>${curSum} &gt; ${show(maxSum)}</code> → <b>${better}</b>. ${better ? "Idhu ippo varaikkum paatha best sum!" : "Best-a beat pannala, maxSum maaradhu."}`,
        { views: view(i), vars: vars(i), loop: lp, ops, space: 6 });
      if (better) {
        const oldM = maxSum; maxSum = curSum; ops++;
        S(12, `<code>maxSum</code>: ${show(oldM)} → <b>${maxSum}</b>. Pudhu record!`,
          { views: view(i, { [i]: "ok" }), vars: vars(i), loop: lp, ops, space: 6 });
        const oL = bestL, oR = bestR; bestL = start; bestR = i; ops += 2;
        S(13, `<code>bestL</code>: ${oL} → <b>${bestL}</b>, <code>bestR</code>: ${oR} → <b>${bestR}</b>. Best subarray ippo <code>arr[${bestL}..${bestR}]</code>.`,
          { views: view(i, { [i]: "ok" }), vars: vars(i), loop: lp, ops, space: 6 });
      }
      const oldI = i; i++; ops++;
      S(5, `<code>i++</code> → <code>i</code>: ${oldI} → <b>${i}</b>. Adutha element-ku porom.`,
        { views: view(i < n ? i : null), vars: vars(i), loop: lp, ops, space: 6 });
    }
    S(16, n === 0
      ? `Array empty, so <code>Integer.MIN_VALUE</code> return aagum. Interview-la idha edge case-a mention pannunga (illa exception throw pannalaam).`
      : `Answer: <b>${maxSum}</b>, subarray <code>arr[${bestL}..${bestR}]</code> = [${arr.slice(bestL, bestR + 1).join(", ")}] (green). Oru single pass-la, ${n} elements-ku ${ops} basic ops.`,
      { views: view(null, {}, true), vars: { ...vars(null), result: show(maxSum) }, ops, space: 5, cx: "Ovvoru element-um oru dhadava dhaan: O(n) time, O(1) space." });
    return S.frames;
  },
});
