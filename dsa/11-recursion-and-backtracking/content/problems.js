/* Recursion & Backtracking: problem cards, Easy -> Medium -> Hard. Every scenario of the topic covered. */
DSAKit.problems([
  {
    no: 1, title: "Print 1 to N and N to 1 (Head vs Tail Recursion)", source: "Classic", difficulty: "Easy", pattern: "head vs tail recursion", scenario: "Recursive call-ku munnaadi vs apram work pannradhu", companies: "Zoho, TCS",
    question: "<p>Oru integer <code>n</code> kudupaanga. Loop use pannaama, recursion mattum use panni <code>1, 2, ..., n</code> list-um <code>n, n-1, ..., 1</code> list-um return pannanum.</p>",
    example: "Input: n = 4\nOutput: oneToN = [1,2,3,4], nToOne = [4,3,2,1]\nWhy: same recursion, add pannra position mattum maarudhu",
    approach: "<ol><li><b>Base case:</b> <code>i == 0</code> aana onnum pannaama return. Idhu illana stack overflow varum.</li><li><b>Head recursion</b> (1..n): mudhalla <code>head(i-1)</code> call pannrom, adhu return aana apram dhaan <code>i</code>-a add pannrom. Adhanala smallest number first add aagum. Call stack maadhiri yosinga: plate-a mela mela adukki (4,3,2,1), apram mela irundhu edukkumbodhu 1 first varum.</li><li><b>Tail recursion</b> (n..1): mudhalla <code>i</code>-a add, apram <code>tail(i-1)</code>. So 4 first add aagum.</li><li>Dry run head(3): head(3) -> head(2) -> head(1) -> head(0) return; apram add 1, add 2, add 3. List [] -> [1] -> [1,2] -> [1,2,3].</li><li>Interview point: Java tail-call optimize pannaadhu, adhanala rendum O(n) stack space dhaan.</li></ol>",
    code: `List<Integer> oneToN(int n) {
    List<Integer> out = new ArrayList<>();
    head(n, out);
    return out;
}
void head(int i, List<Integer> out) {
    if (i == 0) return;          // base case
    head(i - 1, out);            // mudhalla chinna problem
    out.add(i);                  // return aana apram work
}
List<Integer> nToOne(int n) {
    List<Integer> out = new ArrayList<>();
    tail(n, out);
    return out;
}
void tail(int i, List<Integer> out) {
    if (i == 0) return;
    out.add(i);                  // mudhalla work
    tail(i - 1, out);            // apram call
}`,
    time: "O(n)", space: "O(n) call stack",
    followUp: "n = 10^6 kuduthaa enna aagum? StackOverflowError varum, adhanala iterative-a maathanum nu sollunga.",
  },
  {
    no: 2, title: "Fibonacci Number", source: "LeetCode 509", difficulty: "Easy", pattern: "multiple recursion + memo", scenario: "Recursion tree-la repeated subproblems", mustDo: true, companies: "Amazon, Zoho",
    question: "<p><code>F(0) = 0</code>, <code>F(1) = 1</code>, <code>F(n) = F(n-1) + F(n-2)</code>. <code>n</code> kudutha <code>F(n)</code> return pannanum. Constraint: 0 &lt;= n &lt;= 30.</p>",
    example: "Input: n = 4\nOutput: 3\nWhy: 0,1,1,2,3",
    approach: "<ol><li><b>Brute force:</b> direct-a <code>fib(n-1) + fib(n-2)</code>. Recursion tree-la ovvoru node-um 2 children, so O(2^n). fib(2) mattum fib(5)-la 3 thadava calculate aagum.</li><li><b>Optimal:</b> memo array vachu oru thadava calculate pannadha save pannrom. Already irundha direct-a return. Ippo ovvoru n-um oru thadava dhaan, so O(n).</li><li>Dry run n=4: go(4) -> go(3) -> go(2) -> go(1)=1, go(0)=0, memo[2]=1; go(3) = memo[2] + go(1) = 2, memo[3]=2; go(4) = 2 + memo[2] = 3.</li><li>Edge: n = 0 / 1 base case-la direct return.</li></ol>",
    code: `int fib(int n) {
    return go(n, new int[n + 1]);
}
int go(int n, int[] memo) {
    if (n <= 1) return n;                 // base case
    if (memo[n] != 0) return memo[n];     // already calculate panniyachu
    return memo[n] = go(n - 1, memo) + go(n - 2, memo);
}`,
    time: "O(n) (brute force O(2^n))", space: "O(n)",
    followUp: "O(1) space venum na rendu variable (prev, cur) vachu iterative-a pannalaam. O(log n) venum na matrix exponentiation.",
  },
  {
    no: 3, title: "Reverse String", source: "LeetCode 344", difficulty: "Easy", pattern: "two-pointer recursion", scenario: "Loop-a recursion-a maathradhu", companies: "Microsoft, Apple",
    question: "<p>Oru <code>char[] s</code> kudupaanga. Adha in-place-a reverse pannanum (extra array illama).</p>",
    example: "Input: s = ['h','e','l','l','o']\nOutput: ['o','l','l','e','h']",
    approach: "<ol><li>Rendu pointer <code>l = 0</code>, <code>r = n-1</code>. Swap pannittu <code>rev(l+1, r-1)</code> call.</li><li>Base case: <code>l &gt;= r</code> aana middle-a reach aagiduchu, stop.</li><li>Dry run 'hello': (0,4) swap h,o -> 'oellh'; (1,3) swap e,l -> 'olleh'; (2,2) stop.</li><li>Loop version O(1) space; recursion version O(n) stack. Interview-la 'recursion-la ezhudhu' nu kettaa idhu.</li></ol>",
    code: `void reverseString(char[] s) {
    rev(s, 0, s.length - 1);
}
void rev(char[] s, int l, int r) {
    if (l >= r) return;                  // middle vandhaachu
    char t = s[l]; s[l] = s[r]; s[r] = t;
    rev(s, l + 1, r - 1);                // ulla irukkra paadhi
}`,
    time: "O(n)", space: "O(n) stack",
  },
  {
    no: 4, title: "Reverse Linked List (recursive)", source: "LeetCode 206", difficulty: "Easy", pattern: "trust the recursion", scenario: "Return aagum bodhu work pannradhu (backtracking phase)", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p>Singly linked list-oda <code>head</code> kudupaanga. List-a reverse panni pudhu head return pannanum. Recursion-la pannanum.</p>",
    example: "Input: 1 -> 2 -> 3 -> null\nOutput: 3 -> 2 -> 1 -> null",
    approach: "<ol><li><b>Leap of faith:</b> <code>reverseList(head.next)</code> meedhi list-a reverse panni adhoda pudhu head-a tharum nu nambunga.</li><li>Apram <code>head.next</code> ippo reversed list-oda tail. Adhanala <code>head.next.next = head</code> panni head-a tail-la sethurom, <code>head.next = null</code> panni cycle-a break pannrom.</li><li>Dry run 1-&gt;2-&gt;3: call(3) base case return 3. call(2): 3.next = 2, 2.next = null -&gt; 3-&gt;2. call(1): 2.next = 1, 1.next = null -&gt; 3-&gt;2-&gt;1. newHead = 3 eppovum maaradhu.</li><li>Edge: empty list, single node -&gt; adhe head.</li></ol>",
    code: `ListNode reverseList(ListNode head) {
    if (head == null || head.next == null) return head;   // base case
    ListNode newHead = reverseList(head.next);            // meedhi list reverse
    head.next.next = head;                                // pinnaadi sethuru
    head.next = null;                                     // cycle break
    return newHead;
}`,
    time: "O(n)", space: "O(n) stack",
    followUp: "Iterative O(1) space version (prev, cur, next) ezhudhunga. Reverse in groups of k (LeetCode 25) kooda kekkalaam.",
  },
  {
    no: 5, title: "Merge Two Sorted Lists (recursive)", source: "LeetCode 21", difficulty: "Easy", pattern: "recursion on smaller input", scenario: "Rendu input-la oru step kuraichu recurse", companies: "Amazon, Microsoft, Adobe",
    question: "<p>Rendu sorted linked list <code>list1</code>, <code>list2</code>. Rendaiyum merge panni oru sorted list-a return pannanum.</p>",
    example: "Input: list1 = 1->2->4, list2 = 1->3->4\nOutput: 1->1->2->3->4->4",
    approach: "<ol><li>Base case: oru list null aana innoru list-a appadiye return.</li><li>Rendu head-la chinnadha edunga. Adhoda <code>next</code> = meedhi rendu list-oda merge (recursion). Adha return pannunga.</li><li>Dry run: (1,1) -&gt; list1 1 pick, next = merge(2-&gt;4, 1-&gt;3-&gt;4) -&gt; list2 1 pick ... ippadi chinnadhu chinnadha chain aagum.</li><li>Recursion O(n+m) stack edukkum; iterative dummy-node version O(1).</li></ol>",
    code: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    if (list1 == null) return list2;
    if (list2 == null) return list1;
    if (list1.val <= list2.val) {
        list1.next = mergeTwoLists(list1.next, list2);   // list1 head chinnadhu
        return list1;
    }
    list2.next = mergeTwoLists(list1, list2.next);
    return list2;
}`,
    time: "O(n + m)", space: "O(n + m) stack",
  },
  {
    no: 6, title: "Binary Tree Paths", source: "LeetCode 257", difficulty: "Easy", pattern: "path backtracking", scenario: "Shared StringBuilder-a undo panni path build pannradhu", companies: "Google, Facebook",
    question: "<p>Binary tree-oda <code>root</code> kudupaanga. Root-la irundhu ovvoru leaf varaikkum irukkra ella path-um <code>\"1->2->5\"</code> format-la return pannanum.</p>",
    example: "Input: root = [1,2,3,null,5]\nOutput: [\"1->2->5\", \"1->3\"]",
    approach: "<ol><li>Ovvoru path-kum pudhu String create pannaa O(n^2) memory waste. Adhukku badhila oru <b>shared StringBuilder</b>.</li><li><b>Choose:</b> node value-a append. <b>Explore:</b> left, right. <b>Un-choose:</b> <code>path.setLength(len)</code> panni pazhaya length-ku thirumba.</li><li>Leaf vandha (left, right rendum null) path-oda copy-a <code>toString()</code> panni add.</li><li>Dry run: '' -&gt; '1' -&gt; '1-&gt;2' -&gt; '1-&gt;2-&gt;5' (leaf, save) -&gt; undo '1-&gt;2' -&gt; undo '1' -&gt; '1-&gt;3' (leaf, save).</li></ol>",
    code: `List<String> binaryTreePaths(TreeNode root) {
    List<String> res = new ArrayList<>();
    dfs(root, new StringBuilder(), res);
    return res;
}
void dfs(TreeNode node, StringBuilder path, List<String> res) {
    if (node == null) return;
    int len = path.length();                 // undo-ku save
    if (len > 0) path.append("->");
    path.append(node.val);                   // choose
    if (node.left == null && node.right == null) res.add(path.toString());
    else {
        dfs(node.left, path, res);           // explore
        dfs(node.right, path, res);
    }
    path.setLength(len);                     // un-choose
}`,
    time: "O(n * h)", space: "O(h)",
    followUp: "Path Sum II (LeetCode 113): target sum match aagura root-to-leaf paths mattum. Adhe template, sum-a kooda track pannunga.",
  },
  {
    no: 7, title: "Pow(x, n)", source: "LeetCode 50", difficulty: "Medium", pattern: "divide and conquer recursion", scenario: "Problem-a paadhi aakki O(log n)", mustDo: true, companies: "Amazon, Google, Facebook, LinkedIn",
    question: "<p><code>x^n</code> calculate pannanum. <code>x</code> double, <code>n</code> int (negative-um aagalaam, <code>Integer.MIN_VALUE</code> kooda).</p>",
    example: "Input: x = 2.0, n = 10\nOutput: 1024.0\nInput: x = 2.0, n = -2\nOutput: 0.25",
    approach: "<ol><li><b>Brute force:</b> n thadava multiply, O(n). n = 2^31 aana TLE.</li><li><b>Optimal:</b> <code>x^n = (x^(n/2))^2</code>, n odd na innoru <code>x</code> multiply. Ovvoru call-um n-a paadhi aakkudhu, so O(log n).</li><li>Important: <code>half</code>-a oru thadava dhaan calculate pannanum. <code>pw(n/2) * pw(n/2)</code> nu rendu thadava call panna thirumba O(n) aagidum.</li><li>Negative n: <code>x = 1/x</code>, <code>N = -N</code>. <code>-Integer.MIN_VALUE</code> int-la overflow, adhanala <code>long N</code>.</li><li>Dry run 2^10: pw(10) -&gt; pw(5) -&gt; pw(2) -&gt; pw(1) -&gt; pw(0)=1; pw(1)=1*1*2=2; pw(2)=4; pw(5)=4*4*2=32; pw(10)=32*32=1024.</li></ol>",
    code: `double myPow(double x, int n) {
    long N = n;                      // MIN_VALUE overflow avoid
    if (N < 0) { x = 1 / x; N = -N; }
    return pw(x, N);
}
double pw(double x, long n) {
    if (n == 0) return 1.0;
    double half = pw(x, n / 2);      // oru thadava mattum
    return (n % 2 == 0) ? half * half : half * half * x;
}`,
    time: "O(log n)", space: "O(log n) stack",
    followUp: "Modular exponentiation (a^b mod m) kekkalaam: adhe logic, ovvoru multiply-kum % m.",
  },
  {
    no: 8, title: "Count Good Numbers", source: "LeetCode 1922", difficulty: "Medium", pattern: "fast power with mod", scenario: "Counting answer + recursion power", companies: "Amazon",
    question: "<p>Length <code>n</code> digit string 'good' aaganum na: even index (0-based)-la even digit (0,2,4,6,8), odd index-la prime digit (2,3,5,7). Total good strings count-a <code>10^9+7</code> mod-la return pannanum. <code>n</code> 10^15 varaikkum.</p>",
    example: "Input: n = 4\nOutput: 400\nWhy: 5 * 4 * 5 * 4",
    approach: "<ol><li>Ovvoru position independent: even positions = <code>(n+1)/2</code>, odd positions = <code>n/2</code>. Answer = <code>5^even * 4^odd</code>.</li><li>n periya number, adhanala recursive fast power (Pow(x,n) maadhiri) with mod.</li><li>Overflow: <code>half * half</code> 10^18 kitta, long-la fit aagum; ovvoru step-um <code>% MOD</code>.</li><li>Dry run n=4: even = 2, odd = 2 -&gt; 25 * 16 = 400.</li></ol>",
    code: `static final long MOD = 1_000_000_007L;
int countGoodNumbers(long n) {
    long even = (n + 1) / 2, odd = n / 2;
    return (int) (power(5, even) * power(4, odd) % MOD);
}
long power(long b, long e) {
    if (e == 0) return 1;
    long half = power(b, e / 2);
    long res = half * half % MOD;
    return e % 2 == 0 ? res : res * b % MOD;
}`,
    time: "O(log n)", space: "O(log n)",
  },
  {
    no: 9, title: "K-th Symbol in Grammar", source: "LeetCode 779", difficulty: "Medium", pattern: "recurse on parent", scenario: "Full structure build pannaama recursion-la answer", companies: "Facebook, Amazon",
    question: "<p>Row 1 = <code>0</code>. Next row-la ovvoru 0 -&gt; '01', ovvoru 1 -&gt; '10'. Row <code>n</code>-la <code>k</code>-th symbol (1-indexed) enna nu return pannanum. n 30 varaikkum.</p>",
    example: "Input: n = 3, k = 3\nOutput: 1\nWhy: row1 0, row2 01, row3 0110",
    approach: "<ol><li><b>Brute force:</b> ella row-um build pannaa row n-la 2^(n-1) characters, 2^29 = memory blast.</li><li><b>Observation:</b> row n-oda position k, row n-1-oda position <code>(k+1)/2</code>-la irundhu vandhadhu. k odd na parent-oda adhe value, even na flip.</li><li>Dry run (3,3): parent = f(2, 2). f(2,2): parent f(1,1)=0, k even -&gt; 1. f(3,3): k odd -&gt; parent value 1. Answer 1.</li></ol>",
    code: `int kthGrammar(int n, int k) {
    if (n == 1) return 0;
    int parent = kthGrammar(n - 1, (k + 1) / 2);
    return (k % 2 == 1) ? parent : 1 - parent;   // odd = same, even = flip
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) trick: answer = Integer.bitCount(k - 1) % 2.",
  },
  {
    no: 10, title: "Find the Winner of the Circular Game (Josephus)", source: "LeetCode 1823", difficulty: "Medium", pattern: "recurrence relation", scenario: "Smaller problem answer-a shift panni use pannradhu", companies: "Amazon, Goldman Sachs, Zoho",
    question: "<p><code>n</code> friends circle-la ukkaandhurukkaanga (1..n). Count <code>k</code> panni k-th aala remove, apram next aal-la irundhu thirumba count. Last nikkravar yaar?</p>",
    example: "Input: n = 5, k = 2\nOutput: 3\nWhy: remove order 2, 4, 1, 5 -> 3 winner",
    approach: "<ol><li><b>Brute force:</b> List vachu simulate, remove O(n), total O(n^2).</li><li><b>Recurrence (0-indexed):</b> <code>J(1) = 0</code>, <code>J(n) = (J(n-1) + k) % n</code>. Oruthara remove panna apram n-1 aal problem, adhoda answer-a k position shift pannaa n problem answer.</li><li>Dry run k=2: J(1)=0, J(2)=(0+2)%2=0, J(3)=(0+2)%3=2, J(4)=(2+2)%4=0, J(5)=(0+2)%5=2. 1-indexed -&gt; 3.</li></ol>",
    code: `int findTheWinner(int n, int k) {
    return jos(n, k) + 1;            // 0-indexed -> 1-indexed
}
int jos(int n, int k) {
    if (n == 1) return 0;            // oruthar mattum: avar dhaan winner
    return (jos(n - 1, k) + k) % n;
}`,
    time: "O(n)", space: "O(n) stack",
  },
  {
    no: 11, title: "Sort a Stack using Recursion", source: "GFG: Sort a stack", difficulty: "Medium", pattern: "recursion as hidden stack", scenario: "Extra data structure illama recursion stack use pannradhu", companies: "Amazon, Microsoft, Zoho",
    question: "<p>Oru stack kudupaanga. Loop / extra stack illama recursion mattum use panni sort pannanum: top-la periya element.</p>",
    example: "Input (bottom -> top): [3, 1, 4, 2]\nOutput (bottom -> top): [1, 2, 3, 4]",
    approach: "<ol><li><b>sortStack:</b> top-a pop pannu, meedhi stack-a sort pannu (recursion), apram popped element-a correct place-la insert pannu.</li><li><b>insertSorted(x):</b> stack empty illa top &lt;= x na push. Illana top-a pop panni, x-a ulla insert panni, apram top-a thirumba push.</li><li>Insertion sort maadhiri, aana loop badhila call stack.</li><li>Dry run [3,1,4,2]: pop 2, pop 4, pop 1, pop 3, empty. insert 3 -&gt; [3]; insert 1 -&gt; [1,3]; insert 4 -&gt; [1,3,4]; insert 2 -&gt; [1,2,3,4].</li></ol>",
    code: `void sortStack(Deque<Integer> stack) {
    if (stack.isEmpty()) return;
    int top = stack.pop();
    sortStack(stack);                // meedhi sorted
    insertSorted(stack, top);
}
void insertSorted(Deque<Integer> stack, int x) {
    if (stack.isEmpty() || stack.peek() <= x) { stack.push(x); return; }
    int top = stack.pop();           // periyadha konjam eduthu vai
    insertSorted(stack, x);
    stack.push(top);                 // thirumba vai
}`,
    time: "O(n^2)", space: "O(n) stack",
  },
  {
    no: 12, title: "Reverse a Stack using Recursion", source: "GFG: Reverse a Stack", difficulty: "Medium", pattern: "insert at bottom", scenario: "Return phase-la element-a bottom-la vaikradhu", companies: "Amazon, Flipkart",
    question: "<p>Stack-a extra data structure illama, recursion mattum use panni reverse pannanum.</p>",
    example: "Input (bottom -> top): [1, 2, 3, 4]\nOutput (bottom -> top): [4, 3, 2, 1]",
    approach: "<ol><li>Top-a pop pannu, meedhi stack-a reverse pannu, apram popped element-a <b>bottom</b>-la insert pannu.</li><li><code>insertAtBottom(x)</code>: stack empty na push. Illana top-a pop, x-a bottom-la insert (recursion), top-a thirumba push.</li><li>Dry run [1,2,3,4]: pop 4,3,2,1. reverse empty. insertAtBottom(1) -&gt; [1]; (2) -&gt; [2,1]; (3) -&gt; [3,2,1]; (4) -&gt; [4,3,2,1].</li></ol>",
    code: `void reverse(Deque<Integer> stack) {
    if (stack.isEmpty()) return;
    int top = stack.pop();
    reverse(stack);
    insertAtBottom(stack, top);
}
void insertAtBottom(Deque<Integer> stack, int x) {
    if (stack.isEmpty()) { stack.push(x); return; }
    int top = stack.pop();
    insertAtBottom(stack, x);
    stack.push(top);
}`,
    time: "O(n^2)", space: "O(n) stack",
  },
  {
    no: 13, title: "Subset Sums", source: "GFG: Subset Sums", difficulty: "Medium", pattern: "pick / not-pick", scenario: "Ovvoru element-kum 2 choice, value mattum track pannradhu", companies: "Amazon, Microsoft",
    question: "<p>Array <code>arr</code> kudupaanga. Ella 2^n subsets-oda sum-um (empty subset sum 0 kooda) sorted order-la return pannanum.</p>",
    example: "Input: arr = [2, 3]\nOutput: [0, 2, 3, 5]",
    approach: "<ol><li>Index <code>i</code>-la rendu choice: <b>pick</b> (sum + arr[i]) illa <b>not pick</b> (sum same). Rendaiyum explore.</li><li><code>i == n</code> aana oru subset mudinjiduchu, sum-a add.</li><li>Path list venaam, sum int mattum pass pannrom, adhanala undo kooda venaam (primitive copy).</li><li>Recursion tree: 2^n leaves. Dry run [2,3]: (0,0) -&gt; pick 2 -&gt; pick 3 = 5, skip = 2; skip 2 -&gt; pick 3 = 3, skip = 0.</li></ol>",
    code: `List<Integer> subsetSums(int[] arr) {
    List<Integer> res = new ArrayList<>();
    go(arr, 0, 0, res);
    Collections.sort(res);
    return res;
}
void go(int[] arr, int i, int sum, List<Integer> res) {
    if (i == arr.length) { res.add(sum); return; }
    go(arr, i + 1, sum + arr[i], res);   // pick
    go(arr, i + 1, sum, res);            // not pick
}`,
    time: "O(2^n log 2^n) with sort", space: "O(n) stack",
  },
  {
    no: 14, title: "Subsets", source: "LeetCode 78", difficulty: "Medium", pattern: "pick / not-pick", scenario: "Power set: unique elements", mustDo: true, companies: "Amazon, Facebook, Google, Microsoft",
    question: "<p>Unique integers array <code>nums</code>. Ella possible subsets-um (power set) return pannanum. Duplicate subsets irukka koodadhu, order edhuvaanaalum ok.</p>",
    example: "Input: nums = [1,2,3]\nOutput: [[1,2,3],[1,2],[1,3],[1],[2,3],[2],[3],[]]",
    approach: "<ol><li>Ovvoru element-kum 2 choice: path-la podu illa podaadhe. 2^n subsets.</li><li><b>Choose:</b> <code>path.add(nums[i])</code>, <b>explore:</b> <code>dfs(i+1)</code>, <b>un-choose:</b> <code>path.remove(last)</code>, apram not-pick branch <code>dfs(i+1)</code>.</li><li>Leaf-la <code>new ArrayList&lt;&gt;(path)</code> <b>copy</b> add pannanum. Reference add panna ellaam last-la empty aagidum: idhu dhaan common mistake.</li><li>Dry run [1,2]: [] -&gt; [1] -&gt; [1,2] save -&gt; undo [1] save -&gt; undo [] -&gt; [2] save -&gt; [] save.</li></ol>",
    code: `List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> res = new ArrayList<>();
    dfs(nums, 0, new ArrayList<>(), res);
    return res;
}
void dfs(int[] nums, int i, List<Integer> path, List<List<Integer>> res) {
    if (i == nums.length) { res.add(new ArrayList<>(path)); return; }  // copy!
    path.add(nums[i]);                  // pick
    dfs(nums, i + 1, path, res);
    path.remove(path.size() - 1);       // undo
    dfs(nums, i + 1, path, res);        // not pick
}`,
    time: "O(n * 2^n)", space: "O(n) stack (output thavira)",
    followUp: "Bitmask iterative version: mask 0..2^n-1, bit set aana element include. Rendu approach-um sollunga.",
  },
  {
    no: 15, title: "Subsets II", source: "LeetCode 90", difficulty: "Medium", pattern: "sort + skip duplicates at same level", scenario: "Input-la duplicates irukkum podhu", mustDo: true, companies: "Amazon, Facebook, Bloomberg",
    question: "<p><code>nums</code>-la duplicates irukkalaam. Ella <b>unique</b> subsets-um return pannanum.</p>",
    example: "Input: nums = [1,2,2]\nOutput: [[],[1],[1,2],[1,2,2],[2],[2,2]]",
    approach: "<ol><li><b>Brute force:</b> ella 2^n subsets generate panni sorted list-a HashSet-la podradhu. Work waste + extra memory.</li><li><b>Optimal:</b> mudhalla sort. Loop style recursion: ovvoru level-um 'next element edhu' nu choose pannudhu. <b>Same level</b>-la <code>i &gt; start &amp;&amp; nums[i] == nums[i-1]</code> na skip: adhe value-la start aagura branch already pannittom.</li><li><code>i &gt; start</code> mukkiyam: deeper level-la [2,2] edukka allow pannanum, same level-la mattum skip.</li><li>Dry run [1,2,2]: level0 start=0: pick 1 -&gt; {[1],[1,2],[1,2,2]}; pick 2 (i=1) -&gt; {[2],[2,2]}; i=2 is 2 again same level -&gt; skip.</li></ol>",
    code: `List<List<Integer>> subsetsWithDup(int[] nums) {
    Arrays.sort(nums);                          // duplicates pakkathula varum
    List<List<Integer>> res = new ArrayList<>();
    dfs(nums, 0, new ArrayList<>(), res);
    return res;
}
void dfs(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
    res.add(new ArrayList<>(path));             // ovvoru node-um oru subset
    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;   // same level duplicate skip
        path.add(nums[i]);
        dfs(nums, i + 1, path, res);
        path.remove(path.size() - 1);
    }
}`,
    time: "O(n * 2^n)", space: "O(n)",
  },
  {
    no: 16, title: "Target Sum", source: "LeetCode 494", difficulty: "Medium", pattern: "two-way recursion + memo", scenario: "Count ways (list venaam, count mattum)", companies: "Facebook, Google, Amazon",
    question: "<p><code>nums</code> array, <code>target</code>. Ovvoru number-kum munnaadi '+' illa '-' podanum. Final expression <code>target</code>-a kudukkra ways count return pannanum.</p>",
    example: "Input: nums = [1,1,1,1,1], target = 3\nOutput: 5",
    approach: "<ol><li>Ovvoru index-la 2 branch: <code>sum + nums[i]</code>, <code>sum - nums[i]</code>. Plain recursion O(2^n).</li><li>State = (i, sum). Adhe state pala path-la varum, adhanala memo. sum negative aagalaam, so <code>sum + total</code> offset vachu array index.</li><li>Leaf: <code>i == n</code> la sum == target na 1, illana 0. Count-ah return pannrom, path store panna venaam.</li><li>Dry run [1,1], target 0: (+1,-1) and (-1,+1) -&gt; 2.</li></ol>",
    code: `int findTargetSumWays(int[] nums, int target) {
    int total = 0;
    for (int x : nums) total += x;
    if (Math.abs(target) > total) return 0;
    Integer[][] memo = new Integer[nums.length][2 * total + 1];
    return ways(nums, 0, 0, target, total, memo);
}
int ways(int[] nums, int i, int sum, int target, int total, Integer[][] memo) {
    if (i == nums.length) return sum == target ? 1 : 0;
    if (memo[i][sum + total] != null) return memo[i][sum + total];
    int r = ways(nums, i + 1, sum + nums[i], target, total, memo)    // + podu
          + ways(nums, i + 1, sum - nums[i], target, total, memo);   // - podu
    return memo[i][sum + total] = r;
}`,
    time: "O(n * total)", space: "O(n * total)",
    followUp: "Subset-sum DP-a maathalaam: P - N = target, P + N = total -> P = (target + total) / 2 subsets count.",
  },
  {
    no: 17, title: "Combinations", source: "LeetCode 77", difficulty: "Medium", pattern: "choose k with pruning", scenario: "Fixed size k combinations", mustDo: true, companies: "Amazon, Google",
    question: "<p><code>n</code> and <code>k</code> kudupaanga. 1..n la irundhu k numbers-oda ella combinations-um return pannanum.</p>",
    example: "Input: n = 4, k = 2\nOutput: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]",
    approach: "<ol><li><code>start</code> la irundhu loop: number <code>i</code>-a edu, <code>dfs(i+1)</code>, undo. <code>i+1</code> nala order fix aagum, [2,1] maadhiri repeat varaadhu.</li><li><b>Pruning:</b> innum <code>need = k - path.size()</code> numbers venum. <code>i</code> la irundhu n varaikkum adhavadhu irukkanum, so <code>i &lt;= n - need + 1</code>. Idhu dead branches-a cut pannudhu.</li><li>Dry run n=4,k=2: [1] -&gt; [1,2],[1,3],[1,4]; [2] -&gt; [2,3],[2,4]; [3] -&gt; [3,4]; i=4 prune (need 2, only 1 left).</li></ol>",
    code: `List<List<Integer>> combine(int n, int k) {
    List<List<Integer>> res = new ArrayList<>();
    dfs(1, n, k, new ArrayList<>(), res);
    return res;
}
void dfs(int start, int n, int k, List<Integer> path, List<List<Integer>> res) {
    if (path.size() == k) { res.add(new ArrayList<>(path)); return; }
    int need = k - path.size();
    for (int i = start; i <= n - need + 1; i++) {   // pruning
        path.add(i);
        dfs(i + 1, n, k, path, res);
        path.remove(path.size() - 1);
    }
}`,
    time: "O(k * C(n,k))", space: "O(k)",
  },
  {
    no: 18, title: "Combination Sum", source: "LeetCode 39", difficulty: "Medium", pattern: "unlimited reuse", scenario: "Same element pala thadava edukkalaam", mustDo: true, companies: "Amazon, Airbnb, Uber, Microsoft",
    question: "<p>Distinct positive <code>candidates</code>, <code>target</code>. Sum = target aagura ella unique combinations return pannanum. Oru number-a evlo thadava venaalum use pannalaam.</p>",
    example: "Input: candidates = [2,3,6,7], target = 7\nOutput: [[2,2,3],[7]]",
    approach: "<ol><li>Loop style: <code>i</code> = start..n-1. <code>c[i]</code>-a edu, <b><code>dfs(i)</code></b> (i+1 illa, reuse allowed), undo.</li><li><code>start</code> nala [2,3,2] / [3,2,2] maadhiri permutations varaadhu.</li><li><b>Pruning:</b> sort pannitta <code>c[i] &gt; remain</code> aana break: idhukku apram ellaam periyadhu.</li><li>Dry run target 7: [2] r=5 -&gt; [2,2] r=3 -&gt; [2,2,2] r=1 -&gt; 2&gt;1 break; [2,2,3] r=0 save; ... [7] r=0 save.</li></ol>",
    code: `List<List<Integer>> combinationSum(int[] candidates, int target) {
    Arrays.sort(candidates);
    List<List<Integer>> res = new ArrayList<>();
    dfs(candidates, 0, target, new ArrayList<>(), res);
    return res;
}
void dfs(int[] c, int start, int remain, List<Integer> path, List<List<Integer>> res) {
    if (remain == 0) { res.add(new ArrayList<>(path)); return; }
    for (int i = start; i < c.length; i++) {
        if (c[i] > remain) break;              // sorted, so meedhi ellaam periyadhu
        path.add(c[i]);
        dfs(c, i, remain - c[i], path, res);   // i: reuse allowed
        path.remove(path.size() - 1);
    }
}`,
    time: "O(2^(target/min)) roughly", space: "O(target/min)",
    followUp: "Count mattum kettaa (Coin Change II) DP-a maathunga.",
  },
  {
    no: 19, title: "Combination Sum II", source: "LeetCode 40", difficulty: "Medium", pattern: "use once + skip duplicates", scenario: "Duplicates irukku, ovvoru element oru thadava mattum", mustDo: true, companies: "Amazon, Microsoft, Facebook",
    question: "<p><code>candidates</code>-la duplicates irukkalaam. Ovvoru element-um oru thadava dhaan use pannalaam. Sum = <code>target</code> aagura unique combinations return pannanum.</p>",
    example: "Input: candidates = [10,1,2,7,6,1,5], target = 8\nOutput: [[1,1,6],[1,2,5],[1,7],[2,6]]",
    approach: "<ol><li>Combination Sum maadhiri dhaan, rendu change: <code>dfs(i+1)</code> (reuse illa), and same level duplicate skip <code>i &gt; start &amp;&amp; c[i] == c[i-1]</code>.</li><li>Sort: [1,1,2,5,6,7,10]. Level0-la first 1 eduthu explore pannrom ([1,1,6] kooda kidaikkum, yen na deeper level-la second 1 allowed). Level0-la second 1 skip.</li><li><code>c[i] &gt; remain</code> break: pruning.</li><li>Brute force-a HashSet dedupe pannaa same subsets thirumba thirumba generate aagum; skip rule adha source-laye thadukkudhu.</li></ol>",
    code: `List<List<Integer>> combinationSum2(int[] candidates, int target) {
    Arrays.sort(candidates);
    List<List<Integer>> res = new ArrayList<>();
    dfs(candidates, 0, target, new ArrayList<>(), res);
    return res;
}
void dfs(int[] c, int start, int remain, List<Integer> path, List<List<Integer>> res) {
    if (remain == 0) { res.add(new ArrayList<>(path)); return; }
    for (int i = start; i < c.length; i++) {
        if (i > start && c[i] == c[i - 1]) continue;   // same level duplicate
        if (c[i] > remain) break;
        path.add(c[i]);
        dfs(c, i + 1, remain - c[i], path, res);       // oru thadava mattum
        path.remove(path.size() - 1);
    }
}`,
    time: "O(n * 2^n)", space: "O(n)",
  },
  {
    no: 20, title: "Combination Sum III", source: "LeetCode 216", difficulty: "Medium", pattern: "size + sum constraint", scenario: "Rendu constraint (count k, sum n) together", companies: "Amazon",
    question: "<p>1..9 digits la irundhu exactly <code>k</code> distinct numbers edukkanum, sum = <code>n</code> aaganum. Ella combinations-um return.</p>",
    example: "Input: k = 3, n = 9\nOutput: [[1,2,6],[1,3,5],[2,3,4]]",
    approach: "<ol><li>Start digit-la irundhu 9 varaikkum loop, pick, <code>dfs(d+1)</code>, undo.</li><li>Base: <code>path.size() == k</code> aana remain == 0 check panni save, illana return (k-ku mela poga koodadhu).</li><li>Pruning: <code>d &gt; remain</code> break.</li><li>Dry run k=3,n=9: [1,2] r=6 -&gt; 6 ok [1,2,6]; [1,3] r=5 -&gt; [1,3,5]; [2,3] r=4 -&gt; [2,3,4].</li></ol>",
    code: `List<List<Integer>> combinationSum3(int k, int n) {
    List<List<Integer>> res = new ArrayList<>();
    dfs(1, k, n, new ArrayList<>(), res);
    return res;
}
void dfs(int start, int k, int remain, List<Integer> path, List<List<Integer>> res) {
    if (path.size() == k) {
        if (remain == 0) res.add(new ArrayList<>(path));
        return;
    }
    for (int d = start; d <= 9; d++) {
        if (d > remain) break;
        path.add(d);
        dfs(d + 1, k, remain - d, path, res);
        path.remove(path.size() - 1);
    }
}`,
    time: "O(C(9,k) * k)", space: "O(k)",
  },
//__PART2__
]);
