/* Binary Trees: problem cards, Easy -> Medium -> Hard. Every scenario of the topic covered. */
DSAKit.problems([
  {
    no: 1, title: "Binary Tree Inorder Traversal", source: "LeetCode 94", difficulty: "Easy", pattern: "DFS traversal (recursive + iterative stack)", scenario: "Basic traversal: Left, Root, Right", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p>Binary tree-oda <code>root</code> kudupaanga. Inorder traversal order-la (Left → Root → Right) node values-a list-a return pannanum. Interviewer kandippa <b>iterative version</b> kekpaanga (recursion use pannama).</p><p>Constraints: nodes 0..100, values -100..100.</p>",
    example: "Input: root = [1,null,2,3]\nOutput: [1,3,2]\nWhy: 1-ku left illa, so 1 print; apram right subtree (2)-oda left 3 first, apram 2.",
    approach: "<ol><li><b>Recursive:</b> <code>go(left); add(root); go(right);</code>. Simple, aana skewed tree-la (n = 10<sup>5</sup>) call stack overflow aagalaam.</li><li><b>Iterative idea:</b> recursion internally oru stack dhaan. Adha naame <code>ArrayDeque</code> stack-a maintain pannrom.</li><li><code>cur</code>-ai left-most varaikkum push panni pogrom (ovvoru node-um 'pending' aagudhu).</li><li>Left mudinjaa stack-la irundhu pop pannu → adhu dhaan next inorder node → result-la add → apram <code>cur = cur.right</code>.</li><li><b>Dry run</b> [1,null,2,3]: push 1 → pop 1, add 1, cur = 2 → push 2, push 3 (2-oda left) → pop 3, add → pop 2, add. Result [1,3,2].</li><li>Library-la book-a shelf-la left-to-right arrange panra maadhiri: left shelf mudichitu dhaan middle book.</li></ol>",
    code: `List<Integer> inorderTraversal(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode cur = root;
    while (cur != null || !stack.isEmpty()) {
        while (cur != null) {          // left-most varaikkum push pannu
            stack.push(cur);
            cur = cur.left;
        }
        cur = stack.pop();             // left mudinjadhu, ippo root
        res.add(cur.val);
        cur = cur.right;               // apram right subtree
    }
    return res;
}
// recursive version (compare panna)
void inorderRec(TreeNode node, List<Integer> res) {
    if (node == null) return;
    inorderRec(node.left, res);
    res.add(node.val);
    inorderRec(node.right, res);
}`,
    time: "O(n)", space: "O(h) stack (skewed-la O(n))",
    followUp: "O(1) extra space-la pannunga nu sonna: Morris traversal (card 32 paarunga).",
  },
  {
    no: 2, title: "Binary Tree Preorder Traversal (iterative)", source: "LeetCode 144", difficulty: "Easy", pattern: "DFS traversal (iterative stack)", scenario: "Root first traversal: Root, Left, Right",
    question: "<p>Tree-oda preorder traversal (Root → Left → Right) return pannanum. Recursion illama stack vechu pannunga.</p>",
    example: "Input: root = [1,2,3,4,5]\nOutput: [1,2,4,5,3]",
    approach: "<ol><li>Stack-la root push pannu.</li><li>Pop panna node-a udane result-la add (root first).</li><li>Apram <b>right-a first push</b>, left-a next push. Yen? Stack LIFO, adhanala left dhaan first pop aaganum.</li><li>Dry run: stack [1] → pop 1, push 3, 2 → pop 2, push 5, 4 → pop 4 → pop 5 → pop 3. Result [1,2,4,5,3].</li></ol>",
    code: `List<Integer> preorderTraversal(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);
    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        res.add(node.val);                          // root first
        if (node.right != null) stack.push(node.right); // right first push
        if (node.left != null) stack.push(node.left);   // left top-la irukkum
    }
    return res;
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 3, title: "Binary Tree Postorder Traversal (iterative)", source: "LeetCode 145", difficulty: "Easy", pattern: "DFS traversal (reverse trick)", scenario: "Children first, root last: Left, Right, Root",
    question: "<p>Tree-oda postorder traversal (Left → Right → Root) iterative-a return pannanum.</p>",
    example: "Input: root = [1,null,2,3]\nOutput: [3,2,1]",
    approach: "<ol><li>Trick: Root → Right → Left order-la preorder maadhiri pannunga, apram adha <b>reverse</b> pannina Left → Right → Root kidaikkum.</li><li>Reverse-a thani step-a pannaama, result-oda <b>front-la add</b> (<code>addFirst</code>) pannrom.</li><li>Stack-la left-a first push, right-a next push (appo right first pop aagum).</li><li>Dry run [1,null,2,3]: pop 1 → res [1], push 2 → pop 2 → res [2,1], push 3 → pop 3 → res [3,2,1].</li><li>Interviewer 'one stack with lastVisited pointer' kekkalaam; idhu simple-a explain panna best.</li></ol>",
    code: `List<Integer> postorderTraversal(TreeNode root) {
    LinkedList<Integer> res = new LinkedList<>();
    if (root == null) return res;
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);
    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        res.addFirst(node.val);                      // front-la add = reverse
        if (node.left != null) stack.push(node.left);
        if (node.right != null) stack.push(node.right);
    }
    return res;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 4, title: "Maximum Depth of Binary Tree", source: "LeetCode 104", difficulty: "Easy", pattern: "post-order DFS (return value from children)", scenario: "Height calculate pannradhu", mustDo: true, companies: "Amazon, LinkedIn, Microsoft",
    question: "<p>Root-la irundhu farthest leaf varaikkum ulla longest path-la evlo <b>nodes</b> irukku nu return pannanum (max depth).</p>",
    example: "Input: root = [3,9,20,null,null,15,7]\nOutput: 3\nWhy: 3 → 20 → 15 (3 nodes).",
    approach: "<ol><li>Ovvoru node-um thannoda children kitta 'unnoda height enna?' nu kekkudhu, max edutthu +1 pannudhu. Idhu dhaan bottom-up (post-order) pattern.</li><li>Base case: <code>null</code> → 0.</li><li>Dry run: 9 → 1, 15 → 1, 7 → 1, 20 → 1 + max(1,1) = 2, 3 → 1 + max(1,2) = 3.</li><li>Company hierarchy maadhiri: ovvoru manager-um 'en team-la evlo levels' nu kezha irundhu report vaanguraanga.</li><li>BFS-la level count pannalum same answer.</li></ol>",
    code: `int maxDepth(TreeNode root) {
    if (root == null) return 0;                  // empty tree height 0
    int left = maxDepth(root.left);
    int right = maxDepth(root.right);
    return 1 + Math.max(left, right);            // children max + naan
}`,
    time: "O(n)", space: "O(h)",
    followUp: "Height edges-la venuma nodes-la venuma nu interviewer kitta clarify pannunga (edges = nodes - 1).",
  },
  {
    no: 5, title: "Minimum Depth of Binary Tree", source: "LeetCode 111", difficulty: "Easy", pattern: "BFS level order (early stop)", scenario: "Nearest leaf: BFS first leaf-la stop",
    question: "<p>Root-la irundhu <b>nearest leaf</b> varaikkum ulla path-la evlo nodes nu return pannanum. Leaf = rendu child-um illadha node.</p>",
    example: "Input: root = [2,null,3,null,4,null,5,null,6]\nOutput: 5\nWhy: Skewed tree, ore leaf 6 dhaan.",
    approach: "<ol><li>Trap: <code>1 + min(left, right)</code> nu ezhudhina, oru child null-a irundha 0 vandhu wrong answer varum (null leaf illa!).</li><li>Best: BFS. Level by level pogrom; first leaf paatha udane andha level-a return. Mattha levels-a paakkave vendam.</li><li>Dry run [3,9,20,null,null,15,7]: level 1 [3] leaf illa → level 2 [9,20], 9 leaf → answer 2.</li><li>Bus stop-la first vara bus-la ernidradhu maadhiri: nearest dhaan venum, ellathayum wait panna vendam.</li></ol>",
    code: `int minDepth(TreeNode root) {
    if (root == null) return 0;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.add(root);
    int depth = 1;
    while (!q.isEmpty()) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            if (node.left == null && node.right == null) return depth; // first leaf
            if (node.left != null) q.add(node.left);
            if (node.right != null) q.add(node.right);
        }
        depth++;
    }
    return depth;
}`,
    time: "O(n)", space: "O(w) (w = max width)",
  },
  {
    no: 6, title: "Same Tree", source: "LeetCode 100", difficulty: "Easy", pattern: "two-tree simultaneous DFS", scenario: "Rendu tree-a compare pannradhu", mustDo: true, companies: "Amazon, Bloomberg",
    question: "<p>Rendu tree <code>p</code>, <code>q</code> kudupaanga. Structure-um values-um exact-a same-aa nu true/false return pannanum.</p>",
    example: "Input: p = [1,2,3], q = [1,2,3]\nOutput: true",
    approach: "<ol><li>Rendu tree-layum same position-la parallel-a walk pannrom.</li><li>Rendum null → true. Onnu mattum null → false. Values differ → false.</li><li>Illana left-left and right-right rendum same-aa irukkanum.</li><li>Dry run: (1,1) ok → (2,2) ok, children null-null → (3,3) ok → true.</li></ol>",
    code: `boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;
    if (p == null || q == null) return false;   // onnu mattum null
    if (p.val != q.val) return false;
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 7, title: "Invert Binary Tree", source: "LeetCode 226", difficulty: "Easy", pattern: "pre-order / post-order swap", scenario: "Tree-a modify pannradhu (mirror)", companies: "Google, Amazon",
    question: "<p>Tree-a mirror image-a maathanum: ovvoru node-oda left and right child-a swap pannanum. New root return pannanum.</p>",
    example: "Input: root = [4,2,7,1,3,6,9]\nOutput: [4,7,2,9,6,3,1]",
    approach: "<ol><li>Ovvoru node-layum left, right-a swap pannu, apram rendu subtree-kum adhe pannu.</li><li>Kannadi (mirror) munnaadi nikkra maadhiri: left kai right-a theriyum.</li><li>Dry run: 4-la swap → left 7, right 2. 7-la swap → 9, 6. 2-la swap → 3, 1.</li><li>BFS queue vechum pannalaam (deep tree-la stack overflow avoid panna).</li></ol>",
    code: `TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode tmp = root.left;          // swap
    root.left = root.right;
    root.right = tmp;
    invertTree(root.left);
    invertTree(root.right);
    return root;
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 8, title: "Symmetric Tree", source: "LeetCode 101", difficulty: "Easy", pattern: "two-pointer DFS on mirror positions", scenario: "Tree thannoda mirror-a check", companies: "Microsoft, LinkedIn",
    question: "<p>Tree center-la irundhu paatha symmetric-aa (left subtree right subtree-oda mirror-aa) nu return pannanum.</p>",
    example: "Input: root = [1,2,2,3,4,4,3]\nOutput: true",
    approach: "<ol><li>Same Tree maadhiri dhaan, aana compare panra pairs maarum: <code>a.left</code> vs <code>b.right</code>, <code>a.right</code> vs <code>b.left</code>.</li><li>Base cases: rendum null → true, onnu null → false, values differ → false.</li><li>Dry run: (2,2) ok → (3 outer, 3 outer) ok, (4 inner, 4 inner) ok → true.</li><li>Butterfly wings maadhiri: left wing-oda outer edge right wing-oda outer edge kooda match aaganum.</li></ol>",
    code: `boolean isSymmetric(TreeNode root) {
    return root == null || isMirror(root.left, root.right);
}
boolean isMirror(TreeNode a, TreeNode b) {
    if (a == null && b == null) return true;
    if (a == null || b == null || a.val != b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left); // outer & inner
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 9, title: "Diameter of Binary Tree", source: "LeetCode 543", difficulty: "Easy", pattern: "post-order DFS + global answer", scenario: "Return height to parent, update global answer", mustDo: true, companies: "Facebook, Amazon, Google",
    question: "<p>Tree-la evvaadhu rendu nodes-ku naduvula ulla longest path-oda length (<b>edges</b> count) return pannanum. Path root vazhiya pogaanum nu avasiyam illa.</p>",
    example: "Input: root = [1,2,3,4,5]\nOutput: 3\nWhy: 4 → 2 → 1 → 3 (or 5 → 2 → 1 → 3), 3 edges.",
    approach: "<ol><li><b>Brute force:</b> ovvoru node-layum height(left) + height(right) calculate. Height-a thirumba thirumba compute pannradhaala O(n²) (skewed tree).</li><li><b>Optimal:</b> ore DFS. Function parent-ku <b>height</b> return pannudhu, aana adhe neram <code>leftH + rightH</code>-a vechu global <code>best</code>-a update pannudhu.</li><li>Key idea: parent-ku return pannradhu (one side height) and global answer (rendu side sum) rendum <b>different</b>. Idhu dhaan most common mistake.</li><li>Dry run: 4 → h 1, 5 → h 1, 2: best = 1+1 = 2, h 2. 3 → h 1. 1: best = 2+1 = 3, h 3. Answer 3.</li></ol>",
    code: `int best = 0;
int diameterOfBinaryTree(TreeNode root) {
    best = 0;
    height(root);
    return best;
}
int height(TreeNode node) {
    if (node == null) return 0;
    int lh = height(node.left);
    int rh = height(node.right);
    best = Math.max(best, lh + rh);   // indha node vazhiya pogra path
    return 1 + Math.max(lh, rh);      // parent-ku one side mattum
}`,
    time: "O(n)", space: "O(h)",
    followUp: "N-ary tree-la diameter: top 2 child heights-a sum pannunga.",
  },
  {
    no: 10, title: "Balanced Binary Tree", source: "LeetCode 110", difficulty: "Easy", pattern: "post-order DFS with sentinel (-1)", scenario: "Bottom-up check, early exit", mustDo: true, companies: "Amazon, Google",
    question: "<p>Tree height-balanced-aa nu check pannanum: ovvoru node-layum left height and right height difference ≤ 1 irukkanum.</p>",
    example: "Input: root = [1,2,2,3,3,null,null,4,4]\nOutput: false\nWhy: root-la left height 3, right height 1, diff 2.",
    approach: "<ol><li><b>Brute force:</b> ovvoru node-kum height() call pannina O(n²).</li><li><b>Optimal:</b> height function-e balance check-um pannudhu. Unbalanced-a irundha <code>-1</code> return (sentinel). Parent -1 paatha udane adhuvum -1 return pannum.</li><li>Dry run: 4,4 → 1 each, 3 → 2, 3 (leaf) → 1, 2 → 3, right 2 → 1, root: |3 - 1| = 2 → -1 → false.</li><li>Seesaw maadhiri: rendu pakkam weight difference 1-ku mela pona tilt aagidum.</li></ol>",
    code: `boolean isBalanced(TreeNode root) {
    return check(root) != -1;
}
int check(TreeNode node) {
    if (node == null) return 0;
    int lh = check(node.left);
    if (lh == -1) return -1;                 // already unbalanced
    int rh = check(node.right);
    if (rh == -1) return -1;
    if (Math.abs(lh - rh) > 1) return -1;
    return 1 + Math.max(lh, rh);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 11, title: "Subtree of Another Tree", source: "LeetCode 572", difficulty: "Easy", pattern: "DFS + Same Tree check", scenario: "Oru tree-kulla innoru tree irukka", companies: "Amazon, Facebook",
    question: "<p><code>root</code> and <code>subRoot</code> kudupaanga. <code>root</code>-la oru node-ai eduthu adhoda full subtree <code>subRoot</code>-ku exact-a same-aa irukka nu return pannanum.</p>",
    example: "Input: root = [3,4,5,1,2], subRoot = [4,1,2]\nOutput: true",
    approach: "<ol><li>root-oda ovvoru node-layum 'inga irundhu Same Tree-aa?' nu check pannrom.</li><li>Match aagalana left subtree-la thedu, illana right subtree-la thedu.</li><li>Worst case O(m·n). Dry run: 3 vs 4 → values differ. Left 4 vs 4 → 1==1, 2==2 → true.</li><li>Optimal follow-up: rendu tree-ayum null marker oda serialize panni string matching (KMP) → O(m+n).</li></ol>",
    code: `boolean isSubtree(TreeNode root, TreeNode subRoot) {
    if (root == null) return subRoot == null;
    if (same(root, subRoot)) return true;
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}
boolean same(TreeNode a, TreeNode b) {
    if (a == null && b == null) return true;
    if (a == null || b == null || a.val != b.val) return false;
    return same(a.left, b.left) && same(a.right, b.right);
}`,
    time: "O(m·n)", space: "O(h)",
    followUp: "Serialize + KMP / hashing vechu O(m + n)-la pannalaam.",
  },
  {
    no: 12, title: "Path Sum", source: "LeetCode 112", difficulty: "Easy", pattern: "pre-order DFS (top-down state)", scenario: "Root-to-leaf path sum check", companies: "Amazon, Microsoft",
    question: "<p>Root-la irundhu <b>leaf</b> varaikkum oru path-oda sum <code>targetSum</code>-ku equal-aa irukka nu true/false return pannanum.</p>",
    example: "Input: root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22\nOutput: true\nWhy: 5 → 4 → 11 → 2.",
    approach: "<ol><li>Top-down: kezha pogum podhu remaining sum-a kuraichitte pogrom (<code>target - node.val</code>).</li><li>Leaf-la remaining == node.val aa nu check.</li><li>Dry run: 22 → 5 (17 left) → 4 (13) → 11 (2) → leaf 2 → 2 == 2 → true.</li><li>Trap: empty tree-ku target 0 kuduthaalum false. Leaf-la mattum check pannanum, null-la illa.</li></ol>",
    code: `boolean hasPathSum(TreeNode root, int targetSum) {
    if (root == null) return false;
    if (root.left == null && root.right == null) return root.val == targetSum; // leaf
    int rem = targetSum - root.val;
    return hasPathSum(root.left, rem) || hasPathSum(root.right, rem);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 13, title: "Binary Tree Paths", source: "LeetCode 257", difficulty: "Easy", pattern: "DFS + backtracking", scenario: "Ellaa root-to-leaf paths-um print", companies: "Google, Facebook",
    question: "<p>Ellaa root-to-leaf paths-um <code>\"1->2->5\"</code> format string-a list-la return pannanum.</p>",
    example: "Input: root = [1,2,3,null,5]\nOutput: [\"1->2->5\",\"1->3\"]",
    approach: "<ol><li>DFS pogum podhu current path-a <code>StringBuilder</code>-la append pannrom.</li><li>Leaf vandha path-a result-la add.</li><li>Thirumbi varum podhu (backtrack) builder length-a pazhaya length-ku set pannrom, adhanala next branch-ku clean path kidaikkum.</li><li>Dry run: \"1\" → \"1->2\" → \"1->2->5\" leaf add → back to \"1\" → \"1->3\" leaf add.</li></ol>",
    code: `List<String> binaryTreePaths(TreeNode root) {
    List<String> res = new ArrayList<>();
    dfs(root, new StringBuilder(), res);
    return res;
}
void dfs(TreeNode node, StringBuilder sb, List<String> res) {
    if (node == null) return;
    int len = sb.length();
    if (len > 0) sb.append("->");
    sb.append(node.val);
    if (node.left == null && node.right == null) res.add(sb.toString());
    else {
        dfs(node.left, sb, res);
        dfs(node.right, sb, res);
    }
    sb.setLength(len);                 // backtrack
}`,
    time: "O(n·h) (string copy per leaf)", space: "O(h)",
  },
  {
    no: 14, title: "Count Complete Tree Nodes", source: "LeetCode 222", difficulty: "Easy", pattern: "complete tree property + height compare", scenario: "Complete tree-la O(n)-ku kammiya count", companies: "Google, Amazon",
    question: "<p><b>Complete</b> binary tree (last level thavira ellaa level-um full, last level left side-la irundhu fill) kudupaanga. Total nodes count-a O(n)-ku kammiya kandupidikanum.</p>",
    example: "Input: root = [1,2,3,4,5,6]\nOutput: 6",
    approach: "<ol><li>Brute force: simple DFS count → O(n). Aana complete property use pannala.</li><li>Left-most path height <code>lh</code>, right-most path height <code>rh</code> edunga. Equal-aa irundha adhu <b>perfect</b> tree → <code>2^h - 1</code> nodes, direct formula.</li><li>Equal illana <code>1 + count(left) + count(right)</code>. Rendu side-la oru side kandippa perfect, adhanala recursion O(log n) levels mattum pogum.</li><li>Dry run: root lh = 3, rh = 2 → recurse. Left (2): lh 2, rh 2 → 3. Right (3): lh 2 (3→6), rh 1 → recurse → 1 + 1 + 0 = 2. Total 1+3+2 = 6.</li></ol>",
    code: `int countNodes(TreeNode root) {
    if (root == null) return 0;
    int lh = 0, rh = 0;
    for (TreeNode t = root; t != null; t = t.left) lh++;
    for (TreeNode t = root; t != null; t = t.right) rh++;
    if (lh == rh) return (1 << lh) - 1;          // perfect tree formula
    return 1 + countNodes(root.left) + countNodes(root.right);
}`,
    time: "O(log² n)", space: "O(log n)",
  },
  {
    no: 15, title: "Binary Tree Level Order Traversal", source: "LeetCode 102", difficulty: "Medium", pattern: "BFS level order (queue size snapshot)", scenario: "Level by level answer", mustDo: true, companies: "Amazon, Microsoft, Facebook",
    question: "<p>Tree-oda values-a level by level (left to right) <code>List&lt;List&lt;Integer&gt;&gt;</code>-a return pannanum.</p>",
    example: "Input: root = [3,9,20,null,null,15,7]\nOutput: [[3],[9,20],[15,7]]",
    approach: "<ol><li>Queue-la root podu. Loop start-la <code>size = q.size()</code> snapshot edunga, adhu dhaan indha level-la ulla nodes.</li><li>Exact-a <code>size</code> times poll panni, children-a queue-la add pannrom. Avanga next level.</li><li>Dry run: q [3] size 1 → [[3]], q [9,20] size 2 → [9,20], q [15,7] → [15,7].</li><li>School assembly maadhiri: row by row (level) call pannrom; oru row mudinja dhaan next row.</li><li>Idhu dhaan right view, zigzag, average of levels, min depth ellathukkum base template.</li></ol>",
    code: `List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.add(root);
    while (!q.isEmpty()) {
        int size = q.size();                 // indha level-la evlo nodes
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.add(node.left);
            if (node.right != null) q.add(node.right);
        }
        res.add(level);
    }
    return res;
}`,
    time: "O(n)", space: "O(w)",
    followUp: "Bottom-up level order (LeetCode 107): result-a reverse pannunga, illa front-la add pannunga.",
  },
  {
    no: 16, title: "Binary Tree Zigzag Level Order Traversal", source: "LeetCode 103", difficulty: "Medium", pattern: "BFS + direction flag", scenario: "Alternate direction levels", companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Level order dhaan, aana first level left→right, next right→left, apram thirumba left→right nu alternate-a return pannanum.</p>",
    example: "Input: root = [3,9,20,null,null,15,7]\nOutput: [[3],[20,9],[15,7]]",
    approach: "<ol><li>Normal BFS pannunga; queue order maatha vendam.</li><li>Ovvoru level-kum oru <code>LinkedList</code>: <code>leftToRight</code> true-na <code>addLast</code>, false-na <code>addFirst</code>.</li><li>Level mudinja flag-a flip pannunga.</li><li>Dry run: [3] → flip → level 2 poll 9 addFirst → [9], 20 addFirst → [20,9] → flip → [15,7].</li></ol>",
    code: `List<List<Integer>> zigzagLevelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.add(root);
    boolean leftToRight = true;
    while (!q.isEmpty()) {
        int size = q.size();
        LinkedList<Integer> level = new LinkedList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            if (leftToRight) level.addLast(node.val);
            else level.addFirst(node.val);       // reverse direction
            if (node.left != null) q.add(node.left);
            if (node.right != null) q.add(node.right);
        }
        res.add(level);
        leftToRight = !leftToRight;              // direction flip
    }
    return res;
}`,
    time: "O(n)", space: "O(w)",
  },
  {
    no: 17, title: "Binary Tree Right Side View", source: "LeetCode 199", difficulty: "Medium", pattern: "BFS last-of-level / DFS depth == size", scenario: "Views: right side (left view same logic)", mustDo: true, companies: "Facebook, Amazon",
    question: "<p>Tree-oda right side-la nikkra oruthar paakkura nodes (ovvoru level-layum right-most node) top to bottom return pannanum.</p>",
    example: "Input: root = [1,2,3,null,5,null,4]\nOutput: [1,3,4]",
    approach: "<ol><li>BFS: ovvoru level-oda last node (<code>i == size - 1</code>) dhaan right view.</li><li>DFS alternative (code ithu): root → <b>right first</b> → left. Oru depth-ku first vara node-a mattum eduthukkurom: <code>depth == res.size()</code> aana add.</li><li>Dry run: 1 (d0, add) → 3 (d1, add) → 4 (d2, add) → 2 (d1, already irukku skip) → 5 (d2 skip). Result [1,3,4].</li><li>Left view-ku left first visit pannunga, ellam same.</li><li>Trap: right child mattum paakkardhu wrong; left subtree deep-a irundha adhuvum right view-la theriyum.</li></ol>",
    code: `List<Integer> rightSideView(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    dfs(root, 0, res);
    return res;
}
void dfs(TreeNode node, int depth, List<Integer> res) {
    if (node == null) return;
    if (depth == res.size()) res.add(node.val);   // indha depth-ku first node
    dfs(node.right, depth + 1, res);               // right first
    dfs(node.left, depth + 1, res);
}`,
    time: "O(n)", space: "O(h)",
    followUp: "Left view: left first visit pannunga. Top/bottom view: horizontal distance venum (card 20).",
  },
  {
    no: 18, title: "Populating Next Right Pointers in Each Node II", source: "LeetCode 117", difficulty: "Medium", pattern: "level linking with dummy node (O(1) space BFS)", scenario: "Same level nodes-a connect pannradhu", companies: "Microsoft, Amazon, Bloomberg",
    question: "<p>Ovvoru node-kum <code>next</code> pointer irukku. Adha same level-la adhoda right-la irukra node-ku point pannanum; right-la yaarum illana <code>null</code>. Tree perfect-a irukkanum nu avasiyam illa. Extra space O(1) venum.</p>",
    example: "Input: root = [1,2,3,4,5,null,7]\nOutput: [1,#,2,3,#,4,5,7,#]\nWhy: # = level end.",
    approach: "<ol><li>Easy way: BFS queue, level-la ovvoru node-um next node-ku point. Aana O(w) space.</li><li>O(1) idea: current level already <code>next</code> vechu linked list-a irukku. Adha walk panni, next level-ku oru <b>dummy head</b> + <code>tail</code> vechu children-a link pannrom.</li><li>Level mudinjaa <code>cur = dummy.next</code> (next level-oda first node).</li><li>Dry run: level [1]: tail → 2 → 3. Level [2,3]: tail → 4 → 5 → 7. Level [4,5,7]: children illa → dummy.next null → stop.</li><li>Train coaches maadhiri: ovvoru coach-um adutha coach-a hook pannudhu.</li></ol>",
    code: `Node connect(Node root) {
    Node cur = root;
    while (cur != null) {
        Node dummy = new Node(0), tail = dummy;   // next level-oda list
        for (Node p = cur; p != null; p = p.next) {
            if (p.left != null) { tail.next = p.left; tail = tail.next; }
            if (p.right != null) { tail.next = p.right; tail = tail.next; }
        }
        cur = dummy.next;                          // next level-ku po
    }
    return root;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 19, title: "Maximum Width of Binary Tree", source: "LeetCode 662", difficulty: "Medium", pattern: "BFS with heap-style indices", scenario: "Level width including null gaps", mustDo: true, companies: "Amazon, Google",
    question: "<p>Ella levels-layum maximum width return pannanum. Width = andha level-la left-most non-null node-la irundhu right-most non-null node varaikkum, naduvula ulla null positions-um count aagum.</p>",
    example: "Input: root = [1,3,2,5,3,null,9]\nOutput: 4\nWhy: last level 5,3,null,9 → 4 positions.",
    approach: "<ol><li>Heap array maadhiri index kudunga: node index i-na left 2i+1, right 2i+2.</li><li>Ovvoru level-layum width = lastIndex - firstIndex + 1.</li><li>Problem: deep skewed tree-la index 2<sup>depth</sup> aagi overflow. Fix: ovvoru level-layum index-a level-oda first index-ai kazhichu normalize pannunga.</li><li>Dry run: [1:0] → [3:0, 2:1] width 2 → [5:0, 3:1, 9:3] width 4.</li><li>Theatre seat numbers maadhiri: empty seats-um count aagum.</li></ol>",
    code: `int widthOfBinaryTree(TreeNode root) {
    if (root == null) return 0;
    Deque<TreeNode> q = new ArrayDeque<>();
    Deque<Long> idx = new ArrayDeque<>();
    q.add(root);
    idx.add(0L);
    long best = 0;
    while (!q.isEmpty()) {
        int size = q.size();
        long first = idx.peekFirst(), last = first;
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            long id = idx.poll() - first;        // normalize, overflow avoid
            last = id;
            if (node.left != null) { q.add(node.left); idx.add(2 * id + 1); }
            if (node.right != null) { q.add(node.right); idx.add(2 * id + 2); }
        }
        best = Math.max(best, last + 1);         // first normalize aagi 0
    }
    return (int) best;
}`,
    time: "O(n)", space: "O(w)",
  },
  {
    no: 20, title: "Top View and Bottom View of Binary Tree", source: "Classic (GFG: Top View / Bottom View of Binary Tree)", difficulty: "Medium", pattern: "BFS + horizontal distance (TreeMap)", scenario: "Views: top and bottom", companies: "Amazon, Flipkart, Paytm",
    question: "<p>Tree-a mela irundhu paatha theriyura nodes (top view) and kezha irundhu paatha theriyura nodes (bottom view), left-most column-la irundhu right-most column varaikkum return pannanum.</p>",
    example: "Input: root = [1,2,3,4,5,6,7]\nTop view: [4,2,1,3,7]\nBottom view: [4,2,6,3,7]\nWhy: column 0-la 1, 5, 6 moonum varum; 5 and 6 same level-la, BFS-la later vara 6 overwrite pannum.",
    approach: "<ol><li>Ovvoru node-kum <b>horizontal distance (hd)</b>: root 0, left child hd-1, right child hd+1. Same hd = same vertical column.</li><li>BFS pannrom (level order), adhanala mela irukra node first varum.</li><li><b>Top view:</b> column-ku first vara node mattum (<code>putIfAbsent</code>).</li><li><b>Bottom view:</b> column-ku last vara node (<code>put</code> overwrite).</li><li><code>TreeMap</code> columns-a sorted-a vechukkum (left to right).</li><li>Trap: DFS use pannina mela irukra node first varum nu guarantee illa; BFS dhaan safe (illana depth-um store pannanum).</li><li>Dry run [1,2,3,4,5,6,7]: hd map: 1→0, 2→-1, 3→1, 4→-2, 5→0, 6→0, 7→2. Top: {-2:4,-1:2,0:1,1:3,2:7}. Bottom: column 0-la last 6.</li></ol>",
    code: `List<Integer> topView(TreeNode root) {
    return view(root, true);
}
List<Integer> bottomView(TreeNode root) {
    return view(root, false);
}
List<Integer> view(TreeNode root, boolean top) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    TreeMap<Integer, Integer> col = new TreeMap<>();
    Queue<TreeNode> q = new ArrayDeque<>();
    Queue<Integer> hd = new ArrayDeque<>();
    q.add(root);
    hd.add(0);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        int h = hd.poll();
        if (top) col.putIfAbsent(h, node.val);   // first one mattum
        else col.put(h, node.val);               // last one overwrite
        if (node.left != null) { q.add(node.left); hd.add(h - 1); }
        if (node.right != null) { q.add(node.right); hd.add(h + 1); }
    }
    res.addAll(col.values());
    return res;
}`,
    time: "O(n log n) (TreeMap)", space: "O(n)",
    followUp: "TreeMap illama O(n): min hd, max hd track panni HashMap use pannunga.",
  },
  {
    no: 21, title: "Boundary Traversal of Binary Tree", source: "LeetCode 545 / GFG: Boundary Traversal of binary tree", difficulty: "Medium", pattern: "three-part traversal (left edge, leaves, right edge)", scenario: "Tree-oda outline (anti-clockwise)", companies: "Amazon, Microsoft, Samsung",
    question: "<p>Tree-oda boundary-a anti-clockwise order-la return pannanum: root, left boundary (leaves thavira), ellaa leaves (left to right), right boundary (leaves thavira, kezha irundhu mela).</p>",
    example: "Input: root = [1,2,3,4,5,6,7,null,null,8,9]\nOutput: [1,2,4,8,9,6,7,3]",
    approach: "<ol><li>Moonu part-a pirichu yosinga, idhu dhaan interview-la clean-a explain panna best.</li><li><b>Left boundary:</b> root.left-la irundhu, left irundha left-ku, illana right-ku pogu; leaf vandha stop (leaf add panna koodadhu, duplicate aagum).</li><li><b>Leaves:</b> simple DFS, left to right.</li><li><b>Right boundary:</b> root.right-la irundhu same logic, aana list-a reverse panni add.</li><li>Root leaf-a irundha (single node) root mattum.</li><li>Dry run: root 1 → left edge [2] (4 leaf, stop) → leaves [4,8,9,6,7] → right edge [3] reverse [3]. Result [1,2,4,8,9,6,7,3].</li></ol>",
    code: `List<Integer> boundary(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    if (!isLeaf(root)) res.add(root.val);
    for (TreeNode t = root.left; t != null; t = (t.left != null ? t.left : t.right))
        if (!isLeaf(t)) res.add(t.val);          // left edge
    addLeaves(root, res);                        // leaves
    List<Integer> right = new ArrayList<>();
    for (TreeNode t = root.right; t != null; t = (t.right != null ? t.right : t.left))
        if (!isLeaf(t)) right.add(t.val);        // right edge
    Collections.reverse(right);                  // kezha irundhu mela
    res.addAll(right);
    return res;
}
boolean isLeaf(TreeNode t) {
    return t.left == null && t.right == null;
}
void addLeaves(TreeNode node, List<Integer> res) {
    if (node == null) return;
    if (isLeaf(node)) { res.add(node.val); return; }
    addLeaves(node.left, res);
    addLeaves(node.right, res);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 22, title: "Lowest Common Ancestor of a Binary Tree", source: "LeetCode 236", difficulty: "Medium", pattern: "post-order DFS (found signal from children)", scenario: "LCA: rendu nodes-oda common ancestor", mustDo: true, companies: "Facebook, Amazon, Microsoft, Google",
    question: "<p>Tree and adhula irukra rendu nodes <code>p</code>, <code>q</code> kudupaanga. Rendukkum common-a irukra <b>deepest</b> ancestor-a return pannanum (oru node thanakke ancestor aagalaam).</p>",
    example: "Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4\nOutput: 5\nWhy: 4 is inside 5's subtree, so 5 itself is the LCA.",
    approach: "<ol><li><b>Brute force:</b> root-la irundhu p-ku path, q-ku path rendu list edunga, last common node. O(n) time, aana extra O(n) space + rendu pass.</li><li><b>Optimal:</b> ore DFS. Node null-aa illa p-aa illa q-aa irundha adhaye return.</li><li>Left and right rendu side-layum non-null vandha → p oru pakkam, q innoru pakkam → <b>indha node dhaan LCA</b>.</li><li>Oru side mattum non-null-na adhaye mela pass pannrom.</li><li>Dry run (p=5, q=4): root 3 → left(5) = 5-ae return (p match). right(1) subtree-la 4 illa → null. So 3 returns 5. Answer 5.</li><li>Family tree maadhiri: rendu cousins-oda closest common thaatha.</li></ol>",
    code: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    if (left != null && right != null) return root;   // split point
    return left != null ? left : right;
}`,
    time: "O(n)", space: "O(h)",
    followUp: "BST-na values compare panni O(h) (LeetCode 235). Parent pointer irundha linked list intersection maadhiri (LeetCode 1650). p/q tree-la illama irukkalaam na (LeetCode 1644) rendaiyum found nu count pannunga.",
  },
  {
    no: 23, title: "Construct Binary Tree from Preorder and Inorder Traversal", source: "LeetCode 105", difficulty: "Medium", pattern: "divide and conquer + index HashMap", scenario: "Traversals-la irundhu tree build", mustDo: true, companies: "Amazon, Microsoft, Bloomberg",
    question: "<p>Unique values ulla tree-oda <code>preorder</code> and <code>inorder</code> arrays kudupaanga. Original tree-a build panni root return pannanum.</p>",
    example: "Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]\nOutput: [3,9,20,null,null,15,7]",
    approach: "<ol><li>Preorder-oda first element eppovume root.</li><li>Inorder-la andha root-a kandupidi: adhukku left-la irukradhu left subtree, right-la irukradhu right subtree.</li><li>Brute force: ovvoru thadava inorder-la linear search → O(n²). Fix: inorder value → index <code>HashMap</code>, O(1) lookup.</li><li>Preorder-la oru global pointer <code>preIdx</code>; left subtree full-a build pannitu dhaan right (preorder order adhu dhaan).</li><li>Dry run: root 3 (inorder idx 1) → left range [0,0] = 9 → right range [2,4]: next pre 20 (idx 3) → left 15, right 7.</li></ol>",
    code: `int preIdx = 0;
Map<Integer, Integer> pos = new HashMap<>();
TreeNode buildTree(int[] preorder, int[] inorder) {
    preIdx = 0;
    pos.clear();
    for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);
    return build(preorder, 0, inorder.length - 1);
}
TreeNode build(int[] preorder, int lo, int hi) {
    if (lo > hi) return null;                     // empty range
    TreeNode root = new TreeNode(preorder[preIdx++]);
    int mid = pos.get(root.val);                  // inorder-la root position
    root.left = build(preorder, lo, mid - 1);
    root.right = build(preorder, mid + 1, hi);
    return root;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Duplicates irundha unique-a build panna mudiyaadhu. Preorder + postorder mattum-na full binary tree-ku dhaan unique (LeetCode 889).",
  },
  {
    no: 24, title: "Construct Binary Tree from Inorder and Postorder Traversal", source: "LeetCode 106", difficulty: "Medium", pattern: "divide and conquer (reverse postorder)", scenario: "Traversals-la irundhu tree build (postorder variant)",
    question: "<p><code>inorder</code> and <code>postorder</code> arrays-la irundhu tree build pannanum.</p>",
    example: "Input: inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]\nOutput: [3,9,20,null,null,15,7]",
    approach: "<ol><li>Postorder-oda <b>last</b> element root.</li><li>Pointer-a end-la irundhu back-a nagarthurom. Reverse postorder = Root, Right, Left. Adhanala <b>right subtree first</b> build pannanum.</li><li>Dry run: root 3 → right range [2,4]: root 20 → right 7, left 15 → left range [0,0]: 9.</li><li>Common mistake: left first build pannina tree thappa varum.</li></ol>",
    code: `int postIdx;
Map<Integer, Integer> inPos = new HashMap<>();
TreeNode buildTree(int[] inorder, int[] postorder) {
    postIdx = postorder.length - 1;
    inPos.clear();
    for (int i = 0; i < inorder.length; i++) inPos.put(inorder[i], i);
    return build(postorder, 0, inorder.length - 1);
}
TreeNode build(int[] postorder, int lo, int hi) {
    if (lo > hi) return null;
    TreeNode root = new TreeNode(postorder[postIdx--]);
    int mid = inPos.get(root.val);
    root.right = build(postorder, mid + 1, hi);   // right first!
    root.left = build(postorder, lo, mid - 1);
    return root;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 25, title: "Path Sum II", source: "LeetCode 113", difficulty: "Medium", pattern: "DFS + backtracking (path list)", scenario: "Ellaa root-to-leaf paths with target sum", mustDo: true, companies: "Amazon, Facebook",
    question: "<p>Root-to-leaf paths-la sum <code>targetSum</code>-ku equal-a irukra <b>ellaa</b> paths-um list of lists-a return pannanum.</p>",
    example: "Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22\nOutput: [[5,4,11,2],[5,8,4,5]]",
    approach: "<ol><li>Path Sum (card 12) maadhiri remaining sum kuraichitte pogrom, aana current path-a oru <code>List</code>-la vechukkurom.</li><li>Leaf-la remaining match aana <b>copy</b> (<code>new ArrayList&lt;&gt;(path)</code>) add pannanum; copy illana later changes result-a kedukkum.</li><li>Return aagum podhu last element-a remove (backtrack).</li><li>Dry run: [5] → [5,4] → [5,4,11] → [5,4,11,7] sum 27 no, remove → [5,4,11,2] sum 22 add → ... → [5,8,4,5] add.</li></ol>",
    code: `List<List<Integer>> pathSum(TreeNode root, int targetSum) {
    List<List<Integer>> res = new ArrayList<>();
    dfs(root, targetSum, new ArrayList<>(), res);
    return res;
}
void dfs(TreeNode node, int rem, List<Integer> path, List<List<Integer>> res) {
    if (node == null) return;
    path.add(node.val);
    rem -= node.val;
    if (node.left == null && node.right == null && rem == 0)
        res.add(new ArrayList<>(path));          // copy add pannu
    else {
        dfs(node.left, rem, path, res);
        dfs(node.right, rem, path, res);
    }
    path.remove(path.size() - 1);                 // backtrack
}`,
    time: "O(n·h) (path copy)", space: "O(h)",
  },
  {
    no: 26, title: "Path Sum III", source: "LeetCode 437", difficulty: "Medium", pattern: "prefix sum + HashMap on tree", scenario: "Path engayum start / end aagalaam (downward only)", mustDo: true, companies: "Amazon, Facebook, Google",
    question: "<p>Sum <code>targetSum</code>-ku equal-a irukra paths count return pannanum. Path root-la start aaga vendam, leaf-la end aaga vendam, aana <b>kezha nokki</b> (parent → child) mattum pogum.</p>",
    example: "Input: root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8\nOutput: 3\nWhy: 5→3, 5→2→1, -3→11.",
    approach: "<ol><li><b>Brute force:</b> ovvoru node-la irundhum DFS start panni sum count → O(n²) skewed-la.</li><li><b>Optimal:</b> 'Subarray Sum Equals K' idea-ve tree-la. Root-la irundhu current node varaikkum prefix sum <code>cur</code>. <code>cur - target</code> munnaadi path-la evlo thadava vandhuchu nu count.</li><li>Map-la <code>{0:1}</code> start-la podanum (root-la irundhe start aagra path-kaga).</li><li>Child-ku poi thirumba varum podhu andha prefix count-a <b>decrement</b> pannanum (backtrack), illana sibling branch-la thappa count aagum.</li><li>Overflow: values 10<sup>9</sup> varaikkum, so <code>long</code> prefix.</li><li>Dry run path 10 → 5 → 3: prefix 10, 15, 18. 18 - 8 = 10 map-la irukku → count 1 (path 5→3).</li></ol>",
    code: `int pathSum(TreeNode root, int targetSum) {
    Map<Long, Integer> freq = new HashMap<>();
    freq.put(0L, 1);                               // empty prefix
    return dfs(root, 0L, targetSum, freq);
}
int dfs(TreeNode node, long cur, int target, Map<Long, Integer> freq) {
    if (node == null) return 0;
    cur += node.val;
    int count = freq.getOrDefault(cur - target, 0);
    freq.merge(cur, 1, Integer::sum);
    count += dfs(node.left, cur, target, freq);
    count += dfs(node.right, cur, target, freq);
    freq.merge(cur, -1, Integer::sum);            // backtrack
    return count;
}`,
    time: "O(n)", space: "O(h) map + stack (worst O(n))",
  },
  {
    no: 27, title: "Count Good Nodes in Binary Tree", source: "LeetCode 1448", difficulty: "Medium", pattern: "pre-order DFS (pass max down)", scenario: "Top-down state: path max", companies: "Microsoft, Amazon",
    question: "<p>Oru node 'good' na: root-la irundhu andha node varaikkum ulla path-la adha vida periya value edhuvum illa. Good nodes count return pannanum.</p>",
    example: "Input: root = [3,1,4,3,null,1,5]\nOutput: 4\nWhy: 3 (root), 4, 5, and left side 3 good.",
    approach: "<ol><li>Top-down: kezha pogum podhu 'ivlo dhooram paatha max' -a parameter-a pass pannrom.</li><li><code>node.val &gt;= maxSoFar</code> na good, count++ and max update.</li><li>Dry run: 3 (max 3, good) → 1 (max 3, no) → 3 (max 3, good, equal ok) → 4 (good, max 4) → 1 (no) → 5 (good). Total 4.</li><li>Mountain trek maadhiri: ippo nikkra spot ivlo dhooram vandha highest point-a vida uyaram-na adhu 'good view'.</li></ol>",
    code: `int goodNodes(TreeNode root) {
    return dfs(root, Integer.MIN_VALUE);
}
int dfs(TreeNode node, int maxSoFar) {
    if (node == null) return 0;
    int good = node.val >= maxSoFar ? 1 : 0;
    int newMax = Math.max(maxSoFar, node.val);
    return good + dfs(node.left, newMax) + dfs(node.right, newMax);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 28, title: "Sum Root to Leaf Numbers", source: "LeetCode 129", difficulty: "Medium", pattern: "pre-order DFS (number building)", scenario: "Path-a number-a build pannradhu", companies: "Amazon, Facebook",
    question: "<p>Ovvoru node-um 0-9 digit. Root-to-leaf path oru number (e.g. 1→2→3 = 123). Ellaa paths numbers-oda sum return pannanum.</p>",
    example: "Input: root = [4,9,0,5,1]\nOutput: 1026\nWhy: 495 + 491 + 40.",
    approach: "<ol><li>Kezha pogum podhu <code>num = num * 10 + node.val</code>.</li><li>Leaf-la andha num-a return; illana left + right sum.</li><li>Dry run: 4 → 49 → 495 (leaf), 491 (leaf) → 40 (leaf). 495 + 491 + 40 = 1026.</li></ol>",
    code: `int sumNumbers(TreeNode root) {
    return dfs(root, 0);
}
int dfs(TreeNode node, int num) {
    if (node == null) return 0;
    num = num * 10 + node.val;
    if (node.left == null && node.right == null) return num;   // leaf
    return dfs(node.left, num) + dfs(node.right, num);
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 29, title: "All Nodes Distance K in Binary Tree", source: "LeetCode 863", difficulty: "Medium", pattern: "parent map + BFS", scenario: "Tree-a undirected graph-a treat pannradhu", mustDo: true, companies: "Amazon, Google, Facebook",
    question: "<p>Tree, oru <code>target</code> node, integer <code>k</code> kudupaanga. Target-la irundhu exact-a <code>k</code> edges distance-la irukra ellaa node values-um return pannanum (mela parent pakkamum pogalaam).</p>",
    example: "Input: root = [3,5,1,6,2,0,8,null,null,7,4], target = 5, k = 2\nOutput: [7,4,1]",
    approach: "<ol><li>Problem: tree-la child-ku mattum dhaan pointer irukku, parent-ku pogave mudiyaadhu.</li><li>Step 1: DFS panni ovvoru node-kum <b>parent map</b> build pannrom. Ippo tree oru undirected graph (left, right, parent = 3 neighbours).</li><li>Step 2: target-la irundhu BFS, <code>visited</code> set vechu (illana parent ↔ child loop). k levels pona apram queue-la irukradhu dhaan answer.</li><li>Dry run: level 0 [5] → level 1 [6,2,3] → level 2 [7,4,1] (6-ku children illa, 2 → 7,4, 3 → 1). k = 2 → [7,4,1].</li><li>Kalyanam-la 'k generation dhooram' relatives maadhiri: mela (parents) and kezha (children) rendu pakkamum pogalaam.</li></ol>",
    code: `List<Integer> distanceK(TreeNode root, TreeNode target, int k) {
    Map<TreeNode, TreeNode> parent = new HashMap<>();
    fillParent(root, null, parent);
    Queue<TreeNode> q = new ArrayDeque<>();
    Set<TreeNode> seen = new HashSet<>();
    q.add(target);
    seen.add(target);
    int dist = 0;
    while (!q.isEmpty() && dist < k) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            for (TreeNode nb : new TreeNode[]{node.left, node.right, parent.get(node)}) {
                if (nb != null && seen.add(nb)) q.add(nb);
            }
        }
        dist++;
    }
    List<Integer> res = new ArrayList<>();
    for (TreeNode node : q) res.add(node.val);
    return res;
}
void fillParent(TreeNode node, TreeNode par, Map<TreeNode, TreeNode> parent) {
    if (node == null) return;
    parent.put(node, par);
    fillParent(node.left, node, parent);
    fillParent(node.right, node, parent);
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 30, title: "Amount of Time for Binary Tree to Be Infected (Burning Tree)", source: "LeetCode 2385 / GFG: Burning Tree", difficulty: "Medium", pattern: "parent map + multi-direction BFS", scenario: "Oru node-la irundhu spread aagura time", companies: "Amazon, Microsoft, Flipkart",
    question: "<p>Minute 0-la <code>start</code> value ulla node-la infection (fire) start aagudhu. Ovvoru minute-um infected node-oda neighbours (left, right, parent) infect aagum. Full tree infect aaga evlo minutes nu return pannanum.</p>",
    example: "Input: root = [1,5,3,null,4,10,6,9,2], start = 3\nOutput: 4\nWhy: 3 → (1,10,6) → (5) → (4) → (9,2): 4 minutes.",
    approach: "<ol><li>Distance K (card 29) maadhiri dhaan: parent map build panni tree-a graph-a maathurom.</li><li>DFS pannum podhe <code>start</code> value ulla node-a kandupidikkurom.</li><li>Start-la irundhu BFS; ovvoru level = 1 minute. Total levels - 1 dhaan answer (first level minute 0).</li><li>Dry run: level 0 [3] → level 1 [1,10,6] → level 2 [5] → level 3 [4] → level 4 [9,2]. 5 levels → 4 minutes.</li><li>Forest fire maadhiri: ovvoru minute-um pakkathu marangalukku mattum parakkum.</li><li>Alternative O(n) single DFS: start-oda depth-um, subtree heights-um vechu max distance kandupidikalaam (follow-up).</li></ol>",
    code: `int amountOfTime(TreeNode root, int start) {
    Map<TreeNode, TreeNode> parent = new HashMap<>();
    TreeNode[] src = new TreeNode[1];
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);
    parent.put(root, null);
    while (!stack.isEmpty()) {                       // iterative DFS: parent map
        TreeNode node = stack.pop();
        if (node.val == start) src[0] = node;
        if (node.left != null) { parent.put(node.left, node); stack.push(node.left); }
        if (node.right != null) { parent.put(node.right, node); stack.push(node.right); }
    }
    Queue<TreeNode> q = new ArrayDeque<>();
    Set<TreeNode> seen = new HashSet<>();
    q.add(src[0]);
    seen.add(src[0]);
    int minutes = -1;
    while (!q.isEmpty()) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            for (TreeNode nb : new TreeNode[]{node.left, node.right, parent.get(node)}) {
                if (nb != null && seen.add(nb)) q.add(nb);
            }
        }
        minutes++;                                   // oru level = 1 minute
    }
    return minutes;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 31, title: "Flatten Binary Tree to Linked List", source: "LeetCode 114", difficulty: "Medium", pattern: "Morris-style rewiring (O(1) space)", scenario: "Tree-a in-place restructure", mustDo: true, companies: "Microsoft, Facebook, Amazon",
    question: "<p>Tree-a in-place-a oru 'linked list'-a maathanum: <code>right</code> pointer next node-ku, <code>left</code> eppovume null. Order preorder-a irukkanum.</p>",
    example: "Input: root = [1,2,5,3,4,null,6]\nOutput: [1,null,2,null,3,null,4,null,5,null,6]",
    approach: "<ol><li>Easy way: preorder list-a store panni relink → O(n) extra space.</li><li>Recursive way: reverse preorder (right, left, root) with a <code>prev</code> pointer: <code>node.right = prev; node.left = null; prev = node;</code> → O(h) stack.</li><li><b>O(1) way (code ithu):</b> <code>cur</code>-ku left child irundha, left subtree-oda <b>right-most</b> node-a kandupidi. Adhoda right-ku <code>cur.right</code>-a ottu. Apram left subtree-a right-ku move, left = null. <code>cur = cur.right</code>.</li><li>Dry run: cur 1: left 2-oda right-most 4 → 4.right = 5; 1.right = 2, 1.left = null. cur 2: left 3 right-most 3 → 3.right = 4; 2.right = 3. cur 3, 4, 5: 5 left illa → 6. Final 1→2→3→4→5→6.</li></ol>",
    code: `void flatten(TreeNode root) {
    TreeNode cur = root;
    while (cur != null) {
        if (cur.left != null) {
            TreeNode pre = cur.left;
            while (pre.right != null) pre = pre.right; // left subtree right-most
            pre.right = cur.right;                       // right part-a ottu
            cur.right = cur.left;                        // left-a right-ku move
            cur.left = null;
        }
        cur = cur.right;
    }
}`,
    time: "O(n) (ovvoru edge max 2 thadava)", space: "O(1)",
  },
  {
    no: 32, title: "Morris Inorder Traversal", source: "Classic (LeetCode 94 follow-up)", difficulty: "Medium", pattern: "threaded binary tree (O(1) space traversal)", scenario: "Stack illama, recursion illama traversal", companies: "Google, Microsoft",
    question: "<p>Inorder traversal-a <b>O(1) extra space</b>-la pannanum: stack-um vendam, recursion-um vendam. Tree-a temporarily modify pannalaam, aana last-la original-a restore pannanum.</p>",
    example: "Input: root = [4,2,6,1,3,5,7]\nOutput: [1,2,3,4,5,6,7]",
    approach: "<ol><li>Stack yen venum? Left subtree mudinja apram parent-ku thirumbi vara. Morris idea: left subtree-oda right-most node (inorder predecessor)-oda <code>right</code>-la temporary <b>thread</b> (back link) potta, stack illama thirumbi varalaam.</li><li><code>cur.left == null</code> → cur visit, <code>cur = cur.right</code>.</li><li>Illana predecessor <code>pre</code> kandupidi. <code>pre.right == null</code> → thread podu (<code>pre.right = cur</code>), left-ku po.</li><li><code>pre.right == cur</code> → left already mudinjadhu: thread remove, cur visit, right-ku po.</li><li>Dry run: cur 4 → pre 3, thread 3→4, go 2 → pre 1, thread 1→2, go 1 → visit 1, go (thread) 2 → thread found, remove, visit 2 → 3 visit → thread to 4, remove, visit 4 → right side same.</li><li>Kaatula pogum podhu thirumbi vara thread kattra maadhiri, thirumbi vandha apram thread-a avuthudrom.</li></ol>",
    code: `List<Integer> morrisInorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    TreeNode cur = root;
    while (cur != null) {
        if (cur.left == null) {
            res.add(cur.val);
            cur = cur.right;
        } else {
            TreeNode pre = cur.left;
            while (pre.right != null && pre.right != cur) pre = pre.right;
            if (pre.right == null) {
                pre.right = cur;              // thread podu
                cur = cur.left;
            } else {
                pre.right = null;             // thread remove, restore
                res.add(cur.val);
                cur = cur.right;
            }
        }
    }
    return res;
}`,
    time: "O(n) (ovvoru edge max 3 thadava)", space: "O(1)",
    followUp: "Morris preorder: thread podum podhe (pre.right == null case-la) visit pannunga.",
  },
  {
    no: 33, title: "Check Completeness of a Binary Tree", source: "LeetCode 958", difficulty: "Medium", pattern: "BFS with null marker", scenario: "Complete tree property check", companies: "Facebook, Amazon",
    question: "<p>Tree <b>complete</b> binary tree-aa nu check pannanum: last level thavira ellaa level-um full, last level nodes left side-la irundhu continuous-a irukkanum.</p>",
    example: "Input: root = [1,2,3,4,5,null,7]\nOutput: false\nWhy: 3-oda left null, aana adhukku apram 7 varudhu.",
    approach: "<ol><li>BFS-la null children-ayum queue-la podrom.</li><li>Oru null paatha apram innoru non-null node vandha gap irukku → not complete.</li><li>Dry run: 1 → 2, 3 → 4, 5 → null (3-oda left) seenNull = true → 7 non-null → false.</li><li>Cinema hall seat fill maadhiri: left-la irundhu continuous-a fill aaganum, naduvula empty seat vida koodadhu.</li></ol>",
    code: `boolean isCompleteTree(TreeNode root) {
    Queue<TreeNode> q = new LinkedList<>();       // LinkedList null allow pannum
    q.add(root);
    boolean seenNull = false;
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        if (node == null) {
            seenNull = true;
        } else {
            if (seenNull) return false;            // gap apram node
            q.add(node.left);
            q.add(node.right);
        }
    }
    return true;
}`,
    time: "O(n)", space: "O(w)",
    followUp: "ArrayDeque null allow pannaadhu, adhanala LinkedList use pannrom: interviewer idha note pannuvaanga.",
  },
  {
    no: 34, title: "House Robber III", source: "LeetCode 337", difficulty: "Medium", pattern: "tree DP (post-order returns a pair)", scenario: "Children-la irundhu multiple values return (rob / skip)", companies: "Google, Amazon, Uber",
    question: "<p>Ovvoru node-um oru veedu, value = money. Direct-a connect aana rendu veedugalai (parent-child) same night-la rob panna koodadhu. Maximum money return pannanum.</p>",
    example: "Input: root = [3,4,5,1,3,null,1]\nOutput: 9\nWhy: 4 + 5 = 9 (root skip panni children rob).",
    approach: "<ol><li>Greedy (alternate levels) wrong: levels mix pannalaam.</li><li>Brute force recursion: node rob pannina grandchildren, illana children → same subproblem thirumba thirumba → exponential.</li><li><b>Optimal:</b> ovvoru node-um <code>int[]{rob, skip}</code> return pannudhu. <code>rob = node.val + L.skip + R.skip</code>, <code>skip = max(L) + max(R)</code>.</li><li>Dry run: leaf 1 → {1,0}, 3 → {3,0}, 1 → {1,0}. Node 4 → {4, 1+3=4}. Node 5 → {5, 1}. Root 3 → rob = 3 + 4 + 1 = 8, skip = 4 + 5 = 9. Answer 9.</li></ol>",
    code: `int rob(TreeNode root) {
    int[] r = dfs(root);
    return Math.max(r[0], r[1]);
}
int[] dfs(TreeNode node) {
    if (node == null) return new int[]{0, 0};
    int[] l = dfs(node.left), r = dfs(node.right);
    int robThis = node.val + l[1] + r[1];          // children skip
    int skipThis = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);
    return new int[]{robThis, skipThis};
}`,
    time: "O(n)", space: "O(h)",
  },
  {
    no: 35, title: "Binary Tree Maximum Path Sum", source: "LeetCode 124", difficulty: "Hard", pattern: "post-order DFS + global answer (ignore negatives)", scenario: "Any node to any node path, negative values", mustDo: true, companies: "Facebook, Google, Amazon, Microsoft",
    question: "<p>Tree-la evvaadhu path-oda (oru node-la irundhu innoru node, ovvoru node max oru thadava, root vazhiya pogaanum nu avasiyam illa) maximum sum return pannanum. Values negative-a irukkalaam. Path-la kammiyaa oru node irukkanum.</p>",
    example: "Input: root = [-10,9,20,null,null,15,7]\nOutput: 42\nWhy: 15 → 20 → 7.",
    approach: "<ol><li>Diameter (card 9) pattern-e dhaan, height-ku badhila <b>gain</b> (sum).</li><li>Ovvoru node-um parent-ku 'enna vazhiya one-side pona max gain' return pannudhu: <code>node.val + max(leftGain, rightGain)</code>.</li><li>Negative gain-a edukka vendam: <code>max(0, gain)</code>. Kadan vaanguradha vida vaangaama irukradhu better.</li><li>Global answer: <code>node.val + leftGain + rightGain</code> (indha node-la bend aagura path).</li><li><code>best</code> start <code>Integer.MIN_VALUE</code>; 0 vecha all-negative tree-la thappu (e.g. [-3] answer -3).</li><li>Dry run: 9 → gain 9. 15 → 15, 7 → 7, 20: best = 20+15+7 = 42, return 35. -10: best = max(42, -10+9+35 = 34) = 42.</li></ol>",
    code: `int best;
int maxPathSum(TreeNode root) {
    best = Integer.MIN_VALUE;                     // all negative case
    gain(root);
    return best;
}
int gain(TreeNode node) {
    if (node == null) return 0;
    int l = Math.max(0, gain(node.left));         // negative-a vendam
    int r = Math.max(0, gain(node.right));
    best = Math.max(best, node.val + l + r);      // inga bend aagura path
    return node.val + Math.max(l, r);             // parent-ku one side
}`,
    time: "O(n)", space: "O(h)",
    followUp: "Path-a print pannunga nu kettaa: best update aagura node-a store panni, gain choose panna side-a track pannunga.",
  },
  {
    no: 36, title: "Serialize and Deserialize Binary Tree", source: "LeetCode 297", difficulty: "Hard", pattern: "preorder with null markers", scenario: "Tree-a string-a maathi thirumba build", mustDo: true, companies: "Google, Amazon, Microsoft, Uber",
    question: "<p>Tree-a oru string-a convert (serialize) pannanum, andha string-la irundhu same tree-a thirumba build (deserialize) pannanum. Format unga choice.</p>",
    example: "Input: root = [1,2,3,null,null,4,5]\nserialize → \"1,2,#,#,3,4,#,#,5,#,#\"\ndeserialize → [1,2,3,null,null,4,5]",
    approach: "<ol><li>Preorder mattum podhaadhu (structure theriyaadhu). Aana <b>null-ayum marker (#)</b>-a ezhudhina preorder alone unique-a tree-a describe pannum.</li><li>Serialize: preorder DFS, null-ku <code>#</code>, comma separator.</li><li>Deserialize: tokens-a queue-la podu. Poll pannu: <code>#</code> na null; illana node create, left = recurse, right = recurse. Same preorder order-la consume aagudhu.</li><li>Dry run deserialize: 1 → left: 2 → left # , right # → right: 3 → left 4 (#,#), right 5 (#,#).</li><li>IKEA furniture maadhiri: pack pannum podhu order-a note pannina, adhe order-la thirumba assemble pannalaam.</li><li>BFS (level order) format-um valid, LeetCode adhu dhaan use pannudhu.</li></ol>",
    code: `String serialize(TreeNode root) {
    StringBuilder sb = new StringBuilder();
    ser(root, sb);
    return sb.toString();
}
void ser(TreeNode node, StringBuilder sb) {
    if (sb.length() > 0) sb.append(',');
    if (node == null) { sb.append('#'); return; }   // null marker
    sb.append(node.val);
    ser(node.left, sb);
    ser(node.right, sb);
}
TreeNode deserialize(String data) {
    Queue<String> tokens = new ArrayDeque<>(Arrays.asList(data.split(",")));
    return des(tokens);
}
TreeNode des(Queue<String> tokens) {
    String t = tokens.poll();
    if (t.equals("#")) return null;
    TreeNode node = new TreeNode(Integer.parseInt(t));
    node.left = des(tokens);                         // preorder order-la
    node.right = des(tokens);
    return node;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "BST-na null markers illama preorder mattum podhum (LeetCode 449): bounds vechu build pannalaam.",
  },
  {
    no: 37, title: "Vertical Order Traversal of a Binary Tree", source: "LeetCode 987", difficulty: "Hard", pattern: "coordinates (col, row) + sort", scenario: "Views: vertical columns with tie-break", mustDo: true, companies: "Facebook, Amazon, Microsoft",
    question: "<p>Root <code>(row 0, col 0)</code>. Left child <code>(row+1, col-1)</code>, right child <code>(row+1, col+1)</code>. Left-most column-la irundhu right varaikkum, ovvoru column-um top to bottom list. Same row and same col-la multiple nodes irundha <b>value-padi sort</b> pannanum.</p>",
    example: "Input: root = [1,2,3,4,5,6,7]\nOutput: [[4],[2],[1,5,6],[3],[7]]\nWhy: 5 and 6 rendum (2, 0); value sort → 5, 6.",
    approach: "<ol><li>Top view card (20) maadhiri column (hd) concept, aana ippo full column venum + tie rule.</li><li>DFS panni ovvoru node-kum <code>{col, row, val}</code> triplet collect pannrom.</li><li>Sort: col asc, apram row asc, apram val asc.</li><li>Sorted list-a walk panni col maarum podhu pudhu group start pannrom.</li><li>Dry run: triplets (0,0,1) (-1,1,2) (1,1,3) (-2,2,4) (0,2,5) (0,2,6) (2,2,7). Sort → col -2:[4], -1:[2], 0:[1,5,6], 1:[3], 2:[7].</li><li>Trap: LeetCode 314 (premium) tie-la BFS order; 987 tie-la value sort. Interviewer kitta clarify pannunga.</li></ol>",
    code: `List<List<Integer>> verticalTraversal(TreeNode root) {
    List<int[]> nodes = new ArrayList<>();           // {col, row, val}
    collect(root, 0, 0, nodes);
    nodes.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0])
                       : a[1] != b[1] ? Integer.compare(a[1], b[1])
                       : Integer.compare(a[2], b[2]));
    List<List<Integer>> res = new ArrayList<>();
    int prevCol = Integer.MIN_VALUE;
    for (int[] t : nodes) {
        if (t[0] != prevCol) {                        // pudhu column
            res.add(new ArrayList<>());
            prevCol = t[0];
        }
        res.get(res.size() - 1).add(t[2]);
    }
    return res;
}
void collect(TreeNode node, int col, int row, List<int[]> nodes) {
    if (node == null) return;
    nodes.add(new int[]{col, row, node.val});
    collect(node.left, col - 1, row + 1, nodes);
    collect(node.right, col + 1, row + 1, nodes);
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 38, title: "Binary Tree Cameras", source: "LeetCode 968", difficulty: "Hard", pattern: "greedy post-order with states", scenario: "Bottom-up greedy: leaves-oda parent-la decide", companies: "Google, Amazon",
    question: "<p>Node-la camera vecha adhu thannaiyum, parent-aiyum, immediate children-aiyum monitor pannum. Ellaa nodes-um monitor aaga minimum evlo cameras venum nu return pannanum.</p>",
    example: "Input: root = [0,0,null,0,0]\nOutput: 1\nWhy: middle node-la oru camera, root and rendu leaves cover.",
    approach: "<ol><li>Leaf-la camera vekkradhu waste (adhu 2 nodes mattum cover). Leaf-oda <b>parent</b>-la vecha 3+ nodes cover. So bottom-up greedy.</li><li>Ovvoru node-um 3 states-la onnu return pannudhu: <code>0</code> = not covered, <code>1</code> = has camera, <code>2</code> = covered (camera illama).</li><li>null → 2 (covered nu solluvom, illana leaves-la camera vekkanum nu thonum).</li><li>Child yaaravadhu 0 → indha node-la camera venum, count++ return 1. Child yaaravadhu 1 → naan covered, return 2. Illana → 0 (parent paathukkum).</li><li>Last-la root 0-a irundha root-la oru camera extra.</li><li>Dry run [0,0,null,0,0]: leaves → 0 (children null = 2). Middle: child 0 → camera, cams = 1, return 1. Root: child 1 → return 2. Answer 1.</li></ol>",
    code: `int cams;
int minCameraCover(TreeNode root) {
    cams = 0;
    if (dfs(root) == 0) cams++;                    // root uncovered
    return cams;
}
int dfs(TreeNode node) {                           // 0 not covered, 1 camera, 2 covered
    if (node == null) return 2;
    int l = dfs(node.left), r = dfs(node.right);
    if (l == 0 || r == 0) { cams++; return 1; }    // child-a cover pannanum
    if (l == 1 || r == 1) return 2;                // child camera cover pannudhu
    return 0;                                      // parent paathukkattum
}`,
    time: "O(n)", space: "O(h)",
  },
]);
