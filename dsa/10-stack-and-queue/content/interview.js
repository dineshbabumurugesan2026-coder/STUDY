/* Stack & Queue: interview questions + GeeksforGeeks problem cards (Tanglish, Java). */
DSAKit.interview({
  intro: "<p>Stack &amp; Queue round-la code ezhudhuradhu easy, aana interviewer <b>yen stack? yen indices store pannra? ovvoru element ethana murai push/pop aagudhu?</b> nu kepparu. Ovvoru question-kum mudhalla neenga answer sollunga, apram open panni check pannunga. Monotonic stack amortized O(n) argument-a kandippa practice pannunga.</p>",
  questions: [
    {
      q: "Stack-um Queue-um enna difference? Real-life example sollunga.",
      a: "<p><b>Stack</b> = LIFO (Last In First Out): plate stack maadhiri, kadaisiya vecha plate-a dhaan mudhalla edukkurom. <b>Queue</b> = FIFO (First In First Out): cinema ticket queue maadhiri, mudhalla vandhavanukku mudhal ticket.</p><p>Stack use: undo, browser back, recursion call stack, bracket matching. Queue use: BFS, printer jobs, task scheduling, stream processing. Rendulayum push/pop (offer/poll) O(1).</p>",
      level: "Easy",
    },
    {
      q: "Java-la Stack class use pannalama? Yen ArrayDeque recommend pannraanga?",
      a: "<p><code>java.util.Stack</code> <code>Vector</code>-a extend pannudhu, adhanala ovvoru method-um <b>synchronized</b>: single thread-la kooda lock overhead varum. Plus adhu List-um kooda, so <code>stack.get(2)</code> maadhiri LIFO-va break pannra methods irukku.</p><p><code>ArrayDeque</code> resizable circular array, no locking, faster. Javadoc-ae idha dhaan recommend pannudhu.</p><pre class=\"kit-code\"><code>Deque&lt;Integer&gt; stack = new ArrayDeque&lt;&gt;();\nstack.push(5);      // top-la podu\nint top = stack.peek();\nstack.pop();</code></pre><p>Note: ArrayDeque <code>null</code> allow pannadhu, NullPointerException varum.</p>",
      level: "Easy",
      askedBy: "Amazon",
    },
    {
      q: "ArrayDeque-la push/pop/offer/poll/peek ellam endha end-la work aagudhu? Mix pannina enna aagum?",
      a: "<p><code>push</code>, <code>pop</code>, <code>peek</code> = <b>front (head)</b> end. <code>offer</code>/<code>add</code> = <b>rear (tail)</b>, <code>poll</code> = front. Adhanala stack-a <code>push/pop</code> vachu, queue-a <code>offer/poll</code> vachu use pannunga.</p><p>Common bug: stack-ku <code>offer</code> panni <code>pop</code> pannina adhu FIFO-va behave aagum, answer thappa varum. Oru data structure-ku oru set of methods mattum use pannunga. Deque-a explicit-a use panna <code>offerFirst/offerLast/pollFirst/pollLast/peekFirst/peekLast</code> clear-a irukkum.</p>",
      level: "Easy",
    },
    {
      q: "Empty stack-la pop() pannina enna aagum? Eppadi safe-a handle pannuvom?",
      a: "<p><code>ArrayDeque.pop()</code> empty-a irundha <b>NoSuchElementException</b> throw pannum. <code>poll()</code>/<code>peek()</code> empty-la <code>null</code> return pannum, adha <code>int</code>-ku unbox pannina NullPointerException.</p><p>Safe pattern: <code>while (!stack.isEmpty() &amp;&amp; cond)</code>. Bracket matching-la closing bracket vandhu stack empty-a irundha udane <code>false</code> return pannanum. Idhu dhaan topic-oda #1 bug.</p>",
      level: "Easy",
    },
    {
      q: "Two stacks vachu queue implement pannunga. Amortized O(1) eppadi?",
      a: "<p><code>in</code> stack-la push pannrom. <code>poll/peek</code> pannum podhu <code>out</code> empty-a irundha mattum <code>in</code>-la irukka ellathaiyum <code>out</code>-ku move pannrom (order reverse aagi FIFO aagidum).</p><p>Ovvoru element-um max 2 push + 2 pop mattum: in-ku oru push, out-ku oru move, oru pop. So n operations-ku total O(n) work, per operation <b>amortized O(1)</b>. Worst single poll O(n) dhaan.</p><pre class=\"kit-code\"><code>Deque&lt;Integer&gt; in = new ArrayDeque&lt;&gt;(), out = new ArrayDeque&lt;&gt;();\nvoid offer(int x) { in.push(x); }\nint poll() {\n    if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n    return out.pop();\n}</code></pre>",
      level: "Medium",
      askedBy: "Microsoft",
    },
    {
      q: "Queue vachu stack implement panna mudiyuma? Oru queue mattum pothuma?",
      a: "<p>Mudiyum, oru queue podhum. Push pannum podhu new element-a rear-la add panni, adhuku munnadi irundha <code>size-1</code> elements-a front-la irundhu eduthu thirumba rear-la podrom. Ippo new element front-ku vandhudum, so poll = stack pop.</p><pre class=\"kit-code\"><code>Queue&lt;Integer&gt; q = new ArrayDeque&lt;&gt;();\nvoid push(int x) {\n    q.offer(x);\n    for (int i = 0; i &lt; q.size() - 1; i++) q.offer(q.poll()); // rotate\n}\nint pop() { return q.poll(); }</code></pre><p>Push O(n), pop O(1). Trade-off: push costly-a illa pop costly-a nu interviewer kitta sollunga.</p>",
      level: "Medium",
    },
    {
      q: "Monotonic stack-na enna? Next Greater Element brute force vs optimal sollunga.",
      a: "<p>Stack-la elements eppavum increasing illa decreasing order-la irukkum. Pudhu element vandha, order-a break pannra elements-a pop pannrom, avangalukku answer ippo kidaichidhu.</p><p>Brute force: ovvoru i-kum right side scan, O(n²). Optimal: decreasing stack. <code>arr[i]</code> vandha, stack top chinnadha irukka varaikkum pop panni avangalukku next greater = <code>arr[i]</code>. Ovvoru index-um oru push oru pop, so <b>O(n)</b>.</p><pre class=\"kit-code\"><code>int[] nge(int[] arr) {\n    int n = arr.length;\n    int[] ans = new int[n];\n    Arrays.fill(ans, -1);\n    Deque&lt;Integer&gt; stack = new ArrayDeque&lt;&gt;(); // indices\n    for (int i = 0; i &lt; n; i++) {\n        while (!stack.isEmpty() &amp;&amp; arr[stack.peek()] &lt; arr[i]) ans[stack.pop()] = arr[i];\n        stack.push(i);\n    }\n    return ans;\n}</code></pre>",
      level: "Medium",
      askedBy: "Amazon",
    },
    {
      q: "Nested while loop irukku, appo monotonic stack O(n²) illaya?",
      a: "<p>Illa. Amortized analysis: ovvoru index-um stack-la <b>oru dhadava mattum push</b>, <b>max oru dhadava pop</b>. Inner while ethana murai run aanaalum, total pops ≤ n. So outer loop n + total inner work n = <b>O(2n) = O(n)</b>.</p><p>Interview-la idha ippadi sollunga: \"Each element enters and leaves the stack at most once, so total work is linear.\" Idhu dhaan interviewer kekura key line.</p>",
      level: "Medium",
      askedBy: "Google",
    },
    {
      q: "Monotonic stack-la value store pannanuma, index store pannanuma?",
      a: "<p>Mostly <b>index</b>. Index irundha value <code>arr[idx]</code> la kidaikkum, aana distance (<code>i - idx</code>, Daily Temperatures, Stock Span), width (histogram) ellam index illama kandupidikka mudiyadhu.</p><p>Value mattum podhum na (Next Greater Element I maadhiri HashMap-la value → answer) value store pannalam. Doubt-a irundha index store pannunga, safe.</p>",
      level: "Easy",
    },
    {
      q: "Next greater / next smaller / previous greater / previous smaller: endha stack order use pannanum?",
      a: "<p>Simple rule:</p><ul><li><b>Next/Previous Greater</b> venum → stack-a <b>decreasing</b>-a vechukonga (chinna top-a pop).</li><li><b>Next/Previous Smaller</b> venum → stack <b>increasing</b> (periya top-a pop).</li><li><b>Next</b> = pop aagum podhu answer assign pannrom (left → right). <b>Previous</b> = pop mudinja apram stack top dhaan answer.</li></ul><p>Right → left traverse panni, pop mudinja apram top-a eduthaa adhu next greater/smaller kooda kidaikkum. Rendu style-um O(n).</p>",
      level: "Medium",
    },
    {
      q: "Duplicates irundha monotonic stack-la < use pannanuma <= use pannanuma?",
      a: "<p>Question define pannra \"greater\" strict-a illa \"greater or equal\"-a nu paarunga. Strictly next greater na <code>arr[top] &lt; arr[i]</code> irukkum podhu mattum pop; equal irundha stay pannum.</p><p>Sum of Subarray Minimums maadhiri counting problems-la duplicates double count aagama irukka, oru side strict (<code>&lt;</code>) innoru side non-strict (<code>&lt;=</code>) vekkanum. Rendu side-um same-a vechaa equal minimums rendu dhadava count aagidum. Idhu oru classic Hard bug.</p>",
      level: "Hard",
      askedBy: "Google",
    },
    {
      q: "Circular array-la next greater element eppadi? (Next Greater Element II)",
      a: "<p>Array-a rendu murai suthi paakuradhu maadhiri <code>i</code> 0 to <code>2n-1</code> loop pannrom, index <code>i % n</code>. Push mattum first pass-la (<code>i &lt; n</code>) pannrom, second pass pop-ku mattum.</p><pre class=\"kit-code\"><code>for (int i = 0; i &lt; 2 * n; i++) {\n    int cur = arr[i % n];\n    while (!stack.isEmpty() &amp;&amp; arr[stack.peek()] &lt; cur) ans[stack.pop()] = cur;\n    if (i &lt; n) stack.push(i);\n}</code></pre><p>Array copy panna vendiyadhu illa, space O(n) stack mattum.</p>",
      level: "Medium",
    },
    {
      q: "Min Stack: getMin() O(1)-la eppadi? Extra space illama mudiyuma?",
      a: "<p>Easy way: ovvoru push-kum <code>{value, currentMin}</code> pair store pannunga. getMin = top-oda min. O(n) extra.</p><p>O(1) extra space trick: <code>min</code> oru variable. Push <code>x &lt; min</code> aana stack-la <code>2*x - min</code> (encoded) podrom, <code>min = x</code>. Pop-la top &lt; min-a irundha adhu encoded, so <code>min = 2*min - top</code> nu old min restore. <b>long</b> use pannunga, illana overflow.</p><pre class=\"kit-code\"><code>void push(long x) {\n    if (stack.isEmpty()) { stack.push(x); min = x; }\n    else if (x &lt; min) { stack.push(2 * x - min); min = x; }\n    else stack.push(x);\n}</code></pre>",
      level: "Hard",
      askedBy: "Amazon",
    },
    {
      q: "Balanced parentheses-la counter pothuma, yen stack venum?",
      a: "<p>Oru type bracket mattum <code>()</code> na counter podhum: open-ku +1, close-ku -1, eppovum negative aagakoodadhu, end-la 0.</p><p>Multiple types <code>()[]{}</code> irundha counter fail aagum: <code>\"([)]\"</code> counts correct aanaalum order thappu. Stack-la last open bracket-a vechirukrom, close vandha adhu match aaganum. Edge cases: odd length → udane false; close first vandha stack empty → false; end-la stack empty-a irukkanum.</p>",
      level: "Easy",
      askedBy: "Zoho",
    },
    {
      q: "Infix, prefix, postfix enna? Computer yen postfix prefer pannudhu?",
      a: "<p>Infix: <code>a + b * c</code> (operator naduvula). Prefix: <code>+ a * b c</code>. Postfix: <code>a b c * +</code>.</p><p>Postfix-la brackets-um precedence rules-um venaam: left → right padichu, operand vandha push, operator vandha rendu pop panni result push. Oru stack, oru pass, O(n). Adhanala compilers infix-a postfix-ku convert panni (Shunting-yard, Dijkstra) evaluate pannum.</p><p>Gotcha: pop pannum podhu first pop = <b>right</b> operand, second pop = left. <code>a - b</code>-la order maaruna answer thappu.</p>",
      level: "Medium",
    },
    {
      q: "Stack vs recursion: eppo explicit stack use pannuvom?",
      a: "<p>Recursion-ae internally call stack use pannudhu. Depth romba (10⁵+) irundha <b>StackOverflowError</b> varum (Java default thread stack chinnadhu). Appo explicit <code>ArrayDeque</code> vachu iterative-a ezhudhrom: iterative DFS, iterative inorder.</p><p>Recursion code clean-a irukkum, interview-la first adha sollunga; follow-up-la \"deep tree-ku iterative version\" nu explicit stack kaatunga.</p>",
      level: "Medium",
    },
    {
      q: "Sliding Window Maximum-ku yen deque? Heap use pannalama?",
      a: "<p>Heap (PriorityQueue) vachu O(n log k) / O(n log n) aagum, plus window-ku veliya pona elements-a lazy-a remove pannanum.</p><p>Monotonic deque: indices decreasing values order-la. Front window-ku veliya pona poll front. Pudhu element-a vida chinna values rear-la irundhu poll (avanga eppovum max aaga maattanga). Front = current max. Ovvoru index-um oru add oru remove, so <b>O(n)</b>. Deque venum yena rendu end-la irundhum remove pannrom: stack-um illa queue-um illa.</p>",
      level: "Medium",
      askedBy: "Amazon",
    },
    {
      q: "Circular queue array vachu implement pannunga. Full-a empty-a eppadi kandupidikkuradhu?",
      a: "<p><code>front</code>, <code>size</code>, capacity <code>k</code> vechukkonga. Rear index = <code>(front + size) % k</code>. Enqueue: <code>arr[rear] = x; size++</code>. Dequeue: <code>front = (front + 1) % k; size--</code>.</p><p><code>size == 0</code> empty, <code>size == k</code> full. <code>size</code> illama front/rear mattum vechaa, front == rear rendu case-layum varum (empty-um full-um), adhanala oru slot waste pannuvaanga illa count vechuppaanga. Modulo dhaan bus stop suthura bus maadhiri wrap pannudhu.</p>",
      level: "Medium",
      askedBy: "Microsoft",
    },
    {
      q: "Dry run: [4, 5, 2, 25]-ku next greater element output enna?",
      a: "<p>Left → right, decreasing stack (values):</p><ul><li>4: stack empty, push → [4]</li><li>5: 4 &lt; 5, pop 4, NGE(4)=5. push → [5]</li><li>2: 5 &gt; 2, push → [5,2]</li><li>25: pop 2 (NGE=25), pop 5 (NGE=25), push → [25]</li><li>End: 25 stack-la irukku, NGE = -1.</li></ul><p>Output: <b>[5, 25, 25, -1]</b>. Total pushes 4, pops 3.</p>",
      level: "Easy",
    },
    {
      q: "Output predict pannunga: stack.push(1); stack.push(2); queue.offer(stack.pop()); stack.push(3); queue.offer(stack.peek()); queue.offer(stack.pop()); queue.poll() enna return pannum?",
      a: "<p>Step by step: stack [1,2] → pop 2, queue [2] → stack [1,3] → peek 3, queue [2,3] → pop 3, queue [2,3,3], stack [1].</p><p><code>queue.poll()</code> = <b>2</b> (FIFO, first vandhadhu). Stack-la ippo 1 mattum. Peek remove pannadhu, pop remove pannum: idha confuse pannakoodadhu.</p>",
      level: "Easy",
    },
    {
      q: "Largest Rectangle in Histogram-la stack enna track pannudhu? Width eppadi calculate aagudhu?",
      a: "<p>Increasing stack of indices. <code>heights[i]</code> top-a vida chinnadha irundha top-a pop pannrom: andha bar-oda height-la rectangle right-la <code>i</code> varaikkum extend aagadhu (i chinnadhu), left-la pudhu stack top varaikkum aagadhu.</p><p>So width = <code>stack.isEmpty() ? i : i - stack.peek() - 1</code>. End-la height 0 oru sentinel bar pottu ellathaiyum pop pannidrom. O(n) time, O(n) space. Empty check miss pannina width thappu: common bug.</p>",
      level: "Hard",
      askedBy: "Google",
    },
    {
      q: "Stock span, daily temperatures, NGE: idhellam ore pattern-a? Eppadi identify pannuvom?",
      a: "<p>Aama. Clue: \"ovvoru element-kum, adhuku <b>left/right-la mudhal</b> greater/smaller element enna / evvalavu dooram\". Brute force nested loop O(n²) varum, appo monotonic stack nu yosinga.</p><p>Stock span = previous greater (distance i - prevGreaterIdx). Daily temperatures = next greater distance. Histogram = previous + next smaller. Ore template, comparison mattum maarum.</p>",
      level: "Medium",
    },
    {
      q: "Deque-ku pathila rendu stack vachu queue / sliding window max panna mudiyuma? Design follow-up.",
      a: "<p>Mudiyum: \"queue with getMax\" = rendu stacks, ovvoru stack-um <code>{value, maxSoFar}</code> store pannum (Min Stack trick). Queue max = max(inStack top max, outStack top max). Transfer amortized O(1).</p><p>Idhu useful yena stack-based structure-ku associative operation (max, min, gcd) easy-a maintain pannalam; deque monotonic trick max/min-ku mattum dhaan work aagum. Senior level follow-up.</p>",
      level: "Hard",
    },
    {
      q: "Real-world design: undo/redo eppadi implement pannuvinga?",
      a: "<p>Rendu stacks: <code>undo</code> and <code>redo</code>. Pudhu action → undo-la push, redo-a clear pannu (pudhu branch). Undo → undo-la irundhu pop, reverse apply, redo-la push. Redo → redo-la pop, apply, undo-la push.</p><p>Memory limit venum na undo-a bounded deque-a vechu oldest-a <code>pollLast</code> pannalam. Browser back/forward-um same idea.</p>",
      level: "Medium",
      askedBy: "Atlassian",
    },
    {
      q: "Rate limiter / last N seconds hits count: queue eppadi use aagudhu?",
      a: "<p>Hit vandha timestamp-a queue rear-la add pannrom. Count kekkum podhu front-la irukka <code>timestamp &lt;= now - window</code> ellathaiyum poll pannrom; meedhi size = answer. Sliding window log rate limiter idhu dhaan.</p><p>Timestamps increasing-a varradhala queue sorted-a irukkum, front dhaan eppovum oldest. Ovvoru hit oru add oru remove, amortized O(1). Hits romba na buckets (circular array of counts) vachu memory O(window) aakalam.</p>",
      level: "Medium",
      askedBy: "Google",
    },
    {
      q: "BlockingQueue enna? Producer-consumer-la yen use pannuvom?",
      a: "<p><code>java.util.concurrent.BlockingQueue</code> (ArrayBlockingQueue, LinkedBlockingQueue): queue full-a irundha <code>put()</code> wait pannum, empty-a irundha <code>take()</code> wait pannum. Thread-safe.</p><p>Producer thread items <code>put</code> pannum, consumer <code>take</code> pannum: manual <code>wait/notify</code> lock code venaam. Hotel kitchen order counter maadhiri: counter full-na cook wait, empty-na waiter wait. LLD rounds-la (Flipkart, Swiggy) varum.</p>",
      level: "Medium",
    },
    {
      q: "PriorityQueue-um normal Queue-um same-a?",
      a: "<p>Illa. Queue FIFO: vandha order-la dhaan varum. <code>PriorityQueue</code> heap: smallest (comparator padi) dhaan first varum, insertion order illa. Offer/poll O(log n), peek O(1).</p><p>Java-la rendum <code>Queue</code> interface implement pannradhala confuse aagaadheenga. Hospital emergency ward = priority queue, ration kadai line = normal queue.</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Reverse a string using Stack", source: "GFG: Reverse a string using Stack", difficulty: "Easy", pattern: "stack basics (LIFO)", scenario: "LIFO order-a use panni reverse",
      question: "<p>Oru string <code>S</code> kudupaanga. Stack use panni adha reverse panni return pannanum.</p>",
      example: "Input: S = \"GeeksforGeeks\"\nOutput: \"skeeGrofskeeG\"",
      approach: "<ol><li>Ovvoru character-a stack-la push pannunga: kadaisi char top-la irukkum.</li><li>Stack empty aagura varaikkum pop panni StringBuilder-la append pannunga. LIFO adhanala reverse order-la varum.</li><li>Interview-la sollunga: two-pointer swap O(1) space-la pannalam, stack inga concept kaatradhukku mattum.</li></ol>",
      code: `String reverse(String S) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : S.toCharArray()) stack.push(c); // ellam push
    StringBuilder sb = new StringBuilder();
    while (!stack.isEmpty()) sb.append(stack.pop()); // LIFO = reverse
    return sb.toString();
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 2, title: "Insert an Element at the Bottom of a Stack", source: "GFG: Insert an Element at the Bottom of a Stack", difficulty: "Easy", pattern: "stack + recursion", scenario: "Top-la mattum access irukkum podhu bottom-la insert",
      question: "<p>Stack <code>st</code> and oru integer <code>x</code> kudupaanga. <code>x</code>-a stack-oda <b>bottom</b>-la insert pannanum. Stack operations mattum use pannalam.</p>",
      example: "Input: st = [1,2,3,4] (4 top), x = 2\nOutput: [2,1,2,3,4] (bottom-la 2)",
      approach: "<ol><li>Recursion: stack empty-a irundha <code>x</code>-a push panni return.</li><li>Illana top-a pop panni hold pannunga, recursive call, return aana apram top-a thirumba push.</li><li>Call stack dhaan temporary storage. Recursion venaam na oru extra stack-la ellathaiyum move panni, x push, thirumba move.</li></ol>",
      code: `Deque<Integer> insertAtBottom(Deque<Integer> st, int x) {
    if (st.isEmpty()) { st.push(x); return st; }
    int top = st.pop();          // top-a hold pannu
    insertAtBottom(st, x);       // keezha poi insert
    st.push(top);                // thirumba vechudu
    return st;
}`,
      time: "O(n)", space: "O(n) recursion",
    },
    {
      no: 3, title: "Delete middle element of a stack", source: "GFG: Delete middle element of a stack", difficulty: "Easy", pattern: "stack + recursion", scenario: "Stack-la naduvula irukka element remove",
      question: "<p>Stack kudupaanga (size n). Top-la irundhu count panni <code>floor(n/2)</code>-th position (0-based) element-a delete pannanum, vera data structure illama.</p>",
      example: "Input: stack = [1,2,3,4,5] (5 top)\nOutput: [1,2,4,5]",
      approach: "<ol><li>Top-la irundhu <code>k = n/2</code> elements pop panni recursion call stack-la hold pannrom.</li><li><code>k == 0</code> aana current top dhaan middle: pop panni discard.</li><li>Return aagum podhu hold pannina elements-a thirumba push. Order maaradhu.</li></ol>",
      code: `void deleteMid(Deque<Integer> s) {
    deleteHelper(s, s.size() / 2);
}
void deleteHelper(Deque<Integer> s, int k) {
    if (k == 0) { s.pop(); return; }   // idhu dhaan middle
    int top = s.pop();
    deleteHelper(s, k - 1);
    s.push(top);                        // thirumba vechudu
}`,
      time: "O(n)", space: "O(n) recursion",
    },
    {
      no: 4, title: "Implement two stacks in an array", source: "GFG: Implement two stacks in an array", difficulty: "Easy", pattern: "array design", scenario: "Oru array-la rendu stack space-efficient-a",
      question: "<p>Oru array (size n) vachu rendu stacks implement pannanum: <code>push1, push2, pop1, pop2</code>. Array-la edam irukka varaikkum endha stack-um overflow aagakoodadhu. Empty pop-ku -1.</p>",
      example: "push1(2), push1(3), push2(4), pop1() -> 3, pop2() -> 4, pop2() -> -1",
      approach: "<ol><li>Array-a naduvula split pannina oru side full aagum, innoru side kaali-a irukkum: waste.</li><li>Better: stack1 left end-la irundhu (<code>top1</code> 0 nokki valarum), stack2 right end-la irundhu (<code>top2</code> n-1 nokki keezha).</li><li>Overflow only <code>top1 + 1 == top2</code> aagum podhu. Ellam O(1).</li></ol>",
      code: `static class TwoStacks {
    int[] arr; int top1, top2;
    TwoStacks(int n) { arr = new int[n]; top1 = -1; top2 = n; }
    void push1(int x) { if (top1 + 1 < top2) arr[++top1] = x; }   // left-la irundhu
    void push2(int x) { if (top1 + 1 < top2) arr[--top2] = x; }   // right-la irundhu
    int pop1() { return top1 >= 0 ? arr[top1--] : -1; }
    int pop2() { return top2 < arr.length ? arr[top2++] : -1; }
}`,
      time: "O(1) per op", space: "O(n) array",
    },
    {
      no: 5, title: "Get min at pop", source: "GFG: Get min at pop", difficulty: "Easy", pattern: "prefix-min stack", scenario: "Ovvoru pop-kum current minimum",
      question: "<p>Array-oda elements-a order-la stack-la push pannanum. Apram ovvoru pop-kum, pop pannradhukku munnadi stack-la irundha minimum-a print/return pannanum.</p>",
      example: "Input: arr = [1,6,43,1,2,0,5]\nOutput: [0,0,1,1,1,1,1]",
      approach: "<ol><li>Push pannum podhu actual value-ku pathila <b>idhu varaikkum min</b>-a push pannrom: <code>min(x, stack.peek())</code>.</li><li>So top = current stack-oda min. Pop pannina adhukku keezha irukkuradhu remaining elements-oda min.</li><li>Ovvoru pop-um O(1). Min Stack-oda simple version.</li></ol>",
      code: `int[] getMinAtPop(int[] arr) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (int x : arr) stack.push(stack.isEmpty() ? x : Math.min(x, stack.peek())); // prefix min
    int[] res = new int[arr.length];
    int i = 0;
    while (!stack.isEmpty()) res[i++] = stack.pop();
    return res;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 6, title: "Generate Binary Numbers", source: "GFG: Generate Binary Numbers", difficulty: "Easy", pattern: "queue BFS generation", scenario: "Queue vachu order-la generate",
      question: "<p><code>N</code> kudupaanga. 1 to N varaikkum binary representations-a string list-a return pannanum.</p>",
      example: "Input: N = 5\nOutput: [\"1\",\"10\",\"11\",\"100\",\"101\"]",
      approach: "<ol><li>Queue-la \"1\" podunga.</li><li>N times: front-a poll panni result-la add, adhoda <code>s+\"0\"</code>, <code>s+\"1\"</code> rendaiyum offer pannunga.</li><li>Idhu binary tree-a level order-la BFS pannra maadhiri: queue FIFO adhanala increasing order-la varum.</li></ol>",
      code: `List<String> generate(int N) {
    List<String> res = new ArrayList<>();
    Queue<String> q = new ArrayDeque<>();
    q.offer("1");
    for (int i = 0; i < N; i++) {
        String s = q.poll();
        res.add(s);
        q.offer(s + "0");   // left child
        q.offer(s + "1");   // right child
    }
    return res;
}`,
      time: "O(N log N)", space: "O(N)",
    },
    {
      no: 7, title: "Queue Reversal", source: "GFG: Queue Reversal", difficulty: "Easy", pattern: "queue + stack", scenario: "Queue order-a reverse",
      question: "<p>Integers queue kudupaanga. Adha reverse panni return pannanum (standard queue operations mattum).</p>",
      example: "Input: q = [4,3,1,10,2,6] (4 front)\nOutput: [6,2,10,1,3,4]",
      approach: "<ol><li>Queue-la irundhu ellathaiyum poll panni stack-la push.</li><li>Stack-la irundhu pop panni thirumba queue-la offer: LIFO adhanala reverse.</li><li>Recursion version: poll, recurse, offer. Same O(n).</li></ol>",
      code: `Queue<Integer> rev(Queue<Integer> q) {
    Deque<Integer> stack = new ArrayDeque<>();
    while (!q.isEmpty()) stack.push(q.poll());   // queue -> stack
    while (!stack.isEmpty()) q.offer(stack.pop()); // stack -> queue (reverse)
    return q;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 8, title: "Reverse First K elements of Queue", source: "GFG: Reverse First K elements of Queue", difficulty: "Easy", pattern: "queue + stack + rotate", scenario: "Queue-la mudhal k mattum reverse",
      question: "<p>Queue and <code>k</code> kudupaanga. Mudhal k elements-a reverse pannanum, meedhi order maarakoodadhu.</p>",
      example: "Input: q = [1,2,3,4,5], k = 3\nOutput: [3,2,1,4,5]",
      approach: "<ol><li>Mudhal k elements-a poll panni stack-la push.</li><li>Stack-la irundhu pop panni queue rear-la offer: ippo [4,5,3,2,1].</li><li>Meedhi <code>n-k</code> elements-a front-la irundhu poll panni rear-la offer (rotate): [3,2,1,4,5].</li><li>Edge: k &gt; n illa k &lt;= 0 na queue-a apdiye return.</li></ol>",
      code: `Queue<Integer> modifyQueue(Queue<Integer> q, int k) {
    int n = q.size();
    if (k <= 0 || k > n) return q;
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < k; i++) stack.push(q.poll());
    while (!stack.isEmpty()) q.offer(stack.pop());
    for (int i = 0; i < n - k; i++) q.offer(q.poll()); // meedhi-a rear-ku rotate
    return q;
}`,
      time: "O(n)", space: "O(k)",
    },
    {
      no: 9, title: "First negative in every window of size k", source: "GFG: First negative in every window of size k", difficulty: "Easy", pattern: "sliding window + queue", scenario: "Window-la first special element",
      question: "<p>Array and window size <code>k</code> kudupaanga. Ovvoru window-kum adhula irukka <b>first negative</b> number return pannanum, illana 0.</p>",
      example: "Input: arr = [-8,2,3,-6,10], k = 2\nOutput: [-8,0,-6,-6]",
      approach: "<ol><li>Brute force: ovvoru window-um scan, O(n·k).</li><li>Optimal: negative numbers-oda <b>indices</b> mattum queue-la vechukkonga.</li><li>Right index i add pannum podhu negative-na offer. Window start <code>i-k+1</code>-ku munnadi irukka front indices-a poll.</li><li>Window ready aana (<code>i &gt;= k-1</code>) front irundha adhu answer, illana 0.</li></ol>",
      code: `List<Integer> firstNegInt(int[] arr, int k) {
    List<Integer> res = new ArrayList<>();
    Deque<Integer> q = new ArrayDeque<>(); // negative indices
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] < 0) q.offerLast(i);
        while (!q.isEmpty() && q.peekFirst() <= i - k) q.pollFirst(); // window-ku veliya
        if (i >= k - 1) res.add(q.isEmpty() ? 0 : arr[q.peekFirst()]);
    }
    return res;
}`,
      time: "O(n)", space: "O(k)",
    },
    {
      no: 10, title: "Sort a stack", source: "GFG: Sort a stack", difficulty: "Medium", pattern: "stack + recursion", scenario: "Extra structure illama stack sort",
      question: "<p>Stack kudupaanga. Adha sort pannanum: periya element <b>top</b>-la varanum. Loops/extra array illama recursion use pannunga.</p>",
      example: "Input: [3,2,1] (1 top)\nOutput: [1,2,3] (3 top)",
      approach: "<ol><li><code>sort(s)</code>: top-a pop, meedhi-a recursively sort, apram top-a sorted position-la insert.</li><li><code>insertSorted(s, x)</code>: stack empty illa top &lt;= x na push. Illana top-a pop, recursive insert, top-a thirumba push.</li><li>Insertion sort maadhiri, O(n²). Iterative version: extra temp stack vachu pannalam, same O(n²).</li></ol>",
      code: `Deque<Integer> sort(Deque<Integer> s) {
    if (s.isEmpty()) return s;
    int top = s.pop();
    sort(s);                 // meedhi sorted aagidum
    insertSorted(s, top);
    return s;
}
void insertSorted(Deque<Integer> s, int x) {
    if (s.isEmpty() || s.peek() <= x) { s.push(x); return; }
    int top = s.pop();       // x-a vida periyadhu, hold pannu
    insertSorted(s, x);
    s.push(top);
}`,
      time: "O(n²)", space: "O(n) recursion",
    },
    {
      no: 11, title: "Interleave the First Half of the Queue with Second Half", source: "GFG: Interleave the First Half of the Queue with Second Half", difficulty: "Medium", pattern: "queue manipulation", scenario: "Rendu half-a alternate-a merge",
      question: "<p>Even length queue kudupaanga. First half-um second half-um alternate-a interleave pannanum.</p>",
      example: "Input: q = [2,4,3,1]\nOutput: [2,3,4,1]",
      approach: "<ol><li>First half-a (n/2 elements) oru temp queue-la poll panni podunga.</li><li>Apram temp-la irundhu oru element, original-la irundhu oru element maari maari offer pannunga.</li><li>Original queue-la ippo second half mattum front-la irukkum, adhanala order correct-a varum.</li></ol>",
      code: `Queue<Integer> rearrangeQueue(Queue<Integer> q) {
    int half = q.size() / 2;
    Queue<Integer> first = new ArrayDeque<>();
    for (int i = 0; i < half; i++) first.offer(q.poll());
    for (int i = 0; i < half; i++) {
        q.offer(first.poll());   // first half element
        q.offer(q.poll());       // second half element rear-ku
    }
    return q;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 12, title: "Infix to Postfix", source: "GFG: Infix to Postfix", difficulty: "Medium", pattern: "operator stack (Shunting-yard)", scenario: "Expression conversion with precedence",
      question: "<p>Infix expression (letters/digits operands, <code>+ - * / ^</code>, brackets) kudupaanga. Postfix-a convert pannanum. <code>^</code> right-associative.</p>",
      example: "Input: a+b*(c^d-e)^(f+g*h)-i\nOutput: abcd^e-fgh*+^*+i-",
      approach: "<ol><li>Operand → udane output.</li><li><code>(</code> → push. <code>)</code> → <code>(</code> varra varaikkum pop panni output, apram <code>(</code>-a discard.</li><li>Operator → stack top-la ≥ precedence operator irukka varaikkum pop (<code>^</code>-ku strictly greater mattum, right-assoc). Apram push.</li><li>End-la stack-la irukkuradhu ellam output.</li></ol>",
      code: `String infixToPostfix(String s) {
    StringBuilder out = new StringBuilder();
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (Character.isLetterOrDigit(c)) out.append(c);
        else if (c == '(') st.push(c);
        else if (c == ')') {
            while (!st.isEmpty() && st.peek() != '(') out.append(st.pop());
            if (!st.isEmpty()) st.pop();          // '(' discard
        } else {
            while (!st.isEmpty() && st.peek() != '('
                   && (prec(st.peek()) > prec(c) || (prec(st.peek()) == prec(c) && c != '^')))
                out.append(st.pop());
            st.push(c);
        }
    }
    while (!st.isEmpty()) out.append(st.pop());
    return out.toString();
}
int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return -1;
}`,
      time: "O(n)", space: "O(n)",
      followUp: "Postfix-a evaluate pannunga; illa infix-a prefix-ku convert pannunga (reverse, brackets swap, postfix, reverse).",
    },
    {
      no: 13, title: "Count the Reversals", source: "GFG: Count the Reversals", difficulty: "Medium", pattern: "bracket matching + counting", scenario: "Balance panna minimum changes",
      question: "<p><code>{</code> and <code>}</code> mattum irukka string. Minimum ethana brackets-a reverse (flip) pannina balanced aagum? Mudiyadhu na -1.</p>",
      example: "Input: S = \"}{{}}{{{\"\nOutput: 3",
      approach: "<ol><li>Odd length → -1 (balance aagave mudiyadhu).</li><li>Matched pairs-a remove pannrom (stack illa counter): <code>open</code> = unmatched <code>{</code>, <code>close</code> = unmatched <code>}</code>.</li><li>Meedhi string <code>}}}...{{{</code> maadhiri irukkum. Rendu same brackets-ku 1 flip, so <code>ceil(close/2) + ceil(open/2)</code>.</li></ol>",
      code: `int countRev(String s) {
    if (s.length() % 2 == 1) return -1;
    int open = 0, close = 0;
    for (char c : s.toCharArray()) {
        if (c == '{') open++;
        else if (open > 0) open--;     // match aagiduchu
        else close++;                  // unmatched '}'
    }
    return (open + 1) / 2 + (close + 1) / 2;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 14, title: "First non-repeating character in a stream", source: "GFG: First non-repeating character in a stream", difficulty: "Medium", pattern: "queue + frequency", scenario: "Stream-la live answer",
      question: "<p>Stream-a characters varudhu (string <code>A</code>). Ovvoru character vandha apram, idhu varaikkum vandhadhula <b>first non-repeating</b> char enna nu sollanum; illana '#'.</p>",
      example: "Input: A = \"aabc\"\nOutput: \"a#bb\"",
      approach: "<ol><li><code>freq[26]</code> count, queue-la candidates arrival order-la.</li><li>Char vandha freq++, queue-la offer.</li><li>Front char-oda freq &gt; 1 na adhu repeat aagiduchu, poll. Front valid aana adhu answer, queue empty na '#'.</li><li>Ovvoru char max oru add oru remove: amortized O(1).</li></ol>",
      code: `String firstNonRepeating(String A) {
    int[] freq = new int[26];
    Queue<Character> q = new ArrayDeque<>();
    StringBuilder sb = new StringBuilder();
    for (char c : A.toCharArray()) {
        freq[c - 'a']++;
        q.offer(c);
        while (!q.isEmpty() && freq[q.peek() - 'a'] > 1) q.poll(); // repeat aanadha remove
        sb.append(q.isEmpty() ? '#' : q.peek());
    }
    return sb.toString();
}`,
      time: "O(n)", space: "O(26)",
      companies: "Amazon, Microsoft",
    },
    {
      no: 15, title: "Next Smaller Element", source: "GFG: Next Smaller Element", difficulty: "Medium", pattern: "monotonic increasing stack", scenario: "Right-la first smaller",
      question: "<p>Array kudupaanga. Ovvoru element-kum adhukku right-la irukka <b>first smaller</b> element; illana -1.</p>",
      example: "Input: arr = [4,8,5,2,25]\nOutput: [2,5,2,-1,-1]",
      approach: "<ol><li>Brute force O(n²).</li><li>Increasing stack of indices: <code>arr[i]</code> top-a vida chinnadha irundha top-a pop, avanukku answer <code>arr[i]</code>.</li><li>Apram i push. End-la stack-la irukkuravangalukku -1.</li><li>Ovvoru index oru push oru pop, O(n).</li></ol>",
      code: `int[] nextSmaller(int[] arr) {
    int n = arr.length;
    int[] ans = new int[n];
    Arrays.fill(ans, -1);
    Deque<Integer> stack = new ArrayDeque<>(); // indices, increasing values
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && arr[stack.peek()] > arr[i]) ans[stack.pop()] = arr[i];
        stack.push(i);
    }
    return ans;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 16, title: "The Celebrity Problem", source: "GFG: The Celebrity Problem", difficulty: "Medium", pattern: "elimination (stack / two pointer)", scenario: "Candidates-a eliminate pannradhu",
      question: "<p>n people, matrix <code>M[i][j] = 1</code> na i, j-a theriyum. Celebrity = ellarukkum avanga theriyum, aana avangalukku yaarum theriyadhu. Celebrity index illana -1.</p>",
      example: "Input: M = [[0,1,0],[0,0,0],[0,1,0]]\nOutput: 1",
      approach: "<ol><li>Brute force: ovvoru person-ayum check, O(n²).</li><li>Elimination: rendu pera eduthu <code>M[a][b] == 1</code> na a celebrity illa (a-ku oruthar theriyum); illana b celebrity illa (a-ku b theriyala). Ovvoru comparison oru aal-a eliminate pannum.</li><li>Stack-la ellarayum pottu, rendu pop, oruthara thirumba push: n-1 steps. Two pointer (lo, hi) vachu O(1) space-la same.</li><li>Kadaisi candidate-a full row/column check panni verify.</li></ol>",
      code: `int celebrity(int[][] M) {
    int n = M.length;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        if (M[lo][hi] == 1) lo++;   // lo-ku hi theriyum, lo celebrity illa
        else hi--;                  // hi-a lo-ku theriyala, hi celebrity illa
    }
    for (int i = 0; i < n; i++) {
        if (i == lo) continue;
        if (M[lo][i] == 1 || M[i][lo] == 0) return -1;  // verify
    }
    return lo;
}`,
      time: "O(n)", space: "O(1)",
      companies: "Amazon, Google, Flipkart",
    },
    {
      no: 17, title: "Maximum Difference", source: "GFG: Maximum Difference", difficulty: "Medium", pattern: "previous + next smaller", scenario: "Rendu side nearest smaller combine",
      question: "<p>Ovvoru element-kum LS = left-la nearest smaller, RS = right-la nearest smaller (illana 0). Ellaa i-kum <code>|LS - RS|</code>-oda maximum return pannanum.</p>",
      example: "Input: arr = [2,1,8]\nOutput: 1\nWhy: 8-ku LS = 1, RS = 0 -> 1",
      approach: "<ol><li>Previous smaller: left → right increasing stack, pop mudinja apram top = answer.</li><li>Next smaller: right → left same logic.</li><li>Rendu arrays ready aana oru pass-la max <code>|ls[i] - rs[i]|</code>.</li><li>Strict smaller venum, adhanala equal values pop pannrom (<code>&gt;=</code>).</li></ol>",
      code: `int findMaxDiff(int[] arr) {
    int n = arr.length;
    int[] ls = nearestSmaller(arr, true), rs = nearestSmaller(arr, false);
    int best = 0;
    for (int i = 0; i < n; i++) best = Math.max(best, Math.abs(ls[i] - rs[i]));
    return best;
}
int[] nearestSmaller(int[] arr, boolean fromLeft) {
    int n = arr.length;
    int[] res = new int[n];
    Deque<Integer> stack = new ArrayDeque<>(); // values
    for (int k = 0; k < n; k++) {
        int i = fromLeft ? k : n - 1 - k;
        while (!stack.isEmpty() && stack.peek() >= arr[i]) stack.pop();
        res[i] = stack.isEmpty() ? 0 : stack.peek();
        stack.push(arr[i]);
    }
    return res;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 18, title: "Maximum of minimum for every window size", source: "GFG: Maximum of minimum for every window size", difficulty: "Hard", pattern: "previous/next smaller + range answer", scenario: "Ella window sizes-kum ore pass",
      question: "<p>Array (size n). Ovvoru window size <code>k = 1..n</code>-kum, k size windows-oda minimums-la <b>maximum</b> enna? n answers return pannanum.</p>",
      example: "Input: arr = [10,20,30,50,10,70,30]\nOutput: [70,30,20,10,10,10,10]",
      approach: "<ol><li>Brute force: ovvoru k-kum sliding window min, O(n²) or worse.</li><li>Key idea: <code>arr[i]</code> evvalavu periya window-la minimum-a irukkum? <code>len = next smaller idx - prev smaller idx - 1</code> (histogram maadhiri).</li><li><code>ans[len] = max(ans[len], arr[i])</code>.</li><li>Oru value len size window-la min-a irundha, adhaivida chinna windows-la kooda min ≥ adhu. So right → left <code>ans[k] = max(ans[k], ans[k+1])</code>.</li></ol>",
      code: `int[] maxOfMin(int[] arr) {
    int n = arr.length;
    int[] left = new int[n], right = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {                    // previous smaller index
        while (!stack.isEmpty() && arr[stack.peek()] >= arr[i]) stack.pop();
        left[i] = stack.isEmpty() ? -1 : stack.peek();
        stack.push(i);
    }
    stack.clear();
    for (int i = n - 1; i >= 0; i--) {               // next smaller index
        while (!stack.isEmpty() && arr[stack.peek()] >= arr[i]) stack.pop();
        right[i] = stack.isEmpty() ? n : stack.peek();
        stack.push(i);
    }
    int[] ans = new int[n + 2];
    Arrays.fill(ans, Integer.MIN_VALUE);
    for (int i = 0; i < n; i++) {
        int len = right[i] - left[i] - 1;            // arr[i] min-a irukka max window
        ans[len] = Math.max(ans[len], arr[i]);
    }
    for (int k = n - 1; k >= 1; k--) ans[k] = Math.max(ans[k], ans[k + 1]); // chinna window fill
    return Arrays.copyOfRange(ans, 1, n + 1);
}`,
      time: "O(n)", space: "O(n)",
      companies: "Amazon",
    },
  ],
});
