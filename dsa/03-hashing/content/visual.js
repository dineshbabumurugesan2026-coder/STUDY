/* Hashing visual: Prefix sum + HashMap (Subarray Sum Equals K). */
DSAKit.visual({
  title: "Subarray sum equals k: prefix sum + HashMap",
  code: `int subarraySum(int[] arr, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    freq.put(0, 1); // empty prefix: sum 0 oru thadava
    int sum = 0, count = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i]; // running prefix sum
        int need = sum - k; // indha prefix munnadi irundha subarray = k
        if (freq.containsKey(need)) {
            count += freq.get(need);
        }
        freq.put(sum, freq.getOrDefault(sum, 0) + 1);
    }
    return count;
}`,
  scenarios: [
    {
      name: "Negatives kalandha normal array",
      tag: "average case: pala answers",
      story: "<p><code>k = 7</code>. Ovvoru index-layum running <b>sum</b> edukkrom, apram <code>need = sum - k</code> munnadi vandha prefix-a HashMap-la O(1)-la thedrom. Negatives irukkradhala sliding window work aagadhu, adhanala dhaan hashing. First-e <code>sum = 7</code> varum podhu <code>freq[0] = 1</code> eppadi help pannudhu nu paarunga.</p>",
      input: { arr: [3, 4, 7, 2, -3, 1, 4, 2], k: 7 },
    },
    {
      name: "Ellaam zero, k = 0",
      tag: "edge case: duplicates / zeros",
      story: "<p><code>[0,0,0]</code>, <code>k = 0</code>. Same prefix sum <code>0</code> thirumba thirumba varum, adhanala <code>count += freq.get(need)</code> 1, 2, 3 nu add aagum (+1 illa!). Answer 6 = n(n+1)/2. Frequency count yen venum nu idhu dhaan proof.</p>",
      input: { arr: [0, 0, 0], k: 0 },
    },
    {
      name: "Answer illa",
      tag: "worst case: not found",
      story: "<p><code>[1,2,3,4]</code>, <code>k = 100</code>. Ovvoru step-layum <code>need</code> map-la illa, count 0-laye irukkum. Aana loop full-a odum, map-la n+1 keys serum: idhu dhaan O(n) time, O(n) space.</p>",
      input: { arr: [1, 2, 3, 4], k: 100 },
    },
  ],
  generate(input) {
    const arr = Array.isArray(input && input.arr) ? input.arr.map(Number) : [];
    const k = Number(input && input.k) || 0;
    const n = arr.length;
    const S = DSAKit.rec();
    const freq = new Map();
    const prefix = [0]; // prefix[j] = sum of arr[0..j-1]
    let ops = 0, sum = 0, count = 0, iter = 0;
    const mapData = () => { const o = {}; for (const [key, v] of freq) o[key] = v; return o; };
    const sp = () => 4 + freq.size;
    const views = (i, mhl = {}, win = null, extra = {}) => {
      const hl = {};
      arr.forEach((_, j) => { if (j < i) hl[j] = "dim"; });
      if (win) for (let j = win[0]; j <= win[1]; j++) hl[j] = "win";
      if (i >= 0 && i < n) hl[i] = (hl[i] === "win" ? "win " : "") + "cur";
      Object.assign(hl, extra);
      const ptr = {};
      if (i >= 0 && i < n) ptr.i = i;
      return [
        { type: "array", label: `arr (k = ${k})`, data: arr, ptr, hl },
        { type: "map", label: "freq: prefix sum → evlo thadava vandhuchu", data: mapData(), hl: mhl },
      ];
    };

    S(1, `Start: <code>arr = [${arr.join(", ")}]</code>, <code>k = ${k}</code>. Sum <b>exactly k</b> aana continuous subarrays evlo nu count pannanum. Brute force-la ella (i, j) pair-um check panna O(n²). Hashing vechu O(n)-la mudikalam.`,
      { views: views(-1), vars: { k, n }, ops, space: 0, cx: "Brute force O(n²); ippo single pass O(n) target." });

    ops++;
    S(2, `<code>freq</code> HashMap create pannrom. Idhu dictionary maadhiri: key = prefix sum, value = adhu evlo thadava vandhuchu. Lookup average O(1).`,
      { views: views(-1), vars: { k, n }, ops, space: 0 });

    freq.set(0, 1); ops++;
    S(3, `<code>freq.put(0, 1)</code>: "onnume edukkaadha" empty prefix-oda sum 0. Idhu illana arr[0]-la irundhe start aagura subarrays miss aagum. Ippo <code>freq = {0=1}</code>.`,
      { views: views(-1, { 0: "sel" }), vars: { k, n }, ops, space: sp() });

    ops += 2;
    S(4, `<code>sum = 0</code>, <code>count = 0</code>. sum = running prefix sum, count = answer.`,
      { views: views(-1), vars: { sum, count, k }, ops, space: sp() });

    for (let i = 0; ; i++) {
      iter++; ops++;
      const cond = i < n;
      const loop = { label: "for i", iter, cond: `i < arr.length (${i} < ${n})`, result: cond };
      S(5, `Loop check: <code>${i} &lt; ${n}</code> → <b>${cond}</b>. ${cond ? `arr[${i}] = ${arr[i]}-a process pannrom.` : "Ella elements-um mudinjiduchu, loop-a vittu veliya varom."}`,
        { views: views(cond ? i : n), vars: { i, sum, count }, loop, ops, space: sp() });
      if (!cond) break;

      const oldSum = sum; sum += arr[i]; ops++;
      prefix.push(sum);
      S(6, `<code>sum += arr[${i}]</code>: sum ${oldSum} → <b>${sum}</b>. Idhu arr[0..${i}] total.`,
        { views: views(i, freq.has(sum) ? { [sum]: "cur" } : {}), vars: { i, "arr[i]": arr[i], sum, count }, loop, ops, space: sp() });

      const need = sum - k; ops++;
      S(7, `<code>need = sum - k = ${sum} - ${k} = ${need}</code>. Munnadi edho oru idathula prefix sum ${need} irundha, adhukku apram irundhu i = ${i} varaikkum irukkra part-oda sum = ${sum} - ${need} = ${k}. Adhanala ${need}-a map-la thedrom.`,
        { views: views(i, freq.has(need) ? { [need]: "sel" } : {}), vars: { i, sum, need, count }, loop, ops, space: sp() });

      ops++;
      const has = freq.has(need);
      if (has) {
        const f = freq.get(need);
        // subarrays ending at i: start j+? where prefix[j] == need, j in 0..i
        let lastStart = -1;
        for (let j = i; j >= 0; j--) if (prefix[j] === need) { lastStart = j; break; }
        const win = lastStart >= 0 ? [lastStart, i] : null;
        S(8, `<code>freq.containsKey(${need})</code> → <b>true</b> (freq = ${f}). Map-la irukku! Adhaavadhu i = ${i}-la mudiyura ${f} subarray${f > 1 ? "s" : ""} sum ${k} tharum.${win ? ` Example: arr[${win[0]}..${win[1]}] (green box).` : ""}`,
          { views: views(i, { [need]: "ok" }, win), vars: { i, sum, need, "freq[need]": f, count }, loop, ops, space: sp() });
        const oldC = count; count += f; ops += 2;
        S(9, `<code>count += freq.get(${need})</code>: count ${oldC} → <b>${count}</b>. +1 illa, +${f} dhaan: ${need} prefix evlo thadava vandhucho avlo starting points.`,
          { views: views(i, { [need]: "ok" }, win), vars: { i, sum, need, count }, loop, ops, space: sp() });
      } else {
        S(8, `<code>freq.containsKey(${need})</code> → <b>false</b>. Map-la ${need} illa, so i = ${i}-la mudiyura endha subarray-um sum ${k} tharaadhu. count ${count}-laye irukku.`,
          { views: views(i, {}, null, { [i]: "cur bad" }), vars: { i, sum, need, count }, loop, ops, space: sp() });
      }

      const old = freq.has(sum) ? freq.get(sum) : 0;
      freq.set(sum, old + 1); ops += 2;
      S(11, `<code>freq.put(${sum}, ${old} + 1)</code>: freq[${sum}] ${old} → <b>${old + 1}</b>. ${old ? "Same prefix sum thirumba vandhuchu (zero / negative numbers effect)." : "Pudhu key add aachu."} Lookup-ku apram dhaan put pannrom, illana k = 0-la empty subarray-a thappa count pannuvom.`,
        { views: views(i, { [sum]: "cur" }), vars: { i, sum, need, count, "map size": freq.size }, loop, ops, space: sp() });
    }

    S(13, `Answer: <b>${count}</b> subarray${count === 1 ? "" : "s"} sum ${k} tharudhu. ${n} elements-ku ${n} iterations mattum, map-la ${freq.size} keys.`,
      { views: views(n, {}, null, Object.fromEntries(arr.map((_, j) => [j, count ? "ok" : "dim"]))), vars: { sum, count, result: count }, ops, space: sp(),
        cx: `Time O(n): ovvoru element-kum O(1) map ops. Space O(n): worst case ${n + 1} distinct prefix sums.` });
    return S.frames;
  },
});
