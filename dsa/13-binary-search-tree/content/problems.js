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
]);
