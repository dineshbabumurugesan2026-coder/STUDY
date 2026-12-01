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
  {
    no: 10, title: "Design Linked List", source: "LeetCode 707", difficulty: "Medium", pattern: "implement insert / delete / search", scenario: "Linked list-a scratch-la implement pannradhu", companies: "Amazon, Microsoft, Zoho",
    question: "<p><code>MyLinkedList</code> class design pannanum: <code>get(index)</code>, <code>addAtHead(val)</code>, <code>addAtTail(val)</code>, <code>addAtIndex(index, val)</code>, <code>deleteAtIndex(index)</code>. Invalid index-ku get -1 return pannanum, add/delete ignore pannanum.</p>",
    example: "addAtHead(1), addAtTail(3), addAtIndex(1,2) -> 1 -> 2 -> 3\nget(1) = 2\ndeleteAtIndex(1) -> 1 -> 3, get(1) = 3",
    approach: "<ol><li>Dummy head + <code>size</code> vechukko. Ella operation-um 'index-ku munnaadi irukkura node (prev)'-a kandupidichu adhula link maathuradhu dhaan.</li><li><b>Insert:</b> <code>node.next = prev.next; prev.next = node;</code> order mukkiyam: first new node-a connect pannu, apram prev-a maathu. Order maarinaa list-oda meedhi part kaanaama poidum.</li><li><b>Delete:</b> <code>prev.next = prev.next.next</code>.</li><li><code>addAtHead</code> = <code>addAtIndex(0)</code>, <code>addAtTail</code> = <code>addAtIndex(size)</code>. Code reuse.</li><li>Tail pointer / doubly list vechaa addAtTail O(1) aagum; idha interview-la mention pannunga.</li></ol>",
    code: `static class MyLinkedList {
    private final ListNode dummy = new ListNode(0);
    private int size = 0;

    public int get(int index) {
        if (index < 0 || index >= size) return -1;
        ListNode p = dummy.next;
        for (int i = 0; i < index; i++) p = p.next;
        return p.val;
    }
    public void addAtHead(int val) { addAtIndex(0, val); }
    public void addAtTail(int val) { addAtIndex(size, val); }
    public void addAtIndex(int index, int val) {
        if (index < 0 || index > size) return;
        ListNode prev = dummy;
        for (int i = 0; i < index; i++) prev = prev.next;
        ListNode node = new ListNode(val);
        node.next = prev.next; // first pudhu node-a connect pannu
        prev.next = node;      // apram prev-a maathu
        size++;
    }
    public void deleteAtIndex(int index) {
        if (index < 0 || index >= size) return;
        ListNode prev = dummy;
        for (int i = 0; i < index; i++) prev = prev.next;
        prev.next = prev.next.next;
        size--;
    }
}`,
    time: "O(index) per operation", space: "O(n) total",
    followUp: "Doubly linked list-aa implement pannunga; index n/2-ku mela irundha tail-la irundhu nadandhaa faster.",
  },
  {
    no: 11, title: "Delete Node in a Linked List", source: "LeetCode 237", difficulty: "Medium", pattern: "copy next value trick", scenario: "Head illaama node mattum kudutha", companies: "Microsoft, Apple, Adobe",
    question: "<p>Delete panna vendiya <code>node</code> mattum kudupaanga, head kudukka maattaanga. Adhu last node illa-nu guarantee. Andha node-oda value list-la irundhu poganum.</p>",
    example: "Input: 4 -> 5 -> 1 -> 9, node = 5\nOutput: 4 -> 1 -> 9",
    approach: "<ol><li>Previous node theriyaadhu, so normal delete (<code>prev.next = node.next</code>) mudiyaadhu.</li><li><b>Trick:</b> adutha node-oda value-a indha node-la copy pannu (5 -&gt; 1), apram adutha node-a skip pannu. Effectively 5 kaanaama poidum.</li><li>Last node-ku idhu work aagaadhu; adhanaala dhaan question-la guarantee kudukkuraanga. Interview-la idha sollunga.</li></ol>",
    code: `void deleteNode(ListNode node) {
    node.val = node.next.val;       // adutha value-a copy pannu
    node.next = node.next.next;     // adutha node-a skip pannu
}`,
    time: "O(1)", space: "O(1)",
  },
  {
    no: 12, title: "Remove Nth Node From End of List", source: "LeetCode 19", difficulty: "Medium", pattern: "two pointers with gap", scenario: "End-la irundhu count pannra problems", mustDo: true, companies: "Amazon, Meta, Microsoft",
    question: "<p>List-oda end-la irundhu <code>n</code>-th node-a remove panni head return pannanum. One pass-la pannanum-nu follow-up.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5, n = 2\nOutput: 1 -> 2 -> 3 -> 5",
    approach: "<ol><li><b>Brute force (2 pass):</b> length L count pannu, apram (L - n)-th node-ku munnaadi poi delete. Correct, aana two passes.</li><li><b>One pass:</b> dummy vechu <code>fast</code>-a n+1 steps munnaadi anuppu. Apram fast, slow rendum serndhu nadakkattum. Fast null aagum podhu slow, delete panna vendiya node-ku <b>munnaadi</b> irukkum.</li><li>Dummy yen? n == L-naa head-ae delete aagum; dummy irundha adhuvum normal case dhaan.</li><li><b>Dry run</b> n=2: fast 3 steps -&gt; node 3. Serndhu: (slow,fast) = (d,3) -&gt; (1,4) -&gt; (2,5) -&gt; (3,null). slow=3, so 3.next = 5. Node 4 gone.</li></ol>",
    code: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0, head);
    ListNode fast = dummy, slow = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next; // n+1 gap
    while (fast != null) {
        fast = fast.next;
        slow = slow.next;
    }
    slow.next = slow.next.next; // target-a skip
    return dummy.next;
}`,
    time: "O(L)", space: "O(1)",
    followUp: "n list length-a vida perusaa irundha? Validate panni original head return pannunga.",
  },
  {
    no: 13, title: "Linked List Cycle II", source: "LeetCode 142", difficulty: "Medium", pattern: "Floyd cycle start", scenario: "Cycle start node kandupidikka", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p>Cycle irundha cycle start aagura node-a return pannanum, illana <code>null</code>. List-a modify pannakoodaadhu, O(1) space.</p>",
    example: "Input: 3 -> 2 -> 0 -> -4 -> (back to 2)\nOutput: node 2",
    approach: "<ol><li><b>Brute force:</b> HashSet-la first-a repeat aagura node dhaan start. O(n) space.</li><li><b>Floyd phase 1:</b> slow/fast meet aagura varaikkum odu.</li><li><b>Phase 2:</b> oru pointer-a head-ku reset pannu, rendaiyum <b>1 step</b> speed-la nadathu. Meet aagura idam = cycle start.</li><li><b>Yen?</b> head to start = a, start to meet = b, cycle length = c. slow nadandhadhu a+b, fast 2(a+b) = a+b+kc. So a = kc - b: meeting point-la irundhu a steps nadandhaa start-ku dhaan varuvom.</li><li>Dry run: 3,2,0,-4 example-la meet -4-la aagum; head(3) and -4 rendum 1 step: (3,-4) -&gt; (2,2). Answer 2.</li></ol>",
    code: `ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {              // phase 1 mudinjudhu
            ListNode p = head;
            while (p != slow) {          // phase 2: rendum 1 step
                p = p.next;
                slow = slow.next;
            }
            return p;
        }
    }
    return null;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Cycle-a remove pannanum-na? Start-ku munnaadi irukkura cycle-oda last node-a kandupidichu adhoda next = null.",
  },
  {
    no: 14, title: "Find the Duplicate Number", source: "LeetCode 287", difficulty: "Medium", pattern: "Floyd on array as implicit list", scenario: "Array-va linked list-aa paakkuradhu", companies: "Amazon, Google, Microsoft",
    question: "<p><code>n + 1</code> integers, ovvonnum <code>[1, n]</code> range-la. Oru number mattum repeat aagudhu (pala dhadava kooda). Array-a modify pannaama, O(1) space-la andha number-a return pannanum.</p>",
    example: "Input: nums = [1,3,4,2,2]\nOutput: 2",
    approach: "<ol><li>Sort or HashSet use pannalaam, aana modify / extra space allowed illa.</li><li><b>Idea:</b> <code>i -&gt; nums[i]</code>-a oru 'next' pointer-aa paarunga. Index 0-la start panni nadandhaa, rendu index same value-a point pannradhaala cycle varum. Cycle start = duplicate value.</li><li>So idhu Linked List Cycle II dhaan, <code>slow = nums[slow]</code>, <code>fast = nums[nums[fast]]</code>.</li><li>Dry run [1,3,4,2,2]: path 0-&gt;1-&gt;3-&gt;2-&gt;4-&gt;2-&gt;4... cycle start 2.</li></ol>",
    code: `int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) {   // cycle start = duplicate
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Binary search on value range (count &lt;= mid) approach-um sollunga: O(n log n).",
  },
  {
    no: 15, title: "Add Two Numbers", source: "LeetCode 2", difficulty: "Medium", pattern: "digit-by-digit with carry", scenario: "Numbers reverse order-la store aagi irukkum podhu", mustDo: true, companies: "Amazon, Microsoft, Bloomberg, Adobe",
    question: "<p>Rendu non-negative numbers, digits <b>reverse order</b>-la list-a irukku (head = ones digit). Sum-a adhey format-la list-aa return pannanum.</p>",
    example: "Input: l1 = 2 -> 4 -> 3 (342), l2 = 5 -> 6 -> 4 (465)\nOutput: 7 -> 0 -> 8 (807)",
    approach: "<ol><li><b>Wrong brute force:</b> number-aa convert panni add pannradhu: 100 digits varaikkum irukkum, long-um overflow aagum.</li><li><b>Optimal:</b> school-la add pannra maadhiri. Rendu list-um ones digit-la irundhu start aagudhu, so straight-a nadakkalaam. <code>sum = x + y + carry</code>, node <code>sum % 10</code>, <code>carry = sum / 10</code>.</li><li>Loop condition <code>l1 != null || l2 != null || carry != 0</code>: kadaisi carry-a marakkaadheenga (5 + 5 = 0 -&gt; 1).</li><li>Dry run: 2+5=7 c0; 4+6=10 -&gt; 0 c1; 3+4+1=8. Answer 7-0-8.</li></ol>",
    code: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0), tail = dummy;
    int carry = 0;
    while (l1 != null || l2 != null || carry != 0) {
        int sum = carry;
        if (l1 != null) { sum += l1.val; l1 = l1.next; }
        if (l2 != null) { sum += l2.val; l2 = l2.next; }
        carry = sum / 10;
        tail.next = new ListNode(sum % 10);
        tail = tail.next;
    }
    return dummy.next;
}`,
    time: "O(max(n, m))", space: "O(1) extra (output thavira)",
    followUp: "Digits forward order-la irundha? Add Two Numbers II (stack or reverse).",
  },
  {
    no: 16, title: "Add Two Numbers II", source: "LeetCode 445", difficulty: "Medium", pattern: "stack / reverse then add", scenario: "Numbers forward order-la irukkum podhu", companies: "Microsoft, Amazon",
    question: "<p>Idhey sum problem, aana digits <b>forward order</b>-la (head = most significant digit). Input list-a reverse pannaama pannanum-nu follow-up.</p>",
    example: "Input: l1 = 7 -> 2 -> 4 -> 3, l2 = 5 -> 6 -> 4\nOutput: 7 -> 8 -> 0 -> 7 (7243 + 564 = 7807)",
    approach: "<ol><li>Addition last digit-la irundhu start aaganum, aana singly list-la pinnaadi poga mudiyaadhu.</li><li><b>Option 1:</b> rendu list-aiyum reverse panni Add Two Numbers panni result-a reverse pannu.</li><li><b>Option 2 (no modify):</b> rendu stack-la digits push pannu. Pop panni add pannu; ovvoru pudhu node-um result-oda <b>head-la</b> insert pannu (<code>node.next = head; head = node</code>), so reverse panna vendaam.</li><li>Dry run: stacks top 3,4 -&gt; 7; 4,6 -&gt; 0 c1; 2,5,+1 -&gt; 8; 7 -&gt; 7. Head insert: 7-8-0-7.</li></ol>",
    code: `ListNode addTwoNumbersII(ListNode l1, ListNode l2) {
    Deque<Integer> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>();
    for (ListNode p = l1; p != null; p = p.next) s1.push(p.val);
    for (ListNode p = l2; p != null; p = p.next) s2.push(p.val);
    ListNode head = null;
    int carry = 0;
    while (!s1.isEmpty() || !s2.isEmpty() || carry != 0) {
        int sum = carry;
        if (!s1.isEmpty()) sum += s1.pop();
        if (!s2.isEmpty()) sum += s2.pop();
        ListNode node = new ListNode(sum % 10);
        node.next = head; // front-la insert, reverse vendaam
        head = node;
        carry = sum / 10;
    }
    return head;
}`,
    time: "O(n + m)", space: "O(n + m)",
  },
  {
    no: 17, title: "Reverse Linked List II", source: "LeetCode 92", difficulty: "Medium", pattern: "sub-list reversal", scenario: "Position left to right varaikkum mattum reverse", companies: "Amazon, Microsoft, Meta",
    question: "<p>1-indexed positions <code>left</code> to <code>right</code> varaikkum irukkura nodes-a mattum reverse panni head return pannanum. One pass follow-up.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5, left = 2, right = 4\nOutput: 1 -> 4 -> 3 -> 2 -> 5",
    approach: "<ol><li>Dummy vechu <code>prev</code>-a position left-ku munnaadi (left-1 steps) kondu po. <code>curr = prev.next</code> (reverse aagura first node, adhu kadaisila tail aagum).</li><li><b>Head insertion trick:</b> (right - left) dhadava: <code>next = curr.next</code>-a eduthu <code>prev</code>-ku udane pinnaadi insert pannu.</li><li>Dry run: prev=1, curr=2. Step1: 3-a eduthu 1-kku apram: 1-3-2-4-5. Step2: 4-a eduthu: 1-4-3-2-5. Done.</li><li>left == 1-naa head maarum; dummy adhai handle pannum.</li></ol>",
    code: `ListNode reverseBetween(ListNode head, int left, int right) {
    ListNode dummy = new ListNode(0, head), prev = dummy;
    for (int i = 1; i < left; i++) prev = prev.next;
    ListNode curr = prev.next;
    for (int i = 0; i < right - left; i++) {
        ListNode next = curr.next;
        curr.next = next.next;   // next-a veliya edu
        next.next = prev.next;   // prev-ku apram podu
        prev.next = next;
    }
    return dummy.next;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 18, title: "Swap Nodes in Pairs", source: "LeetCode 24", difficulty: "Medium", pattern: "pairwise relinking", scenario: "Values maathaama nodes-a swap pannradhu", companies: "Amazon, Microsoft, Meta",
    question: "<p>Adjacent nodes-a jodi jodiyaa swap pannanum (1-2, 3-4...). Values maathakoodaadhu, nodes-a dhaan relink pannanum.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4\nOutput: 2 -> 1 -> 4 -> 3",
    approach: "<ol><li>Dummy + <code>prev</code>. Ovvoru jodi <code>a = prev.next</code>, <code>b = a.next</code>.</li><li>Relink: <code>a.next = b.next</code>, <code>b.next = a</code>, <code>prev.next = b</code>. Apram <code>prev = a</code> (a ippo jodiyoda second).</li><li>Odd length-la kadaisi node thaniyaa apdiye irukkum.</li><li>Idhu k = 2 special case of Reverse Nodes in k-Group.</li></ol>",
    code: `ListNode swapPairs(ListNode head) {
    ListNode dummy = new ListNode(0, head), prev = dummy;
    while (prev.next != null && prev.next.next != null) {
        ListNode a = prev.next, b = a.next;
        a.next = b.next;
        b.next = a;
        prev.next = b;
        prev = a; // adutha jodiku ready
    }
    return dummy.next;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 19, title: "Reorder List", source: "LeetCode 143", difficulty: "Medium", pattern: "middle + reverse + merge alternately", scenario: "Moonu technique-um oru problem-la", mustDo: true, companies: "Amazon, Meta, Microsoft",
    question: "<p>L0 -&gt; L1 -&gt; ... -&gt; Ln-a L0 -&gt; Ln -&gt; L1 -&gt; Ln-1 -&gt; L2 ... maadhiri in-place reorder pannanum. Values maathakoodaadhu.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 1 -> 5 -> 2 -> 4 -> 3",
    approach: "<ol><li><b>Brute force:</b> nodes-a ArrayList-la vechu i, j two pointers-la relink. O(n) space.</li><li><b>Optimal 3 steps:</b> (1) middle kandupidi, (2) second half reverse, (3) first half and reversed half-a alternate-aa merge pannu.</li><li>Middle-la list-a cut pannanum (<code>slow.next = null</code>), illana cycle varum.</li><li><b>Dry run</b> 1..5: middle 3; first 1-2-3, second 4-5 reverse = 5-4. Merge: 1-5-2-4-3.</li></ol>",
    code: `void reorderList(ListNode head) {
    if (head == null || head.next == null) return;
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode second = slow.next;
    slow.next = null;               // rendu paadhiya cut pannu
    ListNode prev = null;
    while (second != null) {        // second half reverse
        ListNode nx = second.next; second.next = prev; prev = second; second = nx;
    }
    ListNode first = head; second = prev;
    while (second != null) {        // alternate merge
        ListNode n1 = first.next, n2 = second.next;
        first.next = second;
        second.next = n1;
        first = n1;
        second = n2;
    }
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 20, title: "Odd Even Linked List", source: "LeetCode 328", difficulty: "Medium", pattern: "split into two chains", scenario: "Position adippadaila group pannradhu", companies: "Amazon, Microsoft",
    question: "<p>Odd <b>positions</b> (1st, 3rd, ...) nodes ellaam first, apram even positions nodes varanum. Relative order maarakoodaadhu. O(1) space, O(n) time.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 1 -> 3 -> 5 -> 2 -> 4",
    approach: "<ol><li>Rendu chain: <code>odd = head</code>, <code>even = head.next</code>, <code>evenHead</code>-a save pannu.</li><li>Loop: <code>odd.next = even.next; odd = odd.next; even.next = odd.next; even = even.next;</code></li><li>Kadaisila <code>odd.next = evenHead</code>.</li><li>Dry run: odd chain 1-3-5, even chain 2-4, join: 1-3-5-2-4.</li><li>Kavanam: idhu values odd/even illa, position odd/even.</li></ol>",
    code: `ListNode oddEvenList(ListNode head) {
    if (head == null) return null;
    ListNode odd = head, even = head.next, evenHead = even;
    while (even != null && even.next != null) {
        odd.next = even.next;
        odd = odd.next;
        even.next = odd.next;
        even = even.next;
    }
    odd.next = evenHead; // odd chain kadaisila even chain ottu
    return head;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 21, title: "Partition List", source: "LeetCode 86", difficulty: "Medium", pattern: "two dummy lists", scenario: "Value adippadaila split panni join", companies: "Amazon, Microsoft, Adobe",
    question: "<p>Value <code>x</code> kudupaanga. <code>x</code>-a vida chinna nodes ellaam first, <code>x</code>-ku samam or perusu ellaam apram. Rendu group-kulla original relative order maarakoodaadhu.</p>",
    example: "Input: 1 -> 4 -> 3 -> 2 -> 5 -> 2, x = 3\nOutput: 1 -> 2 -> 2 -> 4 -> 3 -> 5",
    approach: "<ol><li>Rendu dummy list: <code>small</code> and <code>big</code>. Original list-a nadandhu ovvoru node-aiyum sariyaana list-oda tail-la ottu.</li><li>Kadaisila <code>bigTail.next = null</code> (illana pazhaya link-aala cycle varalaam), <code>smallTail.next = bigDummy.next</code>.</li><li>Bank-la rendu queue (senior citizens / others) maadhiri, ovvoru queue-kulla order maaradhu.</li></ol>",
    code: `ListNode partition(ListNode head, int x) {
    ListNode smallD = new ListNode(0), bigD = new ListNode(0);
    ListNode s = smallD, b = bigD;
    for (ListNode p = head; p != null; p = p.next) {
        if (p.val < x) { s.next = p; s = p; }
        else { b.next = p; b = p; }
    }
    b.next = null;          // cycle avoid pannu
    s.next = bigD.next;     // small list apram big list
    return smallD.next;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Idhey idea-la GFG 'Sort a linked list of 0s, 1s and 2s' moonu dummy list vechu pannalaam.",
  },
  {
    no: 22, title: "Remove Duplicates from Sorted List II", source: "LeetCode 82", difficulty: "Medium", pattern: "dummy + skip whole run", scenario: "Duplicate aana value-a muzhusaa remove", companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Sorted list-la duplicate-aa irukkura values-oda <b>ella</b> nodes-aiyum remove pannanum; distinct-aa irukkura values mattum meedhi irukkanum.</p>",
    example: "Input: 1 -> 2 -> 3 -> 3 -> 4 -> 4 -> 5\nOutput: 1 -> 2 -> 5",
    approach: "<ol><li>Head-ae duplicate-aa irukkalaam (1-1-2), so dummy venum.</li><li><code>prev</code> = last confirmed distinct node. <code>prev.next</code> and adhoda next same value-naa, andha value-oda run muzhusaa skip pannu: <code>prev.next</code>-a run-ku apram irukkura node-ku set pannu.</li><li>Illana prev-a move pannu.</li><li>Dry run: prev=1 -&gt; 2 distinct, prev=2 -&gt; 3,3 run skip, prev.next=4 -&gt; 4,4 skip, prev.next=5 -&gt; distinct. 1-2-5.</li></ol>",
    code: `ListNode deleteDuplicatesII(ListNode head) {
    ListNode dummy = new ListNode(0, head), prev = dummy;
    while (prev.next != null) {
        ListNode curr = prev.next;
        if (curr.next != null && curr.next.val == curr.val) {
            int dup = curr.val;
            while (curr != null && curr.val == dup) curr = curr.next; // run muzhusaa skip
            prev.next = curr;
        } else {
            prev = curr;
        }
    }
    return dummy.next;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 23, title: "Delete the Middle Node of a Linked List", source: "LeetCode 2095", difficulty: "Medium", pattern: "fast & slow with prev", scenario: "Middle-ku munnaadi node venum podhu", companies: "Amazon",
    question: "<p>Middle node (index <code>n / 2</code>, 0-based) delete panni head return pannanum. Oru node mattum irundha empty list.</p>",
    example: "Input: 1 -> 3 -> 4 -> 7 -> 1 -> 2 -> 6\nOutput: 1 -> 3 -> 4 -> 1 -> 2 -> 6 (7 removed, index 3)",
    approach: "<ol><li>Delete panna middle-ku <b>munnaadi</b> irukkura node venum.</li><li>Trick: <code>fast</code>-a rendu step munnaadi start pannu (<code>head.next.next</code>), slow head-la. Fast end reach pannum podhu slow middle-ku munnaadi irukkum.</li><li>Single node edge case: null return.</li></ol>",
    code: `ListNode deleteMiddle(ListNode head) {
    if (head == null || head.next == null) return null;
    ListNode slow = head, fast = head.next.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    slow.next = slow.next.next; // middle-a skip
    return head;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 24, title: "Maximum Twin Sum of a Linked List", source: "LeetCode 2130", difficulty: "Medium", pattern: "middle + reverse half", scenario: "First and last-a jodi serkkuradhu", companies: "Amazon, Microsoft",
    question: "<p>Even length list. i-th node and (n-1-i)-th node twins. Twin sum-la maximum return pannanum.</p>",
    example: "Input: 5 -> 4 -> 2 -> 1\nOutput: 6\nWhy: 5+1 = 6, 4+2 = 6",
    approach: "<ol><li>Brute: values array-la copy, i and n-1-i sum. O(n) space.</li><li>O(1) space: middle kandupidi, second half reverse, rendu pointer-um serndhu nadandhu sum max edu. Palindrome problem-oda idhey skeleton.</li></ol>",
    code: `int pairSum(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
    ListNode prev = null;
    while (slow != null) { ListNode nx = slow.next; slow.next = prev; prev = slow; slow = nx; }
    int best = 0;
    for (ListNode a = head, b = prev; b != null; a = a.next, b = b.next)
        best = Math.max(best, a.val + b.val);
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 25, title: "Rotate List", source: "LeetCode 61", difficulty: "Medium", pattern: "make ring then cut", scenario: "k periyadhaa irukkum podhu (k % n)", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>List-a right side-ku <code>k</code> places rotate pannanum. <code>k</code> 2 * 10^9 varaikkum irukkalaam.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5, k = 2\nOutput: 4 -> 5 -> 1 -> 2 -> 3",
    approach: "<ol><li><b>Brute force:</b> k dhadava 'last node-a front-ku move' pannradhu: O(n·k), k huge-aa irundha TLE.</li><li><b>Optimal:</b> length <code>n</code> and tail kandupidi. <code>k %= n</code> (n rotation = same list). k == 0-naa return.</li><li>Tail-a head-oda connect panni ring aakku. Pudhu tail = head-la irundhu (n - k - 1) steps. Pudhu head = newTail.next, apram <code>newTail.next = null</code> panni ring-a cut.</li><li>Dry run: n=5, k=2, newTail = 3 (2 steps). newHead = 4. Cut: 4-5-1-2-3.</li></ol>",
    code: `ListNode rotateRight(ListNode head, int k) {
    if (head == null || head.next == null) return head;
    int n = 1;
    ListNode tail = head;
    while (tail.next != null) { tail = tail.next; n++; }
    k %= n;
    if (k == 0) return head;
    tail.next = head;                  // ring aakku
    ListNode newTail = head;
    for (int i = 0; i < n - k - 1; i++) newTail = newTail.next;
    ListNode newHead = newTail.next;
    newTail.next = null;               // ring-a cut pannu
    return newHead;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 26, title: "Copy List with Random Pointer", source: "LeetCode 138", difficulty: "Medium", pattern: "deep copy (HashMap / interleaving)", scenario: "Extra random pointer irukkura list clone", mustDo: true, companies: "Amazon, Microsoft, Meta, Bloomberg",
    question: "<p>Ovvoru node-kum <code>next</code> and <code>random</code> (edha venaalum or null point pannum) pointers irukku. Full <b>deep copy</b> return pannanum: copy-la irukkura edhuvum original nodes-a point pannakoodaadhu.</p>",
    example: "Input: [[7,null],[13,0],[11,4],[10,2],[1,0]]  (val, random index)\nOutput: same structure, all new nodes",
    approach: "<ol><li><b>HashMap approach:</b> pass 1: <code>old -&gt; new</code> map build pannu. Pass 2: <code>map.get(old).next = map.get(old.next)</code>, random-um adhey maadhiri. O(n) space, explain panna easy.</li><li><b>O(1) space interleaving:</b> (1) ovvoru node-kum apram adhoda copy insert pannu: A-A'-B-B'. (2) <code>copy.random = orig.random.next</code> (random-oda copy adhukku pakkathula dhaan irukku!). (3) rendu list-aiyum pirichu original-a restore pannu.</li><li>Xerox shop maadhiri: ovvoru page-kum pakkathula copy vechaa, 'page 3-a refer pannu' nu irukkura idathula copy-la 'copy of page 3' easy-aa point pannalaam.</li><li>Edge: random null-aa irundha copy random-um null.</li></ol>",
    code: `Node copyRandomList(Node head) {
    if (head == null) return null;
    for (Node p = head; p != null; p = p.next.next) {   // 1. interleave A A' B B'
        Node copy = new Node(p.val);
        copy.next = p.next;
        p.next = copy;
    }
    for (Node p = head; p != null; p = p.next.next) {   // 2. random set pannu
        if (p.random != null) p.next.random = p.random.next;
    }
    Node newHead = head.next;
    for (Node p = head; p != null; p = p.next) {        // 3. pirichu restore
        Node copy = p.next;
        p.next = copy.next;
        if (copy.next != null) copy.next = copy.next.next;
    }
    return newHead;
}

Node copyRandomListMap(Node head) {
    Map<Node, Node> map = new HashMap<>();
    for (Node p = head; p != null; p = p.next) map.put(p, new Node(p.val));
    for (Node p = head; p != null; p = p.next) {
        map.get(p).next = map.get(p.next);     // null key -> null
        map.get(p).random = map.get(p.random);
    }
    return map.get(head);
}`,
    time: "O(n)", space: "O(1) extra (interleave) / O(n) (HashMap)",
    followUp: "Clone Graph-um idhey old-&gt;new map idea dhaan.",
  },
  {
    no: 27, title: "Sort List", source: "LeetCode 148", difficulty: "Medium", pattern: "merge sort on linked list", scenario: "Linked list-a O(n log n)-la sort", mustDo: true, companies: "Amazon, Microsoft, ByteDance",
    question: "<p>List-a ascending order-la sort panni return pannanum. O(n log n) time, constant space follow-up.</p>",
    example: "Input: 4 -> 2 -> 1 -> 3\nOutput: 1 -> 2 -> 3 -> 4",
    approach: "<ol><li><b>Brute force:</b> values array-la copy, Arrays.sort, thirumba ezhudhu. O(n) space.</li><li>Yen merge sort? Linked list-la random access illa, so quick sort / heap sort kashtam. Merge-ku random access vendaam, extra array-um vendaam (relink pannalaam).</li><li><b>Steps:</b> middle kandupidi (first middle edukkanum, illana 2 nodes-la infinite recursion), cut pannu, rendu paadhi-yum recursive-aa sort, apram Merge Two Sorted Lists.</li><li>Dry run: 4-2-1-3 -&gt; [4-2],[1-3] -&gt; [2-4],[1-3] -&gt; 1-2-3-4.</li></ol>",
    code: `ListNode sortList(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode slow = head, fast = head.next;   // first middle
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode right = slow.next;
    slow.next = null;                         // rendaa cut
    return merge(sortList(head), sortList(right));
}
ListNode merge(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), t = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { t.next = a; a = a.next; }
        else { t.next = b; b = b.next; }
        t = t.next;
    }
    t.next = (a != null) ? a : b;
    return dummy.next;
}`,
    time: "O(n log n)", space: "O(log n) recursion",
    followUp: "True O(1) space venum-na bottom-up merge sort (size 1, 2, 4... blocks merge) sollunga.",
  },
  {
    no: 28, title: "Flatten a Multilevel Doubly Linked List", source: "LeetCode 430", difficulty: "Medium", pattern: "DFS on child pointers (stack)", scenario: "Doubly list + child levels", companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Doubly linked list, ovvoru node-kum <code>child</code> pointer irukkalaam (adhu innoru doubly list). Ellaththaiyum single level doubly list-aa flatten pannanum: child list andha node-ku udane apram varanum, apram node-oda original next. Ella child-um null aaganum.</p>",
    example: "Input: 1-2-3-4, 3.child = 7-8, 8.child = 11\nOutput: 1-2-3-7-8-11-4",
    approach: "<ol><li>Idhu DFS preorder maadhiri: child-a first visit, apram next.</li><li><b>Stack approach:</b> node-ku child irundha, <code>next</code>-a stack-la push (apram varanum), <code>next = child</code>, <code>child.prev = node</code>, <code>child = null</code>.</li><li>Node-oda next null aanaa stack-la irundhu pop panni connect pannu (prev-um set pannu: doubly list!).</li><li>Book-la footnote padikka poi, mudinjadhum vitta page-ku thirumba varra maadhiri.</li></ol>",
    code: `Node flatten(Node head) {
    Deque<Node> stack = new ArrayDeque<>();
    Node curr = head;
    while (curr != null) {
        if (curr.child != null) {
            if (curr.next != null) stack.push(curr.next); // apram varanum
            curr.next = curr.child;
            curr.child.prev = curr;
            curr.child = null;
        }
        if (curr.next == null && !stack.isEmpty()) {
            Node nx = stack.pop();
            curr.next = nx;
            nx.prev = curr;
        }
        curr = curr.next;
    }
    return head;
}`,
    time: "O(n)", space: "O(depth)",
  },
  {
    no: 29, title: "LRU Cache", source: "LeetCode 146", difficulty: "Medium", pattern: "HashMap + doubly linked list", scenario: "O(1) delete / move-to-front design", mustDo: true, companies: "Amazon, Microsoft, Google, Flipkart, Zoho",
    question: "<p><code>LRUCache(capacity)</code>, <code>get(key)</code> (illana -1), <code>put(key, value)</code>. Capacity thaandina <b>least recently used</b> key-a evict pannanum. Rendu operation-um O(1).</p>",
    example: "cap=2: put(1,1), put(2,2), get(1)=1, put(3,3) evicts 2, get(2)=-1, put(4,4) evicts 1, get(1)=-1, get(3)=3, get(4)=4",
    approach: "<ol><li>HashMap mattum: O(1) lookup, aana 'yaar least recent'-nu theriyaadhu. List mattum: order theriyum, aana search O(n).</li><li><b>Combine:</b> HashMap&lt;key, node&gt; + doubly linked list (head side = most recent, tail side = least recent). Doubly yen? Node reference irundha prev theriyum, so O(1) remove.</li><li>get: map-la node edu, list-la irundhu remove panni front-la add. put: irundha update + front; illana pudhu node front-la; size &gt; cap-naa <code>tail.prev</code>-a remove and map-la irundhum remove.</li><li>Dummy head and dummy tail vechaa null checks theve illa.</li><li>Phone-la recent apps list maadhiri: open panna app front-ku varum, kadaisila irukkuradhu kill aagum.</li></ol>",
    code: `static class LRUCache {
    static class DNode { int key, val; DNode prev, next; DNode(int k, int v) { key = k; val = v; } }
    private final int cap;
    private final Map<Integer, DNode> map = new HashMap<>();
    private final DNode head = new DNode(0, 0), tail = new DNode(0, 0);

    LRUCache(int capacity) { cap = capacity; head.next = tail; tail.prev = head; }

    private void remove(DNode n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFront(DNode n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }

    public int get(int key) {
        DNode n = map.get(key);
        if (n == null) return -1;
        remove(n); addFront(n);      // recent-aa use aachu
        return n.val;
    }
    public void put(int key, int value) {
        DNode n = map.get(key);
        if (n != null) { n.val = value; remove(n); addFront(n); return; }
        n = new DNode(key, value);
        map.put(key, n);
        addFront(n);
        if (map.size() > cap) {      // least recent = tail.prev
            DNode lru = tail.prev;
            remove(lru);
            map.remove(lru.key);
        }
    }
}`,
    time: "O(1) per get / put", space: "O(capacity)",
    followUp: "Java-la LinkedHashMap(accessOrder = true) + removeEldestEntry-la 5 lines-la mudiyum; aana interview-la manual version dhaan expect pannuvaanga. Thread-safe-aa? LFU-aa?",
  },
  {
    no: 30, title: "Reverse Nodes in k-Group", source: "LeetCode 25", difficulty: "Hard", pattern: "group-wise reversal", scenario: "k size groups-aa reverse, meedhi apdiye", mustDo: true, companies: "Amazon, Microsoft, Meta, Google",
    question: "<p>List-a <code>k</code> nodes groups-aa reverse pannanum. Kadaisila k-ku kammiyaa irukkura nodes apdiye irukkanum. Values maathakoodaadhu, O(1) extra memory follow-up.</p>",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5, k = 2\nOutput: 2 -> 1 -> 4 -> 3 -> 5\nk = 3 -> 3 -> 2 -> 1 -> 4 -> 5",
    approach: "<ol><li><code>groupPrev = dummy</code>. Ovvoru round-la: groupPrev-la irundhu k steps po, <code>kth</code> node kandupidi. k nodes illana stop (meedhi apdiye).</li><li><code>groupNext = kth.next</code>. Group-a reverse pannu, aana <code>prev</code>-a null-ku badhila <code>groupNext</code>-la start pannu: appo reverse aana group-oda last node automatic-aa adutha group-oda connect aagum.</li><li>Pazhaya first node (<code>groupPrev.next</code>) ippo group-oda last. <code>groupPrev.next = kth</code>, <code>groupPrev = oldFirst</code>.</li><li><b>Dry run</b> k=2: group [1,2], groupNext=3, reverse -&gt; 2-1-3, groupPrev=1. Group [3,4] -&gt; 4-3-5, groupPrev=3. Next group-ku 5 mattum, k illa, stop. 2-1-4-3-5.</li></ol>",
    code: `ListNode reverseKGroup(ListNode head, int k) {
    ListNode dummy = new ListNode(0, head), groupPrev = dummy;
    while (true) {
        ListNode kth = groupPrev;
        for (int i = 0; i < k && kth != null; i++) kth = kth.next;
        if (kth == null) break;                 // k nodes illa, stop
        ListNode groupNext = kth.next;
        ListNode prev = groupNext, curr = groupPrev.next;
        while (curr != groupNext) {             // group-a reverse
            ListNode nx = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nx;
        }
        ListNode oldFirst = groupPrev.next;     // ippo idhu group-oda last
        groupPrev.next = kth;
        groupPrev = oldFirst;
    }
    return dummy.next;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Kadaisi incomplete group-aiyum reverse pannanum-na? (GFG version) Alternate k groups mattum reverse pannanum-na?",
  },
  {
    no: 31, title: "Merge k Sorted Lists", source: "LeetCode 23", difficulty: "Hard", pattern: "min-heap / divide & conquer", scenario: "Pala sorted lists-a merge", mustDo: true, companies: "Amazon, Google, Meta, Microsoft, Uber",
    question: "<p><code>k</code> sorted linked lists array-aa kudupaanga. Ellaththaiyum oru sorted list-aa merge pannanum. Total nodes N.</p>",
    example: "Input: [1->4->5, 1->3->4, 2->6]\nOutput: 1 -> 1 -> 2 -> 3 -> 4 -> 4 -> 5 -> 6",
    approach: "<ol><li><b>Brute force:</b> ellaa values-aiyum collect panni sort: O(N log N), O(N) space. Illa one-by-one merge (result + list1, apram + list2...): O(N·k).</li><li><b>Min-heap:</b> ovvoru list-oda head-a PriorityQueue-la podu. Smallest-a poll panni tail-la ottu, adhoda next-a heap-la push. Heap size eppovum &lt;= k, so O(N log k).</li><li><b>Divide &amp; conquer:</b> lists-a jodi jodiyaa merge pannu (tournament maadhiri): log k rounds, ovvoru round O(N). O(N log k), O(1) extra (recursion thavira).</li><li>Dry run heap: {1,1,2} -&gt; 1 (list1), push 4 -&gt; {1,2,4} -&gt; 1 (list2), push 3 -&gt; {2,3,4} -&gt; 2 ...</li><li>Edge: empty array, sila lists null: heap-la null push pannakoodaadhu.</li></ol>",
    code: `ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
    for (ListNode l : lists) if (l != null) pq.offer(l);
    ListNode dummy = new ListNode(0), tail = dummy;
    while (!pq.isEmpty()) {
        ListNode min = pq.poll();     // smallest head
        tail.next = min;
        tail = min;
        if (min.next != null) pq.offer(min.next);
    }
    return dummy.next;
}

ListNode mergeKDivide(ListNode[] lists) {
    if (lists.length == 0) return null;
    for (int step = 1; step < lists.length; step *= 2)
        for (int i = 0; i + step < lists.length; i += 2 * step)
            lists[i] = mergeTwo(lists[i], lists[i + step]); // jodi jodiyaa merge
    return lists[0];
}
ListNode mergeTwo(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), t = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { t.next = a; a = a.next; } else { t.next = b; b = b.next; }
        t = t.next;
    }
    t.next = (a != null) ? a : b;
    return dummy.next;
}`,
    time: "O(N log k)", space: "O(k) heap / O(1) divide & conquer",
    followUp: "Heap vs divide &amp; conquer trade-off sollunga. Lists stream-aa varudhu-na heap dhaan better.",
  },
  {
    no: 32, title: "LFU Cache", source: "LeetCode 460", difficulty: "Hard", pattern: "HashMap + frequency buckets of linked lists", scenario: "LRU-oda advanced design version", companies: "Amazon, Google, Microsoft",
    question: "<p><code>get</code> and <code>put</code> O(1)-la. Capacity full aana <b>least frequently used</b> key evict; tie-na adhula least recently used.</p>",
    example: "cap=2: put(1,1), put(2,2), get(1)=1 (freq1=2), put(3,3) evicts 2, get(2)=-1, get(3)=3, put(4,4) evicts 1 (freq tie 2, 1 older), get(1)=-1",
    approach: "<ol><li>Ovvoru frequency-kum oru LRU-ordered list venum: <code>Map&lt;freq, LinkedHashSet&lt;key&gt;&gt;</code> (LinkedHashSet ulla doubly linked list dhaan, insertion order maintain pannum).</li><li><code>vals</code>: key -&gt; value, <code>cnt</code>: key -&gt; freq, <code>minFreq</code> track pannu.</li><li><b>touch(key):</b> freq f-la irundhu remove, f+1 bucket-la add. f bucket empty aagi f == minFreq-naa minFreq++.</li><li><b>put pudhu key:</b> full-naa <code>buckets.get(minFreq)</code>-oda first key (oldest) evict. Pudhu key freq 1, <code>minFreq = 1</code>.</li><li>Capacity 0 edge case-a marakkaadheenga.</li></ol>",
    code: `static class LFUCache {
    private final int cap;
    private int minFreq = 0;
    private final Map<Integer, Integer> vals = new HashMap<>(), cnt = new HashMap<>();
    private final Map<Integer, LinkedHashSet<Integer>> buckets = new HashMap<>();

    LFUCache(int capacity) { cap = capacity; }

    private void touch(int key) {
        int f = cnt.get(key);
        cnt.put(key, f + 1);
        buckets.get(f).remove(key);
        if (buckets.get(f).isEmpty() && f == minFreq) minFreq++;
        buckets.computeIfAbsent(f + 1, x -> new LinkedHashSet<>()).add(key);
    }
    public int get(int key) {
        if (!vals.containsKey(key)) return -1;
        touch(key);
        return vals.get(key);
    }
    public void put(int key, int value) {
        if (cap == 0) return;
        if (vals.containsKey(key)) { vals.put(key, value); touch(key); return; }
        if (vals.size() == cap) {                 // evict LFU, tie-na oldest
            int old = buckets.get(minFreq).iterator().next();
            buckets.get(minFreq).remove(old);
            vals.remove(old);
            cnt.remove(old);
        }
        vals.put(key, value);
        cnt.put(key, 1);
        minFreq = 1;
        buckets.computeIfAbsent(1, x -> new LinkedHashSet<>()).add(key);
    }
}`,
    time: "O(1) per operation", space: "O(capacity)",
  },
]);
