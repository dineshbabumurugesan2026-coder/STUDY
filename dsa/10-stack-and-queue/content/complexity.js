/* Stack & Queue complexity: Next Greater Element with a monotonic stack */
DSAKit.complexity({
  time: "O(n)",
  space: "O(n)",
  curve: "n",
  cases: { Best: "O(n)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: <code>10</code> vandha podhu while loop rendu pop orey shot-la pannum, ops konjam jump aagum. Aanaa adhu 'kadan' maadhiri: munnaadi push aana elements-a dhaan ippo pop pannrom. Total ops eppovum <b>~8n</b>-ku mela pogaadhu. <b>Space</b> chart-la stack size yerradha paarunga: decreasing array-la full n varaikkum valarum.</p>",
  why: "<ol>" +
    "<li><b>Paakkum podhu bayam:</b> <code>for</code> ulla <code>while</code> irukku, so O(n²) nu thonum. Aanaa while ethana murai odudhu nu <b>per index</b> count pannuvom, per iteration illa.</li>" +
    "<li><b>Key observation:</b> ovvoru index <code>i</code>-um stack-la <b>exactly oru dhadava push</b> aagum (line 11), apram <b>max oru dhadava pop</b> aagum (line 8). Pop aana index thirumba stack-ku varave varaadhu.</li>" +
    "<li>Adhanala total pops ≤ total pushes = <b>n</b>. While loop-oda 'true' checks = pops ≤ n, 'false' checks = ovvoru i-kkum oru dhadava = n. Total while checks ≤ <b>2n</b>.</li>" +
    "<li>Visual-oda counting: start 1 + fill n + ovvoru i-kkum (for check + false while check + push + i++ = 4) + last for check 1 + ovvoru pop-kkum (true check + pop + res assign = 3). So <code>ops = 2 + 5n + 3·pops</code>.</li>" +
    "<li>Numbers paarunga (n = 5): <code>[9,7,5,3,1]</code> → 0 pops → <b>27</b> ops. <code>[4,5,2,10,8]</code> → 3 pops → <b>36</b>. <code>[1,3,5,7,9]</code> → 4 pops → <b>39</b>. Max pops = n − 1, so worst = <code>8n − 1</code>, idhu linear dhaan.</li>" +
    "<li><b>Amortized analogy:</b> bus stop-la ovvoru passenger-um oru dhadava ulla varuvaanga, oru dhadava bus-la yeruvaanga. Oru bus 5 per-a orey dhadava yethinaalum, total yerradhu n-ku mela illa. Adhe maadhiri oru step-la neraya pop nadandhaalum, ellaa step-um sethu O(n) dhaan. Per element average O(1): idhu dhaan <b>amortized O(1)</b>.</li>" +
    "<li>Best / Average / Worst moonu case-um O(n): ella element-um oru dhadava for loop-la visit aaganum, adhanala n-ku keezha pogaadhu, 2n-ku mela pops pogaadhu.</li>" +
    "</ol>",
  spaceWhy: "<p><code>res</code> array n size, adhu output, usually extra space-la count panna maattom. Extra-na <b>stack</b> mattum dhaan. Strictly decreasing array <code>[9,7,5,3,1]</code>-la yaarum pop aagala, stack full <b>n</b> elements varaikkum valarum (visual-la space 3 + 5 = 8). Increasing array-la stack size max 1 dhaan, aanaa worst case-a dhaan solluvom: <b>O(n)</b>. Recursion illa, so call stack space illa.</p>" +
    "<p><b>Stack / Queue operation costs:</b> <code>ArrayDeque</code>-la <code>push</code>, <code>pop</code>, <code>peek</code>, <code>offer</code>, <code>poll</code> ellaam O(1) (resize aagum podhu mattum O(n) copy, aanaa adhuvum amortized O(1)). Tiffin box adukku maadhiri: mela vekkuradhum mela edukkuradhum mattum dhaan, keezha thoda vendam.</p>",
  table: [
    { approach: "Brute force (nested loops)", time: "O(n²)", space: "O(1)", note: "Ovvoru i-kkum right side full scan. Decreasing array-la n(n−1)/2 compares. Interview-la starting point-a sollunga, apram optimize pannunga." },
    { approach: "Monotonic stack (indices)", time: "O(n)", space: "O(n)", note: "Optimal. Ovvoru index oru push, max oru pop: amortized O(1) per element. Next greater / smaller, stock span, histogram ellaam idhe pattern." },
    { approach: "Monotonic stack, right-to-left (values)", time: "O(n)", space: "O(n)", note: "Right-la irundhu vandhu chinna values-a pop pannrom; top dhaan answer. Same complexity, vera style." },
    { approach: "push / pop / peek (ArrayDeque as stack)", time: "O(1) amortized", space: "O(n) total", note: "Java-la stack-ku idhu dhaan recommended. Synchronized illa, fast, null allow pannaadhu." },
    { approach: "offer / poll / peek (ArrayDeque as queue)", time: "O(1) amortized", space: "O(n) total", note: "Circular array. Queue-kkum best choice, LinkedList vida cache-friendly." },
    { approach: "java.util.Stack", time: "O(1) amortized", space: "O(n)", note: "Legacy, Vector extend pannum, ovvoru call-um synchronized: slow. Interview-la 'ArrayDeque use pannuven' nu sollunga." },
    { approach: "LinkedList as stack / queue", time: "O(1)", space: "O(n) + node overhead", note: "Ovvoru element-kkum Node object (prev/next pointers): extra memory, cache misses. null allow pannum. Middle remove venumna mattum useful." },
    { approach: "Queue using two stacks", time: "O(1) amortized", space: "O(n)", note: "Out stack empty aana podhu mattum transfer: ovvoru element max 2 push + 2 pop. Same amortized argument." },
  ],
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => (i < n - 1 ? n - 1 - i : n + 5)) }),
  sizes: [2, 4, 8, 16, 32, 64],
});
