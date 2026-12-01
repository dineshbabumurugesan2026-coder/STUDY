/* Two Pointers visual: opposite-ends pair sum on a sorted array (Two Sum II style). */
DSAKit.visual({
  title: "Sorted array-la target sum pair (opposite-end two pointers)",
  code: `int[] pairSum(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) {
            return new int[]{left, right};
        } else if (sum < target) {
            left++;   // sum chinnadhu: periya value venum
        } else {
            right--;  // sum periyadhu: chinna value venum
        }
    }
    return new int[]{-1, -1};
}`,
  scenarios: [
    {
      name: "Pair naduvula irukku",
      tag: "average case: found",
      story: "<p>Sorted array-la sum <code>10</code> aagura pair-a thedrom. Sum periyadha irundha <b>right</b>-a left-ku nagathurom, chinnadha irundha <b>left</b>-a right-ku nagathurom. Ovvoru move-um oru element-a permanent-a thooki podudhu, adhanala O(n) dhaan.</p>",
      input: { arr: [1, 3, 4, 6, 8, 11, 15], target: 10 },
    },
    {
      name: "Pair illa",
      tag: "worst case: not found",
      story: "<p>Target <code>20</code>-ku entha pair-um illa. <code>left</code>-um <code>right</code>-um meet aagura varaikkum loop odum (n-1 moves), apram <code>{-1, -1}</code> return aagum. Brute force n²/2 pairs check pannum, naama n-1 steps-la mudikkurom.</p>",
      input: { arr: [2, 4, 7, 9, 12, 15], target: 20 },
    },
    {
      name: "Negatives + duplicates",
      tag: "edge case: negatives & duplicates",
      story: "<p>Negative numbers-um duplicate values-um irukku. Sorted-a irundha logic maaradhu. Answer kooda rendu same value (<code>3 + 3</code>) dhaan: <code>left &lt; right</code> irukkuradhala same index-a rendu thadava use panna maattom.</p>",
      input: { arr: [-5, -2, -2, 1, 3, 3, 6], target: 6 },
    },
  ],
  generate(input) {
    const arr = Array.isArray(input && input.arr) ? input.arr.map(Number) : [];
    const target = Number(input && input.target) || 0;
    const n = arr.length;
    const S = DSAKit.rec();
    let ops = 0, iter = 0;
    const view = (left, right, extra = {}) => {
      const hl = {};
      arr.forEach((_, i) => { hl[i] = i < left || i > right ? "dim" : "win"; });
      if (left >= 0 && left < n && left <= right) hl[left] = "cur";
      if (right >= 0 && right < n && left <= right) hl[right] = "cur";
      Object.assign(hl, extra);
      const ptr = {};
      if (left === right && left >= 0 && left < n) ptr["left,right"] = left;
      else {
        if (left >= 0 && left < n) ptr.left = left;
        if (right >= 0 && right < n) ptr.right = right;
      }
      return [{ type: "array", label: `arr (target = ${target})`, data: arr, ptr, hl }];
    };
    const L = (cond, result) => ({ label: "while", iter, cond, result });

    let left = 0, right = n - 1;
    ops += 2;
    S(2, `Start: <code>left = 0</code> (smallest value), <code>right = ${right}</code> (biggest value). Rendu end-la irundhu ulla varrom. Extra array/HashMap edhuvum illa.`,
      { views: view(left, right), vars: { left, right, target }, ops, space: 2, cx: "Brute force-na ellaa pairs-um check: O(n²). Inga ovvoru step-la oru element out aagum." });
    while (true) {
      iter++; ops++;
      const cond = left < right;
      S(3, `Loop check: <code>${left} &lt; ${right}</code> → <b>${cond}</b>. ${cond ? "Innum rendu different elements irukku, pair try pannalaam." : "Pointers meet aayiduchu (or cross aayiduchu), check panna pair edhuvum illa. Loop exit."}`,
        { views: view(left, right), vars: { left, right, target }, loop: L(`left < right (${left} < ${right})`, cond), ops, space: 2 });
      if (!cond) break;
      const sum = arr[left] + arr[right]; ops += 2;
      S(4, `<code>sum = arr[${left}] + arr[${right}] = ${arr[left]} + ${arr[right]} = ${sum}</code>. Ippo idha target <code>${target}</code> kooda compare pannuvom.`,
        { views: view(left, right), vars: { left, right, sum, target }, loop: L("left < right", true), ops, space: 3 });
      ops++;
      if (sum === target) {
        S(5, `<code>${sum} == ${target}</code> → match! 🎉`,
          { views: view(left, right, { [left]: "ok", [right]: "ok" }), vars: { left, right, sum, target }, loop: L("left < right", true), ops, space: 3 });
        S(6, `Answer: indices <b>{${left}, ${right}}</b> (values ${arr[left]} + ${arr[right]} = ${target}). ${iter} iteration-la kandupidichitom, O(1) extra space mattum.`,
          { views: view(left, right, { [left]: "ok", [right]: "ok" }), vars: { left, right, sum, result: `{${left}, ${right}}` }, ops, space: 3, cx: `${n} elements-ku ${iter} iterations: max n-1 dhaan, adhanala O(n).` });
        return S.frames;
      }
      ops++;
      if (sum < target) {
        S(7, `<code>${sum} &lt; ${target}</code>, sum romba chinnadhu. <code>arr[${left}] = ${arr[left]}</code>-a ithu varaikkum irukkura biggest value (<code>${arr[right]}</code>) kooda serthaalum target varala, adhanala ${arr[left]} yaar kooda-um work aagadhu.`,
          { views: view(left, right, { [left]: "bad" }), vars: { left, right, sum, target }, loop: L("left < right", true), ops, space: 3 });
        const old = left; left++; ops++;
        S(8, `<code>left++</code>: ${old} → <b>${left}</b>. Index ${old} discard (grey). Periya value kitta poi sum-a increase pannrom.`,
          { views: view(left, right), vars: { left, right, sum, target }, loop: L("left < right", true), ops, space: 3 });
      } else {
        S(9, `<code>${sum} &gt; ${target}</code>, sum romba periyadhu. <code>arr[${right}] = ${arr[right]}</code>-a smallest value (<code>${arr[left]}</code>) kooda serthaalum target-a thaandudhu, adhanala ${arr[right]} yaar kooda-um work aagadhu.`,
          { views: view(left, right, { [right]: "bad" }), vars: { left, right, sum, target }, loop: L("left < right", true), ops, space: 3 });
        const old = right; right--; ops++;
        S(10, `<code>right--</code>: ${old} → <b>${right}</b>. Index ${old} discard (grey). Chinna value kitta poi sum-a decrease pannrom.`,
          { views: view(left, right), vars: { left, right, sum, target }, loop: L("left < right", true), ops, space: 3 });
      }
    }
    const hl = {}; arr.forEach((_, i) => { hl[i] = "bad"; });
    S(13, `Target <code>${target}</code>-ku pair illa, so <b>{-1, -1}</b> return pannrom. ${iter - 1} iterations-la full array scan aachu, idhu dhaan worst case.`,
      { views: [{ type: "array", label: `arr (target = ${target})`, data: arr, ptr: {}, hl }], vars: { left, right, result: "{-1, -1}" }, ops, space: 2, cx: "Not found: n-1 iterations, so O(n) time, O(1) space." });
    return S.frames;
  },
});
