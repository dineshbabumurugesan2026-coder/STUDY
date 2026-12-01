/* Stack & Queue visual: Next Greater Element using a monotonic (decreasing) stack of indices. */
DSAKit.visual({
  title: "Next Greater Element: monotonic stack",
  code: `int[] nextGreater(int[] arr) {
    int n = arr.length;
    int[] res = new int[n];
    Arrays.fill(res, -1);               // default: greater illa
    Deque<Integer> stack = new ArrayDeque<>(); // indices store pannrom
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && arr[stack.peek()] < arr[i]) {
            int idx = stack.pop();      // arr[i] dhaan idx-oda answer
            res[idx] = arr[i];
        }
        stack.push(i);                  // i innum answer-ku wait pannum
    }
    return res;                         // stack-la meedhi irukkuravanga -1
}`,
  scenarios: [
    {
      name: "Mixed values",
      tag: "average case",
      story: "<p>Cinema queue maadhiri yosinga: kutta aal (small value) stack-la wait pannuvaanga, oru uyaramaana aal (bigger value) vandha, avanga ellaarukkum answer kidaichidum, pop aagiduvaanga. <code>10</code> varum podhu <b>rendu elements orey shot-la</b> pop aagradha paarunga.</p>",
      input: { arr: [4, 5, 2, 10, 8] },
    },
    {
      name: "Strictly increasing",
      tag: "best case: immediate answer",
      story: "<p>Ovvoru element-um previous element-a vida perusu. Adhanala stack-la eppovum oru element mattum dhaan irukkum: push, adutha step-la pop. Last element <code>9</code>-ku mattum answer <b>-1</b>.</p>",
      input: { arr: [1, 3, 5, 7, 9] },
    },
    {
      name: "Strictly decreasing",
      tag: "edge case: no greater, stack full",
      story: "<p>Ella element-um munnaadi irukkuradha vida chinnadhu. Yaarukkum pop aagala, stack full-a <b>n size</b> varaikkum valarum (idhu dhaan O(n) space worst case). Final answer ellaam <b>-1</b>.</p>",
      input: { arr: [9, 7, 5, 3, 1] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const arr = Array.isArray(input && input.arr) ? input.arr.map(Number) : [];
    const n = arr.length;
    let ops = 0;
    const res = new Array(n).fill(null);
    const stack = [];
    const space = () => stack.length + 3;
    const views = (i, extraHl = {}, resHl = {}) => {
      const hl = {};
      stack.forEach((s) => { hl[s] = "win"; });
      for (let k = 0; k < n; k++) if (res[k] != null && res[k] !== -1 && hl[k] == null && k !== i) hl[k] = "dim";
      if (i != null && i < n) hl[i] = "cur";
      Object.assign(hl, extraHl);
      const ptr = {};
      if (i != null && i < n) ptr.i = i;
      if (stack.length) { const t = stack[stack.length - 1]; if (t !== i) ptr.top = t; }
      return [
        { type: "array", label: "arr (blue = stack-la wait pannuravanga)", data: arr, ptr, hl },
        { type: "stack", label: "stack (index:value)", data: stack.map((s) => `${s}:${arr[s]}`) },
        { type: "array", label: "res", data: res.slice(), hl: resHl },
      ];
    };
    const vars = (o) => ({ n, ...o, "stack size": stack.length });

    ops++;
    S(2, `Start: <code>arr = [${arr.join(", ")}]</code>, <code>n = ${n}</code>. Ovvoru element-ukkum adhukku right side-la irukkura first perusa value-a kandupidikkanum.`, { views: views(null), vars: vars({}), ops, space: space(), cx: "Brute force-la ovvoru element-ukkum right side full scan: O(n²). Stack vachu O(n)." });
    for (let k = 0; k < n; k++) res[k] = -1;
    ops += n;
    S(4, `<code>res</code> ellaam <b>-1</b>-a fill pannrom (${n} assignments). Yaarukkum greater kidaikalana adhu dhaan default answer.`, { views: views(null), vars: vars({}), ops, space: space() });
    S(5, `Empty stack create pannrom. Idhula <b>index</b> store pannrom, value illa: apram <code>res[idx]</code> update panna index venum.`, { views: views(null), vars: vars({}), ops, space: space() });

    let i = 0, iter = 0;
    while (true) {
      iter++; ops++;
      const cond = i < n;
      S(6, `For check: <code>i = ${i} &lt; ${n}</code> → <b>${cond}</b>. ${cond ? `<code>arr[${i}] = ${arr[i]}</code>-a process pannrom.` : "Ella element-um mudinjiduchu, loop exit."}`,
        { views: views(cond ? i : null), vars: vars({ i }), loop: { label: "for i", iter, cond: `i < n (${i} < ${n})`, result: cond }, ops, space: space() });
      if (!cond) break;
      let witer = 0;
      while (true) {
        witer++; ops++;
        const top = stack.length ? stack[stack.length - 1] : null;
        const wcond = top != null && arr[top] < arr[i];
        const why = top == null
          ? "Stack empty, compare panna yaarum illa."
          : wcond
            ? `<code>arr[${top}] = ${arr[top]} &lt; ${arr[i]}</code>, so index ${top}-oda next greater <b>${arr[i]}</b> dhaan!`
            : `<code>arr[${top}] = ${arr[top]}</code> is not less than <code>${arr[i]}</code>, so top-ku innum answer kidaikala, while stop.`;
        const lp = [{ label: "for i", iter, cond: "i < n", result: true }, { label: "while", iter: witer, cond: top == null ? "!stack.isEmpty() (false)" : `arr[${top}] < arr[${i}] (${arr[top]} < ${arr[i]})`, result: wcond }];
        S(7, `While check: ${why}`, { views: views(i, top != null ? { [top]: wcond ? "ok" : "sel" } : {}), vars: vars({ i, "arr[i]": arr[i], "arr[top]": top == null ? "-" : arr[top] }), loop: lp, ops, space: space() });
        if (!wcond) break;
        const idx = stack.pop(); ops++;
        S(8, `<code>idx = stack.pop()</code> → <b>${idx}</b>. Stack size: ${stack.length + 1} → ${stack.length}. Index ${idx} inimel wait panna vendam.`, { views: views(i, { [idx]: "ok" }), vars: vars({ i, idx }), loop: lp, ops, space: space() });
        const old = res[idx]; res[idx] = arr[i]; ops++;
        S(9, `<code>res[${idx}]</code>: ${old} → <b>${arr[i]}</b>. ${arr[idx]}-ku right-la first perusu ${arr[i]} dhaan.`, { views: views(i, { [idx]: "ok" }, { [idx]: "ok" }), vars: vars({ i, idx, [`res[${idx}]`]: res[idx] }), loop: lp, ops, space: space() });
      }
      stack.push(i); ops++;
      S(11, `<code>stack.push(${i})</code>. ${arr[i]}-ku innum answer theriyala, adhanala wait pannattum. Stack size: ${stack.length - 1} → ${stack.length}. Stack bottom-la irundhu top varaikkum values decreasing order-la irukkum (monotonic).`,
        { views: views(i), vars: vars({ i }), loop: { label: "for i", iter, cond: "i < n", result: true }, ops, space: space() });
      const oi = i; i++; ops++;
      S(6, `<code>i</code>: ${oi} → <b>${i}</b>. Adutha element-ku poganum.`, { views: views(i < n ? i : null), vars: vars({ i }), loop: { label: "for i", iter, cond: "i < n", result: true }, ops, space: space() });
    }
    const left = stack.map((s) => arr[s]);
    const resHl = {}; res.forEach((v, k) => { resHl[k] = v === -1 ? "bad" : "ok"; });
    S(13, `Answer: <code>res = [${res.join(", ")}]</code>. ${left.length ? `Stack-la meedhi irundha <code>${left.join(", ")}</code>-ku right-la perusu illa, so -1 apdiye irukku.` : "Stack empty, ellaarukkum answer kidaichiduchu."} Ovvoru index-um <b>oru dhadava push, max oru dhadava pop</b>, adhanala total O(n).`,
      { views: [{ type: "array", label: "arr", data: arr, hl: Object.fromEntries(stack.map((s) => [s, "bad"])) }, { type: "stack", label: "stack (index:value)", data: stack.map((s) => `${s}:${arr[s]}`) }, { type: "array", label: "res (final)", data: res.slice(), hl: resHl }],
        vars: vars({ result: `[${res.join(", ")}]` }), ops, space: space(), cx: `n = ${n}, ops = ${ops}: nested while irundhaalum amortized O(n).` });
    return S.frames;
  },
});
