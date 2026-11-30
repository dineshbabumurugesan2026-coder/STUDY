/* Stack & Queue: important problem cards, Easy -> Medium -> Hard. */
DSAKit.problems([
  {
    no: 1, title: "Valid Parentheses", source: "LeetCode 20", difficulty: "Easy", pattern: "matching pairs", scenario: "Brackets correct-a open-close aagudha check pannradhu", mustDo: true, companies: "Amazon, Google, Microsoft, Zoho",
    question: "<p>Oru string <code>s</code> kudupaanga, adhula <code>( ) { } [ ]</code> mattum irukkum. Ovvoru open bracket-um adhe type close bracket-aala, correct order-la close aaganum. Valid-a irundha <code>true</code>, illana <code>false</code>.</p>",
    example: "Input: s = \"([{}])\"\nOutput: true\nWhy: kadaisiya open aanadhu modhalla close aagudhu (LIFO).\n\nInput: s = \"(]\"\nOutput: false",
    approach: "<ol><li><b>Brute force:</b> <code>\"()\"</code>, <code>\"[]\"</code>, <code>\"{}\"</code>-a string-la irundhu thirumba thirumba replace panni empty aagudha paakkalaam. Idhu O(n²).</li><li><b>Optimal idea:</b> kadaisiya open panna bracket dhaan modhalla close aaganum, adhu LIFO, adhanala stack. Thatu adukki vekkira maadhiri: mela irukkura thattu dhaan modhalla edukkanum.</li><li>Open bracket vandha, adhoda <b>expected close</b>-a push pannrom (<code>(</code> vandha <code>)</code> push). Code simple aagum.</li><li>Close bracket vandha: stack empty-a irundha illa top match aagalana <code>false</code>. Match aana pop.</li><li>Kadaisila stack empty-a irundha dhaan valid.</li><li><b>Dry run</b> <code>\"([)]\"</code>: <code>(</code> push <code>)</code> → stack [)]; <code>[</code> push <code>]</code> → [), ]]; <code>)</code> vandhuchu, top <code>]</code>, match illa → false.</li></ol>",
    code: `boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '{') stack.push('}');
        else if (c == '[') stack.push(']');
        else if (stack.isEmpty() || stack.pop() != c) return false; // empty pop avoid pannrom
    }
    return stack.isEmpty();
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Odd length string-a irundha udane false return pannalaam. Oru type bracket mattum na stack venaam, oru counter podhum.",
  },
  {
    no: 2, title: "Implement Queue using Stacks", source: "LeetCode 232", difficulty: "Easy", pattern: "queue using stack", scenario: "Oru structure-a innoru structure vechu build pannradhu", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Rendu stack mattum use panni FIFO queue implement pannanum: <code>push(x)</code>, <code>pop()</code>, <code>peek()</code>, <code>empty()</code>. Amortized O(1) expect pannuvaanga.</p>",
    example: "push(1), push(2), peek() -> 1, pop() -> 1, empty() -> false",
    approach: "<ol><li><b>Naive:</b> ovvoru push-kum ella element-aiyum innoru stack-ku maathi, push panni, thirumba maathradhu. Push O(n).</li><li><b>Optimal (lazy transfer):</b> <code>in</code> stack-la push pannrom. <code>pop/peek</code> varumbodhu <code>out</code> empty-a irundha mattum <code>in</code>-la irukkura ellathaiyum <code>out</code>-ku pour pannrom. Order reverse aagi, oldest element top-ku varum.</li><li>Ovvoru element-um max oru dhadava <code>in</code>-la irundhu <code>out</code>-ku move aagum, adhanala amortized O(1).</li><li><b>Dry run:</b> push 1,2 → in=[1,2], out=[]. peek: out empty, transfer → out=[2,1] (top 1) → return 1. push 3 → in=[3]. pop → out top 1 → return 1.</li></ol>",
    code: `static class MyQueue {
    Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
    void push(int x) { in.push(x); }
    int pop() { peek(); return out.pop(); }
    int peek() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop()); // out empty-a irundha mattum transfer
        }
        return out.peek();
    }
    boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
    time: "push O(1), pop/peek amortized O(1)", space: "O(n)",
    followUp: "Worst case single pop O(n) dhaan, aana n operations-ku total O(n). Amortized analysis-a explain panna sollvaanga.",
  },
  {
    no: 3, title: "Implement Stack using Queues", source: "LeetCode 225", difficulty: "Easy", pattern: "stack using queue", scenario: "Oru structure-a innoru structure vechu build pannradhu", companies: "Amazon, Microsoft",
    question: "<p>Queue operations (<code>offer</code>, <code>poll</code>, <code>peek</code>, <code>size</code>) mattum use panni LIFO stack implement pannanum: <code>push</code>, <code>pop</code>, <code>top</code>, <code>empty</code>.</p>",
    example: "push(1), push(2), top() -> 2, pop() -> 2, empty() -> false",
    approach: "<ol><li>Oru queue podhum. Push pannumbodhu new element-a rear-la add panni, adhukku munnadi irundha <code>size-1</code> element-aiyum front-la irundhu eduthu thirumba rear-la podrom.</li><li>Ippo new element front-la irukkum, adhanala pop/top O(1).</li><li><b>Dry run:</b> push 1 → [1]. push 2 → [1,2] → rotate 1 dhadava → [2,1]. top = 2. push 3 → [2,1,3] → rotate 2 → [3,2,1].</li></ol>",
    code: `static class MyStack {
    Queue<Integer> q = new ArrayDeque<>();
    void push(int x) {
        q.offer(x);
        for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll()); // pazhaya elements-a pinnadi anuppu
    }
    int pop() { return q.poll(); }
    int top() { return q.peek(); }
    boolean empty() { return q.isEmpty(); }
}`,
    time: "push O(n), pop/top O(1)", space: "O(n)",
    followUp: "Rendu queue vechum pannalaam; push O(1) aakki pop-a O(n) aakkalaam. Edhu frequent-o adha cheap aakkunga.",
  },
  {
    no: 4, title: "Next Greater Element I", source: "LeetCode 496", difficulty: "Easy", pattern: "monotonic decreasing stack", scenario: "Next greater element + HashMap lookup", mustDo: true, companies: "Amazon, Bloomberg",
    question: "<p><code>nums1</code> <code>nums2</code>-oda subset (distinct values). <code>nums1</code>-la ovvoru <code>x</code>-kum, <code>nums2</code>-la <code>x</code> irukkura idathukku <b>right side</b>-la varra first periya number return pannanum; illana <code>-1</code>.</p>",
    example: "Input: nums1 = [4,1,2], nums2 = [1,3,4,2]\nOutput: [-1,3,-1]\nWhy: 4-ku right-la periyadhu illa, 1-ku 3, 2-ku edhuvum illa.",
    approach: "<ol><li><b>Brute force:</b> ovvoru x-kum nums2-la thedi, right-la scan pannradhu: O(m·n).</li><li><b>Optimal:</b> nums2-a oru dhadava scan panni ellathukkum next greater kandupidichu HashMap-la vekkrom. Cinema queue-la kuttaiya aal ellam, oru uyaramaana aal vandha udane avanga ellarukkum 'next taller' kedaichidum.</li><li>Stack decreasing order-la irukkum. Pudhu <code>num</code> top-a vida periyadha irundha, top-ku answer <code>num</code>, pop. Apram num push.</li><li><b>Dry run</b> nums2=[1,3,4,2]: 1 push [1]; 3 vandhu 1 pop → map{1:3}, push [3]; 4 vandhu 3 pop → {3:4}, [4]; 2 push [4,2]. Meedhi 4,2 → -1.</li></ol>",
    code: `int[] nextGreaterElement(int[] nums1, int[] nums2) {
    Map<Integer, Integer> next = new HashMap<>();
    Deque<Integer> stack = new ArrayDeque<>();
    for (int num : nums2) {
        while (!stack.isEmpty() && stack.peek() < num) next.put(stack.pop(), num); // waiting elements-ku answer
        stack.push(num);
    }
    int[] ans = new int[nums1.length];
    for (int i = 0; i < nums1.length; i++) ans[i] = next.getOrDefault(nums1[i], -1);
    return ans;
}`,
    time: "O(n + m)", space: "O(n)",
    followUp: "Circular array-na? Problem #13 (Next Greater Element II) paarunga.",
  },
  {
    no: 5, title: "Baseball Game", source: "LeetCode 682", difficulty: "Easy", pattern: "stack simulation", scenario: "Previous values-a use panni undo / record pannradhu", companies: "Amazon",
    question: "<p>Operations list kudupaanga: integer na adha score-a record pannu, <code>+</code> na last rendu score sum, <code>D</code> na last score double, <code>C</code> na last score-a cancel (remove). Kadaisila ella score sum return pannanum.</p>",
    example: "Input: ops = [\"5\",\"2\",\"C\",\"D\",\"+\"]\nOutput: 30\nWhy: [5] -> [5,2] -> [5] -> [5,10] -> [5,10,15], sum 30",
    approach: "<ol><li>Last record aana score dhaan adutha operation-ku venum, adhanala stack.</li><li><code>C</code> → pop. <code>D</code> → top×2 push. <code>+</code> → top rendu eduthu sum push (pop panni thirumba push pannanum).</li><li>Kadaisila stack-la irukkura ellathaiyum add pannu.</li></ol>",
    code: `int calPoints(String[] ops) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (String op : ops) {
        if (op.equals("C")) stack.pop();
        else if (op.equals("D")) stack.push(stack.peek() * 2);
        else if (op.equals("+")) {
            int top = stack.pop();
            int sum = top + stack.peek();
            stack.push(top);   // eduthadha thirumba vekkrom
            stack.push(sum);
        } else stack.push(Integer.parseInt(op));
    }
    int total = 0;
    for (int x : stack) total += x;
    return total;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 6, title: "Remove All Adjacent Duplicates In String", source: "LeetCode 1047", difficulty: "Easy", pattern: "stack as string builder", scenario: "Adjacent pairs cancel aagradhu (candy crush maadhiri)", companies: "Amazon, Facebook",
    question: "<p>Lowercase string <code>s</code>. Pakkathula pakkathula irukkura rendu same letters-a remove pannrom; idha mudiyaadha varaikkum repeat pannanum. Final string return pannu.</p>",
    example: "Input: s = \"abbaca\"\nOutput: \"ca\"\nWhy: bb poyidum -> \"aaca\", apram aa poyidum -> \"ca\"",
    approach: "<ol><li><b>Brute force:</b> thirumba thirumba scan panni pair remove: O(n²).</li><li><b>Optimal:</b> StringBuilder-a stack maadhiri use pannrom. Pudhu char last char kooda same-na delete (pop), illana append (push).</li><li><b>Dry run</b> \"abbaca\": a → \"a\"; b → \"ab\"; b same → \"a\"; a same → \"\"; c → \"c\"; a → \"ca\".</li></ol>",
    code: `String removeDuplicates(String s) {
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        int len = sb.length();
        if (len > 0 && sb.charAt(len - 1) == c) sb.deleteCharAt(len - 1); // pair cancel
        else sb.append(c);
    }
    return sb.toString();
}`,
    time: "O(n)", space: "O(n)",
    followUp: "k same letters continuous-a vandha remove (LeetCode 1209): stack-la (char, count) pair vekkanum.",
  },
  {
    no: 7, title: "Backspace String Compare", source: "LeetCode 844", difficulty: "Easy", pattern: "stack simulation / two pointer", scenario: "Undo / backspace operations", companies: "Google, Amazon",
    question: "<p>Rendu string <code>s</code>, <code>t</code>. <code>#</code> na backspace. Rendu-um type panna apram final text same-a irundha <code>true</code>.</p>",
    example: "Input: s = \"ab#c\", t = \"ad#c\"\nOutput: true\nWhy: rendum \"ac\" aagum",
    approach: "<ol><li><b>Stack way:</b> ovvoru string-um build pannu: letter push, <code>#</code> vandha (empty illana) pop. Apram compare. O(n) space.</li><li><b>O(1) space follow-up:</b> pinnadi irundhu rendu pointer. <code>skip</code> count vechu, <code>#</code> paatha skip++, letter paatha skip &gt; 0 na skip panni skip--. Rendu pakkamum adutha valid char-a compare pannrom.</li><li>Inga O(1) space version kudukkrom, interview-la adhu dhaan follow-up.</li></ol>",
    code: `boolean backspaceCompare(String s, String t) {
    int i = s.length() - 1, j = t.length() - 1;
    while (i >= 0 || j >= 0) {
        i = nextValid(s, i);
        j = nextValid(t, j);
        if (i < 0 && j < 0) return true;
        if (i < 0 || j < 0 || s.charAt(i) != t.charAt(j)) return false;
        i--; j--;
    }
    return true;
}
int nextValid(String s, int i) {
    int skip = 0;
    while (i >= 0) {
        if (s.charAt(i) == '#') { skip++; i--; }
        else if (skip > 0) { skip--; i--; } // backspace-aala azhinja letter
        else break;
    }
    return i;
}`,
    time: "O(n + m)", space: "O(1)",
  },
  {
    no: 8, title: "Number of Recent Calls", source: "LeetCode 933", difficulty: "Easy", pattern: "queue as time window", scenario: "Pazhaya events-a front-la irundhu remove pannradhu", companies: "Google, Yandex",
    question: "<p><code>ping(t)</code> call aagumbodhu <code>[t - 3000, t]</code> range-la evlo ping vandhuchu nu return pannanum. <code>t</code> strictly increasing-a varum.</p>",
    example: "ping(1) -> 1, ping(100) -> 2, ping(3001) -> 3, ping(3002) -> 3\nWhy: 3002-ku range [2, 3002], 1 out aagidum",
    approach: "<ol><li>Time increasing order-la varradhaala pazhaya ping eppovume queue front-la irukkum. Bus stop queue maadhiri: modhalla vandhavar modhalla poravar.</li><li>Pudhu <code>t</code> add pannu, front <code>t - 3000</code>-a vida kammiya irukkura varaikkum poll pannu. Queue size dhaan answer.</li><li>Ovvoru ping-um oru dhadava add, oru dhadava remove: amortized O(1).</li></ol>",
    code: `static class RecentCounter {
    Queue<Integer> q = new ArrayDeque<>();
    int ping(int t) {
        q.offer(t);
        while (q.peek() < t - 3000) q.poll(); // window-ku veliya poyidichu
        return q.size();
    }
}`,
    time: "amortized O(1) per ping", space: "O(W) (window-la irukkura pings)",
  },
  {
    no: 9, title: "Min Stack", source: "LeetCode 155", difficulty: "Medium", pattern: "auxiliary stack", scenario: "O(1)-la getMin support pannradhu", mustDo: true, companies: "Amazon, Google, Microsoft, Bloomberg",
    question: "<p><code>push</code>, <code>pop</code>, <code>top</code>, <code>getMin</code> ellam <b>O(1)</b>-la pannra stack design pannanum.</p>",
    example: "push(-2), push(0), push(-3), getMin() -> -3, pop(), top() -> 0, getMin() -> -2",
    approach: "<ol><li><b>Naive:</b> getMin-ku full stack scan: O(n).</li><li><b>Idea:</b> ovvoru level-kum 'idhu varaikkum min enna' nu save pannittaa, pop aanaalum pazhaya min automatic-a thirumba varum.</li><li>Rendu stack: <code>stack</code> values-ku, <code>mins</code> current min-ku. Push x: <code>mins</code>-la <code>min(x, mins.peek())</code> push. Pop: rendu-laiyum pop.</li><li><b>Dry run:</b> push -2 → mins [-2]; push 0 → mins [-2,-2]; push -3 → [-2,-2,-3]; getMin -3; pop → mins [-2,-2]; getMin -2.</li></ol>",
    code: `static class MinStack {
    Deque<Integer> stack = new ArrayDeque<>(), mins = new ArrayDeque<>();
    void push(int val) {
        stack.push(val);
        mins.push(mins.isEmpty() ? val : Math.min(val, mins.peek())); // indha level-oda min
    }
    void pop() { stack.pop(); mins.pop(); }
    int top() { return stack.peek(); }
    int getMin() { return mins.peek(); }
}`,
    time: "O(1) for every operation", space: "O(n)",
    followUp: "O(1) extra space venum-na: single stack-la <code>2*val - min</code> encode pannra trick (long use pannanum, overflow avoid panna). Max stack kooda idhe idea.",
  },
  {
    no: 10, title: "Evaluate Reverse Polish Notation", source: "LeetCode 150", difficulty: "Medium", pattern: "postfix evaluation", scenario: "Expression evaluation (postfix)", mustDo: true, companies: "Amazon, LinkedIn, Google",
    question: "<p>Postfix (Reverse Polish) tokens array kudupaanga: numbers and <code>+ - * /</code>. Value return pannanum. Division zero-ku pakkama truncate aagum. Expression eppovume valid.</p>",
    example: "Input: tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]\nOutput: 6\nWhy: 13 / 5 = 2, 4 + 2 = 6",
    approach: "<ol><li>Number vandha push. Operator vandha top rendu pop: <b>modhalla pop aagradhu right operand (b)</b>, apram left (a). <code>a op b</code> push.</li><li>Order mukkiyam: <code>-</code> and <code>/</code>-la a, b maathina wrong answer.</li><li><b>Dry run:</b> 4 → [4]; 13 → [4,13]; 5 → [4,13,5]; / → b=5, a=13, 2 → [4,2]; + → 6.</li></ol>",
    code: `int evalRPN(String[] tokens) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (String tk : tokens) {
        if (tk.length() == 1 && "+-*/".indexOf(tk.charAt(0)) >= 0) {
            int b = stack.pop(), a = stack.pop(); // b modhalla varum
            switch (tk.charAt(0)) {
                case '+': stack.push(a + b); break;
                case '-': stack.push(a - b); break;
                case '*': stack.push(a * b); break;
                default:  stack.push(a / b);
            }
        } else stack.push(Integer.parseInt(tk));
    }
    return stack.pop();
}`,
    time: "O(n)", space: "O(n)",
    followUp: "\"-3\" maadhiri negative number token-a operator-nu ninaikka koodaadhu: adhanala length == 1 check.",
  },
]);
