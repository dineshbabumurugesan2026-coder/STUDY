/* Sliding Window visual: longest subarray with sum <= k (variable size window, non-negative numbers). */
DSAKit.visual({
  title: "Longest subarray with sum ≤ k (variable window)",
  code: `int longestSubarray(int[] arr, int k) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < arr.length; right++) {
        sum += arr[right];              // right-a expand pannu
        while (left <= right && sum > k) {
            sum -= arr[left];           // invalid, left-a shrink pannu
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
  scenarios: [
    {
      name: "Expand, shrink, expand",
      tag: "average case",
      story: "<p>Bus-la seat maadhiri: right pakkam pudhu passenger ethuvom, weight (sum) <code>k</code>-a thaandina left pakkam irundhu irakki vidrom. <b>left</b> and <b>right</b> rendu pointer-um forward mattum dhaan pogum, adhanala total O(n).</p><p>Paarunga: <code>sum &gt; k</code> aana udane <code>while</code> eththanai thadava shrink pannudhu nu.</p>",
      input: { arr: [3, 1, 2, 7, 4, 2, 1, 1], k: 8 },
    },
    {
      name: "Oru periya element window-a kaali pannudhu",
      tag: "edge case: element > k",
      story: "<p><code>9</code> mattume <code>k = 5</code>-a vida perusu. Andha element vandhaa window full-aa shrink aagi <b>empty</b> aagidum (<code>left = right + 1</code>, length 0). <code>left &lt;= right</code> guard illana, left array-ku veliya poyidum: idhu dhaan boundary bug.</p>",
      input: { arr: [2, 1, 9, 1, 1, 1, 2], k: 5 },
    },
    {
      name: "Full array fit aagudhu",
      tag: "best case: no shrink",
      story: "<p><code>k</code> romba perusu, so <code>while</code> condition oru thadava kooda true aagadhu. <b>left</b> 0-laye nikkum, window right-ku mattum valarum. Answer = full array length <code>n</code>.</p>",
      input: { arr: [1, 2, 1, 1, 2], k: 10 },
    },
  ],
  generate({ arr, k }) {
    const S = DSAKit.rec();
    arr = Array.isArray(arr) ? arr.map(Number) : [];
    k = Number(k);
    const n = arr.length;
    let ops = 0, iter = 0, bestL = 0, bestR = -1;
    const SPACE = 4; // left, sum, best, right
    const view = (left, right, extra = {}) => {
      const hl = {};
      arr.forEach((_, i) => { hl[i] = i < left ? "dim" : i <= right ? "win" : ""; });
      Object.assign(hl, extra);
      const ptr = {};
      if (right >= 0 && right < n) {
        if (left === right) ptr["left,right"] = left;
        else { ptr.right = right; if (left < n) ptr.left = left; }
      } else if (left < n) ptr.left = left;
      const views = [{ type: "array", label: `arr (k = ${k})`, data: arr, ptr, hl }];
      const win = right >= left ? arr.slice(left, right + 1) : [];
      views.push({ type: "text", html: `Window [${left}..${right}] = <code>[${win.join(", ")}]</code>, sum = <b>${win.reduce((a, b) => a + b, 0)}</b>, length = <b>${Math.max(0, right - left + 1)}</b>` });
      return views;
    };
    const loopInfo = (right, result) => ({ label: "for right", iter, cond: `right < n (${right} < ${n})`, result });

    let left = 0, sum = 0, best = 0;
    ops += 3;
    S(2, `Start: <code>left = 0</code>, <code>sum = 0</code>, <code>best = 0</code>. Window ippo empty. Right pointer ovvoru element-aa add pannum, sum <code>k = ${k}</code>-a thaandina left shrink pannum.`,
      { views: view(0, -1), vars: { left, sum, best, k }, ops, space: SPACE - 1, cx: "Extra variables mattum: O(1) space." });

    let right = 0;
    ops++;
    for (;; right++) {
      iter++; ops++;
      const cond = right < n;
      S(3, `Loop check: <code>right = ${right} &lt; ${n}</code> → <b>${cond}</b>. ${cond ? `Pudhu element <code>arr[${right}] = ${arr[right]}</code>-a window-ku kondu varalaam.` : "Ella element-um paathachu, loop mudinjudhu."}`,
        { views: view(left, right - 1), vars: { left, right, sum, best }, loop: loopInfo(right, cond), ops, space: SPACE });
      if (!cond) break;

      const oldSum = sum; sum += arr[right]; ops++;
      S(4, `Expand: <code>sum</code>: ${oldSum} → <b>${sum}</b> (arr[${right}] = ${arr[right]} add pannrom). Window ippo [${left}..${right}].`,
        { views: view(left, right, { [right]: "win cur" }), vars: { left, right, sum, best }, loop: loopInfo(right, true), ops, space: SPACE });

      while (true) {
        ops += 2;
        const c = left <= right && sum > k;
        S(5, `While check: <code>left &lt;= right</code> (${left} &lt;= ${right}) && <code>sum &gt; k</code> (${sum} &gt; ${k}) → <b>${c}</b>. ${c ? "Window invalid, shrink pannanum." : "Window valid, shrink venaam."}`,
          { views: view(left, right, c ? { [left]: "win bad" } : {}), vars: { left, right, sum, best }, loop: [loopInfo(right, true), { label: "while shrink", iter, cond: "left <= right && sum > k", result: c }], ops, space: SPACE });
        if (!c) break;
        const os = sum; sum -= arr[left]; ops++;
        S(6, `Shrink: <code>sum</code>: ${os} → <b>${sum}</b> (arr[${left}] = ${arr[left]}-a window-la irundhu remove pannrom). Yen? sum ${os} &gt; ${k}, left side element-a thooki podanum.`,
          { views: view(left, right, { [left]: "bad" }), vars: { left, right, sum, best }, loop: [loopInfo(right, true), { label: "while shrink", iter, cond: "left <= right && sum > k", result: true }], ops, space: SPACE });
        const ol = left; left++; ops++;
        S(7, `<code>left</code>: ${ol} → <b>${left}</b>. Index ${ol} ippo window-ku veliya (grey). Left pointer back-ku poradhe illa, adhanala total shrink n times mattum dhaan.`,
          { views: view(left, right), vars: { left, right, sum, best }, loop: [loopInfo(right, true), { label: "while shrink", iter, cond: "left <= right && sum > k", result: true }], ops, space: SPACE });
      }

      const len = right - left + 1, ob = best;
      best = Math.max(best, len); ops += 2;
      if (best > ob) { bestL = left; bestR = right; }
      S(9, best > ob
        ? `Valid window length = ${right} - ${left} + 1 = ${len}. Pudhu record! <code>best</code>: ${ob} → <b>${best}</b>.`
        : `Valid window length = ${right} - ${left} + 1 = ${len}. <code>best = ${best}</code>-a vida perusu illa, so <code>best</code> maaradhu.`,
        { views: view(left, right, best > ob ? Object.fromEntries(Array.from({ length: len }, (_, j) => [left + j, "ok"])) : {}), vars: { left, right, sum, best }, loop: loopInfo(right, true), ops, space: SPACE });
    }

    const hl = {};
    for (let i = bestL; i <= bestR; i++) hl[i] = "ok";
    const views = [{ type: "array", label: `arr (k = ${k})`, data: arr, ptr: {}, hl },
      { type: "text", html: best > 0 ? `Longest valid window = index [${bestL}..${bestR}] = <code>[${arr.slice(bestL, bestR + 1).join(", ")}]</code>` : "Oru element kooda k-ku ulla illa, so answer 0." }];
    S(11, `Answer: <b>${best}</b> return pannrom. Ovvoru element-um max oru thadava add, oru thadava remove: <code>${ops}</code> ops for n = ${n}, adhanala O(n).`,
      { views, vars: { left, sum, best, result: best }, ops, space: SPACE - 1, cx: "Two pointers forward mattum: time O(n), space O(1)." });
    return S.frames;
  },
});
