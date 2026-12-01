/* Binary Search Tree: 36 problem cards, Easy -> Medium -> Hard. Every scenario of BST covered. */
DSAKit.problems([
  {
    no: 1, title: "Search in a Binary Search Tree", source: "LeetCode 700", difficulty: "Easy", pattern: "BST search (left / right decide)", scenario: "Basic BST property use pannradhu", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Oru BST-oda <code>root</code> and oru <code>val</code> kudupaanga. <code>val</code> irukkura node-a kandupidichu adhoda subtree-a return pannanum. Illana <code>null</code>.</p>",
    example: "Input: root = [4,2,7,1,3], val = 2\nOutput: [2,1,3]\nWhy: 2 irukkura node-oda subtree 2 -> (1, 3)",
    approach: "<ol><li><b>Brute force:</b> normal binary tree maadhiri DFS panni ella node-um paakalaam: O(n). BST property-a waste pannrom.</li><li><b>Optimal:</b> dictionary-la word thedra maadhiri. <code>val &lt; root.val</code> na answer left side-la dhaan irukkum, <code>val &gt; root.val</code> na right side-la. Ovvoru step-um oru paadhi tree-a skip pannrom.</li><li><b>Dry run:</b> root=4, val=2: 2 &lt; 4 so left -> node 2. 2 == 2, return node 2.</li><li>Iterative-a ezhudhina stack space kooda venaam.</li></ol>",
    code: `TreeNode searchBST(TreeNode root, int val) {
    TreeNode cur = root;
    while (cur != null && cur.val != val) {
        // chinnadha irundha left, periyadha irundha right
        cur = val < cur.val ? cur.left : cur.right;
    }
    return cur;
}`,
    time: "O(h): balanced-na O(log n), skewed-na O(n)", space: "O(1)",
    followUp: "Recursive-a ezhudhina space O(h) aagum. Interviewer 'skewed tree-la enna aagum?' nu kepaanga: O(n) nu sollunga, adhanala dhaan balanced BST (AVL / Red-Black) venum.",
  },
  {
    no: 2, title: "Minimum and Maximum in a BST", source: "Classic", difficulty: "Easy", pattern: "leftmost / rightmost node", scenario: "Smallest / largest value kandupidikka",
    question: "<p>BST root kudupaanga. Adhula irukkura minimum value and maximum value rendaiyum return pannanum. Tree empty-a irukkadhu nu assume pannalaam.</p>",
    example: "Input: root = [8,5,12,2,6,10,15]\nOutput: [2, 15]\nWhy: leftmost node 2, rightmost node 15",
    approach: "<ol><li>Brute force: ella node-um traverse panni min/max track pannradhu O(n).</li><li>BST-la smallest value eppovume <b>leftmost</b> node, largest eppovume <b>rightmost</b> node. Yen na left-la poga poga value kammi aagitte pogum.</li><li>Dry run: 8 -> 5 -> 2 (left illa) so min = 2. 8 -> 12 -> 15 (right illa) so max = 15.</li></ol>",
    code: `int[] minMax(TreeNode root) {
    TreeNode cur = root;
    while (cur.left != null) cur = cur.left;   // leftmost = min
    int min = cur.val;
    cur = root;
    while (cur.right != null) cur = cur.right; // rightmost = max
    return new int[]{min, cur.val};
}`,
    time: "O(h)", space: "O(1)",
    followUp: "Delete operation-la 'inorder successor = right subtree-oda leftmost' idhe logic dhaan use aagum.",
  },
  {
    no: 3, title: "Convert Sorted Array to Binary Search Tree", source: "LeetCode 108", difficulty: "Easy", pattern: "middle element = root (divide and conquer)", scenario: "Sorted data-la irundhu balanced BST build pannradhu", mustDo: true, companies: "Amazon, Google, Microsoft",
    question: "<p>Ascending order-la sorted <code>nums</code> array kudupaanga. Adha <b>height-balanced</b> BST-a convert panni root return pannanum (ovvoru node-layum left/right height difference max 1).</p>",
    example: "Input: nums = [-10,-3,0,5,9]\nOutput: [0,-3,9,-10,null,5] (idhu oru valid answer)\nWhy: middle 0 root, left paadhi [-10,-3], right paadhi [5,9]",
    approach: "<ol><li>Brute force: ovvoru element-a one by one insert pannina sorted input-la tree oru linked list maadhiri skewed aagidum (height n).</li><li>Optimal: middle element-a root-a vechaa left-la n/2, right-la n/2 elements varum, so balanced. Same logic-a left half and right half-ku recursion.</li><li>Dry run: [-10,-3,0,5,9], lo=0 hi=4 mid=2 -> root 0. Left [0..1] mid=0 -> -10, adhoda right -3. Right [3..4] mid=3 -> 5, adhoda right 9.</li><li><code>mid = lo + (hi - lo) / 2</code> use pannunga, overflow safe.</li></ol>",
    code: `TreeNode sortedArrayToBST(int[] nums) {
    return build(nums, 0, nums.length - 1);
}
TreeNode build(int[] nums, int lo, int hi) {
    if (lo > hi) return null;              // empty range
    int mid = lo + (hi - lo) / 2;
    TreeNode root = new TreeNode(nums[mid]); // middle = root
    root.left = build(nums, lo, mid - 1);
    root.right = build(nums, mid + 1, hi);
    return root;
}`,
    time: "O(n)", space: "O(log n) recursion stack",
  },
  {
    no: 4, title: "Range Sum of BST", source: "LeetCode 938", difficulty: "Easy", pattern: "pruning with BST property", scenario: "Range [low, high] query", companies: "Facebook, Amazon",
    question: "<p>BST root, <code>low</code>, <code>high</code> kudupaanga. Value <code>[low, high]</code> range-kulla irukkura ella node-oda sum return pannanum.</p>",
    example: "Input: root = [10,5,15,3,7,null,18], low = 7, high = 15\nOutput: 32\nWhy: 7 + 10 + 15 = 32",
    approach: "<ol><li>Brute force: ella node-um visit panni range check pannradhu O(n).</li><li>Pruning: <code>root.val &lt; low</code> na left subtree full-a chinnadhu, adha skip panni right mattum po. <code>root.val &gt; high</code> na right skip, left mattum. Range-kulla irundha val add panni rendu pakkamum po.</li><li>Dry run: 10 in range (sum 10) -> left 5 &lt; 7 so right mattum -> 7 (sum 17). Right 15 in range (sum 32) -> 18 &gt; 15 so left (null). Answer 32.</li></ol>",
    code: `int rangeSumBST(TreeNode root, int low, int high) {
    if (root == null) return 0;
    if (root.val < low) return rangeSumBST(root.right, low, high);  // left full-a chinnadhu
    if (root.val > high) return rangeSumBST(root.left, low, high);  // right full-a periyadhu
    return root.val + rangeSumBST(root.left, low, high) + rangeSumBST(root.right, low, high);
}`,
    time: "O(h + k), k = range-la irukkura nodes", space: "O(h)",
  },
  {
    no: 5, title: "Two Sum IV - Input is a BST", source: "LeetCode 653", difficulty: "Easy", pattern: "inorder + two pointers / HashSet", scenario: "BST-la pair thedradhu", mustDo: true, companies: "Amazon, Microsoft, Facebook",
    question: "<p>BST root and <code>k</code> kudupaanga. Rendu <b>different</b> nodes-oda sum <code>k</code>-a irundha true, illana false.</p>",
    example: "Input: root = [5,3,6,2,4,null,7], k = 9\nOutput: true\nWhy: 2 + 7 = 9 (or 3 + 6, 5 + 4)",
    approach: "<ol><li>Brute force: ovvoru node-kum <code>k - val</code>-a BST-la search pannradhu: O(n h).</li><li>Approach 1 (HashSet): DFS pannum podhu <code>k - val</code> set-la irukka nu paaru, illana val-a add pannu. O(n) time, O(n) space.</li><li>Approach 2: inorder sorted list edu, apram two pointers (left=0, right=n-1). Sum chinnadha left++, periyadha right--.</li><li>Best follow-up: rendu BST iterators (oru forward, oru reverse) vechu two pointers pannina space O(h) mattum.</li><li>Dry run (set): 5 -> need 4, set {} so add 5. 3 -> need 6 illa, add. 2 -> need 7 illa, add. 4 -> need 5 irukku! true.</li></ol>",
    code: `boolean findTarget(TreeNode root, int k) {
    return dfs(root, k, new HashSet<>());
}
boolean dfs(TreeNode node, int k, Set<Integer> seen) {
    if (node == null) return false;
    if (seen.contains(k - node.val)) return true; // partner munnadiye paathom
    seen.add(node.val);
    return dfs(node.left, k, seen) || dfs(node.right, k, seen);
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(h) space-la pannu nu kepaanga: next() ku normal BSTIterator, prev() ku reverse BSTIterator (right first push), two pointers maadhiri move pannunga.",
  },
  {
    no: 6, title: "Minimum Absolute Difference in BST", source: "LeetCode 530 / 783", difficulty: "Easy", pattern: "inorder with prev pointer", scenario: "Inorder sorted-nu use panni adjacent compare", companies: "Google, Amazon",
    question: "<p>BST-la ethavadhu rendu different nodes-oda value difference-la minimum enna nu return pannanum. Minimum 2 nodes irukkum.</p>",
    example: "Input: root = [4,2,6,1,3]\nOutput: 1\nWhy: inorder 1,2,3,4,6 -> adjacent diff 1,1,1,2 -> min 1",
    approach: "<ol><li>Brute force: ella pairs-um compare O(n^2).</li><li>Key idea: inorder of BST sorted. Sorted list-la minimum difference eppovume <b>adjacent</b> elements-kulla dhaan varum. Adhanala inorder pogum podhu <code>prev</code> node value-a nyabagam vechu <code>cur - prev</code> compare pannrom.</li><li>Dry run: 1 (prev null), 2 (diff 1, best 1), 3 (diff 1), 4 (diff 1), 6 (diff 2). best = 1.</li></ol>",
    code: `Integer prev = null;
int best = Integer.MAX_VALUE;
int getMinimumDifference(TreeNode root) {
    inorder(root);
    return best;
}
void inorder(TreeNode node) {
    if (node == null) return;
    inorder(node.left);
    if (prev != null) best = Math.min(best, node.val - prev); // adjacent diff
    prev = node.val;
    inorder(node.right);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 7, title: "Floor in a BST", source: "Classic (GFG: Floor in BST)", difficulty: "Easy", pattern: "floor (largest <= x)", scenario: "Floor / ceil query", mustDo: true, companies: "Amazon, Flipkart",
    question: "<p>BST root and <code>x</code> kudupaanga. <code>x</code>-a vida <b>chinna or equal</b>-a irukkura values-la periyadhu (floor) return pannanum. Illana <code>-1</code>.</p>",
    example: "Input: root = [8,4,12,2,6,10,14], x = 11\nOutput: 10\nWhy: 11-ku keezha irukkura biggest value 10",
    approach: "<ol><li>Brute force: inorder list edutthu last value &lt;= x thedradhu O(n).</li><li>Optimal: root-la irundhu keezha po. <code>node.val == x</code> na adhu dhaan answer. <code>node.val &lt; x</code> na idhu oru candidate (ans = node.val), innum periya candidate right-la irukkalaam, so right po. <code>node.val &gt; x</code> na left po.</li><li>Dry run x=11: 8 &lt; 11 -> ans=8, right 12. 12 &gt; 11 -> left 10. 10 &lt; 11 -> ans=10, right null. Answer 10.</li></ol>",
    code: `int floor(TreeNode root, int x) {
    int ans = -1;
    TreeNode cur = root;
    while (cur != null) {
        if (cur.val == x) return x;
        if (cur.val < x) { ans = cur.val; cur = cur.right; } // candidate, innum periyadhu thedu
        else cur = cur.left;
    }
    return ans;
}`,
    time: "O(h)", space: "O(1)",
    followUp: "Java-la TreeMap / TreeSet-la idhu ready-made: floorKey(x), ceilingKey(x). Adhu Red-Black tree, so O(log n) guaranteed.",
  },
  {
    no: 8, title: "Ceil in a BST", source: "Classic (GFG: Ceil in BST)", difficulty: "Easy", pattern: "ceil (smallest >= x)", scenario: "Floor / ceil query", companies: "Amazon",
    question: "<p>BST root and <code>x</code> kudupaanga. <code>x</code>-a vida <b>periya or equal</b>-a irukkura values-la chinnadhu (ceil) return pannanum. Illana <code>-1</code>.</p>",
    example: "Input: root = [8,4,12,2,6,10,14], x = 5\nOutput: 6\nWhy: 5-ku mela irukkura smallest value 6",
    approach: "<ol><li>Floor-oda mirror. <code>node.val &gt; x</code> na idhu candidate (ans = node.val), innum chinna candidate left-la irukkalaam, so left po. <code>node.val &lt; x</code> na right po.</li><li>Dry run x=5: 8 &gt; 5 -> ans=8, left 4. 4 &lt; 5 -> right 6. 6 &gt; 5 -> ans=6, left null. Answer 6.</li></ol>",
    code: `int ceil(TreeNode root, int x) {
    int ans = -1;
    TreeNode cur = root;
    while (cur != null) {
        if (cur.val == x) return x;
        if (cur.val > x) { ans = cur.val; cur = cur.left; } // candidate, innum chinnadhu thedu
        else cur = cur.right;
    }
    return ans;
}`,
    time: "O(h)", space: "O(1)",
  },
  {
    no: 9, title: "Closest Binary Search Tree Value", source: "LeetCode 270", difficulty: "Easy", pattern: "search path tracking", scenario: "Target-ku nearest value", companies: "Google, Facebook, Microsoft",
    question: "<p>BST root and oru <code>double target</code> kudupaanga. Target-ku closest-a irukkura node value return pannanum (tie-na chinna value).</p>",
    example: "Input: root = [4,2,5,1,3], target = 3.714286\nOutput: 4",
    approach: "<ol><li>Brute force: ella node-um paathu min |val - target| edukkalaam O(n).</li><li>Optimal: closest value kandippa root-la irundhu target-a search pannra <b>path-la</b> dhaan irukkum (floor or ceil). So search path-la pogum podhu best-a update pannu.</li><li>Dry run: 4 (diff 0.29, best 4) -> target &lt; 4 so left 2 (diff 1.71) -> target &gt; 2 so right 3 (diff 0.71) -> null. Answer 4.</li></ol>",
    code: `int closestValue(TreeNode root, double target) {
    int best = root.val;
    TreeNode cur = root;
    while (cur != null) {
        double d = Math.abs(cur.val - target), bd = Math.abs(best - target);
        if (d < bd || (d == bd && cur.val < best)) best = cur.val;
        cur = target < cur.val ? cur.left : cur.right;
    }
    return best;
}`,
    time: "O(h)", space: "O(1)",
  },
  {
    no: 10, title: "Find Mode in Binary Search Tree", source: "LeetCode 501", difficulty: "Easy", pattern: "inorder run-length counting", scenario: "Duplicates irukkura BST", companies: "Google",
    question: "<p>Duplicates allowed BST (left &lt;= node &lt;= right). Most frequent value(s) ellathayum array-a return pannanum. Extra HashMap illama panna try pannunga.</p>",
    example: "Input: root = [1,null,2,2]\nOutput: [2]",
    approach: "<ol><li>Easy way: HashMap-la frequency count, O(n) space.</li><li>BST trick: inorder sorted, so same values <b>continuous-a</b> varum. <code>prev</code>, <code>count</code>, <code>maxCount</code> vechu run length count pannalaam.</li><li><code>count &gt; maxCount</code> na list clear panni new value add, <code>count == maxCount</code> na list-la add.</li><li>Dry run: 1 (count 1, max 1, modes [1]), 2 (new value, count 1, modes [1,2]), 2 (count 2 &gt; 1, modes [2]). Answer [2].</li></ol>",
    code: `Integer prev = null;
int count = 0, maxCount = 0;
List<Integer> modes = new ArrayList<>();
int[] findMode(TreeNode root) {
    inorder(root);
    int[] res = new int[modes.size()];
    for (int i = 0; i < res.length; i++) res[i] = modes.get(i);
    return res;
}
void inorder(TreeNode node) {
    if (node == null) return;
    inorder(node.left);
    count = (prev != null && prev == node.val) ? count + 1 : 1; // same run-a?
    if (count > maxCount) { maxCount = count; modes.clear(); modes.add(node.val); }
    else if (count == maxCount) modes.add(node.val);
    prev = node.val;
    inorder(node.right);
}`,
    time: "O(n)", space: "O(h) (output thavira)",
  },
  {
    no: 11, title: "Increasing Order Search Tree", source: "LeetCode 897", difficulty: "Easy", pattern: "inorder relinking", scenario: "BST-a sorted chain-a flatten pannradhu",
    question: "<p>BST-a rearrange pannanum: smallest node root-a, ovvoru node-kum left child illa, right child mattum, inorder order-la. New root return pannanum.</p>",
    example: "Input: root = [5,3,6,2,4,null,8,1,null,null,null,7,9]\nOutput: [1,null,2,null,3,null,4,null,5,null,6,null,7,null,8,null,9]",
    approach: "<ol><li>Brute force: inorder values list-la eduthu pudhu nodes create pannradhu: O(n) extra space.</li><li>Better: inorder pogum podhu oru <code>tail</code> pointer vechu, current node-a tail.right-la attach panni, node.left = null pannrom. Train compartments maadhiri onna pinnadi onna join pannrom.</li><li>Dummy node start-la vechaa first node-ku special case venaam.</li></ol>",
    code: `TreeNode tail;
TreeNode increasingBST(TreeNode root) {
    TreeNode dummy = new TreeNode(0);
    tail = dummy;
    inorder(root);
    return dummy.right;
}
void inorder(TreeNode node) {
    if (node == null) return;
    inorder(node.left);
    node.left = null;      // left link cut pannu
    tail.right = node;     // chain-la attach
    tail = node;
    inorder(node.right);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 12, title: "Insert into a Binary Search Tree", source: "LeetCode 701", difficulty: "Medium", pattern: "search till null, attach", scenario: "BST insert operation", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>BST root and oru pudhu <code>val</code> (tree-la already illa) kudupaanga. Adha insert panni root return pannanum. Ethavadhu oru valid BST podhum.</p>",
    example: "Input: root = [4,2,7,1,3], val = 5\nOutput: [4,2,7,1,3,5]\nWhy: 5 &gt; 4 right, 5 &lt; 7 left, 7-oda left empty, anga podu",
    approach: "<ol><li>Search maadhiri dhaan: <code>val &lt; node.val</code> left, illana right. Null spot vandha adhu dhaan pudhu node-oda idam (always leaf-a insert aagum).</li><li>Iterative-a parent-a track pannunga; empty tree-na pudhu node dhaan root.</li><li>Dry run val=5: 4 -> right 7 -> left null. 7.left = 5.</li></ol>",
    code: `TreeNode insertIntoBST(TreeNode root, int val) {
    TreeNode node = new TreeNode(val);
    if (root == null) return node;          // empty tree
    TreeNode cur = root;
    while (true) {
        if (val < cur.val) {
            if (cur.left == null) { cur.left = node; break; }
            cur = cur.left;
        } else {
            if (cur.right == null) { cur.right = node; break; }
            cur = cur.right;
        }
    }
    return root;
}`,
    time: "O(h)", space: "O(1)",
    followUp: "Sorted order-la insert pannina tree skewed aagum (O(n) height). Adhukku dhaan AVL / Red-Black rotations balance pannum.",
  },
  {
    no: 13, title: "Validate Binary Search Tree", source: "LeetCode 98", difficulty: "Medium", pattern: "(min, max) range passing", scenario: "Idhu correct BST-a nu check", mustDo: true, companies: "Amazon, Microsoft, Facebook, Bloomberg",
    question: "<p>Binary tree root kudupaanga. Adhu valid BST-a nu check pannanum: ovvoru node-kum left subtree-la <b>ellame</b> strictly chinnadhu, right subtree-la <b>ellame</b> strictly periyadhu.</p>",
    example: "Input: root = [5,1,4,null,null,3,6]\nOutput: false\nWhy: 4 root 5-oda right-la irukku, aana 4 &lt; 5",
    approach: "<ol><li><b>Wrong approach:</b> node-a adhoda immediate children kooda mattum compare pannradhu. [5,4,6,null,null,3,7]-la 3 6-oda left-la correct, aana 3 &lt; 5 root-oda right side-la irukka koodadhu.</li><li><b>Correct:</b> ovvoru node-kum allowed range (min, max) pass pannu. Left-ku po na max = node.val, right-ku po na min = node.val.</li><li>Node values Integer.MIN_VALUE / MAX_VALUE-a irukkalaam, adhanala bounds <code>long</code>-a use pannunga.</li><li>Dry run [5,1,4,..,3,6]: 5 in (-inf,inf) ok. 1 in (-inf,5) ok. 4 in (5,inf)? illa -> false.</li><li>Alternate: inorder pannum podhu strictly increasing-a nu prev vechu check.</li></ol>",
    code: `boolean isValidBST(TreeNode root) {
    return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
boolean valid(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.val <= min || node.val >= max) return false; // range-ku veliya
    return valid(node.left, min, node.val) && valid(node.right, node.val, max);
}`,
    time: "O(n)", space: "O(h)",
    followUp: "Duplicates allowed (left &lt;= node) na condition-a adjust pannanum. Long use panna koodadhu na Integer bounds-a null-a vechu pannalaam.",
  },
  {
    no: 14, title: "Kth Smallest Element in a BST", source: "LeetCode 230", difficulty: "Medium", pattern: "iterative inorder with stack, early stop", scenario: "Order statistics (kth element)", mustDo: true, companies: "Amazon, Google, Facebook, Uber",
    question: "<p>BST root and <code>k</code> (1-indexed) kudupaanga. k-th smallest value return pannanum.</p>",
    example: "Input: root = [5,3,6,2,4,null,null,1], k = 3\nOutput: 3\nWhy: inorder 1,2,3,4,5,6 -> 3rd = 3",
    approach: "<ol><li>Brute force: full inorder list eduthu <code>list.get(k-1)</code>: O(n) time and O(n) space.</li><li>Better: iterative inorder with stack, k-th pop aana udane stop. Full tree paakka venaam: O(h + k).</li><li>Steps: left-most varaikkum push, pop panni k-- , k == 0 na answer, illana right child-ku po.</li><li>Dry run k=3: push 5,3,2,1. pop 1 (k=2), pop 2 (k=1), pop 3 (k=0) -> answer 3.</li></ol>",
    code: `int kthSmallest(TreeNode root, int k) {
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode cur = root;
    while (cur != null || !stack.isEmpty()) {
        while (cur != null) { stack.push(cur); cur = cur.left; } // leftmost varaikkum
        cur = stack.pop();
        if (--k == 0) return cur.val;   // k-th pop dhaan answer
        cur = cur.right;
    }
    return -1;
}`,
    time: "O(h + k)", space: "O(h)",
    followUp: "Tree frequently modify aagi kth query neraya vandha: ovvoru node-layum left subtree size store pannunga (augmented BST), apram O(h)-la kth kandupidikkalaam.",
  },
  {
    no: 15, title: "Kth Largest Element in a BST", source: "Classic (GFG: Kth largest element in BST)", difficulty: "Medium", pattern: "reverse inorder (right, node, left)", scenario: "Descending order traversal", companies: "Amazon, Microsoft",
    question: "<p>BST root and <code>k</code> kudupaanga. k-th largest value return pannanum, tree modify pannaama.</p>",
    example: "Input: root = [4,2,9], k = 2\nOutput: 4\nWhy: descending 9,4,2 -> 2nd = 4",
    approach: "<ol><li>Kth smallest-oda mirror. Reverse inorder (right -> node -> left) descending order-la values tharum.</li><li>Count pannitte po, k-th visit-la answer save pannittu stop.</li><li>Dry run k=2: right 9 (count 1), node 4 (count 2) -> answer 4.</li></ol>",
    code: `int count = 0, ans = -1;
int kthLargest(TreeNode root, int k) {
    reverseInorder(root, k);
    return ans;
}
void reverseInorder(TreeNode node, int k) {
    if (node == null || count >= k) return;   // already kidaichaachu na stop
    reverseInorder(node.right, k);
    if (++count == k) { ans = node.val; return; }
    reverseInorder(node.left, k);
}`,
    time: "O(h + k)", space: "O(h)",
  },
  {
    no: 16, title: "Lowest Common Ancestor of a Binary Search Tree", source: "LeetCode 235", difficulty: "Medium", pattern: "split point", scenario: "Rendu nodes-oda common ancestor", mustDo: true, companies: "Amazon, Microsoft, Facebook, LinkedIn",
    question: "<p>BST root, rendu nodes <code>p</code>, <code>q</code> (rendum tree-la irukku) kudupaanga. Avanga lowest common ancestor return pannanum (oru node thannoda ancestor-a irukkalaam).</p>",
    example: "Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4\nOutput: 2\nWhy: 2 thaane 4-oda ancestor",
    approach: "<ol><li>Normal binary tree LCA (LeetCode 236) O(n), full tree search pannum.</li><li>BST trick: p, q rendum root-a vida chinnadha irundha LCA left-la. Rendum periyadha irundha right-la. Illana (oru side left, oru side right, or oruthar root-e) idhu dhaan <b>split point</b> = LCA.</li><li>Road junction maadhiri: rendu peru same road-la pogura varaikkum keezha po, road pirigira idam dhaan answer.</li><li>Dry run p=2, q=4: root 6, rendum &lt; 6 -> left 2. 2 &lt;= 2 and 4 &gt;= 2, split -> answer 2.</li></ol>",
    code: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    TreeNode cur = root;
    while (cur != null) {
        if (p.val < cur.val && q.val < cur.val) cur = cur.left;       // rendum left
        else if (p.val > cur.val && q.val > cur.val) cur = cur.right; // rendum right
        else return cur;                                              // split point
    }
    return null;
}`,
    time: "O(h)", space: "O(1)",
    followUp: "p or q tree-la illama irukkalaam na, munnadi rendaiyum search panni confirm pannunga.",
  },
  {
    no: 17, title: "Delete Node in a BST", source: "LeetCode 450", difficulty: "Medium", pattern: "3 delete cases (leaf / one child / two children)", scenario: "BST delete operation", mustDo: true, companies: "Amazon, Microsoft, Oracle",
    question: "<p>BST root and oru <code>key</code> kudupaanga. Key irukkura node-a delete panni BST property maintain pannanum, updated root return pannanum.</p>",
    example: "Input: root = [5,3,6,2,4,null,7], key = 3\nOutput: [5,4,6,2,null,null,7]\nWhy: 3-ku rendu children, so successor 4 adhoda idathula varum",
    approach: "<ol><li>Mudhalla key-a search pannu (left / right recursion, return value-a parent link-la assign pannu).</li><li><b>Case 1 leaf:</b> null return pannu.</li><li><b>Case 2 oru child:</b> andha child-a return pannu (grandparent direct-a connect aagidum).</li><li><b>Case 3 rendu children:</b> inorder successor (right subtree-oda leftmost = min) edu. Adhoda value-a node-la copy panni, right subtree-la irundhu successor-a delete pannu. (Predecessor use pannalaam kooda.)</li><li>Dry run key=3: 5 -> left 3 found. Rendu children. Successor = 4 (right subtree [4]-oda min). node.val 3 -> 4, apram right subtree-la 4-a delete -> null. Result 5 -> (4 -> 2), 6 -> 7.</li></ol>",
    code: `TreeNode deleteNode(TreeNode root, int key) {
    if (root == null) return null;                   // key illa
    if (key < root.val) root.left = deleteNode(root.left, key);
    else if (key > root.val) root.right = deleteNode(root.right, key);
    else {
        if (root.left == null) return root.right;    // leaf or right child mattum
        if (root.right == null) return root.left;    // left child mattum
        TreeNode succ = root.right;                  // rendu children: successor
        while (succ.left != null) succ = succ.left;
        root.val = succ.val;                         // value copy
        root.right = deleteNode(root.right, succ.val); // successor-a remove
    }
    return root;
}`,
    time: "O(h)", space: "O(h)",
    followUp: "Value copy panna koodadhu (node-la extra data irukku) na: successor node-a physically move panni links fix pannanum.",
  },
  {
    no: 18, title: "Binary Search Tree Iterator", source: "LeetCode 173", difficulty: "Medium", pattern: "controlled inorder with stack", scenario: "Lazy / on-demand inorder (design)", mustDo: true, companies: "Facebook, Google, Microsoft, Amazon",
    question: "<p><code>BSTIterator</code> class design pannanum: constructor-la root, <code>next()</code> next smallest value return pannanum, <code>hasNext()</code> innum value irukka nu sollanum. next/hasNext average O(1), memory O(h).</p>",
    example: "Input: root = [7,3,15,null,null,9,20]; calls next,next,hasNext,next,hasNext,next,hasNext,next,hasNext\nOutput: 3,7,true,9,true,15,true,20,false",
    approach: "<ol><li>Brute force: constructor-laye full inorder list build pannu: O(n) memory.</li><li>Optimal: stack-la 'innum visit pannaadha leftmost path' mattum vechukko. <code>next()</code>: top pop pannu, adhoda right child-oda left path-a push pannu.</li><li>Ovvoru node-um oru dhadava push, oru dhadava pop, so n calls-ku O(n) total: amortized O(1).</li><li>Dry run: push 7,3. next -> pop 3 (right null) = 3. next -> pop 7, push 15,9 = 7. next -> pop 9 = 9. next -> pop 15, push 20 = 15. next -> 20. hasNext false.</li></ol>",
    code: `static class BSTIterator {
    private final Deque<TreeNode> stack = new ArrayDeque<>();
    BSTIterator(TreeNode root) { pushLeft(root); }
    private void pushLeft(TreeNode node) {
        while (node != null) { stack.push(node); node = node.left; } // left path full-a push
    }
    int next() {
        TreeNode node = stack.pop();
        pushLeft(node.right);   // right subtree-oda leftmost path ready pannu
        return node.val;
    }
    boolean hasNext() { return !stack.isEmpty(); }
}`,
    time: "next/hasNext amortized O(1)", space: "O(h)",
    followUp: "prev() / reverse iterator: right path push pannunga. Two Sum IV-la rendu iterators use pannalaam.",
  },
  {
    no: 19, title: "Inorder Successor in BST", source: "LeetCode 285", difficulty: "Medium", pattern: "successor = ceil strictly greater", scenario: "Successor / predecessor", companies: "Microsoft, Facebook, Amazon",
    question: "<p>BST root and oru node <code>p</code> kudupaanga. Inorder-la <code>p</code>-ku adutha node (p.val-a vida strictly periya smallest node) return pannanum, illana <code>null</code>.</p>",
    example: "Input: root = [5,3,6,2,4,null,null,1], p = 6\nOutput: null\nWhy: 6 dhaan largest",
    approach: "<ol><li>Brute force: inorder list-la p-kku adutha element: O(n).</li><li>Optimal: root-la irundhu po. <code>node.val &gt; p.val</code> na idhu candidate, innum chinna candidate left-la irukkalaam, so left po. Illana right po.</li><li>Parent pointer illamale idhu work aagum, O(h).</li><li>Dry run p=4 (same tree): 5 &gt; 4 -> succ=5, left 3. 3 &lt;= 4 right 4. 4 &lt;= 4 right null. Answer 5.</li></ol>",
    code: `TreeNode inorderSuccessor(TreeNode root, TreeNode p) {
    TreeNode succ = null, cur = root;
    while (cur != null) {
        if (cur.val > p.val) { succ = cur; cur = cur.left; } // candidate
        else cur = cur.right;
    }
    return succ;
}`,
    time: "O(h)", space: "O(1)",
    followUp: "Parent pointer irundha (LeetCode 510): right child irundha adhoda leftmost; illana parent-ku mela po, left child-a vara varaikkum.",
  },
  {
    no: 20, title: "Inorder Predecessor and Successor for a Key", source: "Classic (GFG: Predecessor and Successor)", difficulty: "Medium", pattern: "one pass floor-strict + ceil-strict", scenario: "Successor / predecessor rendum ore pass-la", companies: "Amazon, Microsoft, Flipkart",
    question: "<p>BST root and <code>key</code> kudupaanga (key tree-la irukkalaam, illamalum irukkalaam). Key-a vida strictly chinna largest (predecessor) and strictly periya smallest (successor) return pannanum. Illana -1.</p>",
    example: "Input: root = [50,30,70,20,40,60,80], key = 65\nOutput: [60, 70]",
    approach: "<ol><li>Rendu separate walks pannalaam: predecessor ku <code>node.val &lt; key</code> na candidate + right po; successor ku <code>node.val &gt; key</code> na candidate + left po.</li><li>Key equal-a irundha andha node skip, rendu pakkamum walk continue aagum.</li><li>Dry run key=65: pred walk 50 (pred 50) -> 70 -> 60 (pred 60) -> null. succ walk 50 -> 70 (succ 70) -> 60 -> right null. Answer [60,70].</li></ol>",
    code: `int[] predSucc(TreeNode root, int key) {
    int pred = -1, succ = -1;
    TreeNode cur = root;
    while (cur != null) {                 // predecessor walk
        if (cur.val < key) { pred = cur.val; cur = cur.right; }
        else cur = cur.left;
    }
    cur = root;
    while (cur != null) {                 // successor walk
        if (cur.val > key) { succ = cur.val; cur = cur.left; }
        else cur = cur.right;
    }
    return new int[]{pred, succ};
}`,
    time: "O(h)", space: "O(1)",
  },
  {
    no: 21, title: "Construct Binary Search Tree from Preorder Traversal", source: "LeetCode 1008", difficulty: "Medium", pattern: "upper bound recursion", scenario: "Traversal-la irundhu BST rebuild", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>BST-oda preorder array kudupaanga (distinct values). Adhe BST-a construct panni root return pannanum.</p>",
    example: "Input: preorder = [8,5,1,7,10,12]\nOutput: [8,5,10,1,7,null,12]",
    approach: "<ol><li>Brute force: ovvoru value-um insert pannradhu O(n h), skewed-na O(n^2).</li><li>Alternate: preorder sort panna inorder kidaikkum, apram inorder+preorder build: O(n log n).</li><li>Optimal O(n): global index <code>i</code> + upper <code>bound</code>. Current value bound-a thaandina, idhu ivanoda subtree illa, null return. Illana node create, left-ku bound = node.val, right-ku bound = parent bound.</li><li>Dry run: 8 (bound inf) -> left bound 8: 5 -> left bound 5: 1 -> left bound 1: 7 &gt; 1 null; right bound 5: 7 &gt; 5 null. 5-oda right bound 8: 7 ok. 7-oda children: 10 &gt; 7 null... 8-oda right bound inf: 10, apram 12.</li></ol>",
    code: `int i = 0;
TreeNode bstFromPreorder(int[] preorder) {
    return build(preorder, Integer.MAX_VALUE);
}
TreeNode build(int[] pre, int bound) {
    if (i == pre.length || pre[i] > bound) return null; // indha subtree-ku illa
    TreeNode root = new TreeNode(pre[i++]);
    root.left = build(pre, root.val);    // left-la root-a vida chinnadhu mattum
    root.right = build(pre, bound);      // right-la parent bound varaikkum
    return root;
}`,
    time: "O(n)", space: "O(h)",
    followUp: "Postorder-la irundhu build pannanum na: array-a reverse-la padi, lower bound vechu right first build pannunga.",
  },
  {
    no: 22, title: "Verify Preorder Sequence in Binary Search Tree", source: "LeetCode 255", difficulty: "Medium", pattern: "monotonic stack + lower bound", scenario: "Given sequence valid BST traversal-a check", companies: "Google, Zoho",
    question: "<p>Distinct integers array kudupaanga. Idhu ethavadhu oru BST-oda valid preorder-a nu true/false return pannanum.</p>",
    example: "Input: preorder = [5,2,6,1,3]\nOutput: false\nWhy: 6-ku apram right side-ku pooyaachu, so 5-a vida chinna 1 vara koodadhu",
    approach: "<ol><li>Brute force: ovvoru root-kum split find panni recursion: O(n^2).</li><li>Stack idea: left-ku pogum podhu values decrease aagum, stack-la push. Periya value vandha, adhu yaaroda right child-o adhu varaikkum pop pannrom, last popped value pudhu <code>low</code> bound (ini adha vida chinnadhu vara koodadhu).</li><li>Dry run [5,2,6,1,3]: push 5, push 2. 6: pop 2, pop 5, low=5, push 6. 1 &lt; low 5 -> false.</li></ol>",
    code: `boolean verifyPreorder(int[] preorder) {
    Deque<Integer> stack = new ArrayDeque<>();
    int low = Integer.MIN_VALUE;
    for (int v : preorder) {
        if (v < low) return false;                 // already right side-la irukkom
        while (!stack.isEmpty() && v > stack.peek()) low = stack.pop(); // parent-a kandupidi
        stack.push(v);
    }
    return true;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "O(1) space: input array-ye stack-a use pannalaam (index pointer vechu).",
  },
  {
    no: 23, title: "Trim a Binary Search Tree", source: "LeetCode 669", difficulty: "Medium", pattern: "recursive pruning", scenario: "Range-ku veliya irukkura nodes remove", companies: "Amazon, Bloomberg",
    question: "<p>BST root, <code>low</code>, <code>high</code> kudupaanga. <code>[low, high]</code>-ku veliya irukkura ella nodes-um remove pannanum, relative structure maaradha maadhiri. Pudhu root return pannanum.</p>",
    example: "Input: root = [3,0,4,null,2,null,null,1], low = 1, high = 3\nOutput: [3,2,null,1]",
    approach: "<ol><li><code>root.val &lt; low</code> na root and adhoda full left subtree-um chinnadhu: trimmed right subtree-a return pannu.</li><li><code>root.val &gt; high</code> na trimmed left subtree return.</li><li>Range-kulla irundha left, right rendaiyum trim panni attach pannu.</li><li>Dry run: 3 ok -> left 0 &lt; 1 so trim(0.right = 2) -> 2 ok, 2.left = 1 ok. Result 3 -> 2 -> 1. Right 4 &gt; 3 -> trim(4.left = null) = null.</li></ol>",
    code: `TreeNode trimBST(TreeNode root, int low, int high) {
    if (root == null) return null;
    if (root.val < low) return trimBST(root.right, low, high);  // root + left poyidum
    if (root.val > high) return trimBST(root.left, low, high);  // root + right poyidum
    root.left = trimBST(root.left, low, high);
    root.right = trimBST(root.right, low, high);
    return root;
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 24, title: "Convert BST to Greater Tree", source: "LeetCode 538 / 1038", difficulty: "Medium", pattern: "reverse inorder running sum", scenario: "Suffix sum over sorted order", companies: "Amazon, Facebook",
    question: "<p>BST-la ovvoru node value-um <b>original value + adha vida periya ella values-oda sum</b>-a maathanum.</p>",
    example: "Input: root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]\nOutput: [30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
    approach: "<ol><li>Brute force: ovvoru node-kum full tree scan panni periya values sum: O(n^2).</li><li>Reverse inorder (right, node, left) descending order tharum. Running <code>sum</code> vechu: sum += node.val; node.val = sum.</li><li>Dry run: 8 (sum 8), 7 (15), 6 (21), 5 (26), 4 (30), 3 (33), 2 (35), 1 (36), 0 (36).</li></ol>",
    code: `int sum = 0;
TreeNode convertBST(TreeNode root) {
    if (root == null) return null;
    convertBST(root.right);   // periya values first
    sum += root.val;
    root.val = sum;           // ennoda value = ennai vida periya ellam + naan
    convertBST(root.left);
    return root;
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 25, title: "Convert Sorted List to Binary Search Tree", source: "LeetCode 109", difficulty: "Medium", pattern: "inorder simulation", scenario: "Linked list input-la irundhu balanced BST", companies: "Facebook, Amazon",
    question: "<p>Ascending sorted singly linked list <code>head</code> kudupaanga. Height-balanced BST-a convert pannanum.</p>",
    example: "Input: head = [-10,-3,0,5,9]\nOutput: [0,-3,9,-10,null,5]",
    approach: "<ol><li>Simple: list-a array-ku copy panni problem 3 maadhiri: O(n) extra space.</li><li>Slow/fast pointer-la middle find panni recursion: O(n log n).</li><li>Optimal O(n): length kandupidi. Apram <b>inorder order-la</b> build pannu: left subtree build pannum podhe list nodes order-la consume aagum, so current list node dhaan root.</li><li>Dry run len=5: build(0,4) mid=2 -> mudhalla build(0,1) -> -10, -3 consume aagum; apram head = 0 root; apram right build(3,4) -> 5, 9.</li></ol>",
    code: `ListNode head;
TreeNode sortedListToBST(ListNode list) {
    int n = 0;
    for (ListNode p = list; p != null; p = p.next) n++;
    head = list;
    return build(0, n - 1);
}
TreeNode build(int lo, int hi) {
    if (lo > hi) return null;
    int mid = lo + (hi - lo) / 2;
    TreeNode left = build(lo, mid - 1);   // left first, list order-la consume
    TreeNode root = new TreeNode(head.val);
    head = head.next;
    root.left = left;
    root.right = build(mid + 1, hi);
    return root;
}`,
    time: "O(n)", space: "O(log n)",
  },
  {
    no: 26, title: "Balance a Binary Search Tree", source: "LeetCode 1382", difficulty: "Medium", pattern: "inorder + rebuild from middle", scenario: "Skewed BST-a balance pannradhu", companies: "Google, Amazon",
    question: "<p>Oru BST (skewed-a irukkalaam) kudupaanga. Adhe values-oda balanced BST return pannanum.</p>",
    example: "Input: root = [1,null,2,null,3,null,4]\nOutput: [2,1,3,null,null,null,4] (valid answers neraya)",
    approach: "<ol><li>Inorder pannina sorted node list kidaikkum.</li><li>Sorted list-la middle-a root, recursion-a left/right half (problem 3 logic). Existing nodes-ae reuse pannrom.</li><li>Idhu offline rebalance. Online-a ovvoru insert-layum balance venum na AVL / Red-Black rotations (Java TreeMap Red-Black use pannum).</li></ol>",
    code: `TreeNode balanceBST(TreeNode root) {
    List<TreeNode> nodes = new ArrayList<>();
    inorder(root, nodes);
    return build(nodes, 0, nodes.size() - 1);
}
void inorder(TreeNode node, List<TreeNode> nodes) {
    if (node == null) return;
    inorder(node.left, nodes);
    nodes.add(node);
    inorder(node.right, nodes);
}
TreeNode build(List<TreeNode> nodes, int lo, int hi) {
    if (lo > hi) return null;
    int mid = lo + (hi - lo) / 2;
    TreeNode root = nodes.get(mid);       // middle = root
    root.left = build(nodes, lo, mid - 1);
    root.right = build(nodes, mid + 1, hi);
    return root;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "AVL rotation explain pannunga nu kepaanga: balance factor |hL - hR| &gt; 1 aana LL, RR, LR, RL rotations panni O(log n) height maintain pannum.",
  },
  {
    no: 27, title: "All Elements in Two Binary Search Trees", source: "LeetCode 1305", difficulty: "Medium", pattern: "two iterators merge", scenario: "Rendu BST merge pannradhu", companies: "Facebook, Amazon",
    question: "<p>Rendu BST roots kudupaanga. Rendu tree-la irukkura ella values-um ascending order list-a return pannanum.</p>",
    example: "Input: root1 = [2,1,4], root2 = [1,0,3]\nOutput: [0,1,1,2,3,4]",
    approach: "<ol><li>Simple: rendu inorder list edu, merge sort-oda merge step. O(n + m) space for lists.</li><li>Stream style: rendu stacks vechu rendu iterative inorders parallel-a run pannu, chinna top-a pop pannu. Merge step maadhiri dhaan.</li><li>Dry run: s1 [2,1], s2 [1,0]. 0 &lt; 1 pop 0; 1 vs 1 pop s1-oda 1; s2 1 pop; 2 pop (push 4); 3 pop; 4 pop.</li></ol>",
    code: `List<Integer> getAllElements(TreeNode root1, TreeNode root2) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>();
    TreeNode a = root1, b = root2;
    while (a != null || b != null || !s1.isEmpty() || !s2.isEmpty()) {
        while (a != null) { s1.push(a); a = a.left; }
        while (b != null) { s2.push(b); b = b.left; }
        // chinna top-a edu
        if (s2.isEmpty() || (!s1.isEmpty() && s1.peek().val <= s2.peek().val)) {
            TreeNode t = s1.pop(); res.add(t.val); a = t.right;
        } else {
            TreeNode t = s2.pop(); res.add(t.val); b = t.right;
        }
    }
    return res;
}`,
    time: "O(n + m)", space: "O(h1 + h2) (output thavira)",
    followUp: "Rendu BST-a oru balanced BST-a merge pannanum na: merged sorted list -> middle root build.",
  },
  {
    no: 28, title: "Unique Binary Search Trees", source: "LeetCode 96", difficulty: "Medium", pattern: "Catalan DP (root choose pannu)", scenario: "Count possible BST shapes", companies: "Amazon, Google, Microsoft",
    question: "<p><code>n</code> kudupaanga. 1..n values vechu evlo structurally unique BSTs build pannalaam nu count return pannanum.</p>",
    example: "Input: n = 3\nOutput: 5",
    approach: "<ol><li>Root-a <code>i</code> choose pannina left-la (i-1) values, right-la (n-i) values. Left shapes x right shapes = combinations.</li><li><code>dp[n] = sum over i of dp[i-1] * dp[n-i]</code>, dp[0] = dp[1] = 1. Idhu Catalan number.</li><li>Dry run: dp[2] = dp0*dp1 + dp1*dp0 = 2. dp[3] = dp0*dp2 + dp1*dp1 + dp2*dp0 = 2+1+2 = 5.</li></ol>",
    code: `int numTrees(int n) {
    int[] dp = new int[n + 1];
    dp[0] = 1;
    for (int nodes = 1; nodes <= n; nodes++)
        for (int root = 1; root <= nodes; root++)
            dp[nodes] += dp[root - 1] * dp[nodes - root]; // left shapes x right shapes
    return dp[n];
}`,
    time: "O(n^2)", space: "O(n)",
  },
  {
    no: 29, title: "Unique Binary Search Trees II", source: "LeetCode 95", difficulty: "Medium", pattern: "recursion generate all (root choose)", scenario: "Ella possible BSTs generate", companies: "Amazon, Google",
    question: "<p><code>n</code> kudupaanga. 1..n values-oda ella structurally unique BSTs-um list-a return pannanum.</p>",
    example: "Input: n = 3\nOutput: 5 trees: [1,null,2,null,3], [1,null,3,2], [2,1,3], [3,1,null,null,2], [3,2,null,1]",
    approach: "<ol><li><code>gen(lo, hi)</code>: range-la ovvoru <code>i</code>-um root. Left list = gen(lo, i-1), right list = gen(i+1, hi). Ovvoru left x right pair-kum pudhu root.</li><li>Empty range-ku <code>[null]</code> return pannanum (empty tree oru option), illana combinations varaadhu.</li><li>Memo (lo, hi) vechu subtrees share pannalaam.</li></ol>",
    code: `List<TreeNode> generateTrees(int n) {
    return gen(1, n);
}
List<TreeNode> gen(int lo, int hi) {
    List<TreeNode> res = new ArrayList<>();
    if (lo > hi) { res.add(null); return res; }   // empty subtree oru option
    for (int i = lo; i <= hi; i++) {
        for (TreeNode l : gen(lo, i - 1))
            for (TreeNode r : gen(i + 1, hi))
                res.add(new TreeNode(i, l, r));
    }
    return res;
}`,
    time: "O(n * Catalan(n)) approx", space: "O(n * Catalan(n)) output",
  },
  {
    no: 30, title: "Serialize and Deserialize BST", source: "LeetCode 449", difficulty: "Medium", pattern: "preorder + bounds (no null markers)", scenario: "BST-a compact-a store / rebuild", companies: "Amazon, Facebook, Microsoft",
    question: "<p>BST-a string-a serialize pannanum, adhe string-la irundhu adhe tree-a deserialize pannanum. String as compact as possible.</p>",
    example: "Input: root = [2,1,3]\nserialize -> \"2,1,3\"\ndeserialize -> [2,1,3]",
    approach: "<ol><li>Normal binary tree-ku null markers venum (LeetCode 297).</li><li>BST-ku preorder mattum podhum, yen na problem 21 maadhiri bounds vechu unique-a rebuild pannalaam. Null markers illa, so string chinnadhu.</li><li>Deserialize: queue-la values, <code>build(lo, hi)</code>: front value range-kulla illana null.</li></ol>",
    code: `static class Codec {
    String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        pre(root, sb);
        return sb.length() == 0 ? "" : sb.substring(0, sb.length() - 1);
    }
    void pre(TreeNode node, StringBuilder sb) {
        if (node == null) return;
        sb.append(node.val).append(',');
        pre(node.left, sb);
        pre(node.right, sb);
    }
    TreeNode deserialize(String data) {
        if (data.isEmpty()) return null;
        Deque<Integer> q = new ArrayDeque<>();
        for (String s : data.split(",")) q.offer(Integer.parseInt(s));
        return build(q, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    TreeNode build(Deque<Integer> q, long lo, long hi) {
        if (q.isEmpty() || q.peek() < lo || q.peek() > hi) return null; // range-ku veliya
        TreeNode root = new TreeNode(q.poll());
        root.left = build(q, lo, root.val);
        root.right = build(q, root.val, hi);
        return root;
    }
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 31, title: "Largest BST Subtree", source: "LeetCode 333", difficulty: "Medium", pattern: "postorder returning (isBST, min, max, size)", scenario: "Normal binary tree-kulla BST thedradhu", companies: "Amazon, Microsoft, Google",
    question: "<p>Binary tree (BST illa) root kudupaanga. Valid BST-a irukkura largest subtree-oda node count return pannanum.</p>",
    example: "Input: root = [10,5,15,1,8,null,7]\nOutput: 3\nWhy: subtree 5 -> (1, 8) valid BST, size 3",
    approach: "<ol><li>Brute force: ovvoru node-kum validate BST + count: O(n^2).</li><li>Optimal: postorder (bottom-up). Ovvoru node-um parent-ku <code>{min, max, size}</code> return pannum. <code>left.max &lt; node.val &lt; right.min</code> na idhu BST, size = l + r + 1.</li><li>BST illana min = -inf, max = +inf return pannrom, adhanala parent-um BST aaga mudiyaadhu.</li><li>Null-ku min = +inf, max = -inf (yedhuvum check-a fail pannaadhu).</li><li>Dry run: 1 -> {1,1,1}, 8 -> {8,8,1}, 5: 1 &lt; 5 &lt; 8 -> {1,8,3}, best 3. 7 -> {7,7,1}, 15: left null, 15 &lt; 7? illa -> invalid. 10 invalid. Answer 3.</li></ol>",
    code: `int best = 0;
int largestBSTSubtree(TreeNode root) {
    post(root);
    return best;
}
// returns {min, max, size}
int[] post(TreeNode node) {
    if (node == null) return new int[]{Integer.MAX_VALUE, Integer.MIN_VALUE, 0};
    int[] l = post(node.left), r = post(node.right);
    if (l[1] < node.val && node.val < r[0]) {          // BST condition
        int size = l[2] + r[2] + 1;
        best = Math.max(best, size);
        return new int[]{Math.min(l[0], node.val), Math.max(r[1], node.val), size};
    }
    return new int[]{Integer.MIN_VALUE, Integer.MAX_VALUE, 0}; // invalid marker
}`,
    time: "O(n)", space: "O(h)",
    followUp: "Node values Integer.MIN/MAX-a irukkalaam na long use pannunga.",
  },
  {
    no: 32, title: "My Calendar I", source: "LeetCode 729", difficulty: "Medium", pattern: "TreeMap floor / ceiling (balanced BST)", scenario: "Balanced BST library (TreeMap) use pannradhu", companies: "Google, Uber, Amazon",
    question: "<p><code>book(start, end)</code> call pannum podhu [start, end) interval already booked interval kooda overlap aagala na add panni true, illana false.</p>",
    example: "Input: book(10,20), book(15,25), book(20,30)\nOutput: true, false, true",
    approach: "<ol><li>Brute force: list-la ellaa intervals-um check: ovvoru book O(n).</li><li>TreeMap (Red-Black BST) start -> end. Pudhu interval-ku previous booking = <code>floorEntry(start)</code>, next booking = <code>ceilingEntry(start)</code>. Prev.end &lt;= start and end &lt;= next.start na mattum safe.</li><li>Dry run: book(10,20) empty -> true. book(15,25): floor 10 -> end 20 &gt; 15 overlap -> false. book(20,30): floor 10 end 20 &lt;= 20 ok, ceiling illa -> true.</li></ol>",
    code: `static class MyCalendar {
    private final TreeMap<Integer, Integer> map = new TreeMap<>();
    boolean book(int start, int end) {
        Map.Entry<Integer, Integer> prev = map.floorEntry(start);
        Map.Entry<Integer, Integer> next = map.ceilingEntry(start);
        if (prev != null && prev.getValue() > start) return false; // munnadi booking overlap
        if (next != null && next.getKey() < end) return false;     // adutha booking overlap
        map.put(start, end);
        return true;
    }
}`,
    time: "O(log n) per book", space: "O(n)",
  },
  {
    no: 33, title: "Recover Binary Search Tree", source: "LeetCode 99", difficulty: "Hard", pattern: "inorder violation detection", scenario: "Rendu nodes swap aana BST-a fix pannradhu", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p>BST-la exactly rendu nodes-oda values thappa swap aagirukku. Structure maathaama tree-a recover pannanum.</p>",
    example: "Input: root = [3,1,4,null,null,2]\nOutput: [2,1,4,null,null,3]\nWhy: inorder 1,3,2,4 -> 3 and 2 swap aagirukku",
    approach: "<ol><li>Brute force: inorder values sort panni tree-la thirumba ezhudhu: O(n log n), O(n) space.</li><li>Optimal: inorder sorted-a irukkanum. <code>prev.val &gt; cur.val</code> = violation. Mudhal violation-la <code>first = prev</code>, ovvoru violation-layum <code>second = cur</code>.</li><li>Adjacent swap-na oru violation mattum varum (first=prev, second=cur). Far swap-na rendu violations, second rendaavadhu violation-oda cur.</li><li>Dry run: inorder 1,3,2,4. 3 &gt; 2: first = 3, second = 2. Swap values -> 1,2,3,4.</li><li>O(1) space follow-up: Morris inorder use pannunga.</li></ol>",
    code: `TreeNode first, second, prev;
void recoverTree(TreeNode root) {
    inorder(root);
    int t = first.val; first.val = second.val; second.val = t; // swap back
}
void inorder(TreeNode node) {
    if (node == null) return;
    inorder(node.left);
    if (prev != null && prev.val > node.val) {   // order break aachu
        if (first == null) first = prev;
        second = node;
    }
    prev = node;
    inorder(node.right);
}`,
    time: "O(n)", space: "O(h) (Morris-la O(1))",
    followUp: "Morris traversal: current-oda left subtree-oda rightmost node-la temporary thread pottu stack illama inorder pannalaam.",
  },
  {
    no: 34, title: "Maximum Sum BST in Binary Tree", source: "LeetCode 1373", difficulty: "Hard", pattern: "postorder returning (isBST, min, max, sum)", scenario: "Binary tree-kulla best BST subtree (sum)", companies: "Amazon, Google",
    question: "<p>Binary tree root kudupaanga. Valid BST-a irukkura ethavadhu subtree-oda <b>maximum key sum</b> return pannanum. Ella sum-um negative-na 0 (empty BST).</p>",
    example: "Input: root = [1,4,3,2,4,2,5,null,null,null,null,null,null,4,6]\nOutput: 20\nWhy: subtree root 3 -> {2,5,4,6} sum 3+2+5+4+6 = 20",
    approach: "<ol><li>Problem 31 maadhiri dhaan: postorder-la ovvoru node <code>{isBST, min, max, sum}</code> return pannum.</li><li><code>left.isBST &amp;&amp; right.isBST &amp;&amp; left.max &lt; val &lt; right.min</code> na BST, sum = l.sum + r.sum + val, best update.</li><li>Negative values irukkalaam, adhanala best = 0-la start (empty subtree allowed).</li><li>Dry run small: subtree 5 -> (4, 6): 4 &lt; 5 &lt; 6, sum 15. Node 3: left 2 (sum 2), right 15 range [4,6], 2 &lt; 3 &lt; 4 -> sum 20. Root 1: left 4-subtree [4,2,4] invalid (4 equal) -> root invalid. Answer 20.</li></ol>",
    code: `int best = 0;
int maxSumBST(TreeNode root) {
    post(root);
    return best;
}
// returns {isBST(1/0), min, max, sum}
int[] post(TreeNode node) {
    if (node == null) return new int[]{1, Integer.MAX_VALUE, Integer.MIN_VALUE, 0};
    int[] l = post(node.left), r = post(node.right);
    if (l[0] == 1 && r[0] == 1 && l[2] < node.val && node.val < r[1]) {
        int sum = l[3] + r[3] + node.val;
        best = Math.max(best, sum);
        return new int[]{1, Math.min(l[1], node.val), Math.max(r[2], node.val), sum};
    }
    return new int[]{0, 0, 0, 0};   // BST illa, parent-um BST illa
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 35, title: "Closest Binary Search Tree Value II", source: "LeetCode 272", difficulty: "Hard", pattern: "two stacks (predecessor / successor iterators)", scenario: "Target-ku k closest values", companies: "Google, LinkedIn, Facebook",
    question: "<p>BST root, <code>double target</code>, <code>k</code> kudupaanga. Target-ku closest-a irukkura <code>k</code> values return pannanum (any order). n-a vida chinna time-la pannanum (balanced BST-na).</p>",
    example: "Input: root = [4,2,5,1,3], target = 3.714286, k = 2\nOutput: [4,3]",
    approach: "<ol><li>Brute force: inorder list + sliding window of size k (or heap): O(n).</li><li>Optimal O(h + k): rendu stacks. <code>pred</code> stack-la target-ku &lt;= values path, <code>succ</code> stack-la target-ku &gt; values path (search path-la build pannalaam).</li><li>Ovvoru step-layum rendu top-la closer-a irukkuradha edu, adhoda stack-a advance pannu (pred-ku next smaller, succ-ku next larger). Merge two sorted lists maadhiri.</li><li>Dry run: path 4,2,3. pred stack [2,3] (top 3), succ stack [4]. 3 vs 4: |3.71-4| = 0.29 &lt; 0.71 so 4 edu; succ next 5. 3 (0.71) vs 5 (1.29): 3 edu. k=2 done -> [4,3].</li></ol>",
    code: `List<Integer> closestKValues(TreeNode root, double target, int k) {
    Deque<TreeNode> pred = new ArrayDeque<>(), succ = new ArrayDeque<>();
    TreeNode cur = root;
    while (cur != null) {                       // search path-la rendu stacks build
        if (cur.val <= target) { pred.push(cur); cur = cur.right; }
        else { succ.push(cur); cur = cur.left; }
    }
    List<Integer> res = new ArrayList<>();
    while (res.size() < k) {
        boolean takePred = succ.isEmpty()
            || (!pred.isEmpty() && target - pred.peek().val <= succ.peek().val - target);
        if (takePred) {
            TreeNode t = pred.pop(); res.add(t.val);
            for (TreeNode x = t.left; x != null; x = x.right) pred.push(x); // next smaller
        } else {
            TreeNode t = succ.pop(); res.add(t.val);
            for (TreeNode x = t.right; x != null; x = x.left) succ.push(x); // next larger
        }
    }
    return res;
}`,
    time: "O(h + k)", space: "O(h + k)",
  },
  {
    no: 36, title: "Contains Duplicate III", source: "LeetCode 220", difficulty: "Hard", pattern: "sliding window + TreeSet ceiling", scenario: "Balanced BST (TreeSet) + window combo", companies: "Google, Airbnb, Amazon",
    question: "<p><code>nums</code>, <code>indexDiff</code>, <code>valueDiff</code> kudupaanga. <code>i != j</code>, <code>|i - j| &lt;= indexDiff</code>, <code>|nums[i] - nums[j]| &lt;= valueDiff</code> irukkura pair irundha true.</p>",
    example: "Input: nums = [1,2,3,1], indexDiff = 3, valueDiff = 0\nOutput: true\nWhy: index 0 and 3, rendum 1",
    approach: "<ol><li>Brute force: ovvoru i-kum adutha indexDiff elements check: O(n k).</li><li>Last <code>indexDiff</code> elements-a TreeSet (Red-Black BST)-la vechukko. Pudhu x-ku <code>ceiling(x - valueDiff)</code> edu: adhu irundhu <code>&lt;= x + valueDiff</code> na answer true.</li><li>Window size thaandina <code>nums[i - indexDiff]</code> remove pannu. Overflow avoid panna <code>long</code>.</li><li>Dry run: i=0 add 1. i=1 ceiling(2) of {1} illa, add 2. i=2 ceiling(3) illa, add 3. i=3 ceiling(1) = 1 &lt;= 1 -> true.</li></ol>",
    code: `boolean containsNearbyAlmostDuplicate(int[] nums, int indexDiff, int valueDiff) {
    TreeSet<Long> window = new TreeSet<>();
    for (int i = 0; i < nums.length; i++) {
        long x = nums[i];
        Long c = window.ceiling(x - valueDiff);       // x - t ku mela smallest
        if (c != null && c <= x + valueDiff) return true;
        window.add(x);
        if (i >= indexDiff) window.remove((long) nums[i - indexDiff]); // window shrink
    }
    return false;
}`,
    time: "O(n log k)", space: "O(k)",
    followUp: "O(n) solution: bucket sort idea, bucket size = valueDiff + 1, same / adjacent bucket mattum check.",
  },
]);
