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
  {
    no: 11, title: "Infix to Postfix Conversion", source: "Classic (GFG: Infix to Postfix)", difficulty: "Medium", pattern: "operator precedence stack", scenario: "Infix → postfix (Shunting-yard)", companies: "Zoho, Amazon, Samsung",
    question: "<p>Infix expression string (single letter/digit operands, <code>+ - * / ^</code>, brackets). Adha postfix-a maathi return pannanum. <code>^</code> right-associative, matthadhu ellam left-associative.</p>",
    example: "Input: \"a+b*(c^d-e)\"\nOutput: \"abcd^e-*+\"",
    approach: "<ol><li>Operand vandha udane output-la podu.</li><li><code>(</code> → push. <code>)</code> → <code>(</code> varra varaikkum pop panni output, apram <code>(</code>-a discard.</li><li>Operator <code>op</code> vandha: top operator-oda precedence periyadha irundha, illa same precedence + op left-associative-a irundha, top-a pop panni output. Apram op push.</li><li>Kadaisila meedhi operators ellam pop.</li><li>Traffic signal maadhiri: higher priority vehicle (* /) modhalla pogum, low priority (+ -) wait pannum.</li><li><b>Dry run</b> a+b*c: a → \"a\"; + push; b → \"ab\"; * prec periyadhu, push [+,*]; c → \"abc\"; end → \"abc*+\".</li></ol>",
    code: `String infixToPostfix(String s) {
    StringBuilder out = new StringBuilder();
    Deque<Character> ops = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (Character.isLetterOrDigit(c)) out.append(c);
        else if (c == '(') ops.push(c);
        else if (c == ')') {
            while (ops.peek() != '(') out.append(ops.pop());
            ops.pop(); // '(' discard
        } else {
            while (!ops.isEmpty() && ops.peek() != '('
                    && (prec(ops.peek()) > prec(c) || (prec(ops.peek()) == prec(c) && c != '^')))
                out.append(ops.pop());
            ops.push(c);
        }
    }
    while (!ops.isEmpty()) out.append(ops.pop());
    return out.toString();
}
int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    return 1;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Infix to prefix: string reverse pannu, brackets swap pannu, postfix pannu, result-a reverse pannu.",
  },
  {
    no: 12, title: "Daily Temperatures", source: "LeetCode 739", difficulty: "Medium", pattern: "monotonic decreasing stack (indices)", scenario: "Next greater element-ku distance", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p><code>temperatures</code> array. Ovvoru day <code>i</code>-kum, innum evlo naal wait panna warmer day varum nu <code>answer[i]</code>. Varaadhu-na 0.</p>",
    example: "Input: [73,74,75,71,69,72,76,73]\nOutput: [1,1,4,2,1,1,0,0]",
    approach: "<ol><li><b>Brute force:</b> ovvoru day-kum right-la scan: O(n²).</li><li><b>Optimal:</b> stack-la <b>index</b> vekkrom (distance venum, value podhaadhu). Stack temps decreasing order-la irukkum.</li><li>Day i-la temp top-oda temp-a vida adhigama irundha: <code>j = pop()</code>, <code>ans[j] = i - j</code>. Apram i push.</li><li><b>Dry run:</b> i=2 (75) varumbodhu stack [2]. i=3 (71), i=4 (69) push → [2,3,4]. i=5 (72): 69 pop → ans[4]=1, 71 pop → ans[3]=2, 75 &gt; 72 stop → push 5. i=6 (76): 72 pop → ans[5]=1, 75 pop → ans[2]=4.</li></ol>",
    code: `int[] dailyTemperatures(int[] temperatures) {
    int n = temperatures.length;
    int[] ans = new int[n];
    Deque<Integer> stack = new ArrayDeque<>(); // indices, temps decreasing
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temperatures[stack.peek()] < temperatures[i]) {
            int j = stack.pop();
            ans[j] = i - j; // j-ku warmer day i-la kedachidhu
        }
        stack.push(i);
    }
    return ans;
}`,
    time: "O(n) (ovvoru index max oru push, oru pop)", space: "O(n)",
    followUp: "Space optimize: right-la irundhu scan panni ans[] vechu jump pannalaam (j += ans[j]), extra stack venaam.",
  },
  {
    no: 13, title: "Next Greater Element II", source: "LeetCode 503", difficulty: "Medium", pattern: "monotonic stack + circular (2n loop)", scenario: "Circular array-la next greater", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Circular array <code>nums</code> (last element-ku apram first varum). Ovvoru element-kum circular-a search panni next greater value, illana <code>-1</code>.</p>",
    example: "Input: nums = [1,2,1]\nOutput: [2,-1,2]\nWhy: last 1-ku circle suthi 2 kedaikkum",
    approach: "<ol><li><b>Trick:</b> array-a rendu dhadava concat pannina maadhiri <code>i</code> 0 to 2n-1 loop, index <code>i % n</code>. Physically copy panna venaam.</li><li>Stack-la index. Pop rule same: <code>nums[top] &lt; nums[i%n]</code> na <code>ans[top] = nums[i%n]</code>.</li><li>Push mattum <code>i &lt; n</code>-la pannanum (rendaavadhu round answers fill panna mattum).</li><li><b>Dry run</b> [1,2,1]: i=0 push 0; i=1 (2) pop 0 → ans[0]=2, push 1; i=2 (1) push 2; i=3 (1) nothing; i=4 (2): nums[2]=1 &lt; 2 → ans[2]=2. ans[1] = -1.</li></ol>",
    code: `int[] nextGreaterElements(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    Arrays.fill(ans, -1);
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < 2 * n; i++) {
        int cur = nums[i % n];
        while (!stack.isEmpty() && nums[stack.peek()] < cur) ans[stack.pop()] = cur;
        if (i < n) stack.push(i); // second round-la push venaam
    }
    return ans;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 14, title: "Online Stock Span", source: "LeetCode 901", difficulty: "Medium", pattern: "monotonic decreasing stack (previous greater)", scenario: "Previous greater element / streaming input", mustDo: true, companies: "Amazon, Flipkart, Samsung",
    question: "<p><code>next(price)</code> ovvoru naalum call aagum. Indha naal-oda <b>span</b> return pannanum: inniku-um serthu, continuous-a pinnadi evlo naal price &lt;= today's price.</p>",
    example: "Prices: 100, 80, 60, 70, 60, 75, 85\nOutput: 1, 1, 1, 2, 1, 4, 6",
    approach: "<ol><li><b>Brute force:</b> ovvoru naalum pinnadi scan: O(n) per call.</li><li><b>Idea:</b> previous greater element kandupidikkanum. Stack-la <code>(price, span)</code> pair vekkrom. Pudhu price-a vida chinna/equal top ellam pop panni avanga span-a add pannrom: avanga cover panna days ellam ippo naama cover pannrom.</li><li><b>Dry run</b> 75 varumbodhu stack [(100,1),(80,1),(70,2),(60,1)]: 60 pop span 1+1=2, 70 pop 2+2=4, 80 &gt; 75 stop. push (75,4) → return 4.</li></ol>",
    code: `static class StockSpanner {
    Deque<int[]> stack = new ArrayDeque<>(); // {price, span}
    int next(int price) {
        int span = 1;
        while (!stack.isEmpty() && stack.peek()[0] <= price) span += stack.pop()[1]; // avanga span-a absorb pannu
        stack.push(new int[]{price, span});
        return span;
    }
}`,
    time: "amortized O(1) per call", space: "O(n)",
  },
  {
    no: 15, title: "Asteroid Collision", source: "LeetCode 735", difficulty: "Medium", pattern: "stack simulation (collisions)", scenario: "Right-moving vs left-moving collide aagradhu", mustDo: true, companies: "Amazon, Google, Uber",
    question: "<p><code>asteroids</code> array: absolute value = size, sign = direction (+ right, - left). Ellam same speed. Rendu modhina chinnadhu vedikkum, same size-na rendum vedikkum. Kadaisila meedhi irukkura asteroids return pannanum.</p>",
    example: "Input: [5,10,-5]\nOutput: [5,10]\nWhy: 10 and -5 modhum, -5 vedikkum\n\nInput: [8,-8]\nOutput: []",
    approach: "<ol><li>Collision eppo? Stack top <b>positive</b> (right pogudhu) and pudhu asteroid <b>negative</b> (left varudhu) irundha mattum. Negative apram positive vandha modhaadhu.</li><li>Loop: top &gt; 0 and cur &lt; 0 irukkura varaikkum: top chinnadha → pop, continue; same size → pop, cur destroy; top periyadhu → cur destroy.</li><li>Cur survive aana push.</li><li><b>Dry run</b> [10,2,-5]: push 10, push 2. -5: 2 &lt; 5 pop; 10 &gt; 5 → -5 destroy. Answer [10].</li></ol>",
    code: `int[] asteroidCollision(int[] asteroids) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (int a : asteroids) {
        boolean alive = true;
        while (alive && a < 0 && !stack.isEmpty() && stack.peek() > 0) {
            int top = stack.peek();
            if (top < -a) stack.pop();          // top vedichiduchu, innum check pannu
            else if (top == -a) { stack.pop(); alive = false; } // rendum gone
            else alive = false;                 // a vedichiduchu
        }
        if (alive) stack.push(a);
    }
    int[] res = new int[stack.size()];
    for (int i = res.length - 1; i >= 0; i--) res[i] = stack.pop();
    return res;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 16, title: "Validate Stack Sequences", source: "LeetCode 946", difficulty: "Medium", pattern: "stack simulation", scenario: "Push/pop order possible-aa nu simulate pannradhu", companies: "Google, Amazon",
    question: "<p>Distinct values-oda <code>pushed</code> and <code>popped</code> arrays. Empty stack-la indha order-la push panni, indha order-la pop panna mudiyumaa?</p>",
    example: "Input: pushed = [1,2,3,4,5], popped = [4,5,3,2,1]\nOutput: true\n\nInput: pushed = [1,2,3,4,5], popped = [4,3,5,1,2]\nOutput: false",
    approach: "<ol><li>Actual-a simulate pannrom. Ovvoru push apram, top <code>popped[j]</code>-ku equal-a irukkura varaikkum pop panni <code>j++</code>.</li><li>Greedy correct: pop panna mudiyum-na udane pannalaam, wait panni edhuvum labam illa.</li><li>Kadaisila stack empty-na true.</li><li><b>Dry run</b> 2nd example: 1,2,3,4 push; 4 pop, 3 pop; 5 push, 5 pop; top 2 aana popped[j]=1 → stuck → false.</li></ol>",
    code: `boolean validateStackSequences(int[] pushed, int[] popped) {
    Deque<Integer> stack = new ArrayDeque<>();
    int j = 0;
    for (int x : pushed) {
        stack.push(x);
        while (!stack.isEmpty() && stack.peek() == popped[j]) { stack.pop(); j++; } // mudinja varaikkum pop
    }
    return stack.isEmpty();
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 17, title: "Remove K Digits", source: "LeetCode 402", difficulty: "Medium", pattern: "monotonic increasing stack (greedy)", scenario: "Smallest number build pannradhu", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>Number string <code>num</code> and <code>k</code>. Exactly <code>k</code> digits remove panni possible-aana <b>smallest</b> number return pannanum. Leading zeros remove pannanum; empty aana \"0\".</p>",
    example: "Input: num = \"1432219\", k = 3\nOutput: \"1219\"",
    approach: "<ol><li><b>Greedy idea:</b> left side digits dhaan value-a decide pannum. Oru digit adutha digit-a vida periyadha irundha, adha remove pannradhu dhaan best.</li><li>Stack increasing-a vekkrom: pudhu digit top-a vida chinnadha irundhu k &gt; 0 na pop, k--.</li><li>Loop mudinjum k meedhi irundha, end-la irundhu remove (already increasing, last digits dhaan periyadhu).</li><li>Leading zeros skip pannu; empty-na \"0\".</li><li><b>Dry run</b> \"1432219\", k=3: 1; 4 → [1,4]; 3 &lt; 4 pop (k=2) → [1,3]; 2 &lt; 3 pop (k=1) → [1,2]; 2 → [1,2,2]; 1 &lt; 2 pop (k=0) → [1,2,1]; 9 → \"1219\".</li></ol>",
    code: `String removeKdigits(String num, int k) {
    StringBuilder st = new StringBuilder(); // stack maadhiri use pannrom
    for (char c : num.toCharArray()) {
        while (k > 0 && st.length() > 0 && st.charAt(st.length() - 1) > c) {
            st.deleteCharAt(st.length() - 1);
            k--;
        }
        st.append(c);
    }
    st.setLength(st.length() - k); // meedhi k-a end-la irundhu cut
    int i = 0;
    while (i < st.length() - 1 && st.charAt(i) == '0') i++; // leading zeros
    String res = st.substring(i);
    return res.isEmpty() ? "0" : res;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Largest number venum-na stack decreasing-a vekkanum. Idhe idea Remove Duplicate Letters (#20)-la varum.",
  },
  {
    no: 18, title: "Decode String", source: "LeetCode 394", difficulty: "Medium", pattern: "stack for nested structure", scenario: "Nested brackets with repeat count", companies: "Google, Amazon, Bloomberg",
    question: "<p>Encoded string: <code>k[encoded]</code> na inside string-a k dhadava repeat. Nesting irukkalaam. Decode panni return pannu.</p>",
    example: "Input: s = \"3[a2[c]]\"\nOutput: \"accaccacc\"",
    approach: "<ol><li>Russian doll maadhiri: ulla irukkura bracket modhalla decode aaganum. Adhanala stack.</li><li>Rendu stack: <code>counts</code> and <code>strs</code> (bracket-ku munnadi build aana string).</li><li>Digit → <code>k = k*10 + d</code> (multi-digit). <code>[</code> → current k and current string push, reset. <code>]</code> → prev string pop, cur-a count times append. Letter → cur-la append.</li><li><b>Dry run</b> 3[a2[c]]: 3 → k=3; [ → push (3, \"\"); a → cur=\"a\"; 2[ → push (2,\"a\"), cur=\"\"; c → \"c\"; ] → \"a\"+\"cc\" = \"acc\"; ] → \"\" + \"acc\"×3.</li></ol>",
    code: `String decodeString(String s) {
    Deque<Integer> counts = new ArrayDeque<>();
    Deque<StringBuilder> strs = new ArrayDeque<>();
    StringBuilder cur = new StringBuilder();
    int k = 0;
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) k = k * 10 + (c - '0');
        else if (c == '[') {
            counts.push(k); strs.push(cur);     // context save
            cur = new StringBuilder(); k = 0;
        } else if (c == ']') {
            StringBuilder prev = strs.pop();
            int times = counts.pop();
            for (int i = 0; i < times; i++) prev.append(cur);
            cur = prev;
        } else cur.append(c);
    }
    return cur.toString();
}`,
    time: "O(output length)", space: "O(output length)",
  },
  {
    no: 19, title: "Simplify Path", source: "LeetCode 71", difficulty: "Medium", pattern: "stack of directories", scenario: "Folder navigation / back operations", companies: "Facebook, Amazon, Microsoft",
    question: "<p>Unix absolute path <code>path</code> kudupaanga. <code>.</code> = current dir, <code>..</code> = parent, multiple <code>/</code> = single. Canonical path return pannanum.</p>",
    example: "Input: path = \"/a/./b/../../c/\"\nOutput: \"/c\"",
    approach: "<ol><li><code>/</code>-la split pannu. Empty and <code>.</code> skip.</li><li><code>..</code> → stack empty illana pop (root-ku mela poga mudiyaadhu).</li><li>Matha name → push.</li><li>Kadaisila bottom-la irundhu top varaikkum <code>/</code> serthu join. Empty-na \"/\".</li><li><b>Dry run:</b> a push, . skip, b push, .. pop b, .. pop a, c push → \"/c\".</li></ol>",
    code: `String simplifyPath(String path) {
    Deque<String> stack = new ArrayDeque<>();
    for (String part : path.split("/")) {
        if (part.isEmpty() || part.equals(".")) continue;
        if (part.equals("..")) { if (!stack.isEmpty()) stack.pop(); } // parent-ku po
        else stack.push(part);
    }
    StringBuilder sb = new StringBuilder();
    Iterator<String> it = stack.descendingIterator(); // bottom -> top
    while (it.hasNext()) sb.append('/').append(it.next());
    return sb.length() == 0 ? "/" : sb.toString();
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 20, title: "Remove Duplicate Letters", source: "LeetCode 316", difficulty: "Medium", pattern: "monotonic stack + last occurrence greedy", scenario: "Lexicographically smallest subsequence", companies: "Google, Amazon, Bloomberg",
    question: "<p>String <code>s</code>-la ovvoru letter-um exactly oru dhadava varra maadhiri duplicates remove pannanum; result lexicographically smallest-a irukkanum (order maathakoodaadhu).</p>",
    example: "Input: s = \"cbacdcbc\"\nOutput: \"acdb\"",
    approach: "<ol><li>Remove K Digits maadhiri increasing stack, aana oru condition extra: top-a pop pannanum-na adhu <b>pinnadi thirumba varanum</b> (last index &gt; i). Illana adha drop panna mudiyaadhu.</li><li><code>last[c]</code> = last occurrence. <code>inStack[c]</code> = already result-la irukkaa.</li><li>Already stack-la irundha skip.</li><li><b>Dry run</b> cbacdcbc: c; b &lt; c and c pinnadi varum → pop c, push b; a → pop b (pinnadi varum) → [a]; c → [a,c]; d → [a,c,d]; c skip; b: d pinnadi varaadhu, pop illa → [a,c,d,b]; c skip → \"acdb\".</li></ol>",
    code: `String removeDuplicateLetters(String s) {
    int[] last = new int[26];
    for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
    boolean[] inStack = new boolean[26];
    StringBuilder st = new StringBuilder();
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (inStack[c - 'a']) continue;
        while (st.length() > 0) {
            char top = st.charAt(st.length() - 1);
            if (top > c && last[top - 'a'] > i) { // top pinnadi thirumba varum, drop pannalaam
                st.deleteCharAt(st.length() - 1);
                inStack[top - 'a'] = false;
            } else break;
        }
        st.append(c);
        inStack[c - 'a'] = true;
    }
    return st.toString();
}`,
    time: "O(n)", space: "O(1) (26 letters)",
    followUp: "LeetCode 1081 (Smallest Subsequence of Distinct Characters) exactly idhe problem.",
  },
]);
