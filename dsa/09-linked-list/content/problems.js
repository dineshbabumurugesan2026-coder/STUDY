/* Linked List: important interview problems, Easy -> Medium -> Hard. Tanglish explanations, Java solutions. */
DSAKit.problems([
  {
    no: 1, title: "Reverse Linked List", source: "LeetCode 206", difficulty: "Easy", pattern: "in-place reversal", scenario: "Full list-a reverse pannanum", mustDo: true, companies: "Amazon, Microsoft, Adobe, Google",
    question: "<p>Singly linked list-oda <code>head</code> kudupaanga. Full list-a reverse panni pudhu head-a return pannanum. List empty-aa kooda irukkalaam (0 to 5000 nodes).</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 5 -> 4 -> 3 -> 2 -> 1",
    approach: "<ol><li><b>Brute force:</b> ella values-um oru ArrayList/stack-la pottu, apram list-a thirumba overwrite pannalaam. O(n) time aanaalum O(n) extra space.</li><li><b>Optimal (3 pointers):</b> <code>prev = null</code>, <code>curr = head</code>. Ovvoru step-la: <code>next = curr.next</code> save pannu (illana link kaanaama poidum), <code>curr.next = prev</code> (arrow-a thirupu), apram <code>prev = curr</code>, <code>curr = next</code>.</li><li>Train coaches-a onnu onna kazhatti reverse order-la maatra maadhiri.</li><li><b>Dry run</b> 1-&gt;2-&gt;3: step1 prev=1 (1-&gt;null), curr=2; step2 prev=2 (2-&gt;1), curr=3; step3 prev=3 (3-&gt;2), curr=null. Answer prev = 3-&gt;2-&gt;1.</li><li><b>Recursive:</b> <code>reverse(head.next)</code> panni varra newHead-a vechukko, <code>head.next.next = head; head.next = null;</code>. O(n) stack space.</li></ol>",
    code: `ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next; // next-a munnadiye save pannu
        curr.next = prev;          // arrow-a thirupu
        prev = curr;
        curr = next;
    }
    return prev; // prev dhaan pudhu head
}

ListNode reverseRecursive(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode newHead = reverseRecursive(head.next);
    head.next.next = head; // adutha node ennai point pannattum
    head.next = null;
    return newHead;
}`,
    time: "O(n)", space: "O(1) iterative, O(n) recursive",
    followUp: "Recursive version-um ezhudhunga, adhoda stack space O(n)-nu sollunga. Apram 'Reverse Linked List II' (sub-range) kekkalaam.",
  },
  {
    no: 2, title: "Merge Two Sorted Lists", source: "LeetCode 21", difficulty: "Easy", pattern: "dummy head + merge", scenario: "Rendu sorted list-a onna merge pannanum", mustDo: true, companies: "Amazon, Microsoft, Apple",
    question: "<p>Rendu sorted linked list <code>list1</code>, <code>list2</code> kudupaanga. Rendaiyum splice panni (pudhu node create pannaama) oru sorted list-a return pannanum.</p>",
    example: "Input: list1 = 1 -> 2 -> 4, list2 = 1 -> 3 -> 4\nOutput: 1 -> 1 -> 2 -> 3 -> 4 -> 4",
    approach: "<ol><li><b>Brute force:</b> ella values-um array-la pottu sort panni pudhu list build pannalaam: O((n+m) log(n+m)) and extra space.</li><li><b>Optimal:</b> rendum already sorted. Oru <code>dummy</code> node vechu <code>tail</code> pointer-a adhula start pannu. Rendu head-laiyum chinnadha edhu-nu paathu <code>tail.next</code>-la attach pannu, andha list-a munnaadi move pannu.</li><li>Oru list mudinjaa, innoru list-oda remaining part-a apdiye <code>tail.next</code>-la ottidu.</li><li>Dummy yen? First node edhu-nu theriyaadha edge case-a (empty list) thaniya handle panna vendaam.</li><li><b>Dry run:</b> (1,1) -&gt; list1-oda 1 edu; (2,1) -&gt; list2-oda 1; (2,3) -&gt; 2; (4,3) -&gt; 3; (4,4) -&gt; 4; list1 mudinjudhu, remaining 4 ottidu.</li></ol>",
    code: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) { tail.next = list1; list1 = list1.next; }
        else { tail.next = list2; list2 = list2.next; }
        tail = tail.next;
    }
    tail.next = (list1 != null) ? list1 : list2; // meedhi irukkuradha ottidu
    return dummy.next;
}`,
    time: "O(n + m)", space: "O(1)",
    followUp: "Recursive-aa ezhudha mudiyuma? (O(n+m) stack). Apram k lists-ku extend pannunga: Merge k Sorted Lists.",
  },
  {
    no: 3, title: "Linked List Cycle", source: "LeetCode 141", difficulty: "Easy", pattern: "fast & slow pointers (Floyd)", scenario: "Cycle irukkaa illaiyaa detect pannanum", mustDo: true, companies: "Amazon, Microsoft, Goldman Sachs",
    question: "<p>Linked list-oda <code>head</code> kudupaanga. List-la cycle (edho oru node thirumba munnaadi irundha node-a point pannradhu) irundha <code>true</code>, illana <code>false</code>. O(1) memory-la panna mudiyumaa-nu kekkuvaanga.</p>",
    example: "Input: 3 -> 2 -> 0 -> -4 -> (back to 2)\nOutput: true",
    approach: "<ol><li><b>Brute force:</b> visit panna ovvoru node-um HashSet-la podu. Already irundha cycle. O(n) space.</li><li><b>Floyd:</b> <code>slow</code> oru step, <code>fast</code> rendu step. Cycle illana fast null-a reach pannum. Cycle irundha, circular race track-la vegama odravan slow-a eventually pidichiduvaan, so <code>slow == fast</code> aagum.</li><li>Yen meet aagum? Cycle-ku ulla vandha apram ovvoru step-um gap 1 kurayudhu, so gap 0 aagiye theerum.</li><li>Loop condition <code>fast != null &amp;&amp; fast.next != null</code>: idhu null pointer-a thadukkum.</li></ol>",
    code: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;       // 1 step
        fast = fast.next.next;  // 2 steps
        if (slow == fast) return true; // pidichiduchu, cycle irukku
    }
    return false; // fast null-a reach pannidhu, cycle illa
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Cycle start node edhu? (Linked List Cycle II). Cycle length enna? (meet aana apram onnu suththi count pannunga).",
  },
  {
    no: 4, title: "Middle of the Linked List", source: "LeetCode 876", difficulty: "Easy", pattern: "fast & slow pointers", scenario: "Middle node-a one pass-la kandupidikka", mustDo: true, companies: "Amazon, Adobe",
    question: "<p>List-oda middle node-a return pannanum. Rendu middle irundha (even length), <b>second middle</b> return pannanum.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5 -> 6\nOutput: node 4 (4 -> 5 -> 6)\nWhy: rendu middle 3, 4; second middle = 4",
    approach: "<ol><li><b>Brute force:</b> first pass-la length <code>n</code> count pannu, second pass-la <code>n/2</code> steps po. Two passes.</li><li><b>Optimal:</b> slow 1 step, fast 2 step. Fast end-a reach pannum podhu slow half dooram dhaan vandhirukkum, adhaan middle.</li><li><b>Dry run</b> 1..6: (slow,fast) = (1,1) -&gt; (2,3) -&gt; (3,5) -&gt; (4,null). Fast null, so answer 4.</li><li>First middle venum-naa condition-a <code>fast.next != null &amp;&amp; fast.next.next != null</code>-nu maathunga.</li></ol>",
    code: `ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow; // even length-la second middle
}`,
    time: "O(n)", space: "O(1)",
    followUp: "First middle venum-naa enna maathuveenga? Sort List, Palindrome-la idhey trick use aagum.",
  },
  {
    no: 5, title: "Palindrome Linked List", source: "LeetCode 234", difficulty: "Easy", pattern: "middle + reverse second half", scenario: "Rendu technique combine pannradhu", mustDo: true, companies: "Amazon, Microsoft, Meta",
    question: "<p>Singly linked list palindrome-aa (munnaadi irundhu padichaalum pinnaadi irundhu padichaalum same) nu check pannanum. O(n) time, O(1) space follow-up.</p>",
    example: "Input: 1 -> 2 -> 2 -> 1\nOutput: true",
    approach: "<ol><li><b>Brute force:</b> values-a ArrayList-la copy panni two pointer-la check. O(n) space.</li><li><b>Optimal:</b> (a) fast/slow-la middle kandupidi, (b) second half-a reverse pannu, (c) first half and reversed second half-a onna compare pannu, (d) nalla practice: second half-a thirumba reverse panni restore pannu.</li><li><b>Dry run</b> 1-2-2-1: slow 3rd node (2) la nikkum. Second half 2-&gt;1 reverse = 1-&gt;2. Compare 1==1, 2==2: true.</li><li>Odd length-la middle node second half-la poidum; compare loop second half mudiyura varaikkum dhaan odum, so problem illa.</li></ol>",
    code: `boolean isPalindrome(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode second = reverse(slow); // second half reverse
    ListNode p1 = head, p2 = second;
    boolean ok = true;
    while (p2 != null) {
        if (p1.val != p2.val) { ok = false; break; }
        p1 = p1.next;
        p2 = p2.next;
    }
    reverse(second); // list-a thirumba restore pannu
    return ok;
}
ListNode reverse(ListNode head) {
    ListNode prev = null;
    while (head != null) { ListNode nx = head.next; head.next = prev; prev = head; head = nx; }
    return prev;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Input list-a modify pannakoodaadhu-nu sonna? Restore step sollunga, illa recursion (O(n) stack) use pannalaam.",
  },
  {
    no: 6, title: "Intersection of Two Linked Lists", source: "LeetCode 160", difficulty: "Easy", pattern: "two pointers, path switching", scenario: "Rendu list join aagura node", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Rendu singly list <code>headA</code>, <code>headB</code>. Rendum edho oru node-la merge aagi (same node reference, value illa) Y shape-la pogalaam. Andha intersection node-a return pannanum, illana <code>null</code>. Cycle irukkaadhu.</p>",
    example: "Input: A = 4 -> 1 -> 8 -> 4 -> 5, B = 5 -> 6 -> 1 -> 8 -> 4 -> 5 (8 shared)\nOutput: node 8",
    approach: "<ol><li><b>Brute force:</b> A-oda ella nodes-um HashSet-la podu, B-la first-a set-la irukkura node dhaan answer. O(n) space.</li><li><b>Length diff:</b> rendu length count panni, periya list-a diff steps munnaadi move panni, apram serndhu nadakkalaam.</li><li><b>Cleanest:</b> <code>a</code> A-la start, <code>b</code> B-la start. Null aana udane matha list-oda head-ku jump. Rendu perum <code>lenA + lenB</code> dhooram dhaan nadappaanga, so intersection-la (illa rendum null-la) same time-la meet aavaanga.</li><li>Rendu friends rendu route-la nadandhu, mudinjadhum matha route-la nadandhaa same distance aagum, so meeting point-la sandhippaanga.</li></ol>",
    code: `ListNode getIntersectionNode(ListNode headA, ListNode headB) {
    ListNode a = headA, b = headB;
    while (a != b) {
        a = (a == null) ? headB : a.next; // mudinjaa matha list-ku switch
        b = (b == null) ? headA : b.next;
    }
    return a; // intersection illa-naa rendum null
}`,
    time: "O(n + m)", space: "O(1)",
    followUp: "Intersection illaadha case-la yen infinite loop aagaadhu? (Rendum lenA+lenB steps apram null-la meet aagum.)",
  },
  {
    no: 7, title: "Remove Linked List Elements", source: "LeetCode 203", difficulty: "Easy", pattern: "dummy (sentinel) head", scenario: "Head-ae delete aagalaam-ngra edge case", companies: "Amazon",
    question: "<p>List-la <code>val</code>-ku equal-aana ella nodes-aiyum remove panni pudhu head return pannanum.</p>",
    example: "Input: 1 -> 2 -> 6 -> 3 -> 4 -> 5 -> 6, val = 6\nOutput: 1 -> 2 -> 3 -> 4 -> 5",
    approach: "<ol><li>Problem: head-ae (or first few nodes) remove aagalaam, appo head maarum. Thaniya if-else ezhudhinaa code messy.</li><li><b>Dummy node</b> head-ku munnaadi vechaa, ella node-kum oru 'previous' irukkum. <code>curr = dummy</code>; <code>curr.next.val == val</code>-naa <code>curr.next = curr.next.next</code> (skip), illana <code>curr</code> move.</li><li>Delete panna podhu curr-a move pannakoodaadhu: adutha node-um remove aaga vendiyadhaa irukkalaam (6 -&gt; 6 maadhiri).</li></ol>",
    code: `ListNode removeElements(ListNode head, int val) {
    ListNode dummy = new ListNode(0, head), curr = dummy;
    while (curr.next != null) {
        if (curr.next.val == val) curr.next = curr.next.next; // skip pannu
        else curr = curr.next;
    }
    return dummy.next;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 8, title: "Remove Duplicates from Sorted List", source: "LeetCode 83", difficulty: "Easy", pattern: "single pointer skip", scenario: "Sorted list-la duplicates", companies: "Amazon, Microsoft",
    question: "<p>Sorted list-la ovvoru value-um oru dhadava mattum varra maadhiri duplicates-a remove pannanum.</p>",
    example: "Input: 1 -> 1 -> 2 -> 3 -> 3\nOutput: 1 -> 2 -> 3",
    approach: "<ol><li>Sorted adhanala duplicates pakkathu pakkathula dhaan irukkum.</li><li><code>curr.val == curr.next.val</code>-naa <code>curr.next = curr.next.next</code>; illana curr-a move pannu.</li><li>Dry run 1-1-2: curr=1, next=1 same, skip -&gt; 1-2; curr=1,next=2 diff, move; done.</li></ol>",
    code: `ListNode deleteDuplicates(ListNode head) {
    ListNode curr = head;
    while (curr != null && curr.next != null) {
        if (curr.val == curr.next.val) curr.next = curr.next.next;
        else curr = curr.next;
    }
    return head;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Unsorted list-na? HashSet use pannunga. Duplicate-aa irukkura ella values-aiyum muzhusaa remove pannanum-na? Remove Duplicates II.",
  },
  {
    no: 9, title: "Convert Binary Number in a Linked List to Integer", source: "LeetCode 1290", difficulty: "Easy", pattern: "simple traversal", scenario: "Traversal-la value build pannradhu",
    question: "<p>List-la 0/1 bits irukku, head dhaan most significant bit. Adhoda decimal value return pannanum.</p>",
    example: "Input: 1 -> 0 -> 1\nOutput: 5",
    approach: "<ol><li>Ovvoru node-ukkum <code>ans = ans * 2 + bit</code> (illa <code>(ans &lt;&lt; 1) | bit</code>).</li><li>Dry run: 0 -&gt; 1 -&gt; 2 -&gt; 5.</li><li>Length theriyaama-ae one pass-la mudiyum; idhey trick string-to-number-ku kooda use aagum.</li></ol>",
    code: `int getDecimalValue(ListNode head) {
    int ans = 0;
    for (ListNode p = head; p != null; p = p.next) ans = (ans << 1) | p.val;
    return ans;
}`,
    time: "O(n)", space: "O(1)",
  },
]);
