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
