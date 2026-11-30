/* Complexity: Binary Search on Answer (Koko Eating Bananas) */
DSAKit.complexity({
  time: "O(n · log M)",
  space: "O(1)",
  curve: "n",
  cases: { Best: "O(n · log M)", Average: "O(n · log M)", Worst: "O(n · log M)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru binary search round-layum <code>canFinish</code> ellaa piles-ayum (n) oru murai suththi varudhu, adhanala counter oru round-ku ~2n jump pannum. Rounds count mattum romba kammi, log₂(maxPile) dhaan. Keezha measured chart-la naanga <b>maxPile = 1024 fixed</b>-a vechu n-a mattum valarkkirom, adhanala line straight-a (O(n)) varum; log M oru constant multiplier (≈ 10) aagidum.</p>",
  why: "<ol>"
    + "<li><b>Step 1: max pile kandupidi.</b> <code>for (int p : piles)</code> oru murai n piles-a suththudhu → <b>O(n)</b>. Idhu <code>hi = maxPile</code> (M) set pannudhu.</li>"
    + "<li><b>Step 2: binary search on speed.</b> Range <code>[1, M]</code>. Ovvoru round-layum range paadhi aagudhu: M → M/2 → M/4 → … → 1. Adhanala rounds = <code>⌈log₂ M⌉</code>. Example: piles <code>[3,6,7,11]</code>-la M = 11, log₂11 ≈ 3.5, so 4 rounds max (animation-la 3 rounds dhaan aachu).</li>"
    + "<li><b>Step 3: ovvoru round-oda cost.</b> <code>canFinish</code> ellaa n piles-kum <code>ceil(p / speed)</code> add pannudhu → <b>O(n)</b>. Mid calculate, compare, lo/hi update ellaam O(1).</li>"
    + "<li><b>Sum:</b> <code>O(n) + log₂M × O(n) = O(n · log M)</code>. Visual-la count: oru round = 2n + 5 ops, start-la 2n + 2 ops.</li>"
    + "<li><b>Yen chart-la straight line?</b> makeInput-la M = 1024 fixed, h = n (ovvoru mani neram-um oru pile, so answer = M, lo dhaan right-ku move aagidhe irukkum: worst case). Rounds = log₂1024 = <b>10</b> eppovum. So ops ≈ 2n + 10 × (2n + 5) ≈ <b>22n + 50</b>: n double aana ops-um double. Idhu O(n) × constant(log M).</li>"
    + "<li><b>log M factor-a marandhudaadheenga:</b> piles value 10⁹ varaikkum pogum (LeetCode constraint). Appo log₂10⁹ ≈ 30 rounds. Linear search on answer-na 10⁹ speeds try pannanum, binary search-la 30 dhaan! Adhu dhaan indha technique-oda magic. Interview-la \"O(n log M), M = max pile\" nu clear-a sollunga, verum O(n log n) illa.</li>"
    + "<li><b>Cases:</b> <code>while (lo &lt; hi)</code> loop early exit pannaadhu, eppovum range 1 aagum varai odum. Adhanala best/average/worst ellaam <b>O(n · log M)</b> dhaan (round count ±1 maarum, avlo dhaan).</li>"
    + "</ol>",
  spaceWhy: "<p>Extra memory: <code>lo</code>, <code>hi</code>, <code>mid</code>, <code>canFinish</code>-kulla <code>hours</code> and loop variable <code>p</code>. n evlo periya aanaalum, M evlo periya aanaalum idhu 5 variables dhaan → <b>O(1)</b>. Recursion illa, extra array illa. (Visual-la kaatra \"hours per pile\" array teaching-ku mattum, real code-la adha store pannala.) <code>hours</code>-a <code>long</code>-a vechadhu overflow thavirkka, space maathala.</p>",
  table: [
    { approach: "Linear search on answer (speed 1, 2, 3, … M)", time: "O(n · M)", space: "O(1)", note: "Brute force. M = 10⁹-na TLE. Monotonic property theriyalana idhu dhaan first idea" },
    { approach: "Binary search on answer (Koko)", time: "O(n · log M)", space: "O(1)", note: "Optimal. canFinish(speed) F F F T T T maadhiri monotonic-a irundha use pannunga (ship capacity, split array, bouquets)" },
    { approach: "Plain binary search (sorted array-la target)", time: "O(log n)", space: "O(1)", note: "Array-ve sorted, check O(1). Recursive version-na O(log n) stack space" },
    { approach: "Lower bound / upper bound (first ≥ x, first > x)", time: "O(log n)", space: "O(1)", note: "Duplicates irukkum podhu first/last occurrence, count of x = upper − lower. Java-la Arrays.binarySearch duplicates-la any index tharum, adhanala idha neenga ezhudhanum" },
  ],
  makeInput: (n) => ({
    piles: Array.from({ length: n }, (_, i) => (i === 0 ? 1024 : 1 + ((i * 37) % 1000))),
    h: n,
  }),
  sizes: [2, 4, 8, 16, 32, 64],
});
