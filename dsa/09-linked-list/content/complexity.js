/* Linked List complexity: iterative reverse with prev / curr / next */
DSAKit.complexity({
  time: "O(n)",
  space: "O(1)",
  curve: "n",
  cases: { Best: "O(n)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> line-a paarunga: ovvoru node-ku oru fixed jump (5 ops) dhaan yerudhu, so adhu oru straight line. <b>Space</b> line mattum 3-la (prev, curr, next) nikkum, list evlo neelam aanaalum mela pogaadhu. Train coaches-a onnu onna thiruppura maadhiri: coaches double aana velai double, aana kaila irukura tools (3 pointers) adhe dhaan.</p>",
  why: "<ol>" +
    "<li>Setup: <code>prev = null</code>, <code>curr = head</code> → <b>2 ops</b>, oru thadava mattum.</li>" +
    "<li><code>while (curr != null)</code> loop ovvoru node-ku oru thadava odum. Ulla 4 constant steps: <code>next = curr.next</code>, <code>curr.next = prev</code>, <code>prev = curr</code>, <code>curr = next</code>. Loop check-um serthu ovvoru iteration-um <b>5 ops</b>.</li>" +
    "<li>Kadaisi-la curr null aagum podhu oru extra check → <b>1 op</b>.</li>" +
    "<li>Total = <code>2 + 5n + 1 = 5n + 3</code>. Visual-la 5 nodes list-ku 5 iterations, ops = 28. n = 64-na 323. Constant-a thookittaa <b>O(n)</b>.</li>" +
    "<li>Best / Average / Worst ellaam O(n) dhaan: early exit illa, ovvoru arrow-um thiruppiye aaganum. Empty list (n = 0) mattum 3 ops-la mudiyum.</li>" +
    "<li>Yen idha vida fast panna mudiyaadhu? n arrows-um maaraanum, ovvoru node-um oru thadava touch pannaama reverse aagaadhu. So O(n) dhaan lower bound.</li>" +
    "</ol>" +
    "<p><b>Linked list vs array operation costs</b> (interview-la idhu kandippa kepaanga):</p>" +
    "<ul>" +
    "<li><b>Access k-th element:</b> array O(1) (index → address direct), linked list O(n) (head-la irundhu k jumps nadakkanum). Bus stop maadhiri: 5th stop-ku poganum-na 1,2,3,4 cross pannanum.</li>" +
    "<li><b>Insert / delete at head:</b> linked list O(1) (pudhu node.next = head, head = pudhu node). Array O(n): ellaa element-um oru idam shift aaganum.</li>" +
    "<li><b>Insert at tail:</b> tail pointer vechirundha linked list O(1), illana O(n) walk. ArrayList amortized O(1).</li>" +
    "<li><b>Insert / delete in middle:</b> node reference kaila irundha linked list O(1) link change; aana adha thedi poga O(n). Array O(n) shift.</li>" +
    "<li><b>Search by value:</b> rendulayum O(n) (sorted array-na binary search O(log n), linked list-la binary search use illa, mid-ku jump panna mudiyaadhu).</li>" +
    "</ul>" +
    "<p><b>Fast / slow pointer</b> (middle find, cycle detect): slow 1 step, fast 2 steps. Fast end-a reach panna n/2 iterations; cycle irundha slow cycle-ulla vandhu oru round-kulla fast pudichidum. So <b>O(n) time, O(1) space</b> (rendu pointers mattum).</p>",
  spaceWhy: "<p>Iterative reverse-la extra memory <code>prev</code>, <code>curr</code>, <code>next</code> nu 3 pointers mattum. Pudhu node edhuvum create pannala, irukura nodes-oda arrows-a dhaan maathrom (in-place). n = 5-o n = 5000-o, adhe 3 boxes, so <b>O(1)</b>. Chart-la space 3-a thaandaadhu.</p>" +
    "<p><b>Recursive reverse</b>-la <code>reverse(head.next)</code> ovvoru node-ku oru call frame stack-la yerum: n nodes → n frames → <b>O(n) space</b>. Periya list-la (10⁵ nodes) StackOverflowError kooda varalaam, adhanala interview-la iterative dhaan safe.</p>" +
    "<p><b>Copy-to-array</b> approach: values-a <code>List&lt;Integer&gt;</code>-la pottu reverse order-la thirumba ezhudhuradhu → n extra slots, <b>O(n) space</b>.</p>",
  table: [
    { approach: "Copy to array / ArrayList, reverse panni thirumba ezhudhu", time: "O(n)", space: "O(n)", note: "Easy-a puriyum, aana extra list venum. Brute force-a sollalaam, interviewer in-place kekuvaanga." },
    { approach: "Stack-la nodes push panni pop order-la link pannu", time: "O(n)", space: "O(n)", note: "Stack LIFO naturally reverse order kudukkum; idhuvum extra memory." },
    { approach: "Recursive reverse", time: "O(n)", space: "O(n)", note: "Code chinnadhu, aana n call frames stack-la. Periya list-la StackOverflow risk." },
    { approach: "Iterative reverse (prev / curr / next)", time: "O(n)", space: "O(1)", note: "Optimal, in-place. Interview-la idhu dhaan expected answer." },
    { approach: "Fast / slow pointer (middle, cycle)", time: "O(n)", space: "O(1)", note: "HashSet use panna O(n) space; two pointers-la O(1)." },
    { approach: "Linked list: access k-th", time: "O(n)", space: "O(1)", note: "Array-la O(1). Random access venum-na array use pannunga." },
    { approach: "Linked list: insert / delete at head", time: "O(1)", space: "O(1)", note: "Array-la O(n) shift. Front-la adikkadi insert-na linked list win." },
  ],
  makeInput: (n) => ({ list: Array.from({ length: n }, (_, i) => i + 1) }),
  sizes: [2, 4, 8, 16, 32, 64],
});
