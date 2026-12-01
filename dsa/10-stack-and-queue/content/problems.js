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
  {
    no: 21, title: "Minimum Remove to Make Valid Parentheses", source: "LeetCode 1249", difficulty: "Medium", pattern: "stack of indices (unmatched brackets)", scenario: "Invalid brackets-a kandupidichu remove pannradhu", companies: "Facebook, Amazon, Bloomberg",
    question: "<p>String <code>s</code>-la letters and <code>( )</code> irukkum. Minimum brackets remove panni valid string return pannanum (edhavadhu oru valid answer podhum).</p>",
    example: "Input: s = \"lee(t(c)o)de)\"\nOutput: \"lee(t(c)o)de\"",
    approach: "<ol><li><code>(</code>-oda <b>index</b>-a stack-la push. <code>)</code> vandha: stack empty-na idhu unmatched, remove-ku mark pannu; illana pop (match aagiduchu).</li><li>Loop mudinjaa stack-la meedhi irukkura <code>(</code> indices-um unmatched, avangalaiyum mark.</li><li>Mark aagaadha chars-a mattum serthu return.</li><li><b>Dry run</b> \"a)b(c\": index 1 ')' stack empty → remove. index 3 '(' push. End-la 3 meedhi → remove. Result \"abc\".</li></ol>",
    code: `String minRemoveToMakeValid(String s) {
    char[] arr = s.toCharArray();
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == '(') stack.push(i);
        else if (arr[i] == ')') {
            if (stack.isEmpty()) arr[i] = '*'; // match illaadha ')'
            else stack.pop();
        }
    }
    while (!stack.isEmpty()) arr[stack.pop()] = '*'; // match illaadha '('
    StringBuilder sb = new StringBuilder();
    for (char c : arr) if (c != '*') sb.append(c);
    return sb.toString();
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Count mattum venum-na (LeetCode 921 Minimum Add to Make Parentheses Valid): stack venaam, open and unmatched-close rendu counter podhum.",
  },
  {
    no: 22, title: "Design Circular Queue", source: "LeetCode 622", difficulty: "Medium", pattern: "array-based circular queue", scenario: "Fixed size queue implement pannradhu", companies: "Amazon, Microsoft, Apple",
    question: "<p>Size <code>k</code> circular queue design pannanum: <code>enQueue</code>, <code>deQueue</code>, <code>Front</code>, <code>Rear</code>, <code>isEmpty</code>, <code>isFull</code>. Empty-la Front/Rear -1 return.</p>",
    example: "k = 3: enQueue(1) true, enQueue(2) true, enQueue(3) true, enQueue(4) false, Rear() 3, deQueue() true, enQueue(4) true, Rear() 4",
    approach: "<ol><li>Fixed array, <code>head</code> index, <code>count</code>. Rear index = <code>(head + count - 1) % k</code>.</li><li>Giant wheel maadhiri: last seat apram thirumba first seat dhaan, adhanala <code>% k</code>.</li><li>enQueue: full illana <code>arr[(head + count) % k] = x</code>, count++. deQueue: <code>head = (head + 1) % k</code>, count--.</li><li>count vechadhaala full vs empty confusion illa (head == tail rendukkum same-nu varra problem avoid).</li></ol>",
    code: `static class MyCircularQueue {
    int[] arr; int head = 0, count = 0, k;
    MyCircularQueue(int k) { this.k = k; arr = new int[k]; }
    boolean enQueue(int value) {
        if (count == k) return false;
        arr[(head + count) % k] = value; // wrap around
        count++;
        return true;
    }
    boolean deQueue() {
        if (count == 0) return false;
        head = (head + 1) % k;
        count--;
        return true;
    }
    int Front() { return count == 0 ? -1 : arr[head]; }
    int Rear() { return count == 0 ? -1 : arr[(head + count - 1) % k]; }
    boolean isEmpty() { return count == 0; }
    boolean isFull() { return count == k; }
}`,
    time: "O(1) for every operation", space: "O(k)",
    followUp: "Circular Deque (LeetCode 641): front-la insert panna <code>head = (head - 1 + k) % k</code>.",
  },
  {
    no: 23, title: "Basic Calculator II", source: "LeetCode 227", difficulty: "Medium", pattern: "stack with pending sign", scenario: "Precedence irukkura expression (no brackets)", mustDo: true, companies: "Amazon, Facebook, Microsoft, Zoho",
    question: "<p>String <code>s</code>-la non-negative integers, <code>+ - * /</code>, spaces irukkum (brackets illa). Value return pannanum, integer division zero-ku pakkama truncate.</p>",
    example: "Input: s = \" 3+5 / 2 \"\nOutput: 5\nWhy: 5/2 = 2 modhalla, apram 3 + 2",
    approach: "<ol><li>Idea: <code>+</code>/<code>-</code> terms-a stack-la vechiduvom (later sum). <code>*</code>/<code>/</code> udane top kooda calculate pannidrom, adhanaala precedence automatic-a handle aagum.</li><li><code>sign</code> = number-ku munnadi vandha operator (start-la '+'). Number mudinja (operator or string end): sign '+' → push num, '-' → push -num, '*' → push pop*num, '/' → push pop/num.</li><li>Kadaisila stack sum.</li><li><b>Dry run</b> 3+5/2: num 3, '+' paathu push 3; num 5, '/' paathu sign '+' → push 5, sign='/'; num 2, end → push 5/2 = 2. Sum 3 + 2 = 5.</li></ol>",
    code: `int calculate(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    int num = 0;
    char sign = '+';
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (Character.isDigit(c)) num = num * 10 + (c - '0');
        if ((!Character.isDigit(c) && c != ' ') || i == s.length() - 1) {
            if (sign == '+') stack.push(num);
            else if (sign == '-') stack.push(-num);
            else if (sign == '*') stack.push(stack.pop() * num); // udane calculate
            else stack.push(stack.pop() / num);
            sign = c;
            num = 0;
        }
    }
    int res = 0;
    for (int x : stack) res += x;
    return res;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) space: stack badhila <code>result</code> and <code>lastTerm</code> rendu variable podhum. Brackets add pannina Basic Calculator III (recursion).",
  },
  {
    no: 24, title: "Sum of Subarray Minimums", source: "LeetCode 907", difficulty: "Medium", pattern: "previous smaller + next smaller (contribution technique)", scenario: "Ovvoru element evlo subarray-ku min nu count pannradhu", mustDo: true, companies: "Amazon, Google",
    question: "<p>Array <code>arr</code>-oda ella contiguous subarray-kum min edutthu, andha mins-oda sum return pannanum, modulo <code>1e9+7</code>.</p>",
    example: "Input: arr = [3,1,2,4]\nOutput: 17\nWhy: mins = 3,1,2,4,1,1,2,1,1,1 -> sum 17",
    approach: "<ol><li><b>Brute force:</b> ella subarray-um eduthu min: O(n²) (running min vechu). n = 3·10⁴-ku slow.</li><li><b>Contribution idea:</b> <code>arr[i]</code> evlo subarrays-ku min? Left-la <code>left[i]</code> choices (previous strictly smaller varaikkum), right-la <code>right[i]</code> choices (next smaller-or-equal varaikkum). Contribution = <code>arr[i] * left[i] * right[i]</code>.</li><li><b>Duplicates trap:</b> oru side strict (&lt;), innoru side non-strict (&lt;=). Illana same subarray rendu dhadava count aagum.</li><li>Rendu monotonic increasing stack pass.</li><li><b>Dry run</b> [3,1,2,4]: left = [1,2,1,1], right = [1,3,2,1]. 3·1·1 + 1·2·3 + 2·1·2 + 4·1·1 = 3+6+4+4 = 17.</li></ol>",
    code: `int sumSubarrayMins(int[] arr) {
    int n = arr.length, MOD = 1_000_000_007;
    int[] left = new int[n], right = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {           // previous strictly smaller
        while (!stack.isEmpty() && arr[stack.peek()] >= arr[i]) stack.pop();
        left[i] = stack.isEmpty() ? i + 1 : i - stack.peek();
        stack.push(i);
    }
    stack.clear();
    for (int i = n - 1; i >= 0; i--) {      // next smaller-or-equal
        while (!stack.isEmpty() && arr[stack.peek()] > arr[i]) stack.pop();
        right[i] = stack.isEmpty() ? n - i : stack.peek() - i;
        stack.push(i);
    }
    long sum = 0;
    for (int i = 0; i < n; i++) sum = (sum + (long) arr[i] * left[i] % MOD * right[i]) % MOD; // long-la overflow avoid
    return (int) sum;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Max-kum idhe maadhiri (greater stacks). Rendaiyum combine pannina Sum of Subarray Ranges (#25).",
  },
  {
    no: 25, title: "Sum of Subarray Ranges", source: "LeetCode 2104", difficulty: "Medium", pattern: "contribution technique (max - min)", scenario: "Subarray max and min rendum count pannradhu", companies: "Amazon, Google",
    question: "<p>Ella subarray-kum <code>range = max - min</code>. Ella ranges-oda sum return pannanum.</p>",
    example: "Input: nums = [1,2,3]\nOutput: 4\nWhy: [1,2]→1, [2,3]→1, [1,2,3]→2, singles 0",
    approach: "<ol><li><b>Brute force:</b> O(n²) with running max/min, n chinnadha irundha ok.</li><li><b>Optimal:</b> Sum(range) = Sum(all maxes) − Sum(all mins). Rendaiyum #24 maadhiri contribution technique-la O(n)-la kandupidikkalaam.</li><li>Oru helper function, <code>isMax</code> flag vechu comparison maathrom. Strict / non-strict rule duplicates-ku follow pannanum.</li><li><b>Dry run</b> [1,2,3]: sum of maxes = 1+2+3+2+3+3 = 14, sum of mins = 1+2+3+1+2+1 = 10 → 4.</li></ol>",
    code: `long subArrayRanges(int[] nums) {
    return total(nums, true) - total(nums, false);
}
long total(int[] a, boolean isMax) {
    int n = a.length;
    long sum = 0;
    Deque<Integer> stack = new ArrayDeque<>();
    // i = n aagumbodhu sentinel: stack-la irukkura ellathaiyum pop pannidum
    for (int i = 0; i <= n; i++) {
        while (!stack.isEmpty() && (i == n || (isMax ? a[stack.peek()] < a[i] : a[stack.peek()] > a[i]))) {
            int mid = stack.pop();
            int left = stack.isEmpty() ? -1 : stack.peek();
            sum += (long) a[mid] * (mid - left) * (i - mid); // mid evlo subarray-ku max/min
        }
        stack.push(i);
    }
    return sum;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "One-pass trick: pop aagumbodhe left boundary (new top) and right boundary (i) rendum theriyum, adhanala oru stack podhum.",
  },
  {
    no: 26, title: "132 Pattern", source: "LeetCode 456", difficulty: "Medium", pattern: "monotonic stack from right + tracked 'third'", scenario: "i < j < k with nums[i] < nums[k] < nums[j]", companies: "Amazon, Google",
    question: "<p>Array-la <code>i &lt; j &lt; k</code> and <code>nums[i] &lt; nums[k] &lt; nums[j]</code> irukkura maadhiri oru triple irukkaa? true/false.</p>",
    example: "Input: nums = [3,1,4,2]\nOutput: true\nWhy: [1,4,2] -> 1 < 2 < 4",
    approach: "<ol><li><b>Brute force:</b> O(n³) triples; prefix min vechu O(n²).</li><li><b>Optimal:</b> right-la irundhu scan. Stack decreasing. <code>third</code> = ippo varaikkum kedaicha best 'k' value (stack-la irundhu pop aanadhu, adhanala adha vida periya 'j' left-la irukku).</li><li>Current <code>nums[i] &lt; third</code> na 132 kedaichidichu (i is '1').</li><li>Illana, nums[i]-a vida chinna top ellam pop panni <code>third</code>-a update; apram nums[i] push.</li><li><b>Dry run</b> [3,1,4,2] right to left: 2 push; 4: 2 pop → third=2, push 4; 1 &lt; third 2 → true.</li></ol>",
    code: `boolean find132pattern(int[] nums) {
    Deque<Integer> stack = new ArrayDeque<>();
    int third = Integer.MIN_VALUE; // '2' role-ku best candidate
    for (int i = nums.length - 1; i >= 0; i--) {
        if (nums[i] < third) return true;
        while (!stack.isEmpty() && stack.peek() < nums[i]) third = stack.pop();
        stack.push(nums[i]);
    }
    return false;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 27, title: "Car Fleet", source: "LeetCode 853", difficulty: "Medium", pattern: "sort + monotonic stack of arrival times", scenario: "Munnadi irukkura slow vehicle pinnadi irukkuravangala block pannradhu", companies: "Google, Amazon",
    question: "<p><code>target</code> distance, cars-oda <code>position[]</code> and <code>speed[]</code>. Overtake panna mudiyaadhu; pinnadi car catch up aana munnadi car speed-la ottu fleet aagum. Target-ku evlo fleets varum?</p>",
    example: "Input: target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]\nOutput: 3",
    approach: "<ol><li>Position descending sort (target-ku nearest modhalla). Ovvoru car-oda time = <code>(target - pos) / speed</code>.</li><li>Stack-la fleet leaders-oda time. Pudhu car time &lt;= top time na adhu munnadi fleet-a catch pannidum, join (push illa). Periyadha irundha pudhu fleet, push.</li><li>Single lane road-la slow lorry munnadi irundha, pinnadi fast cars ellam adhe speed-la dhaan varanum.</li><li><b>Dry run:</b> sorted (10,t=1), (8,t=1), (5,t=7), (3,t=3), (0,t=12). 1 push; 1 &lt;= 1 join; 7 push; 3 &lt;= 7 join; 12 push → 3 fleets.</li></ol>",
    code: `int carFleet(int target, int[] position, int[] speed) {
    int n = position.length;
    Integer[] idx = new Integer[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    Arrays.sort(idx, (a, b) -> position[b] - position[a]); // target-ku pakkathula modhalla
    Deque<Double> stack = new ArrayDeque<>();
    for (int i : idx) {
        double time = (double) (target - position[i]) / speed[i];
        if (stack.isEmpty() || time > stack.peek()) stack.push(time); // pudhu fleet
    }
    return stack.size();
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 28, title: "First Non-Repeating Character in a Stream", source: "Classic (GFG: First non-repeating character in a stream)", difficulty: "Medium", pattern: "queue + frequency", scenario: "Streaming data-la first unique track pannradhu", companies: "Amazon, Flipkart, Microsoft",
    question: "<p>Lowercase chars stream-a varudhu. Ovvoru char vandha apram, ippo varaikkum vandha stream-la <b>first non-repeating</b> char enna nu sollanum; illana <code>'#'</code>. Ellaa answers-um oru string-a return.</p>",
    example: "Input: \"aabc\"\nOutput: \"a#bb\"\nWhy: a → a; aa → #; aab → b; aabc → b",
    approach: "<ol><li>Queue-la arrival order-la chars vekkrom, <code>freq[]</code>-la count.</li><li>Pudhu char: freq++, queue-la add. Apram front char-oda freq &gt; 1 irukkura varaikkum poll. Front dhaan answer, empty-na '#'.</li><li>Ovvoru char max oru dhadava queue-la poi oru dhadava veliya varum: total O(n).</li></ol>",
    code: `String firstNonRepeating(String stream) {
    int[] freq = new int[26];
    Queue<Character> q = new ArrayDeque<>();
    StringBuilder ans = new StringBuilder();
    for (char c : stream.toCharArray()) {
        freq[c - 'a']++;
        q.offer(c);
        while (!q.isEmpty() && freq[q.peek() - 'a'] > 1) q.poll(); // repeat aanavanga out
        ans.append(q.isEmpty() ? '#' : q.peek());
    }
    return ans.toString();
}`,
    time: "O(n)", space: "O(26)",
  },
  {
    no: 29, title: "Sliding Window Maximum", source: "LeetCode 239", difficulty: "Hard", pattern: "monotonic deque", scenario: "Window max/min O(1)-la", mustDo: true, companies: "Amazon, Google, Microsoft, Flipkart",
    question: "<p>Array <code>nums</code> and window size <code>k</code>. Window left-la irundhu right-ku ovvoru step-a move aagudhu; ovvoru window-oda max return pannanum.</p>",
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]",
    approach: "<ol><li><b>Brute force:</b> ovvoru window-kum k scan: O(n·k). Heap: O(n log k).</li><li><b>Optimal:</b> Deque-la <b>indices</b>, values decreasing order-la. Front eppovume current window max.</li><li>Ovvoru i-kum: (a) front index <code>i - k</code>-ku veliya poyirundha pollFirst. (b) back-la <code>nums[i]</code>-a vida chinna ellam pollLast (avanga ini eppovume max aaga mudiyaadhu, pudhusa vandha periya aal irukkum varaikkum). (c) i add. (d) <code>i &gt;= k-1</code> na front answer.</li><li>Cricket team selection maadhiri: younger and better player vandha, older weaker player-ku chance-e illa.</li><li><b>Dry run:</b> i=0..2 → deque [1(3),2(-1)] → ans 3. i=3 (-3) → [1,2,3] → 3. i=4 (5): front 1 out of window, -3,-1 pop → [4] → 5.</li></ol>",
    code: `int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] ans = new int[n - k + 1];
    Deque<Integer> dq = new ArrayDeque<>(); // indices, values decreasing
    for (int i = 0; i < n; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();       // window-ku veliya
        while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless elements
        dq.offerLast(i);
        if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
    }
    return ans;
}`,
    time: "O(n)", space: "O(k)",
    followUp: "Window min venum-na comparison flip pannunga. First negative in every window (GFG) simple queue-la pannalaam.",
  },
  {
    no: 30, title: "Largest Rectangle in Histogram", source: "LeetCode 84", difficulty: "Hard", pattern: "monotonic increasing stack", scenario: "Previous smaller + next smaller boundaries", mustDo: true, companies: "Amazon, Google, Microsoft, Uber",
    question: "<p>Histogram bars-oda <code>heights</code> (width 1 each). Ulla vara mudiyura biggest rectangle area return pannanum.</p>",
    example: "Input: heights = [2,1,5,6,2,3]\nOutput: 10\nWhy: 5 and 6 bars, height 5 × width 2",
    approach: "<ol><li><b>Brute force:</b> ovvoru bar-a height-a eduthu left/right expand: O(n²).</li><li><b>Key:</b> bar i full height-la rectangle, previous smaller-la irundhu next smaller varaikkum dhaan pogum. Width = <code>nextSmaller - prevSmaller - 1</code>.</li><li>Increasing stack of indices. Bar i top-a vida chinnadha vandha, top-ku next smaller = i, prev smaller = pop panna apram irukkura top. Area calculate.</li><li><code>i = n</code>-la height 0 sentinel: ellathaiyum pop pannidum.</li><li><b>Dry run:</b> stack [1(1),2(5),3(6)], i=4 (2): 6 pop → width 4-2-1 = 1, area 6; 5 pop → width 4-1-1 = 2, area 10. Max 10.</li></ol>",
    code: `int largestRectangleArea(int[] heights) {
    int n = heights.length, best = 0;
    Deque<Integer> stack = new ArrayDeque<>(); // indices, heights increasing
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];   // sentinel 0 ellathaiyum pop pannum
        while (!stack.isEmpty() && heights[stack.peek()] >= h) {
            int height = heights[stack.pop()];
            int left = stack.isEmpty() ? -1 : stack.peek(); // previous smaller
            best = Math.max(best, height * (i - left - 1));
        }
        stack.push(i);
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Interviewer 'width eppadi calculate pannina?' nu kepaanga: prev smaller and next smaller boundary explain pannunga. Maximal Rectangle (#31) idha use pannum.",
  },
  {
    no: 31, title: "Maximal Rectangle", source: "LeetCode 85", difficulty: "Hard", pattern: "histogram per row", scenario: "2D matrix-a histogram-a maathradhu", mustDo: true, companies: "Google, Amazon, Microsoft",
    question: "<p>'0'/'1' binary <code>matrix</code>. Full-a '1' irukkura largest rectangle area return pannanum.</p>",
    example: "Input: [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]\nOutput: 6",
    approach: "<ol><li>Ovvoru row-a ground-a ninaichu, mela continuous '1' count = bar height. <code>h[c] = matrix[r][c]=='1' ? h[c]+1 : 0</code>.</li><li>Ovvoru row-kum Largest Rectangle in Histogram (#30) call pannu, max edu.</li><li><b>Dry run:</b> row 2-la heights = [3,1,3,2,2]. Histogram answer 6 (height 2 × width 3, cols 2..4).</li></ol>",
    code: `int maximalRectangle(char[][] matrix) {
    if (matrix.length == 0) return 0;
    int cols = matrix[0].length, best = 0;
    int[] h = new int[cols];
    for (char[] row : matrix) {
        for (int c = 0; c < cols; c++) h[c] = row[c] == '1' ? h[c] + 1 : 0; // bar height update
        best = Math.max(best, histogram(h));
    }
    return best;
}
int histogram(int[] heights) {
    int n = heights.length, best = 0;
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : heights[i];
        while (!stack.isEmpty() && heights[stack.peek()] >= cur) {
            int height = heights[stack.pop()];
            int left = stack.isEmpty() ? -1 : stack.peek();
            best = Math.max(best, height * (i - left - 1));
        }
        stack.push(i);
    }
    return best;
}`,
    time: "O(rows × cols)", space: "O(cols)",
    followUp: "Square mattum venum-na (LeetCode 221 Maximal Square) DP simple-a pannalaam.",
  },
  {
    no: 32, title: "Basic Calculator", source: "LeetCode 224", difficulty: "Hard", pattern: "stack for nested brackets (save result + sign)", scenario: "Brackets + unary minus irukkura expression", mustDo: true, companies: "Google, Amazon, Microsoft, Uber",
    question: "<p>String <code>s</code>-la integers, <code>+ -</code>, <code>( )</code>, spaces. Unary minus varalaam (<code>-(2+3)</code>). <code>eval</code> use pannaama value return pannanum.</p>",
    example: "Input: s = \"(1+(4+5+2)-3)+(6+8)\"\nOutput: 23",
    approach: "<ol><li><code>result</code>, <code>sign</code> (+1/-1), <code>num</code> vechu left to right running sum.</li><li><code>(</code> vandha: current <code>result</code> and <code>sign</code>-a stack-la push (context save), apram result=0, sign=1 reset.</li><li><code>)</code> vandha: inside result mudinjadhu; <code>result = savedResult + savedSign * result</code>.</li><li>Tiffin box adukku maadhiri: ulla box-a modhalla open panni mudichu, veliya box-la serthudrom.</li><li><b>Dry run</b> \"1-(2+3)\": result 1, sign -1; '(' push 1, -1; inside 2+3 = 5; ')' → 1 + (-1)·5 = -4.</li></ol>",
    code: `int calculate(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    int result = 0, num = 0, sign = 1;
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) num = num * 10 + (c - '0');
        else if (c == '+' || c == '-') {
            result += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            stack.push(result); stack.push(sign); // veliya context save
            result = 0; sign = 1;
        } else if (c == ')') {
            result += sign * num;
            num = 0;
            int prevSign = stack.pop(), prevResult = stack.pop();
            result = prevResult + prevSign * result;
        }
    }
    return result + sign * num;
}`,
    time: "O(n)", space: "O(depth of brackets)",
    followUp: "* / and brackets rendum (Basic Calculator III): recursion-la ovvoru '(' -ku Calculator II logic call pannunga.",
  },
  {
    no: 33, title: "Longest Valid Parentheses", source: "LeetCode 32", difficulty: "Hard", pattern: "stack of indices with base", scenario: "Longest balanced substring", companies: "Amazon, Google, Microsoft",
    question: "<p><code>(</code> and <code>)</code> mattum irukkura string. Longest valid (well-formed) parentheses <b>substring</b>-oda length return pannanum.</p>",
    example: "Input: s = \")()())\"\nOutput: 4\nWhy: \"()()\"",
    approach: "<ol><li><b>Brute force:</b> ella substring-um valid-aa check: O(n³) / O(n²).</li><li><b>Stack trick:</b> stack-la indices, bottom-la oru <b>base</b> (last unmatched position). Start-la <code>-1</code> push.</li><li><code>(</code> → index push. <code>)</code> → pop. Ippo stack empty-na indha <code>)</code> unmatched: adha new base-a push. Illana length = <code>i - stack.peek()</code>.</li><li><b>Dry run</b> \")()())\": [-1]; i0 ')' pop → empty → push 0; i1 '(' [0,1]; i2 ')' pop → len 2-0=2; i3 '(' [0,3]; i4 ')' pop → 4-0=4; i5 ')' pop 0 → empty → push 5. Max 4.</li></ol>",
    code: `int longestValidParentheses(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(-1); // base
    int best = 0;
    for (int i = 0; i < s.length(); i++) {
        if (s.charAt(i) == '(') stack.push(i);
        else {
            stack.pop();
            if (stack.isEmpty()) stack.push(i);           // pudhu base
            else best = Math.max(best, i - stack.peek());
        }
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) space: left-to-right and right-to-left rendu pass, open/close counters vechu.",
  },
  {
    no: 34, title: "Trapping Rain Water", source: "LeetCode 42", difficulty: "Hard", pattern: "monotonic decreasing stack (layer by layer)", scenario: "Bounded area between bars", companies: "Amazon, Google, Microsoft, Goldman Sachs",
    question: "<p>Elevation map <code>height</code> (width 1 bars). Mazhai pinnadi evlo water thengum nu return pannanum.</p>",
    example: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6",
    approach: "<ol><li>Classic answer two pointer (O(1) space); stack version-um interview-la kepaanga, adhu inga.</li><li>Decreasing stack of indices. Pudhu bar top-a vida uyaram-na, top = <b>bottom</b> (pallam). Pop panna apram irukkura top = left wall, current i = right wall.</li><li>Water = <code>(min(leftWall, right) - bottomHeight) × (i - left - 1)</code>. Horizontal layers-a fill pannrom.</li><li><b>Dry run</b> [2,0,2]: push 0, push 1; i=2 (2): pop 1 (bottom 0), left = 0 → (min(2,2)-0) × 1 = 2.</li></ol>",
    code: `int trap(int[] height) {
    Deque<Integer> stack = new ArrayDeque<>();
    int water = 0;
    for (int i = 0; i < height.length; i++) {
        while (!stack.isEmpty() && height[stack.peek()] < height[i]) {
            int bottom = stack.pop();
            if (stack.isEmpty()) break; // left wall illa, water nikkaadhu
            int left = stack.peek();
            int h = Math.min(height[left], height[i]) - height[bottom];
            water += h * (i - left - 1);
        }
        stack.push(i);
    }
    return water;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Two pointer version: leftMax, rightMax vechu O(1) space. Edhu use pannalaam nu kettaa rendaiyum compare pannunga.",
  },
  {
    no: 35, title: "Shortest Subarray with Sum at Least K", source: "LeetCode 862", difficulty: "Hard", pattern: "monotonic deque on prefix sums", scenario: "Negative numbers irukkumbodhu sliding window fail aagum", companies: "Google, Amazon, Goldman Sachs",
    question: "<p>Integer array <code>nums</code> (<b>negatives irukkalaam</b>) and <code>k</code>. Sum &gt;= k irukkura shortest non-empty subarray length; illana -1.</p>",
    example: "Input: nums = [2,-1,2], k = 3\nOutput: 3",
    approach: "<ol><li>Negatives irukkradhaala normal sliding window work aagaadhu (shrink pannina sum increase kooda aagalaam).</li><li>Prefix sum <code>P</code>. Subarray (j, i] sum = <code>P[i] - P[j]</code>. Deque-la increasing prefix indices.</li><li>Front: <code>P[i] - P[front] &gt;= k</code> irukkura varaikkum length update panni pollFirst (adhukku mela short answer andha front-ku varaadhu).</li><li>Back: <code>P[i] &lt;= P[back]</code> na pollLast (i chinnadhum later-um; back ini useless).</li><li><b>Dry run</b> [2,-1,2], P = [0,2,1,3]: i=1 dq[0]; i=2: P=1 &lt;= 2 → pop 1 → [0,2]; i=3: 3-0 &gt;= 3 → len 3, poll 0; 3-1=2 no. Answer 3.</li></ol>",
    code: `int shortestSubarray(int[] nums, int k) {
    int n = nums.length, best = Integer.MAX_VALUE;
    long[] p = new long[n + 1];
    for (int i = 0; i < n; i++) p[i + 1] = p[i] + nums[i]; // long: overflow safe
    Deque<Integer> dq = new ArrayDeque<>();
    for (int i = 0; i <= n; i++) {
        while (!dq.isEmpty() && p[i] - p[dq.peekFirst()] >= k) best = Math.min(best, i - dq.pollFirst());
        while (!dq.isEmpty() && p[i] <= p[dq.peekLast()]) dq.pollLast(); // increasing-a vekkrom
        dq.offerLast(i);
    }
    return best == Integer.MAX_VALUE ? -1 : best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Ella numbers positive-na simple sliding window (LeetCode 209) podhum: idha yen use pannanum nu explain pannunga.",
  },
]);
