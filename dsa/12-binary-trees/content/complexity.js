/* Binary Trees complexity: level-order traversal (BFS with queue) */
DSAKit.complexity({
  time: "O(n)",
  space: "O(w)",
  curve: "n",
  cases: { Best: "O(n)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga: ovvoru node poll aagum podhu oru fixed bunch of steps (poll, add, left check, right check) mattum dhaan koodudhu. Node count double aana ops-um kitta thatta double aagum, adhu dhaan straight line O(n). <b>Space</b> chart-la queue evlo periya aagudhu nu gavaninga: full tree-la last level vandha podhu peak, skewed tree-la eppovume 1 dhaan.</p>",
  why: "<ol>" +
    "<li><b>Key fact:</b> ovvoru node-um queue-la <b>exactly oru thadavai</b> offer aagum, oru thadavai poll aagum. Yen? Oru node-a avanga parent mattum dhaan offer pannum, parent oru thadavai dhaan poll aagum. Cinema queue maadhiri: oru aal oru thadavai line-la nippaanga, oru thadavai ticket vaanguvaanga.</li>" +
    "<li><b>Inner for loop body</b> (poll + level.add + left check + right check + i++) ovvoru node-ku oru thadavai run aagum. Visual-la idhu ~6 ops per node, plus ovvoru child push-ku +1 (mottham n − 1 edges, adhanala n − 1 pushes).</li>" +
    "<li><b>Outer while loop</b> ovvoru level-ku oru thadavai: while check + <code>size</code> + new level + last for check + <code>res.add</code> ≈ 5 ops per level. Levels = h ≤ n, adhanala idhu total-a O(h) ≤ O(n) extra.</li>" +
    "<li><b>Sum:</b> ≈ 7·n + 5·h + constant. Visual numbers: n = 7 full tree-ku 3 levels; n = 64 input-ku measured ops = <b>487</b> ≈ 7·64 + 5·7 + 4. n = 32-ku 258, n = 64-ku 487: n double aana ops-um ~1.9× → linear.</li>" +
    "<li>Nested loop paathu O(n²) nu bayam venaam: for loop <code>size</code> times dhaan run aagum, ellaa levels-oda size-um koottina = n. Adhanala total <b>O(n)</b>.</li>" +
    "<li><b>Best = Average = Worst = O(n)</b>: traversal-na ellaa node-ayum visit pannanum, shape (balanced / skewed / gaps) edhuva irundhaalum. Empty tree mattum O(1) (root == null udane return).</li>" +
    "</ol>",
  spaceWhy: "<p><b>BFS queue = O(w)</b>, w = tree-oda maximum width (oru level-la irukura max nodes). Complete / full tree-la last level-la ~n/2 nodes irukkum (n = 7-ku last level 4 nodes; n = 64-ku 32 leaves), adhanala worst case <b>O(n/2) = O(n)</b>. Right skewed tree-la ovvoru level-layum 1 node, queue size eppovume 1 → O(1). Output <code>res</code> n values hold pannum, aana adhu answer, extra space-la count panna maattom.</p>" +
    "<p><b>DFS (recursive preorder/inorder/postorder) = O(h)</b> call stack: h = height. Balanced tree-la h = log₂ n (n = 64-ku ~6 frames), skewed tree-la h = n (64 frames, periya input-la StackOverflowError varalaam). Adhanala: wide-aana bushy tree-ku DFS space kammi, thin-aana deep tree-ku BFS space kammi. Tiffin box maadhiri: BFS oru full floor-a box-la vachukkum, DFS oru path-a mattum vachukkum.</p>" +
    "<p><b>Morris traversal</b> threaded links use panni stack-um illa queue-um illa → <b>O(1)</b> extra space, time innum O(n) (ovvoru edge max 2-3 thadavai touch aagum).</p>",
  table: [
    { approach: "Level order BFS (queue)", time: "O(n)", space: "O(w), worst O(n)", note: "Level-wise answer venum-na (level order, right side view, min depth, zigzag). Skewed tree-la space O(1)." },
    { approach: "DFS recursive (pre/in/post order)", time: "O(n)", space: "O(h): log n balanced, n skewed", note: "Code simple, height / path / subtree problems-ku best. Deep skewed tree-la stack overflow risk." },
    { approach: "DFS iterative (explicit stack)", time: "O(n)", space: "O(h)", note: "Recursion depth limit avoid panna; interview-la follow-up-a kekkuvaanga." },
    { approach: "Morris traversal (inorder)", time: "O(n)", space: "O(1)", note: "Threaded links temporarily set panni remove pannum. 'Extra space illaama inorder' kettaa idhu." },
    { approach: "Height of tree (DFS)", time: "O(n)", space: "O(h)", note: "1 + max(height(left), height(right)); ovvoru node oru thadavai." },
    { approach: "Diameter: naive (height per node)", time: "O(n²)", space: "O(h)", note: "Ovvoru node-layum height thirumba calculate pannrom, skewed tree-la n² aagum." },
    { approach: "Diameter: single DFS (height + global max)", time: "O(n)", space: "O(h)", note: "Height return pannum podhe left + right-a max-la update. Optimal answer." },
  ],
  makeInput: (n) => ({ tree: Array.from({ length: n }, (_, i) => i + 1) }),
  sizes: [2, 4, 8, 16, 32, 64],
});
