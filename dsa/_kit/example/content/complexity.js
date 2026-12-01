/* Example complexity (Binary Search) */
DSAKit.complexity({
  time: "O(log n)",
  space: "O(1)",
  curve: "logn",
  cases: { Best: "O(1)", Average: "O(log n)", Worst: "O(log n)" },
  intro: "<p>Mela animation play pannum podhu <b>Operations</b> counter eppadi metha-va (slow-a) yerudhu nu paarunga. n double aanaalum steps oru step dhaan koodudhu, adhu dhaan log n magic!</p>",
  why: "<ol><li>Ovvoru iteration-layum search space paadhi aagudhu: n → n/2 → n/4 → … → 1.</li><li>Ethana murai paadhi panna 1 varum? <code>n / 2<sup>k</sup> = 1</code> → <code>k = log₂ n</code>.</li><li>Ovvoru iteration-layum constant work (compare + assign), so total <b>O(log n)</b>.</li><li>Best case: first mid-laye target irundha 1 step, <b>O(1)</b>.</li></ol>",
  spaceWhy: "<p><code>lo</code>, <code>hi</code>, <code>mid</code> nu 3 variables mattum dhaan. n evlo periya aanaalum idhu maaradhu, so <b>O(1)</b>. Recursive version-na call stack-la log n frames irukkum, adhu O(log n) space.</p>",
  table: [
    { approach: "Linear search", time: "O(n)", space: "O(1)", note: "Unsorted array-ku idhu dhaan option" },
    { approach: "Binary search (iterative)", time: "O(log n)", space: "O(1)", note: "Sorted array: best choice" },
    { approach: "Binary search (recursive)", time: "O(log n)", space: "O(log n)", note: "Call stack space edukkum" },
  ],
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => i * 2), target: -1 }),
  sizes: [2, 4, 8, 16, 32, 64, 128, 256],
});
