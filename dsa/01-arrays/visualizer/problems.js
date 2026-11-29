/* =========================================================
 * Array problems: each problem has Tanglish explanation,
 * Java code and a generator that produces animation frames.
 *
 * Frame = {
 *   line:  code line number to highlight (1-based)
 *   msg:   Tanglish explanation of this step (HTML allowed)
 *   rows:  [{ label, data, ptr:{name:index}, hl:{index:cls}, view?, water?, addr? }]
 *   matrix:{ data:[[..]], hl:{"r,c":cls} }
 *   vars:  { name: value }
 *   moves: [{ row, from, to }]   -> animate value flying from -> to
 *   done:  true on the final answer
 * }
 * cls: cur | ok | bad | sel | swap | dim | empty
 * ========================================================= */

const clone = (o) => JSON.parse(JSON.stringify(o));
const R = (label, data, ptr = {}, hl = {}, opts = {}) => ({ label, data: data.slice(), ptr, hl, ...opts });
const span = (a, b, cls) => { const h = {}; for (let k = a; k <= b; k++) h[k] = cls; return h; };
const fmtMap = (m) => '{' + Object.entries(m).map(([k, v]) => `${k}→${v}`).join(', ') + '}';
const fmtArr = (a) => '[' + a.join(', ') + ']';
function recorder() {
  const frames = [];
  const S = (line, msg, o = {}) => frames.push(clone({ line, msg, ...o }));
  S.frames = frames;
  return S;
}
const allIn = (a, lo, hi) => a.every((x) => x >= lo && x <= hi);

const PROBLEMS = [
  /* ===================== BASICS ===================== */
  {
    id: 'insert', group: 'Basics', title: 'Insert at an Index', diff: 'Basic', pattern: 'Shifting',
    idea: `
      <p>Array-la ellaa elements-um <b>memory-la pakkathu pakkathula (contiguous)</b> irukkum. Adhanaala naduvula oru
      element insert pannanum na, andha position-la irundhu <b>right side la irukkura ellaa elements-aiyum oru step right-ku shift</b> pannanum.</p>
      <div class="box">🧠 Real life: Cinema queue-la naduvula oruthar nikkanum na, avangalukku pinnaadi irukkura ellaarum oru step pinnaadi poganum!</div>
      <ol><li>Kadaisi element-la irundhu start pannrom (illana values overwrite aagidum).</li>
      <li><code>arr[i+1] = arr[i]</code> — oru step right-ku copy.</li>
      <li>Gap vandhadhum <code>arr[pos] = val</code>.</li></ol>`,
    inputs: [
      { key: 'arr', label: 'arr', type: 'array', def: '10, 20, 30, 40, 50' },
      { key: 'pos', label: 'pos', type: 'number', def: '2' },
      { key: 'val', label: 'val', type: 'number', def: '99' },
    ],
    validate: (i) => (i.pos < 0 || i.pos > i.arr.length ? `pos 0 to ${i.arr.length} kulla irukkanum` : null),
    complexity: { time: 'O(n)', space: 'O(1)', notes: [
      'Access <code>arr[i]</code> = O(1) — address = base + i × size nu direct-aa calculate pannidalaam.',
      'Insert / delete naduvula = O(n) — shifting venum.',
      'End-la insert (ArrayList.add) = amortized O(1).'] },
    code: `void insert(int[] arr, int n, int pos, int val) {
  for (int i = n - 1; i >= pos; i--) {
    arr[i + 1] = arr[i];        // right shift
  }
  arr[pos] = val;
  n++;
}`,
    gen({ arr, pos, val }) {
      const S = recorder(); const n = arr.length; const d = [...arr, null];
      const row = (ptr, hl) => [R('arr', d, ptr, { [n]: 'empty', ...hl }, { addr: true })];
      S(1, `Array size n = ${n}, capacity ${n + 1}. Index <b>${pos}</b>-la <b>${val}</b> insert pannanum. Mudhalla gap create pannanum!`, { rows: row({}, {}), vars: { n, pos, val } });
      for (let i = n - 1; i >= pos; i--) {
        S(2, `i = ${i}. <code>i >= pos</code> (${i} >= ${pos}) true, so shift pannanum.`, { rows: row({ i }, { [i]: 'cur' }), vars: { n, pos, val, i } });
        d[i + 1] = d[i];
        S(3, `<code>arr[${i + 1}] = arr[${i}]</code> → ${d[i]} oru step right-ku move aagudhu ➡️`, { rows: [R('arr', d, { i }, { [i + 1]: 'swap', [i]: 'dim' }, { addr: true })], vars: { n, pos, val, i }, moves: [{ row: 0, from: i, to: i + 1 }] });
      }
      S(2, `i = ${pos - 1} < pos. Loop mudinjudhu. Index ${pos} ippo free-aa irukku!`, { rows: row({}, { [pos]: 'cur' }), vars: { n, pos, val } });
      d[pos] = val;
      S(5, `<code>arr[${pos}] = ${val}</code>. Insert aachu ✅`, { rows: [R('arr', d, { pos }, { [pos]: 'ok' }, { addr: true })], vars: { n, pos, val } });
      S(6, `n = ${n + 1}. Motham <b>${n - pos}</b> elements shift aachu → worst case <b>O(n)</b>.`, { rows: [R('arr', d, {}, { [pos]: 'ok' }, { addr: true })], vars: { n: n + 1, pos, val }, done: true });
      return S.frames;
    },
  },
  {
    id: 'delete', group: 'Basics', title: 'Delete at an Index', diff: 'Basic', pattern: 'Shifting',
    idea: `
      <p>Delete pannumbodhu andha position-la <b>gap (hole)</b> varum. Array contiguous-aa irukkanum, so
      right side elements ellaam <b>oru step left-ku shift</b> pannanum.</p>
      <div class="box">🧠 Queue-la oruthar velila poitaa, pinnaadi irukkura ellaarum oru step munnaadi varuvaanga.</div>
      <ol><li><code>i = pos</code> la irundhu start.</li><li><code>arr[i] = arr[i+1]</code>.</li><li>Size <code>n--</code>.</li></ol>`,
    inputs: [
      { key: 'arr', label: 'arr', type: 'array', def: '10, 20, 30, 40, 50, 60' },
      { key: 'pos', label: 'pos', type: 'number', def: '1' },
    ],
    validate: (i) => (i.pos < 0 || i.pos >= i.arr.length ? `pos 0 to ${i.arr.length - 1} kulla irukkanum` : null),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Kadaisi element delete = O(1).', 'Naduvula delete = O(n) shifting.', 'Order mukkiyam illana: kadaisi element-ai andha idathula pottu O(1)-la delete pannalaam!'] },
    code: `void delete(int[] arr, int n, int pos) {
  for (int i = pos; i < n - 1; i++) {
    arr[i] = arr[i + 1];        // left shift
  }
  n--;
}`,
    gen({ arr, pos }) {
      const S = recorder(); const n = arr.length; const d = [...arr];
      S(1, `Index <b>${pos}</b>-la irukkura <b>${d[pos]}</b> ah delete pannanum.`, { rows: [R('arr', d, { pos }, { [pos]: 'bad' }, { addr: true })], vars: { n, pos } });
      for (let i = pos; i < n - 1; i++) {
        S(2, `i = ${i}. <code>i < n-1</code> true. Right-la irukkura ${d[i + 1]} ah left-ku kondu varanum.`, { rows: [R('arr', d, { i }, { [i]: 'cur', [i + 1]: 'sel' }, { addr: true })], vars: { n, pos, i } });
        d[i] = d[i + 1];
        S(3, `<code>arr[${i}] = arr[${i + 1}]</code> → ${d[i]} oru step left ⬅️`, { rows: [R('arr', d, { i }, { [i]: 'swap' }, { addr: true })], vars: { n, pos, i }, moves: [{ row: 0, from: i + 1, to: i }] });
      }
      d[n - 1] = null;
      S(5, `n = ${n - 1}. Kadaisi slot ippo use-la illa. Delete done ✅`, { rows: [R('arr', d, {}, { ...span(0, n - 2, 'ok'), [n - 1]: 'empty' }, { addr: true })], vars: { n: n - 1, pos }, done: true });
      return S.frames;
    },
  },

  /* ===================== EASY ===================== */
  {
    id: 'two-sum', group: 'Easy', title: 'Two Sum', diff: 'Easy', pattern: 'Hash Map', lc: 'two-sum',
    idea: `
      <p>Rendu numbers add panni <b>target</b> varanum. Brute force: ellaa pair-um check → <b>O(n²)</b>. 😴</p>
      <p><b>Optimal trick:</b> Ovvoru number <code>x</code> ku, namakku venum <code>need = target − x</code>.
      Indha <code>need</code> munnaadi paathurukkoma nu <b>HashMap</b>-la O(1)-la check pannalaam!</p>
      <div class="box">🧠 Party-la "ennoda jodi yaaru?" nu kekkara maadhiri — paatha ellaaraiyum oru notebook (map)-la ezhudhi vechukkurom.</div>`,
    inputs: [
      { key: 'nums', label: 'nums', type: 'array', def: '3, 8, 11, 2, 7, 15' },
      { key: 'target', label: 'target', type: 'number', def: '9' },
    ],
    complexity: { time: 'O(n)', space: 'O(n)', notes: ['Brute force O(n²) solli, apram HashMap-ku optimise pannunga.', 'Sorted array-na two pointers use panni O(1) space-la mudikkalaam (Two Sum II).', 'Same element-ai rendu thadava use panna koodadhu — adhanaala check pannittu apram dhaan map-la podrom.'] },
    code: `int[] twoSum(int[] nums, int target) {
  Map<Integer, Integer> map = new HashMap<>();
  for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (map.containsKey(need))
      return new int[]{ map.get(need), i };
    map.put(nums[i], i);
  }
  return new int[]{};
}`,
    gen({ nums: a, target: t }) {
      const S = recorder(); const map = {};
      S(2, `Empty HashMap create pannrom. Idhu <b>value → index</b> store pannum.`, { rows: [R('nums', a)], vars: { target: t, map: fmtMap(map) } });
      for (let i = 0; i < a.length; i++) {
        const need = t - a[i];
        S(3, `i = ${i}. Ippo <b>nums[${i}] = ${a[i]}</b> ah paakrom.`, { rows: [R('nums', a, { i }, { [i]: 'cur' })], vars: { target: t, i, map: fmtMap(map) } });
        S(4, `need = ${t} − ${a[i]} = <b>${need}</b>. Indha ${need} munnaadi vandhurukka?`, { rows: [R('nums', a, { i }, { [i]: 'cur' })], vars: { target: t, i, need, map: fmtMap(map) } });
        if (need in map) {
          const j = map[need];
          S(6, `Super! 🎉 ${need} map-la irukku (index ${j}). ${a[j]} + ${a[i]} = ${t}. Answer = <b>[${j}, ${i}]</b>`, { rows: [R('nums', a, { j, i }, { [j]: 'ok', [i]: 'ok' })], vars: { target: t, i, need, map: fmtMap(map), answer: fmtArr([j, i]) }, done: true });
          return S.frames;
        }
        S(5, `${need} map-la illa ❌. Innum jodi kedaikkala.`, { rows: [R('nums', a, { i }, { [i]: 'cur' })], vars: { target: t, i, need, map: fmtMap(map) } });
        map[a[i]] = i;
        S(7, `<b>${a[i]} → ${i}</b> ah map-la store pannrom. Pinnaadi vara yaarukkaavadhu idhu jodi-aa irukkalaam.`, { rows: [R('nums', a, { i }, { ...span(0, i, 'sel') })], vars: { target: t, i, need, map: fmtMap(map) } });
      }
      S(9, `Ellaa element-um paathachu, pair kedaikkala 😕`, { rows: [R('nums', a, {}, span(0, a.length - 1, 'dim'))], vars: { target: t, map: fmtMap(map) }, done: true });
      return S.frames;
    },
  },
  {
    id: 'stock', group: 'Easy', title: 'Best Time to Buy and Sell Stock', diff: 'Easy', pattern: 'Running Min', lc: 'best-time-to-buy-and-sell-stock',
    idea: `
      <p>Oru naal vaanganum (buy), adhukku <b>apram</b> oru naal vikkanum (sell). Max profit enna?</p>
      <p><b>Trick:</b> Ovvoru naalum "<i>indha naal vittaa, ippo varaikkum irundha cheapest price-la vaangirundha evlo profit?</i>" nu kekkanum.
      Adhukku <code>minPrice</code> mattum track pannaa podhum — oru single pass!</p>
      <div class="box">🧠 Bars = daily price. 🟣 = ippo varaikkum cheapest buy day, 🟢 = best sell day.</div>`,
    inputs: [{ key: 'prices', label: 'prices', type: 'array', def: '7, 1, 5, 3, 6, 4' }],
    validate: (i) => (allIn(i.prices, 0, 999) ? null : 'Prices 0 to 999 kulla irukkanum'),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Idhu actually Kadane maadhiri dhaan — differences-oda max subarray.', 'Follow-ups: II (unlimited transactions → greedy), III/IV (k transactions → DP), cooldown (state machine DP).'] },
    code: `int maxProfit(int[] prices) {
  int minPrice = Integer.MAX_VALUE, maxProfit = 0;
  for (int i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice)
      minPrice = prices[i];               // cheaper day to buy
    else if (prices[i] - minPrice > maxProfit)
      maxProfit = prices[i] - minPrice;   // better day to sell
  }
  return maxProfit;
}`,
    gen({ prices: p }) {
      const S = recorder(); let min = Infinity, best = 0, buy = -1, bb = -1, bs = -1;
      const show = (i, extra = {}) => { const hl = {}; if (buy >= 0) hl[buy] = 'sel'; if (bs >= 0) { hl[bb] = 'sel'; hl[bs] = 'ok'; } if (i != null) hl[i] = hl[i] || 'cur'; Object.assign(hl, extra); const ptr = {}; if (i != null) ptr.i = i; if (buy >= 0) ptr.buy = buy; return [R('prices', p, ptr, hl, { view: 'bars' })]; };
      const V = (i) => ({ i, minPrice: min === Infinity ? '∞' : min, maxProfit: best, bestDeal: bs >= 0 ? `buy ${p[bb]} → sell ${p[bs]}` : '-' });
      S(2, `minPrice = ∞, maxProfit = 0. Innum edhuvum vaangala.`, { rows: show(null), vars: V('-') });
      for (let i = 0; i < p.length; i++) {
        S(3, `Day ${i}: price = <b>${p[i]}</b>.`, { rows: show(i), vars: V(i) });
        if (p[i] < min) {
          min = p[i]; buy = i;
          S(5, `${p[i]} < old minPrice. Idhu dhaan ippo varaikkum <b>cheapest</b> day! Buy day = ${i} 🟣`, { rows: show(i, { [i]: 'sel' }), vars: V(i) });
        } else if (p[i] - min > best) {
          best = p[i] - min; bb = buy; bs = i;
          S(7, `Profit = ${p[i]} − ${min} = <b>${best}</b>. Idhu pazhaya maxProfit-ai vida adhigam! Update 🟢`, { rows: show(i, { [i]: 'ok' }), vars: V(i) });
        } else {
          S(6, `Profit = ${p[i]} − ${min} = ${p[i] - min}. maxProfit (${best}) ai vida adhigam illa. Skip.`, { rows: show(i), vars: V(i) });
        }
      }
      S(9, `Answer = <b>${best}</b> ${bs >= 0 ? `(Day ${bb}-la ${p[bb]} ku vaangi, Day ${bs}-la ${p[bs]} ku vikkanum)` : '(Profit panna mudiyaadhu)'} ✅`, { rows: show(null), vars: V('-'), done: true });
      return S.frames;
    },
  },
  {
    id: 'move-zeroes', group: 'Easy', title: 'Move Zeroes', diff: 'Easy', pattern: 'Two Pointers (read/write)', lc: 'move-zeroes',
    idea: `
      <p>Ellaa <b>0</b>-vaiyum kadaisi-ku anuppanum, aana non-zero elements-oda <b>order maarakoodadhu</b>. Extra array use panna koodadhu.</p>
      <p><b>Trick:</b> Rendu pointers — <code>i</code> (read: ovvoru element-aiyum paakkum) and <code>j</code> (write: next non-zero enga pogaanum).
      Non-zero kedachaa <code>swap(i, j)</code> panni <code>j++</code>.</p>
      <div class="box">🧠 <code>j</code>-ku left side la eppovum non-zero mattum dhaan irukkum — idhu dhaan <b>invariant</b>.</div>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '0, 1, 0, 3, 12, 0, 5' }],
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Same read/write pattern: Remove Element, Remove Duplicates, Sort Colors.', 'Interviewer: "minimum writes?" nu kettaa — i != j irundhaa mattum swap pannunga.'] },
    code: `void moveZeroes(int[] nums) {
  int j = 0;                    // next non-zero position
  for (int i = 0; i < nums.length; i++) {
    if (nums[i] != 0) {
      swap(nums, i, j);
      j++;
    }
  }
}`,
    gen({ nums }) {
      const S = recorder(); const a = [...nums]; let j = 0;
      const hl = (x) => ({ ...span(0, j - 1, 'ok'), ...x });
      S(2, `j = 0. j-ku left-la irukkuradhu ellaam non-zero (ippo empty).`, { rows: [R('nums', a, { j })], vars: { j } });
      for (let i = 0; i < a.length; i++) {
        S(3, `i = ${i}, nums[i] = <b>${a[i]}</b>.`, { rows: [R('nums', a, { i, j }, hl({ [i]: 'cur' }))], vars: { i, j } });
        if (a[i] !== 0) {
          S(4, `${a[i]} non-zero ✅. Adhai j (${j}) position-ku anuppanum.`, { rows: [R('nums', a, { i, j }, hl({ [i]: 'cur', [j]: 'sel' }))], vars: { i, j } });
          [a[i], a[j]] = [a[j], a[i]];
          S(5, i === j ? `i == j, same place — swap pannaalum maatram illa.` : `swap(nums[${i}], nums[${j}]) 🔄`, { rows: [R('nums', a, { i, j }, hl({ [i]: 'swap', [j]: 'swap' }))], vars: { i, j }, moves: i === j ? [] : [{ row: 0, from: i, to: j }, { row: 0, from: j, to: i }] });
          j++;
          S(6, `j++ → j = ${j}.`, { rows: [R('nums', a, { i, j }, hl({}))], vars: { i, j } });
        } else {
          S(4, `0 kedachiruchu — skip. j nagaradhu, adhu 0-kaana idathulaye wait pannum.`, { rows: [R('nums', a, { i, j }, hl({ [i]: 'bad' }))], vars: { i, j } });
        }
      }
      S(9, `Done ✅ Result = <b>${fmtArr(a)}</b>. Non-zero order same, zeroes ellaam kadaisi-la.`, { rows: [R('nums', a, {}, { ...span(0, j - 1, 'ok'), ...span(j, a.length - 1, 'dim') })], vars: { j }, done: true });
      return S.frames;
    },
  },
  {
    id: 'remove-dups', group: 'Easy', title: 'Remove Duplicates from Sorted Array', diff: 'Easy', pattern: 'Two Pointers (read/write)', lc: 'remove-duplicates-from-sorted-array',
    idea: `
      <p>Array <b>sorted</b>-aa irukku. Duplicates remove panni unique elements-ai munnaadi vechu, count <code>k</code> return pannanum — in-place.</p>
      <p><b>Trick:</b> Sorted-na duplicates pakkathu pakkathula dhaan irukkum. <code>k</code> = next unique ezhudha vendiya idam.
      <code>nums[i] != nums[k-1]</code> na adhu pudhu unique!</p>`,
    inputs: [{ key: 'nums', label: 'nums (sorted)', type: 'array', def: '0, 0, 1, 1, 1, 2, 2, 3, 3, 4' }],
    validate: (i) => (i.nums.every((x, k) => k === 0 || i.nums[k - 1] <= x) ? null : 'Array sorted-aa irukkanum'),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Follow-up (II): oru element max 2 thadava allow → <code>nums[i] != nums[k-2]</code> nu maathina podhum.'] },
    code: `int removeDuplicates(int[] nums) {
  int k = 1;                    // next unique position
  for (int i = 1; i < nums.length; i++) {
    if (nums[i] != nums[k - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
}`,
    gen({ nums }) {
      const S = recorder(); const a = [...nums]; let k = 1;
      S(2, `k = 1. Mudhal element (${a[0]}) eppovum unique dhaan.`, { rows: [R('nums', a, { k }, { 0: 'ok' })], vars: { k } });
      for (let i = 1; i < a.length; i++) {
        S(3, `i = ${i}: nums[i] = <b>${a[i]}</b>, last unique nums[k-1] = <b>${a[k - 1]}</b>.`, { rows: [R('nums', a, { i, k }, { ...span(0, k - 1, 'ok'), [i]: 'cur' })], vars: { i, k } });
        if (a[i] !== a[k - 1]) {
          a[k] = a[i];
          S(5, `${a[i]} ≠ ${a[k - 1]} → pudhu unique! nums[${k}] = ${a[i]} ✍️`, { rows: [R('nums', a, { i, k }, { ...span(0, k, 'ok') })], vars: { i, k }, moves: i === k ? [] : [{ row: 0, from: i, to: k }] });
          k++;
          S(6, `k++ → ${k}.`, { rows: [R('nums', a, { i, k }, span(0, k - 1, 'ok'))], vars: { i, k } });
        } else {
          S(4, `${a[i]} == ${a[k - 1]} → duplicate. Skip 🚫`, { rows: [R('nums', a, { i, k }, { ...span(0, k - 1, 'ok'), [i]: 'bad' })], vars: { i, k } });
        }
      }
      S(9, `Answer k = <b>${k}</b>. Unique part = ${fmtArr(a.slice(0, k))} ✅ (meedhi irukkuradhu mukkiyam illa)`, { rows: [R('nums', a, {}, { ...span(0, k - 1, 'ok'), ...span(k, a.length - 1, 'dim') })], vars: { k }, done: true });
      return S.frames;
    },
  },
  {
    id: 'majority', group: 'Easy', title: 'Majority Element (Boyer–Moore)', diff: 'Easy', pattern: 'Voting', lc: 'majority-element',
    idea: `
      <p>n/2 thadava-ku mela vara element-ai kandupidikkanum. HashMap use panna O(n) space. <b>O(1) space</b> venum na?</p>
      <p><b>Boyer–Moore Voting:</b> Oru <code>candidate</code>, oru <code>count</code>. Same element vandhaa +1, vera element vandhaa −1 (rendu perum "cancel" aagiduvaanga).
      count 0 aanaa pudhu candidate.</p>
      <div class="box">🧠 Election maadhiri: majority party-ku 50%-ku mela votes irukku, so ellaa opposition-um cancel panninaalum avanga dhaan kadaisi-la nippaanga!</div>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '2, 2, 1, 1, 1, 2, 2' }],
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Majority irukkum nu guarantee illana, 2nd pass-la count verify pannanum.', 'n/3 version → Majority Element II (rendu candidates).'] },
    code: `int majorityElement(int[] nums) {
  int candidate = 0, count = 0;
  for (int num : nums) {
    if (count == 0)
      candidate = num;
    count += (num == candidate) ? 1 : -1;
  }
  return candidate;
}`,
    gen({ nums: a }) {
      const S = recorder(); let cand = '-', count = 0;
      S(2, `candidate = none, count = 0.`, { rows: [R('nums', a)], vars: { candidate: cand, count } });
      for (let i = 0; i < a.length; i++) {
        S(3, `Next vote: <b>${a[i]}</b>.`, { rows: [R('nums', a, { i }, { ...span(0, i - 1, 'dim'), [i]: 'cur' })], vars: { candidate: cand, count } });
        if (count === 0) { cand = a[i]; S(5, `count 0 aayiduchu → <b>${a[i]}</b> pudhu candidate 👑`, { rows: [R('nums', a, { i }, { ...span(0, i - 1, 'dim'), [i]: 'sel' })], vars: { candidate: cand, count } }); }
        if (a[i] === cand) { count++; S(6, `${a[i]} == candidate → support! count = <b>${count}</b> ⬆️`, { rows: [R('nums', a, { i }, { ...span(0, i - 1, 'dim'), [i]: 'ok' })], vars: { candidate: cand, count } }); }
        else { count--; S(6, `${a[i]} ≠ candidate (${cand}) → cancel! count = <b>${count}</b> ⬇️`, { rows: [R('nums', a, { i }, { ...span(0, i - 1, 'dim'), [i]: 'bad' })], vars: { candidate: cand, count } }); }
      }
      const hl = {}; a.forEach((x, k) => { hl[k] = x === cand ? 'ok' : 'dim'; });
      S(8, `Majority element = <b>${cand}</b> 🏆`, { rows: [R('nums', a, {}, hl)], vars: { candidate: cand, count }, done: true });
      return S.frames;
    },
  },
  {
    id: 'missing', group: 'Easy', title: 'Missing Number', diff: 'Easy', pattern: 'Math / XOR', lc: 'missing-number',
    idea: `
      <p><code>0..n</code> la irundhu n numbers irukku, oru number missing. Adhu enna?</p>
      <p><b>Trick:</b> 0 to n sum = <code>n(n+1)/2</code>. Adhula irundhu array sum-ai kazhicha missing number kedaikkum!</p>
      <div class="box">🧠 Overflow bayam irundhaa XOR use pannalaam: <code>x ^ x = 0</code>, so ellaa index & value-aiyum XOR panna missing mattum meedhi irukkum.</div>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '3, 0, 1, 5, 2' }],
    validate: (i) => { const n = i.nums.length; const s = new Set(i.nums); return s.size === n && allIn(i.nums, 0, n) ? null : `0..${n} kulla distinct numbers kudunga`; },
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Sorting O(n log n), HashSet O(n) space — both optimal illa.', 'XOR version overflow-safe.'] },
    code: `int missingNumber(int[] nums) {
  int n = nums.length;
  int expected = n * (n + 1) / 2;
  int sum = 0;
  for (int x : nums) sum += x;
  return expected - sum;
}`,
    gen({ nums: a }) {
      const S = recorder(); const n = a.length; const exp = (n * (n + 1)) / 2; let sum = 0;
      S(2, `n = ${n}. So numbers 0 to ${n} irukkanum.`, { rows: [R('nums', a)], vars: { n } });
      S(3, `expected = ${n} × ${n + 1} / 2 = <b>${exp}</b> (0+1+…+${n}).`, { rows: [R('nums', a)], vars: { n, expected: exp } });
      for (let i = 0; i < n; i++) {
        sum += a[i];
        S(5, `sum += ${a[i]} → sum = <b>${sum}</b>`, { rows: [R('nums', a, { i }, { ...span(0, i - 1, 'sel'), [i]: 'cur' })], vars: { n, expected: exp, sum } });
      }
      S(6, `Missing = ${exp} − ${sum} = <b>${exp - sum}</b> ✅`, { rows: [R('nums', a, {}, span(0, n - 1, 'ok'))], vars: { n, expected: exp, sum, answer: exp - sum }, done: true });
      return S.frames;
    },
  },

  /* ===================== MEDIUM ===================== */
  {
    id: 'kadane', group: 'Medium', title: 'Maximum Subarray (Kadane)', diff: 'Medium', pattern: 'Kadane', lc: 'maximum-subarray',
    idea: `
      <p>Contiguous subarray-la max sum enna? Brute force: ellaa subarray → O(n²).</p>
      <p><b>Kadane's idea:</b> Running sum <code>cur</code> negative aayiduchaa, adhu pinnaadi varra ellaarukkum <b>baggage</b> — throw pannidunga (cur = 0) and fresh-aa start pannunga!</p>
      <div class="box">🧠 Loss-la irukkura business-ai continue pannaama pudhusaa start panra maadhiri. 🟣 = current window, 🟢 = best window.</div>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '-2, 1, -3, 4, -1, 2, 1, -5, 4' }],
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['All negative array-la answer = biggest negative number (best = MIN_VALUE la start pannradhu adhukku dhaan).', 'Follow-ups: subarray indices return pannunga, circular array (Max Sum Circular Subarray), max product (next problem).'] },
    code: `int maxSubArray(int[] nums) {
  int cur = 0, best = Integer.MIN_VALUE;
  for (int i = 0; i < nums.length; i++) {
    if (cur < 0) cur = 0;       // drop negative baggage
    cur += nums[i];
    best = Math.max(best, cur);
  }
  return best;
}`,
    gen({ nums: a }) {
      const S = recorder(); let cur = 0, best = -Infinity, s = 0, bs = -1, be = -1;
      const rows = (i, extra = {}) => { const hl = {}; if (bs >= 0) Object.assign(hl, span(bs, be, 'ok')); if (i != null) Object.assign(hl, span(s, i, 'sel')); Object.assign(hl, extra); return [R('nums', a, i != null ? { s, i } : {}, hl)]; };
      const V = (i) => ({ i, cur, best: best === -Infinity ? '-∞' : best, bestRange: bs >= 0 ? `[${bs}..${be}]` : '-' });
      S(2, `cur = 0, best = −∞.`, { rows: rows(null), vars: V('-') });
      for (let i = 0; i < a.length; i++) {
        if (cur < 0) { S(4, `cur = ${cur} negative 😬 → baggage! cur = 0, new start s = ${i}.`, { rows: rows(null, { [i]: 'cur' }), vars: V(i) }); cur = 0; s = i; }
        cur += a[i];
        S(5, `cur += ${a[i]} → cur = <b>${cur}</b> (window [${s}..${i}])`, { rows: rows(i, { [i]: 'cur' }), vars: V(i) });
        if (cur > best) { best = cur; bs = s; be = i; S(6, `cur (${cur}) > best → best = <b>${best}</b> 🟢`, { rows: rows(i), vars: V(i) }); }
        else S(6, `cur (${cur}) ≤ best (${best}) → best maaradhu.`, { rows: rows(i), vars: V(i) });
      }
      S(8, `Max subarray sum = <b>${best}</b>, subarray = ${fmtArr(a.slice(bs, be + 1))} ✅`, { rows: [R('nums', a, {}, span(bs, be, 'ok'))], vars: V('-'), done: true });
      return S.frames;
    },
  },
  {
    id: 'sort-colors', group: 'Medium', title: 'Sort Colors (Dutch National Flag)', diff: 'Medium', pattern: '3 Pointers', lc: 'sort-colors',
    idea: `
      <p>0, 1, 2 mattum irukkura array-ai <b>one pass, O(1) space</b>-la sort pannanum.</p>
      <p><b>3 pointers:</b></p>
      <ul><li><code>[0 .. low-1]</code> = ellaam 0</li><li><code>[low .. mid-1]</code> = ellaam 1</li><li><code>[mid .. high]</code> = innum paakala ❓</li><li><code>[high+1 .. n-1]</code> = ellaam 2</li></ul>
      <p>nums[mid] 0 → low kooda swap, 1 → just mid++, 2 → high kooda swap (mid nagaradhu! pudhusaa vandha value-ai check pannanum).</p>`,
    inputs: [{ key: 'nums', label: 'nums (0/1/2)', type: 'array', def: '2, 0, 2, 1, 1, 0, 1, 2, 0' }],
    validate: (i) => (allIn(i.nums, 0, 2) ? null : '0, 1, 2 mattum kudunga'),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Counting sort (2 pass) kooda work aagum, aana interviewer one-pass kekkuvaanga.', 'Common bug: 2-ai swap pannumbodhu mid++ panniduradhu.'] },
    code: `void sortColors(int[] nums) {
  int low = 0, mid = 0, high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] == 0) {
      swap(nums, low++, mid++);
    } else if (nums[mid] == 1) {
      mid++;
    } else {
      swap(nums, mid, high--);
    }
  }
}`,
    gen({ nums }) {
      const S = recorder(); const a = [...nums]; let low = 0, mid = 0, high = a.length - 1;
      const hl = (x = {}) => { const h = {}; for (let k = 0; k < a.length; k++) h[k] = k < low ? 'ok' : k < mid ? 'sel' : k > high ? 'swap' : ''; return { ...h, ...x }; };
      const row = (x, moves) => ({ rows: [R('nums', a, { low, mid, high }, hl(x))], vars: { low, mid, high }, moves });
      S(2, `low = 0, mid = 0, high = ${high}. Ellaame innum paakaadha region ❓`, row());
      while (mid <= high) {
        S(3, `mid (${mid}) <= high (${high}). nums[mid] = <b>${a[mid]}</b>.`, row({ [mid]: 'cur' }));
        if (a[mid] === 0) {
          const l = low, m = mid; [a[l], a[m]] = [a[m], a[l]]; low++; mid++;
          S(5, `0 → left side ku! swap(low=${l}, mid=${m}), low++ mid++ 🔄`, row({}, l === m ? [] : [{ row: 0, from: l, to: m }, { row: 0, from: m, to: l }]));
        } else if (a[mid] === 1) {
          mid++; S(7, `1 → already correct middle zone. mid++ ➡️`, row());
        } else {
          const m = mid, h = high; [a[m], a[h]] = [a[h], a[m]]; high--;
          S(9, `2 → right side ku! swap(mid=${m}, high=${h}), high--. ⚠️ mid nagaradhu — vandha ${a[m]} ah innum check pannanum.`, row({}, m === h ? [] : [{ row: 0, from: m, to: h }, { row: 0, from: h, to: m }]));
        }
      }
      S(12, `mid > high → done! Sorted = <b>${fmtArr(a)}</b> ✅ 🟢0 🟣1 🟠2`, { ...row(), done: true });
      return S.frames;
    },
  },
  {
    id: 'rotate', group: 'Medium', title: 'Rotate Array', diff: 'Medium', pattern: 'Reversal', lc: 'rotate-array',
    idea: `
      <p>Array-ai <b>k steps right</b>-ku rotate pannanum, O(1) extra space-la.</p>
      <p><b>Reversal trick (3 steps):</b></p>
      <ol><li>Full array reverse</li><li>Mudhal k elements reverse</li><li>Meedhi n−k elements reverse</li></ol>
      <div class="box">🧠 [1,2,3,4,5,6,7], k=3 → reverse all [7,6,5,4,3,2,1] → first 3 [5,6,7,4,3,2,1] → rest [5,6,7,1,2,3,4] ✨</div>`,
    inputs: [
      { key: 'nums', label: 'nums', type: 'array', def: '1, 2, 3, 4, 5, 6, 7' },
      { key: 'k', label: 'k', type: 'number', def: '3' },
    ],
    validate: (i) => (i.k < 0 ? 'k >= 0 venum' : null),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['k > n aagalaam — k % n marakkaadheenga!', 'Extra array use panna: ans[(i+k)%n] = nums[i] → O(n) space.', 'Left rotate-na: first n−k, last k reverse order maathunga.'] },
    code: `void rotate(int[] nums, int k) {
  int n = nums.length;
  k = k % n;
  reverse(nums, 0, n - 1);      // 1. full reverse
  reverse(nums, 0, k - 1);      // 2. first k
  reverse(nums, k, n - 1);      // 3. remaining
}
void reverse(int[] a, int l, int r) {
  while (l < r) swap(a, l++, r--);
}`,
    gen({ nums, k: k0 }) {
      const S = recorder(); const a = [...nums]; const n = a.length; const k = k0 % n;
      S(3, `k = ${k0} % ${n} = <b>${k}</b>.`, { rows: [R('nums', a)], vars: { n, k } });
      const rev = (l, r, line, label) => {
        S(line, `<b>${label}</b>: reverse(${l}, ${r})`, { rows: [R('nums', a, l <= r ? { l, r } : {}, span(l, r, 'sel'))], vars: { n, k, l, r } });
        while (l < r) {
          [a[l], a[r]] = [a[r], a[l]];
          S(9, `swap(${l}, ${r}) → ${a[l]} ⇄ ${a[r]}`, { rows: [R('nums', a, { l, r }, { ...span(l, r, 'sel'), [l]: 'swap', [r]: 'swap' })], vars: { n, k, l, r }, moves: [{ row: 0, from: l, to: r }, { row: 0, from: r, to: l }] });
          l++; r--;
        }
      };
      rev(0, n - 1, 4, 'Step 1 – full reverse');
      rev(0, k - 1, 5, 'Step 2 – first k reverse');
      rev(k, n - 1, 6, 'Step 3 – remaining reverse');
      S(7, `Rotated ✅ <b>${fmtArr(a)}</b>`, { rows: [R('nums', a, {}, span(0, n - 1, 'ok'))], vars: { n, k }, done: true });
      return S.frames;
    },
  },
  {
    id: 'product', group: 'Medium', title: 'Product of Array Except Self', diff: 'Medium', pattern: 'Prefix / Suffix', lc: 'product-of-array-except-self',
    idea: `
      <p>Ovvoru index-kum, adha thavira matha ellaa elements-oda product venum. <b>Division use panna koodadhu</b>, O(n) time.</p>
      <p><b>Trick:</b> answer[i] = (left-la irukkura ellaa product) × (right-la irukkura ellaa product).</p>
      <ol><li>Left → right pass: <code>ans[i] = ans[i-1] × nums[i-1]</code> (prefix product)</li>
      <li>Right → left pass: <code>right</code> variable-la suffix product vechu <code>ans[i] *= right</code></li></ol>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '1, 2, 3, 4, 5' }],
    complexity: { time: 'O(n)', space: 'O(1) extra (output array count aagaadhu)', notes: ['Division use panna zero irundhaa problem — adhaan interviewer allow panna maattaanga.', 'Rendu separate prefix/suffix arrays use pannaa O(n) space — first solution-aa solli, apram optimise pannunga.'] },
    code: `int[] productExceptSelf(int[] nums) {
  int n = nums.length;
  int[] ans = new int[n];
  ans[0] = 1;
  for (int i = 1; i < n; i++)
    ans[i] = ans[i - 1] * nums[i - 1];   // left product
  int right = 1;
  for (int i = n - 1; i >= 0; i--) {
    ans[i] = ans[i] * right;             // × right product
    right = right * nums[i];
  }
  return ans;
}`,
    gen({ nums: a }) {
      const S = recorder(); const n = a.length; const ans = Array(n).fill(null);
      const rows = (pa, pb, ha, hb) => [R('nums', a, pa, ha), R('ans', ans, pb, hb)];
      ans[0] = 1;
      S(4, `ans[0] = 1 — index 0-ku left-la yaarum illa.`, { rows: rows({}, { i: 0 }, {}, { 0: 'ok' }), vars: {} });
      for (let i = 1; i < n; i++) {
        ans[i] = ans[i - 1] * a[i - 1];
        S(6, `<b>Pass 1 (left):</b> ans[${i}] = ans[${i - 1}] × nums[${i - 1}] = ${ans[i - 1]} × ${a[i - 1]} = <b>${ans[i]}</b>`, { rows: rows({ i }, { i }, span(0, i - 1, 'sel'), { [i]: 'cur' }), vars: { i } });
      }
      let right = 1;
      S(7, `Ippo ans[i] = left side product. Pass 2: right = 1.`, { rows: rows({}, {}, {}, {}), vars: { right } });
      for (let i = n - 1; i >= 0; i--) {
        const old = ans[i]; ans[i] = old * right;
        S(9, `<b>Pass 2 (right):</b> ans[${i}] = ${old} × right(${right}) = <b>${ans[i]}</b>`, { rows: rows({ i }, { i }, span(i + 1, n - 1, 'sel'), { ...span(i + 1, n - 1, 'ok'), [i]: 'cur' }), vars: { i, right } });
        right *= a[i];
        S(10, `right = right × nums[${i}] = <b>${right}</b>`, { rows: rows({ i }, { i }, span(i, n - 1, 'sel'), span(i, n - 1, 'ok')), vars: { i, right } });
      }
      S(12, `Answer = <b>${fmtArr(ans)}</b> ✅`, { rows: rows({}, {}, {}, span(0, n - 1, 'ok')), vars: { right }, done: true });
      return S.frames;
    },
  },
  {
    id: 'next-perm', group: 'Medium', title: 'Next Permutation', diff: 'Medium', pattern: 'Observation', lc: 'next-permutation',
    idea: `
      <p>Lexicographically <b>next bigger</b> arrangement venum (illana smallest-ku poganum).</p>
      <ol><li>Right-la irundhu, <b>mudhal dip</b> kandupidi: <code>nums[i] &lt; nums[i+1]</code> (idhu dhaan "break point" i).</li>
      <li>Right side-la, nums[i]-ai vida <b>just bigger</b> element j kandupidi (right-la irundhu first bigger).</li>
      <li>swap(i, j).</li><li>i+1 la irundhu end varaikkum <b>reverse</b> (adhu descending-aa irukku, ascending aakkanum).</li></ol>
      <div class="box">🧠 Number 1 2 3 → 1 3 2 → 2 1 3 … ippadi dictionary order-la next.</div>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '1, 3, 5, 4, 2' }],
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Full descending array (5 4 3 2 1) → i = −1 → full reverse = smallest permutation.', 'Ellaa permutations generate panni sort panradhu O(n!·n) — sollave koodadhu 😅'] },
    code: `void nextPermutation(int[] nums) {
  int i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    int j = nums.length - 1;
    while (nums[j] <= nums[i]) j--;
    swap(nums, i, j);
  }
  reverse(nums, i + 1, nums.length - 1);
}`,
    gen({ nums }) {
      const S = recorder(); const a = [...nums]; const n = a.length; let i = n - 2;
      S(2, `Right side-la irundhu dip thedurom. i = ${i}.`, { rows: [R('nums', a, { i }, { [i]: 'cur', [i + 1]: 'cur' })], vars: { i } });
      while (i >= 0 && a[i] >= a[i + 1]) {
        S(3, `nums[${i}] = ${a[i]} >= nums[${i + 1}] = ${a[i + 1]} → dip illa, i--.`, { rows: [R('nums', a, { i }, { ...span(i + 1, n - 1, 'sel'), [i]: 'cur' })], vars: { i } });
        i--;
      }
      if (i >= 0) {
        S(4, `Dip kedachiruchu! nums[${i}] = <b>${a[i]}</b> < nums[${i + 1}] = ${a[i + 1]}. Break point i = ${i} 📍`, { rows: [R('nums', a, { i }, { ...span(i + 1, n - 1, 'sel'), [i]: 'bad' })], vars: { i } });
        let j = n - 1;
        while (a[j] <= a[i]) {
          S(6, `nums[${j}] = ${a[j]} <= ${a[i]} → j--.`, { rows: [R('nums', a, { i, j }, { ...span(i + 1, n - 1, 'sel'), [i]: 'bad', [j]: 'cur' })], vars: { i, j } });
          j--;
        }
        S(6, `nums[${j}] = <b>${a[j]}</b> > ${a[i]} → idhu dhaan just-bigger element ✅`, { rows: [R('nums', a, { i, j }, { ...span(i + 1, n - 1, 'sel'), [i]: 'bad', [j]: 'ok' })], vars: { i, j } });
        [a[i], a[j]] = [a[j], a[i]];
        S(7, `swap(${i}, ${j}) 🔄`, { rows: [R('nums', a, { i, j }, { ...span(i + 1, n - 1, 'sel'), [i]: 'swap', [j]: 'swap' })], vars: { i, j }, moves: [{ row: 0, from: i, to: j }, { row: 0, from: j, to: i }] });
      } else {
        S(4, `Dip-e illa — idhu biggest permutation. Full reverse panni smallest aakkurom.`, { rows: [R('nums', a, {}, span(0, n - 1, 'sel'))], vars: { i } });
      }
      let l = i + 1, r = n - 1;
      S(9, `Ippo index ${l} to ${r} reverse pannanum (descending → ascending).`, { rows: [R('nums', a, l <= r ? { l, r } : {}, span(l, r, 'sel'))], vars: { i, l, r } });
      while (l < r) {
        [a[l], a[r]] = [a[r], a[l]];
        S(9, `swap(${l}, ${r})`, { rows: [R('nums', a, { l, r }, { ...span(i + 1, n - 1, 'sel'), [l]: 'swap', [r]: 'swap' })], vars: { i, l, r }, moves: [{ row: 0, from: l, to: r }, { row: 0, from: r, to: l }] });
        l++; r--;
      }
      S(10, `Next permutation = <b>${fmtArr(a)}</b> ✅`, { rows: [R('nums', a, {}, span(0, n - 1, 'ok'))], vars: {}, done: true });
      return S.frames;
    },
  },
  {
    id: 'majority-2', group: 'Medium', title: 'Majority Element II (> n/3)', diff: 'Medium', pattern: 'Voting', lc: 'majority-element-ii',
    idea: `
      <p>n/3 thadava-ku mela vara elements ellaam venum. <b>Maximum 2 elements</b> dhaan appadi irukka mudiyum (3 per n/3-ku mela irundhaa total n-ai thaandidum!).</p>
      <p><b>Extended Boyer–Moore:</b> 2 candidates, 2 counts. Moonu different elements vandhaa moonaiyum cancel pannidurom.
      Kadaisi-la <b>2nd pass</b>-la verify pannanum.</p>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '1, 2, 3, 1, 2, 1, 2, 4' }],
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Verify pass compulsory — candidates confirm aagadhu without counting.', 'General n/k → k−1 candidates.'] },
    code: `List<Integer> majorityElement(int[] nums) {
  int c1 = 0, c2 = 1, cnt1 = 0, cnt2 = 0;
  for (int x : nums) {
    if (x == c1) cnt1++;
    else if (x == c2) cnt2++;
    else if (cnt1 == 0) { c1 = x; cnt1 = 1; }
    else if (cnt2 == 0) { c2 = x; cnt2 = 1; }
    else { cnt1--; cnt2--; }
  }
  // 2nd pass: verify count > n/3
  cnt1 = 0; cnt2 = 0;
  for (int x : nums) { if (x == c1) cnt1++; else if (x == c2) cnt2++; }
  List<Integer> res = new ArrayList<>();
  if (cnt1 > nums.length / 3) res.add(c1);
  if (cnt2 > nums.length / 3) res.add(c2);
  return res;
}`,
    gen({ nums: a }) {
      const S = recorder(); let c1 = 0, c2 = 1, n1 = 0, n2 = 0; const n = a.length;
      const V = () => ({ c1, cnt1: n1, c2, cnt2: n2 });
      const rw = (i, cls) => [R('nums', a, { i }, { ...span(0, i - 1, 'dim'), [i]: cls })];
      S(2, `c1 = 0, c2 = 1 (dummy distinct values), counts = 0.`, { rows: [R('nums', a)], vars: V() });
      a.forEach((x, i) => {
        if (x === c1) { n1++; S(4, `${x} == c1 → cnt1 = ${n1} ⬆️`, { rows: rw(i, 'ok'), vars: V() }); }
        else if (x === c2) { n2++; S(5, `${x} == c2 → cnt2 = ${n2} ⬆️`, { rows: rw(i, 'ok'), vars: V() }); }
        else if (n1 === 0) { c1 = x; n1 = 1; S(6, `cnt1 = 0 → c1 = <b>${x}</b> 👑`, { rows: rw(i, 'sel'), vars: V() }); }
        else if (n2 === 0) { c2 = x; n2 = 1; S(7, `cnt2 = 0 → c2 = <b>${x}</b> 👑`, { rows: rw(i, 'sel'), vars: V() }); }
        else { n1--; n2--; S(8, `${x} rendu candidate-um illa → moonu perum cancel! cnt1 = ${n1}, cnt2 = ${n2} ⬇️`, { rows: rw(i, 'bad'), vars: V() }); }
      });
      const f1 = a.filter((x) => x === c1).length, f2 = a.filter((x) => x === c2).length;
      n1 = f1; n2 = f2;
      const hl = {}; a.forEach((x, k) => { hl[k] = x === c1 || x === c2 ? 'sel' : 'dim'; });
      S(12, `Verify pass: ${c1} → ${f1} times, ${c2} → ${f2} times. Need > ${n} / 3 = ${Math.floor(n / 3)}.`, { rows: [R('nums', a, {}, hl)], vars: V() });
      const res = []; if (f1 > Math.floor(n / 3)) res.push(c1); if (f2 > Math.floor(n / 3)) res.push(c2);
      const hl2 = {}; a.forEach((x, k) => { hl2[k] = res.includes(x) ? 'ok' : 'dim'; });
      S(16, `Answer = <b>${fmtArr(res)}</b> ✅`, { rows: [R('nums', a, {}, hl2)], vars: { ...V(), result: fmtArr(res) }, done: true });
      return S.frames;
    },
  },
  {
    id: 'find-dup', group: 'Medium', title: 'Find the Duplicate Number', diff: 'Medium', pattern: "Floyd's Cycle", lc: 'find-the-duplicate-number',
    idea: `
      <p>n+1 numbers, values 1..n. Oru number repeat aagudhu. <b>Array modify panna koodadhu, O(1) space.</b></p>
      <p><b>Brain-twister trick:</b> Array-ai linked list maadhiri paarunga: <code>i → nums[i]</code>. Duplicate value irukkradhaala rendu index ore node-ku point pannum → <b>cycle</b>! Cycle start = duplicate.</p>
      <ol><li>Phase 1: slow 1 step, fast 2 steps — meet aagura varaikkum.</li><li>Phase 2: slow-ai start-ku reset, rendu perum 1 step — meet aagura idam = answer.</li></ol>`,
    inputs: [{ key: 'nums', label: 'nums (values 1..n, length n+1)', type: 'array', def: '1, 3, 4, 2, 2' }],
    validate: (i) => (allIn(i.nums, 1, i.nums.length - 1) ? null : `Values 1 to ${i.nums.length - 1} kulla irukkanum`),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['HashSet → O(n) space, sorting → array modify aagum. Rendum constraints break pannum.', 'Binary search on value range (count ≤ mid) → O(n log n) alternative.', 'Same Floyd idea → Linked List Cycle II.'] },
    code: `int findDuplicate(int[] nums) {
  int slow = nums[0], fast = nums[0];
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow != fast);
  slow = nums[0];
  while (slow != fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}`,
    gen({ nums: a }) {
      const S = recorder(); let slow = a[0], fast = a[0];
      const rw = (hl = {}) => [R('nums', a, { slow, fast }, hl)];
      S(2, `slow = fast = nums[0] = ${a[0]}. (Pointer = index; nums[index] = next index.)`, { rows: rw(), vars: { slow, fast } });
      let guard = 0;
      do {
        slow = a[slow]; fast = a[a[fast]];
        S(5, `<b>Phase 1:</b> slow → ${slow} (1 step), fast → ${fast} (2 steps). 🐢🐇`, { rows: rw({ [slow]: 'sel', [fast]: 'cur' }), vars: { slow, fast } });
      } while (slow !== fast && ++guard < 50);
      S(6, `slow == fast == ${slow} → cycle-kulla meet aanaanga! 🤝`, { rows: rw({ [slow]: 'ok' }), vars: { slow, fast } });
      slow = a[0];
      S(7, `<b>Phase 2:</b> slow-ai start (${slow}) ku reset. Ippo rendu perum 1 step.`, { rows: rw({ [slow]: 'sel', [fast]: 'cur' }), vars: { slow, fast } });
      while (slow !== fast && ++guard < 100) {
        slow = a[slow]; fast = a[fast];
        S(10, `slow → ${slow}, fast → ${fast}.`, { rows: rw({ [slow]: 'sel', [fast]: 'cur' }), vars: { slow, fast } });
      }
      const hl = {}; a.forEach((x, k) => { if (x === slow) hl[k] = 'ok'; });
      S(12, `Meet at <b>${slow}</b> → duplicate = <b>${slow}</b> ✅ (green boxes-la adhu irukku)`, { rows: [R('nums', a, {}, hl)], vars: { slow, fast, answer: slow }, done: true });
      return S.frames;
    },
  },
  {
    id: 'all-dups', group: 'Medium', title: 'Find All Duplicates in an Array', diff: 'Medium', pattern: 'Index Marking', lc: 'find-all-duplicates-in-an-array',
    idea: `
      <p>Values 1..n, sila elements 2 thadava varudhu. Ellaa duplicates-um venum — O(n) time, <b>O(1) extra space</b>.</p>
      <p><b>Trick: Array-ve oru HashSet!</b> Value <code>x</code> paatha, index <code>x−1</code>-la irukkura number-ai <b>negative</b> aakkunga (visited mark).
      Already negative-aa irundhaa → x munnaadiye vandhuruchu → duplicate!</p>`,
    inputs: [{ key: 'nums', label: 'nums (1..n)', type: 'array', def: '4, 3, 2, 7, 8, 2, 3, 1' }],
    validate: (i) => (allIn(i.nums, 1, i.nums.length) ? null : `Values 1 to ${i.nums.length} kulla irukkanum`),
    complexity: { time: 'O(n)', space: 'O(1) extra', notes: ['abs() marakkaadheenga — value already negative-aa maari irukkalaam.', 'Same trick: Find All Numbers Disappeared, First Missing Positive.'] },
    code: `List<Integer> findDuplicates(int[] nums) {
  List<Integer> res = new ArrayList<>();
  for (int i = 0; i < nums.length; i++) {
    int idx = Math.abs(nums[i]) - 1;
    if (nums[idx] < 0) res.add(idx + 1);   // already visited
    else nums[idx] = -nums[idx];           // mark visited
  }
  return res;
}`,
    gen({ nums }) {
      const S = recorder(); const a = [...nums]; const res = [];
      const neg = () => { const h = {}; a.forEach((x, k) => { if (x < 0) h[k] = 'sel'; }); return h; };
      S(2, `res = []. 🟣 negative box = "index+1 value already paathachu".`, { rows: [R('nums', a)], vars: { res: fmtArr(res) } });
      for (let i = 0; i < a.length; i++) {
        const v = Math.abs(a[i]), idx = v - 1;
        S(4, `i = ${i}: |nums[i]| = ${v} → check index <b>${idx}</b>.`, { rows: [R('nums', a, { i, idx }, { ...neg(), [i]: 'cur' })], vars: { i, idx, res: fmtArr(res) } });
        if (a[idx] < 0) {
          res.push(v);
          S(5, `nums[${idx}] already negative → <b>${v}</b> duplicate! 🎯`, { rows: [R('nums', a, { i, idx }, { ...neg(), [idx]: 'bad' })], vars: { i, idx, res: fmtArr(res) } });
        } else {
          a[idx] = -a[idx];
          S(6, `nums[${idx}] positive → negative aakkurom (${a[idx]}). "${v} paathachu" ✍️`, { rows: [R('nums', a, { i, idx }, { ...neg(), [idx]: 'swap' })], vars: { i, idx, res: fmtArr(res) } });
        }
      }
      S(8, `Duplicates = <b>${fmtArr(res)}</b> ✅`, { rows: [R('nums', a, {}, neg())], vars: { res: fmtArr(res) }, done: true });
      return S.frames;
    },
  },
  {
    id: 'spiral', group: 'Medium', title: 'Spiral Matrix', diff: 'Medium', pattern: 'Matrix Boundaries', lc: 'spiral-matrix',
    idea: `
      <p>Matrix-ai <b>spiral order</b>-la (→ ↓ ← ↑) print pannanum.</p>
      <p><b>4 boundaries</b> vechukkonga: <code>top, bottom, left, right</code>. Ovvoru side mudinjadhum andha boundary-ai ulla nagathunga.</p>
      <ol><li>top row: left → right, top++</li><li>right col: top → bottom, right--</li><li>bottom row: right → left, bottom-- (top ≤ bottom irundhaa)</li><li>left col: bottom → top, left++ (left ≤ right irundhaa)</li></ol>`,
    inputs: [{ key: 'm', label: 'matrix (rows ; separated)', type: 'matrix', def: '1,2,3,4; 5,6,7,8; 9,10,11,12' }],
    complexity: { time: 'O(m·n)', space: 'O(1) extra', notes: ['Single row / single column matrix-la duplicate varaama irukka andha 2 if-checks mukkiyam.', 'Related: Spiral Matrix II (fill 1..n²), Rotate Image.'] },
    code: `List<Integer> spiralOrder(int[][] m) {
  List<Integer> res = new ArrayList<>();
  int top = 0, bottom = m.length - 1;
  int left = 0, right = m[0].length - 1;
  while (top <= bottom && left <= right) {
    for (int j = left; j <= right; j++) res.add(m[top][j]);
    top++;
    for (int i = top; i <= bottom; i++) res.add(m[i][right]);
    right--;
    if (top <= bottom) {
      for (int j = right; j >= left; j--) res.add(m[bottom][j]);
      bottom--;
    }
    if (left <= right) {
      for (int i = bottom; i >= top; i--) res.add(m[i][left]);
      left++;
    }
  }
  return res;
}`,
    gen({ m }) {
      const S = recorder(); const R_ = m.length, C = m[0].length; let top = 0, bottom = R_ - 1, left = 0, right = C - 1; const res = []; const seen = {};
      const F = (line, msg, cur, done) => S(line, msg, { matrix: { data: m, hl: { ...seen, ...(cur ? { [cur]: 'cur' } : {}) } }, rows: [R('res', res, {}, span(0, res.length - 1, 'ok'))], vars: { top, bottom, left, right }, done });
      const take = (i, j, line, dir) => { res.push(m[i][j]); seen[`${i},${j}`] = 'ok'; F(line, `${dir} m[${i}][${j}] = <b>${m[i][j]}</b> add pannrom.`, `${i},${j}`); };
      F(3, `Boundaries set: top=0, bottom=${bottom}, left=0, right=${right}.`);
      while (top <= bottom && left <= right) {
        for (let j = left; j <= right; j++) take(top, j, 6, '➡️ Top row:');
        top++; F(7, `Top row mudinjadhu → top++ = ${top}.`);
        for (let i = top; i <= bottom; i++) take(i, right, 8, '⬇️ Right col:');
        right--; F(9, `Right col mudinjadhu → right-- = ${right}.`);
        if (top <= bottom) { for (let j = right; j >= left; j--) take(bottom, j, 11, '⬅️ Bottom row:'); bottom--; F(12, `bottom-- = ${bottom}.`); }
        if (left <= right) { for (let i = bottom; i >= top; i--) take(i, left, 15, '⬆️ Left col:'); left++; F(16, `left++ = ${left}.`); }
      }
      F(19, `Spiral order = <b>${fmtArr(res)}</b> ✅`, null, true);
      return S.frames;
    },
  },
  {
    id: 'rotate-image', group: 'Medium', title: 'Rotate Image (90° clockwise)', diff: 'Medium', pattern: 'Transpose + Reverse', lc: 'rotate-image',
    idea: `
      <p>n×n matrix-ai <b>in-place</b> 90° clockwise rotate pannanum.</p>
      <p><b>Trick:</b> 90° clockwise = <b>Transpose</b> (rows ↔ columns, <code>m[i][j] ⇄ m[j][i]</code>) + <b>ovvoru row-aiyum reverse</b>.</p>
      <div class="box">🧠 Anti-clockwise venum na: transpose + ovvoru <b>column</b> reverse (or reverse rows first, then transpose).</div>`,
    inputs: [{ key: 'm', label: 'matrix (n×n)', type: 'matrix', def: '1,2,3; 4,5,6; 7,8,9' }],
    validate: (i) => (i.m.length === i.m[0].length ? null : 'Square matrix (n×n) venum'),
    complexity: { time: 'O(n²)', space: 'O(1)', notes: ['Transpose-la j = i+1 la irundhu start — illana rendu thadava swap aagi original-ae vandhidum!', 'Alternative: 4-way cycle swap layer by layer.'] },
    code: `void rotate(int[][] m) {
  int n = m.length;
  for (int i = 0; i < n; i++)         // 1. transpose
    for (int j = i + 1; j < n; j++)
      swap(m, i, j, j, i);
  for (int i = 0; i < n; i++)         // 2. reverse each row
    reverse(m[i]);
}`,
    gen({ m: m0 }) {
      const S = recorder(); const m = m0.map((r) => [...r]); const n = m.length;
      const F = (line, msg, hl = {}, done) => S(line, msg, { matrix: { data: m, hl }, vars: {}, done });
      F(2, `n = ${n}. Step 1: Transpose (diagonal-ai mirror-aa vechu swap).`, (() => { const h = {}; for (let k = 0; k < n; k++) h[`${k},${k}`] = 'sel'; return h; })());
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        [m[i][j], m[j][i]] = [m[j][i], m[i][j]];
        F(5, `swap m[${i}][${j}] ⇄ m[${j}][${i}] → ${m[i][j]} ⇄ ${m[j][i]}`, { [`${i},${j}`]: 'swap', [`${j},${i}`]: 'swap' });
      }
      F(6, `Transpose done! Ippo step 2: ovvoru row reverse.`, {});
      for (let i = 0; i < n; i++) {
        for (let l = 0, r = n - 1; l < r; l++, r--) [m[i][l], m[i][r]] = [m[i][r], m[i][l]];
        const h = {}; for (let j = 0; j < n; j++) h[`${i},${j}`] = 'cur';
        F(7, `Row ${i} reverse → ${fmtArr(m[i])} ↔️`, h);
      }
      const h = {}; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h[`${i},${j}`] = 'ok';
      F(8, `90° rotate aachu ✅`, h, true);
      return S.frames;
    },
  },
  {
    id: 'set-zeroes', group: 'Medium', title: 'Set Matrix Zeroes', diff: 'Medium', pattern: 'Marker Arrays', lc: 'set-matrix-zeroes',
    idea: `
      <p>Oru cell 0-aa irundhaa adhoda <b>full row and column</b> 0 aakkanum.</p>
      <p><b>Mistake to avoid:</b> Scan pannumbodhe 0 podaadheenga — pudhusaa podra 0-vum "original 0" maadhiri theriyum, ellaamey 0 aayidum!</p>
      <ol><li>Pass 1: endha rows/cols-la 0 irukku nu <code>row[]</code>, <code>col[]</code> marker-la mark.</li><li>Pass 2: row[i] || col[j] na m[i][j] = 0.</li></ol>
      <div class="box">🧠 Follow-up O(1) space: first row & first column-ae marker-aa use pannalaam (+ oru flag for column 0).</div>`,
    inputs: [{ key: 'm', label: 'matrix', type: 'matrix', def: '1,1,1,1; 1,0,1,1; 1,1,1,0; 1,1,1,1' }],
    complexity: { time: 'O(m·n)', space: 'O(m + n) → O(1) with first row/col trick', notes: ['Interviewer O(1) space kekkuvaanga — first row/col marker approach explain pannunga.'] },
    code: `void setZeroes(int[][] m) {
  int R = m.length, C = m[0].length;
  boolean[] row = new boolean[R], col = new boolean[C];
  for (int i = 0; i < R; i++)
    for (int j = 0; j < C; j++)
      if (m[i][j] == 0) { row[i] = true; col[j] = true; }
  for (int i = 0; i < R; i++)
    for (int j = 0; j < C; j++)
      if (row[i] || col[j]) m[i][j] = 0;
}`,
    gen({ m: m0 }) {
      const S = recorder(); const m = m0.map((r) => [...r]); const Rn = m.length, C = m[0].length;
      const row = Array(Rn).fill(0), col = Array(C).fill(0); const zeros = {};
      const F = (line, msg, hl = {}, done) => S(line, msg, { matrix: { data: m, hl: { ...zeros, ...hl } }, rows: [R('row[] marker', row, {}, Object.fromEntries(row.map((v, k) => [k, v ? 'bad' : '']))), R('col[] marker', col, {}, Object.fromEntries(col.map((v, k) => [k, v ? 'bad' : ''])))], vars: {}, done });
      F(3, `row[] & col[] markers (0 = false, 1 = true). Pass 1: zeroes thedurom 🔍`);
      for (let i = 0; i < Rn; i++) for (let j = 0; j < C; j++) if (m[i][j] === 0) {
        row[i] = 1; col[j] = 1; zeros[`${i},${j}`] = 'bad';
        F(6, `m[${i}][${j}] = 0 kedachiruchu! row[${i}] = col[${j}] = true 🚩`, { [`${i},${j}`]: 'bad' });
      }
      F(7, `Pass 1 done. Ippo Pass 2: marker paathu 0 podrom.`);
      for (let i = 0; i < Rn; i++) {
        const h = {};
        for (let j = 0; j < C; j++) if (row[i] || col[j]) { m[i][j] = 0; h[`${i},${j}`] = 'swap'; }
        F(9, `Row ${i}: ${row[i] ? `row[${i}] true → full row 0` : 'col markers irukkura cells mattum 0'}.`, h);
      }
      F(10, `Done ✅`, {}, true);
      return S.frames;
    },
  },
  {
    id: 'max-product', group: 'Medium', title: 'Maximum Product Subarray', diff: 'Medium', pattern: 'Kadane (max & min)', lc: 'maximum-product-subarray',
    idea: `
      <p>Kadane maadhiri dhaan, aana <b>negative × negative = positive</b>! Ippo romba chinna (most negative) product kooda nalla aagalaam.</p>
      <p><b>Trick:</b> <code>maxP</code> and <code>minP</code> rendaiyum track pannunga. Negative number vandhaa rendaiyum <b>swap</b> pannunga (max ↔ min flip aagum).</p>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '2, 3, -2, 4, -1, 0, 5' }],
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['0 vandhaa product reset aagidum — max(x, …) adha handle pannum.', 'Alternative: prefix product & suffix product rendaiyum paathu max (0-la reset).'] },
    code: `int maxProduct(int[] nums) {
  int maxP = nums[0], minP = nums[0], best = nums[0];
  for (int i = 1; i < nums.length; i++) {
    int x = nums[i];
    if (x < 0) { int t = maxP; maxP = minP; minP = t; }  // flip
    maxP = Math.max(x, maxP * x);
    minP = Math.min(x, minP * x);
    best = Math.max(best, maxP);
  }
  return best;
}`,
    gen({ nums: a }) {
      const S = recorder(); let maxP = a[0], minP = a[0], best = a[0];
      const V = (i, x) => ({ i, x, maxP, minP, best });
      const rw = (i, cls) => [R('nums', a, { i }, { ...span(0, i - 1, 'dim'), [i]: cls })];
      S(2, `maxP = minP = best = nums[0] = ${a[0]}.`, { rows: rw(0, 'ok'), vars: V(0, a[0]) });
      for (let i = 1; i < a.length; i++) {
        const x = a[i];
        S(4, `x = nums[${i}] = <b>${x}</b>.`, { rows: rw(i, 'cur'), vars: V(i, x) });
        if (x < 0) { [maxP, minP] = [minP, maxP]; S(5, `x negative! 🔄 maxP ⇄ minP (negative × min → max aagum).`, { rows: rw(i, 'bad'), vars: V(i, x) }); }
        maxP = Math.max(x, maxP * x); minP = Math.min(x, minP * x);
        S(7, `maxP = max(${x}, prev×${x}) = <b>${maxP}</b>, minP = <b>${minP}</b>.`, { rows: rw(i, 'cur'), vars: V(i, x) });
        const nb = Math.max(best, maxP);
        S(8, nb > best ? `maxP (${maxP}) > best → best = <b>${nb}</b> 🟢` : `best (${best}) maaradhu.`, { rows: rw(i, nb > best ? 'ok' : 'cur'), vars: { ...V(i, x), best: nb } });
        best = nb;
      }
      S(10, `Max product = <b>${best}</b> ✅`, { rows: [R('nums', a)], vars: { maxP, minP, best }, done: true });
      return S.frames;
    },
  },

  /* ===================== HARD ===================== */
  {
    id: 'first-missing', group: 'Hard', title: 'First Missing Positive', diff: 'Hard', pattern: 'Cyclic Sort', lc: 'first-missing-positive',
    idea: `
      <p>Smallest missing <b>positive</b> integer — O(n) time, O(1) space.</p>
      <p><b>Key observation:</b> Answer eppovum <code>1 .. n+1</code> kulla dhaan irukkum!</p>
      <p><b>Cyclic sort:</b> Value <code>x</code> (1 ≤ x ≤ n) ah adhoda correct seat <code>index x−1</code>-ku swap panni anuppunga. Kadaisi-la <code>nums[i] != i+1</code> nu irukkura first index = answer.</p>
      <div class="box">🧠 Classroom: roll number 3 student seat 3-la dhaan ukkaaranum. Ellaarum seat-la ukkaandha apram, empty seat number = missing!</div>`,
    inputs: [{ key: 'nums', label: 'nums', type: 'array', def: '3, 4, -1, 1, 7, 2' }],
    complexity: { time: 'O(n) — ovvoru swap oru element-ai correct seat-la podum, so total swaps ≤ n', space: 'O(1)', notes: ['<code>nums[nums[i]-1] != nums[i]</code> check illana duplicates-la infinite loop!', 'Negative, 0, > n values ellaam ignore.'] },
    code: `int firstMissingPositive(int[] nums) {
  int n = nums.length;
  for (int i = 0; i < n; i++) {
    while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i])
      swap(nums, i, nums[i] - 1);   // put x at index x-1
  }
  for (int i = 0; i < n; i++)
    if (nums[i] != i + 1) return i + 1;
  return n + 1;
}`,
    gen({ nums }) {
      const S = recorder(); const a = [...nums]; const n = a.length;
      const placed = () => { const h = {}; a.forEach((x, k) => { if (x === k + 1) h[k] = 'ok'; }); return h; };
      S(2, `n = ${n}. Answer 1..${n + 1} kulla. 🟢 = correct seat-la irukkura value.`, { rows: [R('nums', a, {}, placed())], vars: { n } });
      for (let i = 0; i < n; i++) {
        S(3, `i = ${i}, nums[i] = <b>${a[i]}</b>.`, { rows: [R('nums', a, { i }, { ...placed(), [i]: a[i] === i + 1 ? 'ok' : 'cur' })], vars: { n, i } });
        while (a[i] > 0 && a[i] <= n && a[a[i] - 1] !== a[i]) {
          const t = a[i] - 1;
          [a[i], a[t]] = [a[t], a[i]];
          S(5, `${a[t]} oda seat = index ${t}. swap(${i}, ${t}) 🔄 → ippo nums[${i}] = ${a[i]}.`, { rows: [R('nums', a, { i, seat: t }, { ...placed(), [i]: 'swap', [t]: 'ok' })], vars: { n, i }, moves: [{ row: 0, from: i, to: t }, { row: 0, from: t, to: i }] });
        }
        if (!(a[i] === i + 1)) S(4, `${a[i]} ${a[i] <= 0 || a[i] > n ? `range 1..${n} illa` : 'already seat-la copy irukku'} → ignore, next.`, { rows: [R('nums', a, { i }, { ...placed(), [i]: 'dim' })], vars: { n, i } });
      }
      for (let i = 0; i < n; i++) {
        if (a[i] !== i + 1) {
          S(8, `Scan: index ${i}-la ${i + 1} illa (${a[i]} irukku) → missing = <b>${i + 1}</b> ✅`, { rows: [R('nums', a, { i }, { ...placed(), [i]: 'bad' })], vars: { n, i, answer: i + 1 }, done: true });
          return S.frames;
        }
        S(8, `nums[${i}] == ${i + 1} ✔️`, { rows: [R('nums', a, { i }, placed())], vars: { n, i } });
      }
      S(9, `1..${n} ellaam irukku → answer = <b>${n + 1}</b> ✅`, { rows: [R('nums', a, {}, placed())], vars: { n, answer: n + 1 }, done: true });
      return S.frames;
    },
  },
  {
    id: 'trap', group: 'Hard', title: 'Trapping Rain Water', diff: 'Hard', pattern: 'Two Pointers', lc: 'trapping-rain-water',
    idea: `
      <p>Bars-kku naduvula evlo mazhai thanni (water) nikkum?</p>
      <p>Ovvoru index-la water = <code>min(leftMax, rightMax) − height</code>.</p>
      <p><b>Two pointer trick:</b> <code>h[l] &lt; h[r]</code> na, left side dhaan "bottleneck" — right-la kandippa periya wall irukku.
      So <code>leftMax</code> vechu l position water calculate pannalaam, l++. Illana right side same logic.</p>
      <div class="box">🧠 Blue = thanni. Kammiyaana wall pakkam irundhu move pannunga — adhu dhaan water level-ai decide pannum.</div>`,
    inputs: [{ key: 'h', label: 'height', type: 'array', def: '0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1' }],
    validate: (i) => (allIn(i.h, 0, 99) ? null : 'Heights 0 to 99 kulla irukkanum'),
    complexity: { time: 'O(n)', space: 'O(1)', notes: ['Step-by-step evolution sollunga: brute O(n²) → prefix/suffix max arrays O(n) space → two pointers O(1).', 'Monotonic stack approach kooda irukku (layer by layer).', '2D version: Trapping Rain Water II (heap + BFS).'] },
    code: `int trap(int[] h) {
  int l = 0, r = h.length - 1;
  int leftMax = 0, rightMax = 0, water = 0;
  while (l < r) {
    if (h[l] < h[r]) {
      leftMax = Math.max(leftMax, h[l]);
      water += leftMax - h[l];
      l++;
    } else {
      rightMax = Math.max(rightMax, h[r]);
      water += rightMax - h[r];
      r--;
    }
  }
  return water;
}`,
    gen({ h }) {
      const S = recorder(); let l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0; const w = Array(h.length).fill(0);
      const rw = (hl = {}) => [R('height', h, { l, r }, hl, { view: 'bars', water: w })];
      const V = () => ({ l, r, leftMax: lm, rightMax: rm, water });
      S(3, `l = 0, r = ${r}, water = 0.`, { rows: rw(), vars: V() });
      while (l < r) {
        S(5, `h[l] = ${h[l]} vs h[r] = ${h[r]}. ${h[l] < h[r] ? 'Left chinnadhu → left side process.' : 'Right chinnadhu/equal → right side process.'}`, { rows: rw({ [l]: 'cur', [r]: 'cur' }), vars: V() });
        if (h[l] < h[r]) {
          lm = Math.max(lm, h[l]); const add = lm - h[l]; w[l] = add; water += add;
          S(7, `leftMax = ${lm}. Water at ${l} = ${lm} − ${h[l]} = <b>${add}</b> 💧 total = ${water}`, { rows: rw({ [l]: add ? 'sel' : 'ok' }), vars: V() });
          l++;
        } else {
          rm = Math.max(rm, h[r]); const add = rm - h[r]; w[r] = add; water += add;
          S(11, `rightMax = ${rm}. Water at ${r} = ${rm} − ${h[r]} = <b>${add}</b> 💧 total = ${water}`, { rows: rw({ [r]: add ? 'sel' : 'ok' }), vars: V() });
          r--;
        }
      }
      S(15, `l meets r. Total trapped water = <b>${water}</b> units ✅`, { rows: [R('height', h, {}, {}, { view: 'bars', water: w })], vars: V(), done: true });
      return S.frames;
    },
  },
];
