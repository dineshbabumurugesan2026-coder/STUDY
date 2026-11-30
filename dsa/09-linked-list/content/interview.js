/* Interview questions + GeeksforGeeks practice cards for Linked List. */
DSAKit.interview({
  intro: "<p>Linked list round-la interviewer paakuradhu algorithm mattum illa: <b>pointer-a safe-a handle pannringala</b>, null case-a marakkama check pannringala, aloud-a explain pannringala nu dhaan. Ovvoru question-kum mudhalla neengale answer sollunga, apram open panni compare pannunga. Paper-la box-um arrow-um varanju dry run panna pazhagunga.</p>",
  questions: [
    { q: "Array vs Linked List: eppo edhu use pannuvom?", a: "<p>Array-la index access O(1), aana middle-la insert/delete O(n) (shift pannanum). Linked list-la node reference kaila irundha insert/delete O(1), aana i-th element-ku O(n) walk pannanum.</p><ul><li>Random access, cache friendly venum na: <b>array</b>.</li><li>Adikkadi front/middle-la insert/delete, size theriyadhu na: <b>linked list</b>.</li></ul><p>Train coach maadhiri: oru coach-a naduvula serkka rendu coupling mattum maathuna podhum, aana 7th coach-ku poga mudhal coach-la irundhu nadakkanum.</p>", level: "Easy" },
    { q: "Singly vs Doubly linked list: difference enna, trade-off enna?", a: "<p>Singly-la ovvoru node-kum <code>next</code> mattum. Doubly-la <code>prev</code> + <code>next</code>. Doubly-la oru node reference irundha adha O(1)-la delete pannalam (prev theriyum), backward traverse pannalam. Cost: node-ku extra pointer memory, update panna rendu pointer maathanum (bug chance adhigam). LRU cache, browser back/forward, Deque ellam doubly dhaan.</p>", level: "Easy" },
    { q: "Dummy (sentinel) head node yen use pannrom?", a: "<p>Head-ae delete aagalam, illa head-kku munnadi insert aagalam: appo <code>if (head == null)</code>, <code>if (node == head)</code> nu special case varum. Dummy node vachaa ellaa node-kum oru 'previous' irukku, adhanala ore code path. Last-la <code>return dummy.next</code>.</p><pre class=\"kit-code\"><code>ListNode dummy = new ListNode(0, head);\nListNode prev = dummy;\nwhile (prev.next != null) {\n    if (prev.next.val == target) prev.next = prev.next.next; // head-um same logic\n    else prev = prev.next;\n}\nreturn dummy.next;</code></pre>", level: "Easy", askedBy: "Amazon" },
    { q: "Reverse linked list iterative-a 3 pointer vachu explain pannunga. Edhu first maathanum?", a: "<p><code>prev = null, curr = head</code>. Ovvoru step-la: (1) <code>next = curr.next</code> save pannu, (2) <code>curr.next = prev</code> link thiruppu, (3) <code>prev = curr</code>, (4) <code>curr = next</code>. Step 1 skip pannina meedhi list-oda reference poyidum: idhu dhaan no.1 bug. Last-la <code>prev</code> dhaan new head.</p><pre class=\"kit-code\"><code>ListNode prev = null, curr = head;\nwhile (curr != null) {\n    ListNode next = curr.next; // munnadiye save pannu\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n}\nreturn prev;</code></pre>", level: "Easy", askedBy: "Microsoft" },
    { q: "Recursive reverse-la space enna? Interview-la edhu better?", a: "<p>Recursive version O(n) call stack eduthukkum: 10<sup>5</sup> node list-la StackOverflowError varalaam. Iterative O(1) space. Recursive code chinnadhu, explain panna azhaga irukkum, aana production / long list-ku iterative sollunga. Interviewer 'recursive-a pannunga' sonna:</p><pre class=\"kit-code\"><code>ListNode reverse(ListNode head) {\n    if (head == null || head.next == null) return head;\n    ListNode newHead = reverse(head.next);\n    head.next.next = head; // adutha node ennai point pannattum\n    head.next = null;      // pazhaya link cut\n    return newHead;\n}</code></pre>", level: "Medium" },
    { q: "Floyd cycle detection yen work aagudhu? Fast pointer cycle-a 'skip' panna maattaadha?", a: "<p>Rendu perum cycle-kulla vandha appuram, ovvoru step-la fast-kum slow-kum distance <b>1 kuraiyudhu</b> (fast 2 move, slow 1 move). Distance d, d-1, d-2 ... 0 aagum, adhanala skip aaga chance-ae illa. Running track-la fast runner eventually slow runner-a lap pannuvaan maadhiri. Time O(n), space O(1). HashSet vachaa easy aana O(n) space.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Cycle start kandupidikka meet aana apram slow-a head-ku yen move pannrom?", a: "<p>Head to cycle start = a, start to meeting point = b, cycle length = c. Slow nadandhadhu a+b, fast 2(a+b). Fast extra-va k cycle suthirukkaan: 2(a+b) = a+b+kc, so <b>a = kc - b</b>. Meeting point-la irundhu innum a step ponaa cycle start-la dhaan nikkum. Adhanala oru pointer head-la, oru pointer meeting point-la, rendum 1-1 step: meet aagura idam = cycle start.</p>", level: "Hard", askedBy: "Google" },
    { q: "Middle node-ku fast/slow: even length-la first middle venuma second middle venuma, eppadi control pannuvinga?", a: "<p><code>while (fast != null &amp;&amp; fast.next != null)</code> → even length-la <b>second</b> middle (1→2→3→4 la 3). <code>while (fast.next != null &amp;&amp; fast.next.next != null)</code> → <b>first</b> middle (2). Palindrome / sort list-la split panna first middle venum, illana 2-node list-la infinite recursion varum. Interviewer-kitta 'even-la edhu venum?' nu kelunga.</p>", level: "Medium" },
    { q: "Merge two sorted lists: recursive vs iterative, edhu sollanum?", a: "<p>Iterative with dummy tail: O(n+m) time, O(1) space. Recursive code azhaga irukkum aana O(n+m) stack. Rendu list-la oru list mudinjaa, meedhi list-a <code>tail.next = l1 != null ? l1 : l2</code> nu direct-a attach pannunga, loop venaam.</p>", level: "Easy" },
    { q: "Merge k sorted lists: heap vs divide & conquer, complexity compare pannunga.", a: "<p>Total N nodes, k lists. One-by-one merge: O(N·k). Min-heap of k heads: ovvoru node-um oru push/pop, O(N log k), O(k) space. Divide &amp; conquer pair-pair-a merge: log k levels, ovvoru level-um O(N), so O(N log k), O(1) extra (iterative). Heap streaming-ku nalladhu (lists incoming-a irundha).</p><pre class=\"kit-code\"><code>PriorityQueue&lt;ListNode&gt; pq = new PriorityQueue&lt;&gt;((a, b) -&gt; Integer.compare(a.val, b.val));</code></pre><p><code>a.val - b.val</code> comparator overflow aagalam, <code>Integer.compare</code> safe.</p>", level: "Hard", askedBy: "Amazon" },
    { q: "Linked list-ku merge sort yen best, quick sort yen illa?", a: "<p>Merge sort-ku random access venaam: middle-a fast/slow-la kandupidichu, merge pannradhu pointer re-link mattum, extra array venaam. Stable-um kooda. Quick sort-ku pivot choice + random access illa, worst case O(n<sup>2</sup>) (already sorted list). Adhanala Java <code>Collections.sort</code> kooda LinkedList-a array-ku copy panni sort pannum. Sort List: O(n log n) time, recursion O(log n) stack (bottom-up pannina O(1)).</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Delete a node, but head kudukkala, andha node reference mattum kudutha?", a: "<p>Previous node theriyaadhu, so link maatha mudiyadhu. Trick: adutha node-oda value-a copy panni, adutha node-a skip pannrom.</p><pre class=\"kit-code\"><code>void deleteNode(ListNode node) {\n    node.val = node.next.val;\n    node.next = node.next.next;\n}</code></pre><p>Limitation: <b>last node-a idhu vachu delete panna mudiyadhu</b>. Interviewer idha dhaan follow-up-a kepparu. Node-a vera yaaravadhu reference vachirundha avangaluku value maaridum nu kooda sollunga.</p>", level: "Medium", askedBy: "Microsoft" },
    { q: "Remove Nth node from end: one pass-la eppadi? n == length aana?", a: "<p>Dummy vechu, fast-a n+1 step munnadi anuppunga. Apram rendum seendhu nadandhaa fast null aagumpodhu slow target-kku <b>munnadi</b> node-la irukkum: <code>slow.next = slow.next.next</code>. n == length na head-ae delete aaganum; dummy irukradhaala adhu automatic-a handle aagum. Dummy illana idhu dhaan crash aagura case.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Intersection of two lists: two-pointer switch trick yen work aagudhu? Intersection illana?", a: "<p>A length = a + c, B length = b + c (c = common part). pA A-a mudichu B-ku pogum, pB B-a mudichu A-ku. Rendum a+b+c step nadandhu intersection-la meet aagum. Intersection illana rendum a+b step apram <b>ore neram null</b> aagum, so <code>while (pA != pB)</code> null-la stop aagi null return pannum. Infinite loop varaadhu.</p>", level: "Medium" },
    { q: "Palindrome linked list O(1) space-la eppadi? Input list-a maathalaama?", a: "<p>Steps: middle kandupidi → second half reverse → rendu half compare → (nalla practice) second half-a thirumba reverse panni restore pannu. Stack / ArrayList vachaa O(n) space. Interviewer 'input modify pannalaama?' nu kelunga: modify panna koodadhu na restore step kandippa sollunga.</p>", level: "Medium", askedBy: "Amazon" },
    { q: "Copy list with random pointer: HashMap illama O(1) extra space-la?", a: "<p>3 pass interleave trick: (1) ovvoru node-kum pinnadi adhoda copy insert: A→A'→B→B'. (2) <code>copy.random = orig.random.next</code> (random null-a irundha null). (3) rendu list-a pirichu, original-a restore pannu. HashMap version (old → new) easy-a explain pannalam, O(n) space. First HashMap sollunga, follow-up-la interleave.</p>", level: "Hard", askedBy: "Amazon" },
    { q: "Reverse in k-groups: last group-la k node illana enna pannanum?", a: "<p>LeetCode version-la last incomplete group-a apdiye vidanum; GFG version-la adhaiyum reverse pannanum. Question-a clarify pannunga. Approach: mudhalla k node irukka nu count panni check, apram andha group reverse, previous group-oda tail-a new head-oda connect, adutha group-ku move. O(n) time, iterative-na O(1) space.</p>", level: "Hard", askedBy: "Microsoft" },
    { q: "LRU Cache-a design pannunga. Yen HashMap + Doubly Linked List?", a: "<p>get/put rendum O(1) venum. HashMap: key → node, O(1) lookup. Doubly linked list: recently used order; node-a O(1)-la remove panni head-ku move pannalam (prev pointer irukradhaala). Capacity thaandina tail node evict + map-la irundhu remove. Head/tail dummy node vachaa null check illa. Java-la shortcut: <code>LinkedHashMap</code> with <code>accessOrder = true</code> + <code>removeEldestEntry</code>, aana interviewer usually scratch-la ketpaar.</p>", level: "Hard", askedBy: "Amazon, Microsoft, Flipkart" },
    { q: "Add Two Numbers: digits reverse order-la illama forward order-la irundha?", a: "<p>Reverse order-la head-la irundhu carry kooda add pannalam. Forward order-la (7→2→4→3 = 7243): option 1, rendu list-um reverse panni add panni result reverse. Option 2, input modify panna koodadhu na rendu stack-la push panni pop panni add, result-a front-la insert. Carry last-la 1 irundha extra node marakkaadheenga (999 + 1).</p>", level: "Medium" },
    { q: "Output predict pannunga: 1→2→3→4→5 la idhu enna print pannum?", a: "<pre class=\"kit-code\"><code>ListNode slow = head, fast = head;\nwhile (fast != null &amp;&amp; fast.next != null) {\n    slow = slow.next;\n    fast = fast.next.next;\n}\nSystem.out.println(slow.val);</code></pre><p>Dry run: (slow, fast) = (1,1) → (2,3) → (3,5). fast.next null, loop stop. Print <b>3</b>, odd length-la exact middle. 1→2→3→4 na (1,1)→(2,3)→(3,null) so 3 (second middle).</p>", level: "Easy" },
    { q: "Linked list code-la common bugs enna? Submit panna munnadi edhu test pannuveenga?", a: "<ul><li><code>curr.next</code> save pannama link maathuradhu: meedhi list lost.</li><li><code>fast.next.next</code> access panna munnadi <code>fast.next != null</code> check marakkuradhu: NullPointerException.</li><li>Split pannumbodhu <code>mid.next = null</code> pannama vidradhu: cycle / infinite loop.</li><li>Head maarina apram pazhaya head-a return pannradhu (dummy.next return pannunga).</li></ul><p>Test cases: empty list, 1 node, 2 nodes, odd/even length, cycle irukkura list, duplicates.</p>", level: "Easy" },
    { q: "Java-la LinkedList class vs ArrayList: get(i) complexity? Interview-la LinkedList use pannalaama?", a: "<p><code>LinkedList.get(i)</code> O(n) (doubly linked, nearest end-la irundhu walk pannum), <code>ArrayList.get(i)</code> O(1). LinkedList-la for-index loop pottaa O(n<sup>2</sup>) aagidum, iterator use pannunga. Practically ArrayDeque mostly faster (cache locality). Pointer problems-la built-in use panna koodadhu, ListNode vechu dhaan pannanum.</p>", level: "Medium" },
    { q: "Odd Even Linked List: index odd/even vs value odd/even, difference enna?", a: "<p>LeetCode 328 <b>position</b> based (1st, 3rd, 5th... munnadi). GFG 'Segregate even and odd nodes' <b>value</b> based (even values munnadi). Rendulayum relative order maaradhu, rendu dummy list (oddDummy, evenDummy) build panni join pannrom. Clarify pannama code ezhudhunaa wrong problem solve pannuveenga.</p>", level: "Medium" },
    { q: "Rotate list by k: k length-a vida periya irundha?", a: "<p>k = 10<sup>9</sup> irukkalaam, so <code>k %= length</code>. Trick: tail-a head-oda connect panni circle aakkunga, apram length - k step nadandhu break pannunga. k % len == 0 na list maaradhu, direct return. Empty / 1 node list-a first-ae handle pannunga.</p>", level: "Medium" },
    { q: "Cycle irukka nu theriyaadha list-la length kandupidikka simple while loop podalaama?", a: "<p>Illa. Cycle irundha <code>while (curr != null)</code> mudiyave mudiyaadhu (infinite loop). Unknown input-na mudhalla Floyd vachu cycle check pannunga; cycle irundha cycle length + tail length tani-tani-a kanakku pannunga. Interviewer 'input-la cycle irukkuma?' nu kelunga, adhu nalla signal.</p>", level: "Medium" },
    { q: "Doubly linked list-la node delete pannumbodhu edhellam update pannanum?", a: "<p>Node x-a delete panna: <code>x.prev.next = x.next</code> (x.prev null na head = x.next), <code>x.next.prev = x.prev</code> (x.next null na tail = x.prev). Rendu side null check marakkakoodadhu. Dummy head + dummy tail vachaa rendu null check-um poyidum: LRU cache-la idhu dhaan pannrom.</p>", level: "Easy" },
  ],
  gfg: [
    {
      no: 1, title: "Insert in a Sorted List", source: "GFG: Insert in a Sorted List", difficulty: "Easy", pattern: "dummy head + walk", scenario: "Sorted order maaraama oru node insert pannanum",
      companies: "Microsoft, Amazon", mustDo: true,
      question: "<p>Ascending order-la sorted linked list-um oru value <code>key</code>-um kudupaanga. Order maaraama key-a correct idathula insert panni new head return pannanum.</p>",
      example: "Input: 1 -> 3 -> 5 -> 7, key = 4\nOutput: 1 -> 3 -> 4 -> 5 -> 7",
      approach: "<ol><li>Dummy node head-kku munnadi vachaa, key head-ai vida chinnadha irundhaalum special case venaam.</li><li><code>prev</code> dummy-la start. <code>prev.next.val &lt; key</code> irukkura varaikkum move pannu.</li><li>Loop stop aana idathula: <code>node.next = prev.next; prev.next = node;</code> (order mukkiyam: mudhalla new node-a adutha node-oda connect pannu).</li><li>Dry run: key 4, prev 1 → 3 (3 &lt; 4), 5 &lt; 4 illa, stop. 3 → 4 → 5.</li></ol>",
      code: `ListNode sortedInsert(ListNode head, int key) {
    ListNode dummy = new ListNode(0, head);
    ListNode prev = dummy;
    // key-ai vida chinna node-ellam thaandi po
    while (prev.next != null && prev.next.val < key) prev = prev.next;
    ListNode node = new ListNode(key);
    node.next = prev.next; // mudhalla pudhu node-a meedhi list-oda connect
    prev.next = node;
    return dummy.next;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Circular sorted list-la insert pannanum na? Max to min jump aagura idathaiyum check pannanum.",
    },
    {
      no: 2, title: "Check If Circular Linked List", source: "GFG: Check If Circular Linked List", difficulty: "Easy", pattern: "traversal", scenario: "Last node head-ku thirumba point pannudha check",
      question: "<p>Singly linked list head kudupaanga. Adhu <b>circular</b>-a (last node-oda next = head) nu true/false sollanum. Empty list-a circular nu edukkalaam.</p>",
      example: "Input: 1 -> 2 -> 3 -> (back to 1)\nOutput: true\nInput: 1 -> 2 -> 3 -> null\nOutput: false",
      approach: "<ol><li>Head-la irundhu walk pannunga. Null-a touch pannaa circular illa.</li><li>Thirumba head-ae vandhaa circular.</li><li>Note: naduvula oru node-ku loop aana (head-ku illama) idhu infinite-a odum; appadi input varalaam na Floyd use pannanum. GFG question head-ku mattum dhaan loop sollum.</li></ol>",
      code: `boolean isCircular(ListNode head) {
    if (head == null) return true;
    ListNode curr = head.next;
    while (curr != null && curr != head) curr = curr.next;
    return curr == head; // head-ku thirumba vandhaa circular
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 3, title: "Reverse a Doubly Linked List", source: "GFG: Reverse a Doubly Linked List", difficulty: "Easy", pattern: "pointer swap", scenario: "Doubly list-la prev/next rendaiyum maathanum",
      companies: "Amazon, Microsoft", mustDo: true,
      question: "<p>Doubly linked list (<code>Node</code> with <code>val, prev, next</code>) head kudupaanga. Full list-a reverse panni new head return pannanum.</p>",
      example: "Input: 3 <-> 4 <-> 5\nOutput: 5 <-> 4 <-> 3",
      approach: "<ol><li>Ovvoru node-layum <code>prev</code>-um <code>next</code>-um swap pannaa podhum.</li><li>Swap pannina apram original next ippo <code>curr.prev</code>-la irukku, adhanala <code>curr = curr.prev</code> nu move pannrom.</li><li>Last-a process aana node dhaan new head: adha <code>last</code>-la save pannunga.</li><li>Dry run: 3: prev=4,next=null; 4: prev=5,next=3; 5: prev=null,next=4. Head = 5.</li></ol>",
      code: `Node reverseDLL(Node head) {
    Node curr = head, last = null;
    while (curr != null) {
        Node tmp = curr.prev;   // prev, next swap
        curr.prev = curr.next;
        curr.next = tmp;
        last = curr;
        curr = curr.prev;       // swap aana apram prev dhaan original next
    }
    return last;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 4, title: "Delete N nodes after M nodes", source: "GFG: Delete N nodes after M nodes of a linked list", difficulty: "Easy", pattern: "skip and cut", scenario: "Pattern-a keep/delete pannradhu",
      question: "<p>Linked list, M, N kudupaanga. Mudhal M node-a vechukko, adutha N node-a delete pannu, list mudiyura varaikkum repeat pannu.</p>",
      example: "Input: 1->2->3->4->5->6->7->8, M = 2, N = 2\nOutput: 1->2->5->6",
      approach: "<ol><li><code>curr</code> head-la. M-1 step move panni M-th node-la nikkanum (keep pannra last node).</li><li>Adhulirundhu <code>t = curr.next</code>, N step move panni delete aagura part-a thaandunga.</li><li><code>curr.next = t</code> link panni, <code>curr = t</code> nu adutha round.</li><li>M == 0 na ellame delete: null return (edge case).</li></ol>",
      code: `ListNode linkdelete(ListNode head, int m, int n) {
    if (m == 0) return null;
    ListNode curr = head;
    while (curr != null) {
        for (int i = 1; i < m && curr != null; i++) curr = curr.next; // M nodes keep
        if (curr == null) break;
        ListNode t = curr.next;
        for (int i = 0; i < n && t != null; i++) t = t.next;          // N nodes skip
        curr.next = t;
        curr = t;
    }
    return head;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 5, title: "Find length of Loop", source: "GFG: Find length of Loop", difficulty: "Easy", pattern: "Floyd fast & slow", scenario: "Cycle irundha adhoda length",
      companies: "Amazon, Adobe", mustDo: true,
      question: "<p>Linked list-la loop irundha adhula ethana node irukku nu return pannanum. Loop illana 0.</p>",
      example: "Input: 1 -> 2 -> 3 -> 4 -> 5 -> (back to 2)\nOutput: 4   (2,3,4,5)",
      approach: "<ol><li>Brute force: HashMap-la node → visit index store pannunga, repeat aana node vandhaa difference = length. O(n) space.</li><li>Optimal: Floyd. slow 1 step, fast 2 step. Meet aanaa loop irukku.</li><li>Meeting point-la irundhu oru pointer-a suthi vidunga, thirumba same node-ku varra varaikkum count. Adhu dhaan loop length.</li><li>fast null-a touch pannaa loop illa, 0.</li></ol>",
      code: `int countNodesinLoop(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {          // loop-kulla meet aachu
            int len = 1;
            ListNode p = slow.next;
            while (p != slow) { p = p.next; len++; }
            return len;
        }
    }
    return 0;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 6, title: "Intersection of two sorted Linked lists", source: "GFG: Intersection of two sorted Linked lists", difficulty: "Easy", pattern: "two pointers on sorted lists", scenario: "Rendu sorted list-la common values",
      question: "<p>Rendu sorted linked list kudupaanga. Rendulayum irukura values-a vechu pudhu list build pannanum (original list maathakoodadhu). Duplicates rendulayum irundha avlo murai varum.</p>",
      example: "Input: L1 = 1->2->3->4->6, L2 = 2->4->6->8\nOutput: 2->4->6",
      approach: "<ol><li>Merge maadhiri rendu pointer a, b.</li><li><code>a.val &lt; b.val</code> → a move. <code>a.val &gt; b.val</code> → b move.</li><li>Equal na pudhu node tail-la add panni rendum move.</li><li>Dummy tail use pannradhaala empty result-um handle aagum.</li></ol>",
      code: `ListNode findIntersection(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (a != null && b != null) {
        if (a.val < b.val) a = a.next;
        else if (a.val > b.val) b = b.next;
        else {
            tail.next = new ListNode(a.val); // common value, pudhu node
            tail = tail.next;
            a = a.next; b = b.next;
        }
    }
    return dummy.next;
}`,
      time: "O(n + m)", space: "O(1) extra (output thavira)",
      followUp: "Unsorted list-a irundha? HashMap frequency vachu O(n + m) time, O(n) space.",
    },
    {
      no: 7, title: "Remove duplicates from an unsorted linked list", source: "GFG: Remove duplicates from an unsorted linked list", difficulty: "Easy", pattern: "HashSet + prev pointer", scenario: "Unsorted list-la first occurrence mattum vechukko",
      companies: "Amazon, Microsoft", mustDo: true,
      question: "<p>Unsorted linked list-la duplicate values-a remove pannanum. Ovvoru value-oda <b>first occurrence</b> mattum irukkanum, order maarakoodadhu.</p>",
      example: "Input: 5 -> 2 -> 2 -> 4 -> 5\nOutput: 5 -> 2 -> 4",
      approach: "<ol><li>Brute force: ovvoru node-kum pinnadi irukura ellaa node-um check, O(n<sup>2</sup>) time, O(1) space.</li><li>Optimal: HashSet-la paatha values store. <code>prev</code> = last kept node.</li><li><code>curr.val</code> set-la irundha <code>prev.next = curr.next</code> (skip), illana set-la add panni <code>prev = curr</code>.</li><li>Sorted list-a irundha set venaam, adjacent compare podhum.</li></ol>",
      code: `ListNode removeDuplicates(ListNode head) {
    Set<Integer> seen = new HashSet<>();
    ListNode prev = null, curr = head;
    while (curr != null) {
        if (seen.contains(curr.val)) prev.next = curr.next; // duplicate, skip
        else { seen.add(curr.val); prev = curr; }
        curr = curr.next;
    }
    return head;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 8, title: "Multiply two linked lists", source: "GFG: Multiply two linked lists", difficulty: "Easy", pattern: "number from digits + modulo", scenario: "List-a number-a convert pannradhu",
      question: "<p>Rendu linked list-um oru number-oda digits-a represent pannudhu (most significant first). Rendu number-oda product-a <code>10<sup>9</sup>+7</code> modulo-la return pannanum. List romba neelama irukkalaam, so number long-la kooda adangaadhu.</p>",
      example: "Input: L1 = 3->2, L2 = 2\nOutput: 64   (32 * 2)",
      approach: "<ol><li>Direct-a number build pannina overflow aagum. Adhanala build pannumbodhe modulo: <code>num = (num * 10 + digit) % MOD</code>.</li><li>Rendu number-um MOD-kku kulla irukkum, product long-la adangum (10<sup>18</sup> &lt; 9.2×10<sup>18</sup>).</li><li>Final <code>(a * b) % MOD</code>.</li></ol>",
      code: `long multiplyTwoLists(ListNode l1, ListNode l2) {
    final long MOD = 1_000_000_007L;
    long a = 0, b = 0;
    for (ListNode p = l1; p != null; p = p.next) a = (a * 10 + p.val) % MOD;
    for (ListNode p = l2; p != null; p = p.next) b = (b * 10 + p.val) % MOD;
    return (a * b) % MOD; // rendum MOD-kku kulla, long overflow illa
}`,
      time: "O(n + m)", space: "O(1)",
    },
    {
      no: 9, title: "Split a Circular Linked List into two halves", source: "GFG: Split a Circular Linked List into two halves", difficulty: "Easy", pattern: "fast & slow on circular list", scenario: "Circular list-a rendu circular list-a pirikkiradhu",
      question: "<p>Circular linked list-a rendu circular list-a pirikkanum. Odd count na first half-la oru node adhigam. Rendu head-um return pannanum.</p>",
      example: "Input: 1 -> 2 -> 3 -> (back to 1)\nOutput: 1 -> 2 -> (back to 1) and 3 -> (back to 3)",
      approach: "<ol><li>slow/fast head-la start. Fast <code>fast.next != head &amp;&amp; fast.next.next != head</code> varaikkum 2 step.</li><li>Even count-na fast last-kku munnadi nikkum, adhanala oru step extra: <code>if (fast.next.next == head) fast = fast.next</code>.</li><li>Ippo slow = first half-oda last, fast = full list-oda last.</li><li>head2 = slow.next; fast.next = head2 (second circle); slow.next = head (first circle).</li></ol>",
      code: `ListNode[] splitList(ListNode head) {
    if (head == null || head.next == head) return new ListNode[]{head, null};
    ListNode slow = head, fast = head;
    while (fast.next != head && fast.next.next != head) {
        slow = slow.next;
        fast = fast.next.next;
    }
    if (fast.next.next == head) fast = fast.next; // even count: fast-a last node-ku
    ListNode head2 = slow.next;
    fast.next = head2;  // second half circle
    slow.next = head;   // first half circle
    return new ListNode[]{head, head2};
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 10, title: "Add 1 to a Linked List Number", source: "GFG: Add 1 to a Linked List Number", difficulty: "Medium", pattern: "reverse + carry", scenario: "Number forward order-la irukkum podhu carry",
      companies: "Amazon, Microsoft, Flipkart", mustDo: true,
      question: "<p>Number-oda digits linked list-la (most significant first) irukku. Adhoda 1 add panni result list head return pannanum.</p>",
      example: "Input: 4 -> 5 -> 6\nOutput: 4 -> 5 -> 7\nInput: 9 -> 9 -> 9\nOutput: 1 -> 0 -> 0 -> 0",
      approach: "<ol><li>Approach 1: list reverse, carry = 1 vechu add, thirumba reverse. 3 pass, O(1) space.</li><li>Smart approach (one pass, no reverse): <b>last non-9 digit</b>-a kandupidi. Adha +1 pannu, adhukku apram irukura ellaa 9-um 0 aagum.</li><li>Ellaa digit-um 9 na (non-9 illa), front-la pudhu 1 node vechu meedhi ellam 0.</li><li>Dummy (val 0) head-kku munnadi vachaa rendu case-um ore code: dummy dhaan last non-9 aana adhu 1 aagum.</li></ol>",
      code: `ListNode addOne(ListNode head) {
    ListNode dummy = new ListNode(0, head);
    ListNode lastNotNine = dummy;
    for (ListNode p = head; p != null; p = p.next)
        if (p.val != 9) lastNotNine = p;
    lastNotNine.val++;                       // idhu +1
    for (ListNode p = lastNotNine.next; p != null; p = p.next) p.val = 0; // pinnadi 9 ellam 0
    return dummy.val == 1 ? dummy : dummy.next; // 999 case-la dummy dhaan new head
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Rendu linked list numbers-a add pannanum (forward order)? Stack or reverse vechu.",
    },
    {
      no: 11, title: "Segregate even and odd nodes in a Linked List", source: "GFG: Segregate even and odd nodes in a Linked List", difficulty: "Medium", pattern: "two dummy lists", scenario: "Value based stable partition",
      companies: "Microsoft, Amazon",
      question: "<p>Even <b>values</b> ellam munnadi, odd values ellam pinnadi varanum. Even-kulla, odd-kulla original order maarakoodadhu.</p>",
      example: "Input: 17->15->8->12->10->5->4->1->7->6\nOutput: 8->12->10->4->6->17->15->5->1->7",
      approach: "<ol><li>Rendu dummy: <code>evenD</code>, <code>oddD</code> with tails.</li><li>List-a walk panni ovvoru node-ayum value parity padi correct tail-la attach (pudhu node create pannama re-link).</li><li>Last-la <code>oddTail.next = null</code> (illana pazhaya link cycle create pannum), <code>evenTail.next = oddD.next</code>.</li><li>Stable aagum, yena node-ellam vandha order-la dhaan append aagudhu.</li></ol>",
      code: `ListNode divide(ListNode head) {
    ListNode evenD = new ListNode(0), oddD = new ListNode(0);
    ListNode et = evenD, ot = oddD;
    for (ListNode p = head; p != null; p = p.next) {
        if (p.val % 2 == 0) { et.next = p; et = p; }
        else { ot.next = p; ot = p; }
    }
    ot.next = null;          // pazhaya link cut, cycle varaama
    et.next = oddD.next;     // even list-kku apram odd list
    return evenD.next;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 12, title: "Given a linked list of 0s, 1s and 2s, sort it", source: "GFG: Given a linked list of 0s, 1s and 2s, sort it.", difficulty: "Medium", pattern: "three dummy lists", scenario: "Dutch national flag on linked list",
      companies: "Amazon, Microsoft, MakeMyTrip", mustDo: true,
      question: "<p>Linked list-la 0, 1, 2 mattum irukku. Adha sort pannanum, O(n) time.</p>",
      example: "Input: 1 -> 2 -> 2 -> 1 -> 2 -> 0 -> 2 -> 2\nOutput: 0 -> 1 -> 1 -> 2 -> 2 -> 2 -> 2 -> 2",
      approach: "<ol><li>Approach 1: count0, count1, count2 eduthu, rendaavadhu pass-la values overwrite. Simple, aana interviewer 'data maathakoodadhu, links mattum' nu solluvaar.</li><li>Approach 2 (links): moonu dummy list zero/one/two. Ovvoru node-ayum adhoda list-la attach.</li><li>Join: zero tail → one list (empty na two list) → two list, two tail.next = null.</li><li>Empty one-list case dhaan common bug: <code>oneD.next != null ? oneD.next : twoD.next</code>.</li></ol>",
      code: `ListNode segregate(ListNode head) {
    ListNode zD = new ListNode(0), oD = new ListNode(0), tD = new ListNode(0);
    ListNode z = zD, o = oD, t = tD;
    for (ListNode p = head; p != null; p = p.next) {
        if (p.val == 0) { z.next = p; z = p; }
        else if (p.val == 1) { o.next = p; o = p; }
        else { t.next = p; t = p; }
    }
    z.next = oD.next != null ? oD.next : tD.next; // 1s illana direct 2s
    o.next = tD.next;
    t.next = null;
    return zD.next;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 13, title: "Find pairs with given sum in doubly linked list", source: "GFG: Find pairs with given sum in doubly linked list", difficulty: "Medium", pattern: "two pointers on sorted DLL", scenario: "Doubly list-la rendu end-la irundhu",
      question: "<p>Sorted doubly linked list (distinct values) and <code>target</code> kudupaanga. Sum = target aagura ellaa pairs-um return pannanum (chinna first).</p>",
      example: "Input: 1 <-> 2 <-> 4 <-> 5 <-> 6 <-> 8 <-> 9, target = 7\nOutput: [[1,6], [2,5]]",
      approach: "<ol><li>Array two-sum (sorted) maadhiri dhaan; doubly list-la <code>prev</code> irukradhaala right pointer-a back move panna mudiyum.</li><li>left = head, right = tail (last node-ku walk).</li><li>sum &lt; target → left = left.next; sum &gt; target → right = right.prev; equal na add panni rendum move.</li><li>Stop: <code>left != right &amp;&amp; right.next != left</code> (cross aagakoodadhu).</li></ol>",
      code: `List<List<Integer>> findPairsWithGivenSum(int target, Node head) {
    List<List<Integer>> res = new ArrayList<>();
    if (head == null) return res;
    Node left = head, right = head;
    while (right.next != null) right = right.next; // tail
    while (left != right && right.next != left) {
        int sum = left.val + right.val;
        if (sum == target) {
            res.add(Arrays.asList(left.val, right.val));
            left = left.next; right = right.prev;
        } else if (sum < target) left = left.next;
        else right = right.prev;
    }
    return res;
}`,
      time: "O(n)", space: "O(1) extra",
    },
    {
      no: 14, title: "Remove loop in Linked List", source: "GFG: Remove loop in Linked List", difficulty: "Medium", pattern: "Floyd + cycle start", scenario: "Loop-a break panni normal list aakkuradhu",
      companies: "Amazon, Microsoft, Adobe, Qualcomm", mustDo: true,
      question: "<p>Linked list-la loop irundha, loop-oda last node-oda <code>next</code>-a null aakki loop-a remove pannanum. Loop illana ondrum pannakoodadhu.</p>",
      example: "Input: 1 -> 3 -> 4 -> (back to 3)\nOutput: 1 -> 3 -> 4 -> null",
      approach: "<ol><li>Floyd vechu meeting point kandupidi.</li><li>slow-a head-ku anuppu; slow, fast rendum 1 step. Meet aagura node = loop start (a = kc - b proof).</li><li>Loop start-oda <b>previous</b> node (loop-kulla) next-a null pannanum: fast-a <code>fast.next != start</code> varaikkum move panni <code>fast.next = null</code>.</li><li>Special case: loop head-laye start aana (full circular), slow head-la ae meet aagum, appo 2nd phase loop odaadhu; 3rd step adhaiyum handle pannum.</li></ol>",
      code: `void removeLoop(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) break;
    }
    if (fast == null || fast.next == null) return; // loop illa
    slow = head;
    while (slow != fast) { slow = slow.next; fast = fast.next; } // loop start
    ListNode start = slow;
    while (fast.next != start) fast = fast.next; // loop-oda last node
    fast.next = null;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 15, title: "Delete nodes having greater value on right", source: "GFG: Delete nodes having greater value on right", difficulty: "Medium", pattern: "reverse + running max", scenario: "Right side-a paakanum na reverse pannu",
      companies: "Amazon, Microsoft",
      question: "<p>Oru node-oda right side-la adhai vida periya value irundha andha node-a delete pannanum. Meedhi list return pannanum.</p>",
      example: "Input: 12 -> 15 -> 10 -> 11 -> 5 -> 6 -> 2 -> 3\nOutput: 15 -> 11 -> 6 -> 3",
      approach: "<ol><li>Brute force: ovvoru node-kum right side full scan, O(n<sup>2</sup>).</li><li>Optimal: list reverse pannunga. Ippo 'right side' = 'already paatha side'.</li><li>Running max vechu walk: <code>next.val &lt; max</code> na skip (delete), illana max update.</li><li>Thirumba reverse. Dry run: reversed 3,2,6,5,11,10,15,12 → keep 3,6,11,15 → reverse 15,11,6,3.</li></ol>",
      code: `ListNode compute(ListNode head) {
    head = reverse(head);
    ListNode curr = head;
    int max = head == null ? 0 : head.val;
    while (curr != null && curr.next != null) {
        if (curr.next.val < max) curr.next = curr.next.next; // chinnadhu, delete
        else { curr = curr.next; max = curr.val; }
    }
    return reverse(head);
}
ListNode reverse(ListNode head) {
    ListNode prev = null;
    while (head != null) { ListNode nx = head.next; head.next = prev; prev = head; head = nx; }
    return prev;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "Reverse pannama recursion vechu: right-la irundhu max return pannum, aana O(n) stack.",
    },
    {
      no: 16, title: "Partition a Linked List around a given value", source: "GFG: Partition a Linked List around a given value", difficulty: "Medium", pattern: "three dummy lists", scenario: "Less / equal / greater stable partition",
      question: "<p>Value <code>x</code> kudupaanga. x-ai vida chinna nodes munnadi, apram x-ku equal nodes, apram periya nodes varanum. Ovvoru group-kulla original order maarakoodadhu.</p>",
      example: "Input: 1 -> 4 -> 3 -> 2 -> 5 -> 2 -> 3, x = 3\nOutput: 1 -> 2 -> 2 -> 3 -> 3 -> 4 -> 5",
      approach: "<ol><li>LeetCode 86 rendu group mattum (less, greater-or-equal); GFG version moonu group. Idha clarify pannunga.</li><li>Moonu dummy: less, equal, greater. Walk panni append.</li><li>Join pannumbodhu empty group skip pannanum: equal empty na less tail-a direct greater-oda connect.</li><li>greater tail.next = null marakkaadheenga.</li></ol>",
      code: `ListNode partition(ListNode head, int x) {
    ListNode lD = new ListNode(0), eD = new ListNode(0), gD = new ListNode(0);
    ListNode l = lD, e = eD, g = gD;
    for (ListNode p = head; p != null; p = p.next) {
        if (p.val < x) { l.next = p; l = p; }
        else if (p.val == x) { e.next = p; e = p; }
        else { g.next = p; g = p; }
    }
    g.next = null;
    e.next = gD.next;
    l.next = eD.next != null ? eD.next : gD.next; // equal group empty-a irundha
    return lD.next;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 17, title: "Flattening a Linked List", source: "GFG: Flattening a Linked List", difficulty: "Medium", pattern: "merge sorted lists repeatedly", scenario: "2D linked list (next + bottom) flatten",
      companies: "Amazon, Microsoft, Flipkart, Paytm", mustDo: true,
      question: "<p>Ovvoru node-kum <code>next</code> (right) and <code>bottom</code> pointer. Ovvoru vertical (bottom) list-um sorted. Ellaathaiyum ore sorted list-a <code>bottom</code> pointer vechu flatten pannanum.</p>",
      example: "Input:\n5 -> 10 -> 19 -> 28\n|    |     |     |\n7    20    22    35\n|          |     |\n8          50    40\n|                |\n30               45\nOutput: 5->7->8->10->19->20->22->28->30->35->40->45->50",
      approach: "<ol><li>Idhu basically merge k sorted lists. Right side-a recursive-a flatten pannunga, apram current column-oda merge.</li><li>Merge two sorted lists maadhiri, aana <code>bottom</code> pointer use pannrom, <code>next</code> null aakkrom.</li><li>Iterative-a left-to-right merge pannalaam; heap vechu O(N log k) kooda.</li><li>Time: k columns, N total nodes: O(N·k) worst for sequential merge.</li></ol>",
      code: `static class FNode {
    int data; FNode next, bottom;
    FNode(int d) { data = d; }
}
FNode flatten(FNode root) {
    if (root == null || root.next == null) return root;
    root.next = flatten(root.next);      // right side mudhalla flatten
    return mergeBottom(root, root.next);
}
FNode mergeBottom(FNode a, FNode b) {
    FNode dummy = new FNode(0), tail = dummy;
    while (a != null && b != null) {
        if (a.data <= b.data) { tail.bottom = a; a = a.bottom; }
        else { tail.bottom = b; b = b.bottom; }
        tail = tail.bottom;
        tail.next = null;                 // next link thevai illa
    }
    tail.bottom = (a != null) ? a : b;
    return dummy.bottom;
}`,
      time: "O(N · k)", space: "O(k) recursion",
      followUp: "Min-heap of column heads vechu O(N log k) pannunga.",
    },
    {
      no: 18, title: "Quick Sort on Linked List", source: "GFG: Quick Sort on Linked List", difficulty: "Medium", pattern: "partition by re-linking", scenario: "Linked list-la quick sort eppadi",
      question: "<p>Linked list-a quick sort algorithm vechu sort pannanum (values swap pannama links-a re-arrange pannalaam).</p>",
      example: "Input: 1 -> 6 -> 2\nOutput: 1 -> 2 -> 6",
      approach: "<ol><li>Pivot = head. Meedhi nodes-a <code>less</code>, <code>greaterOrEqual</code> nu rendu list-a pirichu (stable).</li><li>Rendaiyum recursive-a sort pannu.</li><li>Join: sortedLess → pivot → sortedGreater. sortedLess-oda tail-ku walk pannanum.</li><li>Worst case already sorted list: O(n<sup>2</sup>), recursion depth O(n). Adhanala linked list-ku merge sort dhaan preferred nu interview-la sollunga.</li></ol>",
      code: `ListNode quickSort(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode pivot = head;
    ListNode lD = new ListNode(0), gD = new ListNode(0), l = lD, g = gD;
    for (ListNode p = head.next; p != null; p = p.next) {
        if (p.val < pivot.val) { l.next = p; l = p; }
        else { g.next = p; g = p; }
    }
    l.next = null; g.next = null;
    ListNode left = quickSort(lD.next);
    pivot.next = quickSort(gD.next);   // pivot-kku apram periya part
    if (left == null) return pivot;
    ListNode t = left;
    while (t.next != null) t = t.next;  // chinna part-oda tail
    t.next = pivot;
    return left;
}`,
      time: "O(n log n) avg, O(n²) worst", space: "O(n) worst recursion",
    },
  ],
});
