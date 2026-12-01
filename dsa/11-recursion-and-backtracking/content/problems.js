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
  {
    no: 21, title: "Permutations", source: "LeetCode 46", difficulty: "Medium", pattern: "used[] array (order matters)", scenario: "Ella arrangements: order mukkiyam", mustDo: true, companies: "Amazon, Microsoft, Google, LinkedIn",
    question: "<p>Distinct integers <code>nums</code>. Ella possible permutations-um return pannanum.</p>",
    example: "Input: nums = [1,2,3]\nOutput: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
    approach: "<ol><li>Subsets-la 'edukkanum ah venaama'; permutations-la 'indha position-la yaar ukkaaranum'. Ovvoru level-um <b>0 la irundhu</b> loop (start illa), aana already use aanadha skip.</li><li><code>used[i]</code> boolean array: choose -&gt; <code>used[i]=true</code>, path add; explore; un-choose -&gt; remove, <code>used[i]=false</code>.</li><li>Cinema seat maadhiri: first seat-ku 3 per, second-ku meedhi 2, third-ku 1 -&gt; 3! = 6.</li><li>Dry run: [1] -&gt; [1,2] -&gt; [1,2,3] save; undo 3, undo 2 -&gt; [1,3] -&gt; [1,3,2] save; ...</li></ol>",
    code: `List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> res = new ArrayList<>();
    dfs(nums, new boolean[nums.length], new ArrayList<>(), res);
    return res;
}
void dfs(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
    if (path.size() == nums.length) { res.add(new ArrayList<>(path)); return; }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        used[i] = true; path.add(nums[i]);        // choose
        dfs(nums, used, path, res);               // explore
        path.remove(path.size() - 1); used[i] = false;   // un-choose
    }
}`,
    time: "O(n * n!)", space: "O(n)",
    followUp: "Swap-based version (index i-la ovvoru j-ayum swap panni recurse, apram swap back) O(1) extra space. Next Permutation (LeetCode 31) kooda kekkalaam.",
  },
  {
    no: 22, title: "Permutations II", source: "LeetCode 47", difficulty: "Medium", pattern: "sort + used + skip duplicate", scenario: "Duplicates irukkum podhu unique permutations", mustDo: true, companies: "Microsoft, LinkedIn, Amazon",
    question: "<p><code>nums</code>-la duplicates irukkalaam. Ella <b>unique</b> permutations-um return pannanum.</p>",
    example: "Input: nums = [1,1,2]\nOutput: [[1,1,2],[1,2,1],[2,1,1]]",
    approach: "<ol><li>Sort pannu. Permutations template + idhu: <code>i &gt; 0 &amp;&amp; nums[i] == nums[i-1] &amp;&amp; !used[i-1]</code> na skip.</li><li>Meaning: same value-la irukkra copies-a eppovum left-to-right order-la dhaan use pannanum. Previous copy unused-a irundhu indha copy-a edutha, adhu already panna branch-oda duplicate.</li><li>Dry run [1a,1b,2]: level0: 1a pick -&gt; [1a,1b,2], [1a,2,1b]. 1b: 1a unused -&gt; skip. 2 -&gt; [2,1a,1b]. Total 3.</li><li>HashSet dedupe brute force-um work aagum, aana n! duplicates generate aagi waste.</li></ol>",
    code: `List<List<Integer>> permuteUnique(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> res = new ArrayList<>();
    dfs(nums, new boolean[nums.length], new ArrayList<>(), res);
    return res;
}
void dfs(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
    if (path.size() == nums.length) { res.add(new ArrayList<>(path)); return; }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;   // duplicate branch
        used[i] = true; path.add(nums[i]);
        dfs(nums, used, path, res);
        path.remove(path.size() - 1); used[i] = false;
    }
}`,
    time: "O(n * n!)", space: "O(n)",
  },
  {
    no: 23, title: "Letter Case Permutation", source: "LeetCode 784", difficulty: "Medium", pattern: "branch only on letters", scenario: "Sila position-la mattum choice irukkum podhu", companies: "Facebook, Amazon",
    question: "<p>String <code>s</code> (letters + digits). Ovvoru letter-ayum lowercase illa uppercase-a maathalaam. Ella possible strings-um return.</p>",
    example: "Input: s = \"a1b2\"\nOutput: [\"a1b2\",\"a1B2\",\"A1b2\",\"A1B2\"]",
    approach: "<ol><li>Index i-la digit na oru branch mattum (appadiye next). Letter na 2 branch: as-is, case flip.</li><li>Case flip trick: <code>ch ^ 32</code> ('a' = 97, 'A' = 65, difference 32 = one bit).</li><li>char array-la flip panni recurse, apram thirumba flip (undo).</li><li>Total = 2^(letters count) strings.</li></ol>",
    code: `List<String> letterCasePermutation(String s) {
    List<String> res = new ArrayList<>();
    dfs(s.toCharArray(), 0, res);
    return res;
}
void dfs(char[] ch, int i, List<String> res) {
    if (i == ch.length) { res.add(new String(ch)); return; }
    dfs(ch, i + 1, res);                       // as-is
    if (Character.isLetter(ch[i])) {
        ch[i] ^= 32;                           // case flip
        dfs(ch, i + 1, res);
        ch[i] ^= 32;                           // undo
    }
}`,
    time: "O(n * 2^L)", space: "O(n)",
  },
  {
    no: 24, title: "Letter Combinations of a Phone Number", source: "LeetCode 17", difficulty: "Medium", pattern: "k-ary choice per position", scenario: "Ovvoru position-kum veru set of choices", mustDo: true, companies: "Amazon, Google, Microsoft, Uber",
    question: "<p>2-9 digits string <code>digits</code>. Phone keypad mapping (2 = abc, ..., 7 = pqrs, 9 = wxyz) vachu ella letter combinations-um return. Empty input na empty list.</p>",
    example: "Input: digits = \"23\"\nOutput: [\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]",
    approach: "<ol><li>Index i-la digit-oda letters ellaam try pannu: append, <code>dfs(i+1)</code>, delete last char.</li><li>Base: <code>i == digits.length()</code> na string save.</li><li>Edge: empty string -&gt; [] (illana [\"\"] return aagidum, wrong).</li><li>Complexity: 4^n (7, 9-ku 4 letters).</li><li>Dry run '23': a -&gt; ad, ae, af; b -&gt; bd, be, bf; c -&gt; cd, ce, cf.</li></ol>",
    code: `static final String[] KEYS = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
List<String> letterCombinations(String digits) {
    List<String> res = new ArrayList<>();
    if (digits.isEmpty()) return res;          // edge case
    dfs(digits, 0, new StringBuilder(), res);
    return res;
}
void dfs(String digits, int i, StringBuilder sb, List<String> res) {
    if (i == digits.length()) { res.add(sb.toString()); return; }
    for (char ch : KEYS[digits.charAt(i) - '0'].toCharArray()) {
        sb.append(ch);
        dfs(digits, i + 1, sb, res);
        sb.deleteCharAt(sb.length() - 1);      // undo
    }
}`,
    time: "O(n * 4^n)", space: "O(n)",
  },
  {
    no: 25, title: "Generate Parentheses", source: "LeetCode 22", difficulty: "Medium", pattern: "constraint-based generation", scenario: "Valid-aana branch mattum generate (pruning by rule)", mustDo: true, companies: "Amazon, Google, Microsoft, Facebook",
    question: "<p><code>n</code> pairs of parentheses. Ella valid (well-formed) combinations-um return pannanum.</p>",
    example: "Input: n = 3\nOutput: [\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]",
    approach: "<ol><li><b>Brute force:</b> ella 2^(2n) strings generate panni valid-a check. Romba waste.</li><li><b>Optimal:</b> invalid string-a build-e pannaadhe. Rendu rule: <code>open &lt; n</code> na '(' podalaam; <code>close &lt; open</code> na ')' podalaam.</li><li>Length 2n aana save.</li><li>Dry run n=2: '(' -&gt; '((' -&gt; '(()' -&gt; '(())' save; back to '(' -&gt; '()' -&gt; '()(' -&gt; '()()' save.</li><li>Count = Catalan number C(n) ~ 4^n / n^1.5.</li></ol>",
    code: `List<String> generateParenthesis(int n) {
    List<String> res = new ArrayList<>();
    build(n, 0, 0, new StringBuilder(), res);
    return res;
}
void build(int n, int open, int close, StringBuilder sb, List<String> res) {
    if (sb.length() == 2 * n) { res.add(sb.toString()); return; }
    if (open < n) {                       // innum '(' podalaam
        sb.append('(');
        build(n, open + 1, close, sb, res);
        sb.deleteCharAt(sb.length() - 1);
    }
    if (close < open) {                   // match aagaadha '(' irundha mattum ')'
        sb.append(')');
        build(n, open, close + 1, sb, res);
        sb.deleteCharAt(sb.length() - 1);
    }
}`,
    time: "O(4^n / sqrt(n))", space: "O(n)",
  },
  {
    no: 26, title: "Palindrome Partitioning", source: "LeetCode 131", difficulty: "Medium", pattern: "partition / cut positions", scenario: "String-a pieces-a cut pannradhu", mustDo: true, companies: "Amazon, Google, Bloomberg",
    question: "<p>String <code>s</code>. Ovvoru piece-um palindrome-a irukkra maadhiri ella possible partitions-um return pannanum.</p>",
    example: "Input: s = \"aab\"\nOutput: [[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]",
    approach: "<ol><li><code>start</code> position-la irundhu ovvoru <code>end</code>-um try: <code>s[start..end]</code> palindrome na adha path-la podu, <code>dfs(end+1)</code>, undo.</li><li>Palindrome illana andha branch-e start aagaadhu: idhu dhaan pruning.</li><li><code>start == n</code> aana full string cut aagiduchu, path copy save.</li><li>Dry run 'aab': 'a' -&gt; 'a' -&gt; 'b' save [a,a,b]; 'ab' not pal; back: 'aa' -&gt; 'b' save [aa,b]; 'aab' not pal.</li><li>Optimization: <code>isPal[i][j]</code> DP table precompute panna check O(1).</li></ol>",
    code: `List<List<String>> partition(String s) {
    List<List<String>> res = new ArrayList<>();
    dfs(s, 0, new ArrayList<>(), res);
    return res;
}
void dfs(String s, int start, List<String> path, List<List<String>> res) {
    if (start == s.length()) { res.add(new ArrayList<>(path)); return; }
    for (int end = start; end < s.length(); end++) {
        if (!isPal(s, start, end)) continue;        // prune
        path.add(s.substring(start, end + 1));
        dfs(s, end + 1, path, res);
        path.remove(path.size() - 1);
    }
}
boolean isPal(String s, int l, int r) {
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}`,
    time: "O(n * 2^n)", space: "O(n)",
    followUp: "Min cuts mattum kettaa (Palindrome Partitioning II, LeetCode 132) DP.",
  },
  {
    no: 27, title: "Word Search", source: "LeetCode 79", difficulty: "Medium", pattern: "grid DFS backtracking", scenario: "Grid-la visited mark panni undo pannradhu", mustDo: true, companies: "Amazon, Microsoft, Facebook, Bloomberg",
    question: "<p><code>m x n</code> char grid <code>board</code>, string <code>word</code>. Adjacent (up/down/left/right) cells vachu word form panna mudiyumaa? Same cell rendu thadava use panna koodadhu.</p>",
    example: "Input: board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = \"ABCCED\"\nOutput: true",
    approach: "<ol><li>Ovvoru cell-um starting point-a try.</li><li><code>dfs(r, c, i)</code>: out of bounds illa <code>board[r][c] != word[i]</code> na false. <code>i == word.length()</code> na true.</li><li><b>Choose:</b> cell-a '#' aakku (visited, extra boolean array venaam). <b>Explore:</b> 4 directions <code>i+1</code>. <b>Un-choose:</b> original char thirumba vai. Undo marandha matha starting point-la cell block aagidum.</li><li>Dry run ABCCED: (0,0)A -&gt; (0,1)B -&gt; (0,2)C -&gt; (1,2)C -&gt; (2,2)E -&gt; (2,1)D -&gt; i=6 true.</li></ol>",
    code: `boolean exist(char[][] board, String word) {
    for (int r = 0; r < board.length; r++)
        for (int c = 0; c < board[0].length; c++)
            if (dfs(board, word, r, c, 0)) return true;
    return false;
}
boolean dfs(char[][] board, String word, int r, int c, int i) {
    if (i == word.length()) return true;
    if (r < 0 || c < 0 || r >= board.length || c >= board[0].length
        || board[r][c] != word.charAt(i)) return false;
    char saved = board[r][c];
    board[r][c] = '#';                           // visited
    boolean found = dfs(board, word, r + 1, c, i + 1) || dfs(board, word, r - 1, c, i + 1)
                 || dfs(board, word, r, c + 1, i + 1) || dfs(board, word, r, c - 1, i + 1);
    board[r][c] = saved;                         // undo
    return found;
}`,
    time: "O(m * n * 3^L)", space: "O(L)",
    followUp: "Pruning: word-la irukkra char count board-la illana direct false. Word-oda rare end-la irundhu search start pannalaam.",
  },
  {
    no: 28, title: "Restore IP Addresses", source: "LeetCode 93", difficulty: "Medium", pattern: "segment partition with validity", scenario: "Fixed number of parts + range pruning", mustDo: true, companies: "Amazon, Microsoft, Cisco",
    question: "<p>Digits mattum irukkra string <code>s</code>. Dots 3 pottu valid IPv4 address ellaam return. Ovvoru part 0-255, leading zero koodadhu ('0' ok, '01' illa).</p>",
    example: "Input: s = \"25525511135\"\nOutput: [\"255.255.11.135\",\"255.255.111.35\"]",
    approach: "<ol><li>Ovvoru level-um oru segment: length 1, 2, 3 try.</li><li>Valid check: leading zero (length &gt; 1 and starts '0') na break; value &gt; 255 na break.</li><li><b>Pruning:</b> meedhi chars <code>left</code>, meedhi parts <code>need</code>. <code>left &lt; need</code> illa <code>left &gt; 3*need</code> na impossible, return.</li><li>4 parts aagi string mudinjirundha mattum save.</li><li>Max 3^4 = 81 branches, so practically O(1).</li></ol>",
    code: `List<String> restoreIpAddresses(String s) {
    List<String> res = new ArrayList<>();
    dfs(s, 0, new ArrayList<>(), res);
    return res;
}
void dfs(String s, int start, List<String> parts, List<String> res) {
    if (parts.size() == 4) {
        if (start == s.length()) res.add(String.join(".", parts));
        return;
    }
    int left = s.length() - start, need = 4 - parts.size();
    if (left < need || left > need * 3) return;          // prune
    for (int len = 1; len <= 3 && start + len <= s.length(); len++) {
        String seg = s.substring(start, start + len);
        if (seg.length() > 1 && seg.charAt(0) == '0') break;   // leading zero
        if (Integer.parseInt(seg) > 255) break;
        parts.add(seg);
        dfs(s, start + len, parts, res);
        parts.remove(parts.size() - 1);
    }
}`,
    time: "O(3^4) = O(1)", space: "O(1)",
  },
  {
    no: 29, title: "Rat in a Maze", source: "GFG: Rat in a Maze Problem - I", difficulty: "Medium", pattern: "grid path enumeration", scenario: "Ella paths-um list pannradhu (direction string)", companies: "Amazon, Microsoft, Flipkart, Zoho",
    question: "<p><code>n x n</code> matrix, 1 = open, 0 = blocked. (0,0) la irundhu (n-1,n-1) ku pogra ella paths-um 'D','L','R','U' string-a lexicographic order-la return. Same cell thirumba visit koodadhu.</p>",
    example: "Input: mat = [[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]\nOutput: [\"DDRDRR\",\"DRDDRR\"]",
    approach: "<ol><li>Directions-a D, L, R, U order-la try pannaa result automatic-a sorted-a varum.</li><li>Visited array: cell-ku varumbodhu true, ella direction-um mudinja apram false (undo), yen na vera path adhe cell-a use pannalaam.</li><li>Start illa end blocked na empty list.</li><li>Dry run: (0,0) D (1,0) D (2,0) R (2,1) D (3,1) R R -&gt; 'DDRDRR'. Back track panni (1,0) R (1,1) D D R R -&gt; 'DRDDRR'.</li></ol>",
    code: `int[] dr = {1, 0, 0, -1};
int[] dc = {0, -1, 1, 0};
char[] dir = {'D', 'L', 'R', 'U'};
List<String> findPath(int[][] mat) {
    int n = mat.length;
    List<String> res = new ArrayList<>();
    if (n == 0 || mat[0][0] == 0 || mat[n - 1][n - 1] == 0) return res;
    solve(mat, 0, 0, new boolean[n][n], new StringBuilder(), res);
    return res;
}
void solve(int[][] mat, int r, int c, boolean[][] vis, StringBuilder path, List<String> res) {
    int n = mat.length;
    if (r == n - 1 && c == n - 1) { res.add(path.toString()); return; }
    vis[r][c] = true;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && !vis[nr][nc] && mat[nr][nc] == 1) {
            path.append(dir[d]);
            solve(mat, nr, nc, vis, path, res);
            path.deleteCharAt(path.length() - 1);
        }
    }
    vis[r][c] = false;                       // undo
}`,
    time: "O(4^(n*n)) worst", space: "O(n*n)",
  },
  {
    no: 30, title: "M-Coloring Problem", source: "GFG: M-Coloring Problem", difficulty: "Medium", pattern: "assign values with constraint check", scenario: "Decision problem: oru valid answer kidaichaa podhum (return true early)", companies: "Amazon, Microsoft, Samsung",
    question: "<p>Undirected graph (adjacency list) and <code>m</code> colors. Adjacent vertices same color aagaama ella vertex-kum color podalaamaa? true / false.</p>",
    example: "Input: 4 vertices, edges = [0-1,1-2,2-3,3-0,0-2], m = 3\nOutput: true",
    approach: "<ol><li>Vertex 0 la irundhu order-la: ovvoru color 1..m try. Neighbours yaarum adhe color illana assign, next vertex-ku recurse.</li><li>Recursion true return pannaa udane true propagate (ella solutions venaam, oru solution podhum).</li><li>Fail aana <code>color[v] = 0</code> undo, next color.</li><li>Ella vertex-um assign aana (<code>v == n</code>) true.</li><li>Worst O(m^n): exam-la exponential nu sollunga, pruning practical-a fast aakkum.</li></ol>",
    code: `boolean graphColoring(List<List<Integer>> adj, int m) {
    int[] color = new int[adj.size()];
    return paint(0, adj, m, color);
}
boolean paint(int v, List<List<Integer>> adj, int m, int[] color) {
    if (v == adj.size()) return true;                // ellaarukkum color aachu
    for (int c = 1; c <= m; c++) {
        if (!safe(v, c, adj, color)) continue;
        color[v] = c;
        if (paint(v + 1, adj, m, color)) return true;  // early exit
        color[v] = 0;                                  // undo
    }
    return false;
}
boolean safe(int v, int c, List<List<Integer>> adj, int[] color) {
    for (int u : adj.get(v)) if (color[u] == c) return false;
    return true;
}`,
    time: "O(m^V * deg)", space: "O(V)",
  },
  {
    no: 31, title: "Partition to K Equal Sum Subsets", source: "LeetCode 698", difficulty: "Medium", pattern: "bucket filling + heavy pruning", scenario: "Pruning illama TLE aagura problem", companies: "Google, LinkedIn, Amazon",
    question: "<p>Array <code>nums</code> and <code>k</code>. Array-a k non-empty subsets-a split panni ovvoru subset sum-um equal-a irukka mudiyumaa?</p>",
    example: "Input: nums = [4,3,2,3,5,2,1], k = 4\nOutput: true\nWhy: (5), (1,4), (2,3), (2,3)",
    approach: "<ol><li>total % k != 0 na false. target = total / k. Periya element &gt; target na false.</li><li>k buckets. Ovvoru number-ayum ovvoru bucket-la try: bucket + num &lt;= target na podu, recurse, undo.</li><li><b>Pruning 1:</b> descending order-la process: periya numbers first fail aagi seekiram cut aagum.</li><li><b>Pruning 2:</b> <code>bucket[b] == bucket[b-1]</code> na skip: same sum bucket-la podradhu symmetric, same result dhaan.</li><li>Ella number-um podiyaachu na ella bucket-um exactly target (total = k*target, ovvonnum &lt;= target).</li></ol>",
    code: `boolean canPartitionKSubsets(int[] nums, int k) {
    int total = 0;
    for (int x : nums) total += x;
    if (total % k != 0) return false;
    int target = total / k;
    Arrays.sort(nums);
    if (nums[nums.length - 1] > target) return false;
    for (int i = 0, j = nums.length - 1; i < j; i++, j--) {   // descending
        int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
    }
    return place(nums, 0, new int[k], target);
}
boolean place(int[] nums, int i, int[] bucket, int target) {
    if (i == nums.length) return true;
    for (int b = 0; b < bucket.length; b++) {
        if (bucket[b] + nums[i] > target) continue;
        if (b > 0 && bucket[b] == bucket[b - 1]) continue;    // symmetric, skip
        bucket[b] += nums[i];
        if (place(nums, i + 1, bucket, target)) return true;
        bucket[b] -= nums[i];                                  // undo
    }
    return false;
}`,
    time: "O(k^n) worst, pruning-la romba kammi", space: "O(n + k)",
    followUp: "Matchsticks to Square (LeetCode 473) = k = 4 case. Bitmask DP O(n * 2^n) version-um sollunga.",
  },
  {
    no: 32, title: "N-Queens", source: "LeetCode 51", difficulty: "Hard", pattern: "row-by-row placement + O(1) safety check", scenario: "Constraint satisfaction: board backtracking", mustDo: true, companies: "Amazon, Google, Microsoft, Zoho",
    question: "<p><code>n x n</code> chessboard-la <code>n</code> queens vaikkanum, endha rendu queen-um attack pannakoodadhu (same row / column / diagonal). Ella distinct boards-um return ('Q' and '.').</p>",
    example: "Input: n = 4\nOutput: [[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]",
    approach: "<ol><li>Ovvoru row-la exactly oru queen. So row by row: row r-la ovvoru column c try.</li><li>Safe check O(1): <code>col[c]</code>, main diagonal <code>r + c</code> (anti-diag constant), other diagonal <code>r - c + n - 1</code> (offset panni non-negative). Board scan panna O(n) aagum.</li><li><b>Choose:</b> 'Q' vai + 3 flags true. <b>Explore:</b> row r+1. <b>Un-choose:</b> '.' + flags false.</li><li>r == n na board snapshot (String list) save.</li><li>Dry run n=4: (0,0) -&gt; (1,2) -&gt; row2 ellaam attacked, backtrack -&gt; (1,3) -&gt; (2,1) -&gt; row3 fail -&gt; ... (0,1),(1,3),(2,0),(3,2) solution.</li></ol>",
    code: `List<List<String>> solveNQueens(int n) {
    List<List<String>> res = new ArrayList<>();
    char[][] board = new char[n][n];
    for (char[] row : board) Arrays.fill(row, '.');
    place(0, n, board, new boolean[n], new boolean[2 * n - 1], new boolean[2 * n - 1], res);
    return res;
}
void place(int r, int n, char[][] board, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> res) {
    if (r == n) {
        List<String> snap = new ArrayList<>();
        for (char[] row : board) snap.add(new String(row));
        res.add(snap);
        return;
    }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r + c] || d2[r - c + n - 1]) continue;   // attacked
        board[r][c] = 'Q';
        col[c] = d1[r + c] = d2[r - c + n - 1] = true;
        place(r + 1, n, board, col, d1, d2, res);
        board[r][c] = '.';
        col[c] = d1[r + c] = d2[r - c + n - 1] = false;         // undo
    }
}`,
    time: "O(n!)", space: "O(n^2) board",
  },
  {
    no: 33, title: "N-Queens II", source: "LeetCode 52", difficulty: "Hard", pattern: "bitmask backtracking", scenario: "Count mattum: bits vachu fast state", companies: "Amazon, Google",
    question: "<p>N-Queens maadhiri dhaan, aana boards venaam, count mattum return pannanum.</p>",
    example: "Input: n = 4\nOutput: 2",
    approach: "<ol><li>Board venaam, 3 int masks podhum: <code>cols</code>, <code>d1</code>, <code>d2</code>.</li><li>Current row-la free positions = <code>~(cols | d1 | d2) &amp; ((1 &lt;&lt; n) - 1)</code>.</li><li>Lowest free bit: <code>bit = free &amp; -free</code>. Adha remove panni recurse: next row-ku d1 left shift, d2 right shift (diagonal oru column nagarum).</li><li>Masks pass by value, adhanala explicit undo venaam: backtracking automatic.</li></ol>",
    code: `int totalNQueens(int n) {
    return count(n, 0, 0, 0, 0);
}
int count(int n, int row, int cols, int d1, int d2) {
    if (row == n) return 1;
    int total = 0;
    int free = ~(cols | d1 | d2) & ((1 << n) - 1);
    while (free != 0) {
        int bit = free & -free;          // lowest free column
        free -= bit;
        total += count(n, row + 1, cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);
    }
    return total;
}`,
    time: "O(n!)", space: "O(n)",
  },
  {
    no: 34, title: "Sudoku Solver", source: "LeetCode 37", difficulty: "Hard", pattern: "fill empty cell + validate", scenario: "Oru valid solution kidaichaa stop (boolean return)", mustDo: true, companies: "Amazon, Microsoft, Uber, Zoho",
    question: "<p>9x9 board, empty cells '.'. Row, column, 3x3 box ovvonnulayum 1-9 oru thadava mattum varra maadhiri fill pannanum. Exactly oru solution irukkum, board-a in-place maathanum.</p>",
    example: "Input: partially filled board\nOutput: same board fully filled (valid sudoku)",
    approach: "<ol><li>First empty cell kandupidi. 1-9 ovvonnum try: valid na vai, recurse.</li><li>Recurse true na appadiye true return (solution kidaichiduchu, undo pannakoodadhu). False na '.' thirumba vai (undo), next digit.</li><li>9 digits-um fail na false: previous cell thappu, backtrack.</li><li>Empty cell illa na true (solved).</li><li>Valid check: oru loop-la row <code>b[r][i]</code>, column <code>b[i][c]</code>, box <code>b[3*(r/3)+i/3][3*(c/3)+i%3]</code>.</li><li>Speed-up: rows/cols/boxes boolean arrays (O(1) check), illa least-options cell first (MRV).</li></ol>",
    code: `void solveSudoku(char[][] board) {
    solve(board);
}
boolean solve(char[][] board) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++) {
            if (board[r][c] != '.') continue;
            for (char d = '1'; d <= '9'; d++) {
                if (!valid(board, r, c, d)) continue;
                board[r][c] = d;
                if (solve(board)) return true;   // solved, stop
                board[r][c] = '.';               // undo
            }
            return false;                        // idhula edhuvum fit aagala
        }
    return true;                                 // empty cell illa
}
boolean valid(char[][] b, int r, int c, char d) {
    for (int i = 0; i < 9; i++) {
        if (b[r][i] == d || b[i][c] == d) return false;
        if (b[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == d) return false;
    }
    return true;
}`,
    time: "O(9^E), E = empty cells", space: "O(E) stack",
    followUp: "Valid Sudoku (LeetCode 36): fill pannaama check mattum, HashSet / boolean arrays.",
  },
  {
    no: 35, title: "Word Search II", source: "LeetCode 212", difficulty: "Hard", pattern: "backtracking + Trie", scenario: "Pala words-a ore DFS-la search", mustDo: true, companies: "Amazon, Microsoft, Google, Airbnb",
    question: "<p>Char grid <code>board</code> and <code>words</code> list. Grid-la adjacent cells vachu form panna mudiyra ella words-um return.</p>",
    example: "Input: board = [[o,a,a,n],[e,t,a,e],[i,h,k,r],[i,f,l,v]], words = [oath,pea,eat,rain]\nOutput: [oath, eat]",
    approach: "<ol><li><b>Brute force:</b> ovvoru word-kum Word Search run. W words * m*n * 4^L: TLE.</li><li><b>Optimal:</b> ella words-ayum Trie-la podu. Grid-la ovvoru cell-la irundhu DFS, Trie-la kooda nagaru. Current prefix Trie-la illana udane stop: idhu dhaan periya pruning.</li><li>Trie node-la <code>word</code> irundha result-la add panni <code>word = null</code>: duplicate add aagaadhu.</li><li>Visited-ku cell-a '#' aakku, return-la thirumba vai.</li><li>Dry run 'oath': (0,0)o -&gt; (0,1)a -&gt; (1,1)t -&gt; (2,1)h: node.word = 'oath' found.</li></ol>",
    code: `static class TrieNode {
    TrieNode[] next = new TrieNode[26];
    String word;
}
List<String> findWords(char[][] board, String[] words) {
    TrieNode root = new TrieNode();
    for (String w : words) {
        TrieNode cur = root;
        for (char ch : w.toCharArray()) {
            int i = ch - 'a';
            if (cur.next[i] == null) cur.next[i] = new TrieNode();
            cur = cur.next[i];
        }
        cur.word = w;
    }
    List<String> res = new ArrayList<>();
    for (int r = 0; r < board.length; r++)
        for (int c = 0; c < board[0].length; c++)
            dfs(board, r, c, root, res);
    return res;
}
void dfs(char[][] board, int r, int c, TrieNode node, List<String> res) {
    if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return;
    char ch = board[r][c];
    if (ch == '#' || node.next[ch - 'a'] == null) return;   // prefix illa, prune
    node = node.next[ch - 'a'];
    if (node.word != null) { res.add(node.word); node.word = null; }
    board[r][c] = '#';
    dfs(board, r + 1, c, node, res);
    dfs(board, r - 1, c, node, res);
    dfs(board, r, c + 1, node, res);
    dfs(board, r, c - 1, node, res);
    board[r][c] = ch;                                        // undo
}`,
    time: "O(m * n * 4 * 3^(L-1))", space: "O(total chars in words)",
    followUp: "Optimization: word kandupidicha leaf Trie node-a remove pannunga (prune Trie), repeated search kammi aagum.",
  },
  {
    no: 36, title: "Permutation Sequence", source: "LeetCode 60", difficulty: "Hard", pattern: "skip whole subtrees by counting", scenario: "Ella permutations generate pannaama k-th mattum", companies: "Amazon, Microsoft, Twitter",
    question: "<p>1..n numbers-oda permutations sorted order-la. <code>k</code>-th permutation string return pannanum. n 9 varaikkum.</p>",
    example: "Input: n = 3, k = 3\nOutput: \"213\"\nWhy: 123, 132, 213",
    approach: "<ol><li><b>Brute force:</b> backtracking-la permutations order-la generate panni k-th-la stop. O(n! ) worst.</li><li><b>Optimal:</b> first digit fix pannaa meedhi (n-1)! permutations. So first digit index = <code>k / (n-1)!</code> (k 0-based). Recursion tree-la full subtrees-a count vachu skip pannrom.</li><li>Andha digit-a list-la irundhu remove, <code>k %= (n-1)!</code>, next position.</li><li>Dry run n=3, k=3 -&gt; k=2: fact(2)=2, idx 1 -&gt; '2', k=0, list [1,3]; fact(1)=1, idx 0 -&gt; '1'; last '3'. '213'.</li></ol>",
    code: `String getPermutation(int n, int k) {
    List<Integer> nums = new ArrayList<>();
    int[] fact = new int[n + 1];
    fact[0] = 1;
    for (int i = 1; i <= n; i++) { fact[i] = fact[i - 1] * i; nums.add(i); }
    k--;                                         // 0-based
    StringBuilder sb = new StringBuilder();
    for (int i = n; i >= 1; i--) {
        int idx = k / fact[i - 1];               // evlo subtree skip
        sb.append(nums.remove(idx));
        k %= fact[i - 1];
    }
    return sb.toString();
}`,
    time: "O(n^2)", space: "O(n)",
  },
  {
    no: 37, title: "Expression Add Operators", source: "LeetCode 282", difficulty: "Hard", pattern: "backtracking with running value + last operand", scenario: "Operator precedence handle pannradhu", companies: "Facebook, Google, Amazon",
    question: "<p>Digits string <code>num</code> and <code>target</code>. Digits naduvula '+', '-', '*' pottu (illa podaama number-a join panni) target value varra ella expressions-um return. Leading zero numbers ('05') koodadhu.</p>",
    example: "Input: num = \"123\", target = 6\nOutput: [\"1*2*3\", \"1+2+3\"]",
    approach: "<ol><li>Ovvoru position-la next number = <code>num[i..j]</code>. Ovvonnukkum 3 operator branches.</li><li>'*' precedence problem: <code>value</code> (ippo varaikkum total) and <code>last</code> (last operand) rendu track pannrom. '*' na <code>value - last + last * cur</code>, new last = <code>last * cur</code>.</li><li>Example '1+2*3': value 3, last 2; '*3' -&gt; 3 - 2 + 6 = 7. Correct.</li><li>'0' la start aagura multi-digit number break. Overflow avoid panna long.</li><li>StringBuilder <code>setLength(len)</code> vachu undo.</li></ol>",
    code: `List<String> addOperators(String num, int target) {
    List<String> res = new ArrayList<>();
    dfs(num, target, 0, 0, 0, new StringBuilder(), res);
    return res;
}
void dfs(String num, int target, int i, long value, long last, StringBuilder path, List<String> res) {
    if (i == num.length()) {
        if (value == target) res.add(path.toString());
        return;
    }
    int len = path.length();
    for (int j = i; j < num.length(); j++) {
        if (j > i && num.charAt(i) == '0') break;          // leading zero
        long cur = Long.parseLong(num.substring(i, j + 1));
        if (i == 0) {
            path.append(cur);
            dfs(num, target, j + 1, cur, cur, path, res);
            path.setLength(len);
        } else {
            path.append('+').append(cur);
            dfs(num, target, j + 1, value + cur, cur, path, res);
            path.setLength(len);
            path.append('-').append(cur);
            dfs(num, target, j + 1, value - cur, -cur, path, res);
            path.setLength(len);
            path.append('*').append(cur);
            dfs(num, target, j + 1, value - last + last * cur, last * cur, path, res);
            path.setLength(len);
        }
    }
}`,
    time: "O(n * 4^n)", space: "O(n)",
  },
  {
    no: 38, title: "Word Break II", source: "LeetCode 140", difficulty: "Hard", pattern: "backtracking + memo on suffix", scenario: "Ella sentences return + repeated suffix-a memo", companies: "Amazon, Google, Facebook, Uber",
    question: "<p>String <code>s</code> and dictionary <code>wordDict</code>. Spaces pottu ovvoru word-um dictionary-la irukkra maadhiri ella sentences-um return pannanum.</p>",
    example: "Input: s = \"catsanddog\", wordDict = [cat,cats,and,sand,dog]\nOutput: [\"cats and dog\", \"cat sand dog\"]",
    approach: "<ol><li><code>go(start)</code> = s[start..]-a split panna mudiyra ella sentences.</li><li>Ovvoru <code>end</code>-kum prefix <code>s[start..end)</code> dictionary-la irundha, <code>go(end)</code>-oda ovvoru sentence-kum munnaadi word sethu add.</li><li>Same suffix pala path-la varum ('aaaa...' type input), adhanala <code>memo[start]</code>.</li><li>Base: <code>start == n</code> -&gt; [\"\"] (empty sentence, so join-la space varaadhu).</li><li>Dry run: go(0): 'cat' -&gt; go(3)='sand dog'; 'cats' -&gt; go(4)='and dog'.</li></ol>",
    code: `List<String> wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    return go(s, 0, dict, new HashMap<>());
}
List<String> go(String s, int start, Set<String> dict, Map<Integer, List<String>> memo) {
    if (memo.containsKey(start)) return memo.get(start);
    List<String> res = new ArrayList<>();
    if (start == s.length()) { res.add(""); return res; }
    for (int end = start + 1; end <= s.length(); end++) {
        String word = s.substring(start, end);
        if (!dict.contains(word)) continue;
        for (String rest : go(s, end, dict, memo))
            res.add(rest.isEmpty() ? word : word + " " + rest);
    }
    memo.put(start, res);
    return res;
}`,
    time: "O(n * 2^n) worst (output size)", space: "O(n * 2^n)",
    followUp: "Possible-aa nu mattum (Word Break, LeetCode 139) kettaa boolean DP O(n^2).",
  },
  {
    no: 39, title: "Remove Invalid Parentheses", source: "LeetCode 301", difficulty: "Hard", pattern: "count removals first, then backtrack", scenario: "Minimum removals + ella unique answers", companies: "Facebook, Amazon, Google",
    question: "<p>String <code>s</code>-la '(' ')' and letters. <b>Minimum</b> parentheses remove panni valid aagura ella unique strings-um return.</p>",
    example: "Input: s = \"()())()\"\nOutput: [\"(())()\", \"()()()\"]",
    approach: "<ol><li>Mudhalla evlo remove pannanum nu count: scan, '(' na open++, ')' na open &gt; 0 na open-- illana closeRem++. Last-la openRem = open.</li><li>Backtrack: ovvoru paren-kum rendu choice: remove (rem count kuraiyum) illa keep (balance maarum). Letter eppovum keep.</li><li>Prune: balance &lt; 0 (')' adhigam) illa rem &lt; 0 na return.</li><li>End-la rem rendum 0, balance 0 na valid; Set-la podu (same string vera path-la varalaam).</li><li>Dry run '()())()': openRem 0, closeRem 1. Oru ')' remove panra branches -&gt; '(())()' and '()()()'.</li><li>Alternative: BFS level by level, first valid level dhaan minimum.</li></ol>",
    code: `List<String> removeInvalidParentheses(String s) {
    int openRem = 0, closeRem = 0;
    for (char ch : s.toCharArray()) {
        if (ch == '(') openRem++;
        else if (ch == ')') { if (openRem > 0) openRem--; else closeRem++; }
    }
    Set<String> res = new HashSet<>();
    dfs(s, 0, openRem, closeRem, 0, new StringBuilder(), res);
    return new ArrayList<>(res);
}
void dfs(String s, int i, int openRem, int closeRem, int balance, StringBuilder path, Set<String> res) {
    if (balance < 0 || openRem < 0 || closeRem < 0) return;    // prune
    if (i == s.length()) {
        if (openRem == 0 && closeRem == 0 && balance == 0) res.add(path.toString());
        return;
    }
    char ch = s.charAt(i);
    int len = path.length();
    if (ch == '(') {
        dfs(s, i + 1, openRem - 1, closeRem, balance, path, res);        // remove
        path.append(ch);
        dfs(s, i + 1, openRem, closeRem, balance + 1, path, res);        // keep
    } else if (ch == ')') {
        dfs(s, i + 1, openRem, closeRem - 1, balance, path, res);
        path.append(ch);
        dfs(s, i + 1, openRem, closeRem, balance - 1, path, res);
    } else {
        path.append(ch);
        dfs(s, i + 1, openRem, closeRem, balance, path, res);
    }
    path.setLength(len);                                          // undo
}`,
    time: "O(2^n * n)", space: "O(n)",
  },
]);
