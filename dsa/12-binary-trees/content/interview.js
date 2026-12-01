/* Interview questions + GFG problem cards for Binary Trees. */
DSAKit.interview({
  intro: "<p>Binary tree round-la interviewer code mattum paakka maattaanga: <b>enna value children-la irundhu parent-ku return pannreenga</b>, <b>yen BFS / yen DFS</b>, skewed tree-la stack enna aagum nu ellaam kepaanga. Ovvoru question-kum first neengale answer sollunga, apram open panni check pannunga. GFG cards-la GFG <code>Node(data)</code>-ku badhila namma <code>TreeNode(val)</code> use pannrom; logic same dhaan.</p>",
  questions: [
    {
      q: "Height-um depth-um enna vithiyaasam? Height edges-la countaa nodes-la countaa?",
      a: "<p><b>Depth</b> = root-la irundhu andha node varaikkum evlo edges (top-down). <b>Height</b> = andha node-la irundhu deepest leaf varaikkum evlo edges (bottom-up). Root-oda height = tree-oda height.</p><p>Problem: LeetCode \"max depth\" nodes count pannum (single node = 1), textbook height edges count pannum (single node = 0). Adhanala interview-la first-e <b>\"edges-la venuma nodes-la venuma?\"</b> nu clarify pannunga. Code-la difference base case mattum dhaan: <code>null → 0</code> (nodes) vs <code>null → -1</code> (edges).</p>",
      level: "Easy",
    },
    {
      q: "Full, complete, perfect, balanced binary tree: ovvonnum enna?",
      a: "<ul><li><b>Full</b>: ovvoru node-kum 0 or 2 children, 1 child irukka koodadhu.</li><li><b>Complete</b>: last level thavira ellaa level-um full, last level left-la irundhu fill aagirukkum (heap maadhiri). Array-la gap illama store pannalam.</li><li><b>Perfect</b>: ellaa internal node-kum 2 children, ellaa leaf-um same level. Nodes = 2<sup>h+1</sup> - 1.</li><li><b>Height-balanced</b>: ovvoru node-layum left height - right height difference &lt;= 1. Height O(log n) aagum.</li></ul><p>Analogy: perfect = cinema hall-la ellaa seat-um full; complete = last row mattum left-la irundhu fill aagitu varudhu.</p>",
      level: "Easy",
    },
    {
      q: "n nodes irukka binary tree-oda height minimum enna, maximum enna?",
      a: "<p>Minimum: perfect / complete tree-la height = <code>floor(log2 n)</code> (edges). Maximum: skewed tree (linked list maadhiri) height = <code>n - 1</code>.</p><p>Idhu yen important na, \"O(h)\" space sonna adhu best case O(log n), worst case O(n). Interview-la \"space O(h), worst O(n) skewed tree-ku\" nu rendaiyum sollunga. Level i-la max <code>2<sup>i</sup></code> nodes, height h tree-la max <code>2<sup>h+1</sup> - 1</code> nodes.</p>",
      level: "Easy",
    },
    {
      q: "Preorder, inorder, postorder: eppo edha use pannuvom?",
      a: "<ul><li><b>Preorder</b> (root, left, right): parent-oda info children-ku pass pannanum na (path sum, serialize, tree copy). Top-down.</li><li><b>Inorder</b> (left, root, right): BST-la sorted order kudukkum. BST validate, kth smallest.</li><li><b>Postorder</b> (left, right, root): children answer theriyaama parent answer solla mudiyaadhu na (height, diameter, balanced, delete tree). Bottom-up.</li></ul><p>Simple rule: \"children result venum\" na postorder, \"parent state venum\" na preorder.</p>",
      level: "Easy",
    },
    {
      q: "Inorder traversal-a recursion illama ezhudhunga.",
      a: "<p>Stack vachu recursion call stack-a namma manually maintain pannrom. Left-ku poga mudiyura varaikkum push pannu, apram pop panni visit pannu, apram right-ku po.</p><pre class=\"kit-code\"><code>List&lt;Integer&gt; inorder(TreeNode root) {\n    List&lt;Integer&gt; res = new ArrayList&lt;&gt;();\n    Deque&lt;TreeNode&gt; stack = new ArrayDeque&lt;&gt;();\n    TreeNode cur = root;\n    while (cur != null || !stack.isEmpty()) {\n        while (cur != null) { stack.push(cur); cur = cur.left; } // left-most varaikkum po\n        cur = stack.pop();\n        res.add(cur.val);          // visit\n        cur = cur.right;           // apram right subtree\n    }\n    return res;\n}</code></pre><p>Time O(n), space O(h). Common bug: loop condition-la <code>cur != null ||</code> marandhudradhu.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Iterative postorder eppadi? Easy trick irukka?",
      a: "<p>Trick: <b>root, right, left</b> order-la preorder maadhiri pannunga (stack-la left first push, right apram), result-a reverse pannunga = left, right, root = postorder.</p><pre class=\"kit-code\"><code>List&lt;Integer&gt; postorder(TreeNode root) {\n    LinkedList&lt;Integer&gt; res = new LinkedList&lt;&gt;();\n    Deque&lt;TreeNode&gt; stack = new ArrayDeque&lt;&gt;();\n    if (root != null) stack.push(root);\n    while (!stack.isEmpty()) {\n        TreeNode node = stack.pop();\n        res.addFirst(node.val);    // front-la add = reverse\n        if (node.left != null) stack.push(node.left);\n        if (node.right != null) stack.push(node.right);\n    }\n    return res;\n}</code></pre><p>Follow-up \"one stack, no reverse\" kettaa: <code>lastVisited</code> pointer vachu, right child already visit aachaa nu check panni dhaan node-a pop pannanum.</p>",
      level: "Medium",
    },
    {
      q: "Level order-la loop-ukku munnaadi queue.size()-a yen variable-la save pannrom?",
      a: "<p>Loop odum podhe children queue-la add aagudhu, so <code>queue.size()</code> maaridum. Loop start-la <code>int size = queue.size()</code> eduthaa, adhu exact-a indha level-oda node count. Adhanala ovvoru level-um thaniya group aagum.</p><pre class=\"kit-code\"><code>while (!q.isEmpty()) {\n    int size = q.size();          // indha level-la evlo nodes\n    for (int i = 0; i &lt; size; i++) {\n        TreeNode node = q.poll();\n        if (node.left != null) q.add(node.left);\n        if (node.right != null) q.add(node.right);\n    }\n}</code></pre><p>Bug: <code>for (i &lt; q.size())</code> nu ezhudhinaa next level nodes-um mix aagidum.</p>",
      level: "Easy",
    },
    {
      q: "Tree-la BFS eppo, DFS eppo?",
      a: "<ul><li><b>BFS</b>: level-wise answer (level averages, right view, zigzag), <b>min depth</b> / nearest leaf (first leaf kidaicha udane stop, full tree paakka venaam).</li><li><b>DFS</b>: subtree info (height, diameter, LCA), root-to-leaf paths, backtracking.</li></ul><p>Space: BFS = O(max width), complete tree-la last level ~n/2 nodes. DFS = O(h), skewed-la O(n). So wide-aana balanced tree-ku DFS less memory, romba deep skewed tree-ku BFS safe (stack overflow illa).</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "n = 10^5 skewed tree-la recursive DFS enna aagum? Eppadi fix pannuvinga?",
      a: "<p>Skewed tree-la recursion depth = n = 10<sup>5</sup>. Java default thread stack ~512KB-1MB, adhanala <b>StackOverflowError</b> varalam. Fix options:</p><ol><li>Iterative version with explicit <code>ArrayDeque</code> stack (heap-la irukkum, periya size okay).</li><li>BFS use panna mudiyum na adhu.</li><li>Last resort: <code>new Thread(null, task, \"t\", 1 &lt;&lt; 26)</code> maadhiri periya stack size kuduthu run pannradhu (competitive programming trick).</li></ol><p>Interview-la recursive solution ezhudhitu \"production-la skewed input-ku iterative-a maathuven\" nu sonnaa plus point.</p>",
      level: "Medium",
    },
    {
      q: "Morris traversal enna? Eppadi O(1) space-la inorder pannudhu?",
      a: "<p>Stack illama, tree-laye temporary \"thread\" link pottu thirumbi varom. Current node-ku left irundhaa, left subtree-la rightmost node (inorder predecessor) kandupidi. Adhoda right null na <code>pred.right = cur</code> (thread pottu) left-ku po. Already <code>cur</code>-a point pannudhu na, left subtree mudinjiduchu: thread-a remove panni, cur-a visit panni, right-ku po.</p><pre class=\"kit-code\"><code>while (cur != null) {\n    if (cur.left == null) { res.add(cur.val); cur = cur.right; }\n    else {\n        TreeNode pred = cur.left;\n        while (pred.right != null &amp;&amp; pred.right != cur) pred = pred.right;\n        if (pred.right == null) { pred.right = cur; cur = cur.left; }   // thread podu\n        else { pred.right = null; res.add(cur.val); cur = cur.right; } // thread eduthudu\n    }\n}</code></pre><p>Time O(n) (ovvoru edge max 2-3 murai), space O(1). Tree temporary-a modify aagum, multi-threaded read-la safe illa nu sollunga.</p>",
      level: "Hard", askedBy: "Microsoft",
    },
    {
      q: "Diameter problem-la height return pannrom, aana answer global variable-la yen?",
      a: "<p>Parent-ku venumnadhu <b>height</b> (oru side path mattum, yena parent path-a extend panna oru branch dhaan use panna mudiyum). Aana diameter andha node-la \"bend\" aagura path: <code>leftH + rightH</code>. Adha parent-ku return panna mudiyaadhu, so global max-la update pannrom.</p><pre class=\"kit-code\"><code>int best = 0;\nint height(TreeNode n) {\n    if (n == null) return 0;\n    int l = height(n.left), r = height(n.right);\n    best = Math.max(best, l + r);   // indha node-la bend aagura path\n    return 1 + Math.max(l, r);      // parent-ku oru side mattum\n}</code></pre><p>Idhu dhaan \"return value vs global answer\" pattern: max path sum, longest univalue path ellaam idhe shape. Naive-a ovvoru node-kum height thirumba calculate panna O(n<sup>2</sup>).</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Max path sum-la negative values irundha enna pannanum?",
      a: "<p>Child-oda gain negative-a irundhaa adha edukkave koodadhu: <code>left = Math.max(0, dfs(node.left))</code>. Andha branch-a cut pannidrom. Aana global answer-a <code>0</code>-la start panna koodadhu, <code>Integer.MIN_VALUE</code>-la start pannanum; illana ellaa node-um negative-a irukka tree-ku (e.g. [-3]) answer 0 nu thappa varum. Correct answer -3.</p><p>Edge case list: all negative, single node, skewed tree.</p>",
      level: "Hard", askedBy: "Google, Meta",
    },
    {
      q: "Endha traversal pairs vachu unique tree build panna mudiyum?",
      a: "<p><b>Inorder kandippa venum.</b> Inorder + preorder, inorder + postorder, inorder + level order: unique tree. Preorder-la first (postorder-la last) element root; inorder-la adhoda index left / right subtree-a split pannum.</p><p><b>Preorder + postorder</b>: unique illa. Example: root 1, child 2 — left child-aa right child-aa nu theriyaadhu (rendukkum pre = [1,2], post = [2,1]). Full binary tree-a irundhaa mattum unique.</p><p>Optimisation: inorder value → index <code>HashMap</code> vachaa O(n<sup>2</sup>) → O(n). Duplicates irundhaa idhu work aagaadhu nu sollunga.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Serialize pannumbodhu null markers yen venum?",
      a: "<p>Null illama preorder mattum [1,2,3] kuduthaa, adhu 1-&gt;2-&gt;3 skewed-aa, 1 with children 2,3-aa nu theriyaadhu. <code>\"#\"</code> maadhiri null marker pottaa preorder mattume tree-a unique-a fix pannum: <code>1,2,#,#,3,#,#</code>.</p><pre class=\"kit-code\"><code>void ser(TreeNode n, StringBuilder sb) {\n    if (n == null) { sb.append(\"#,\"); return; }\n    sb.append(n.val).append(',');\n    ser(n.left, sb); ser(n.right, sb);\n}\nTreeNode des(Deque&lt;String&gt; q) {\n    String s = q.poll();\n    if (s.equals(\"#\")) return null;\n    TreeNode n = new TreeNode(Integer.parseInt(s));\n    n.left = des(q); n.right = des(q);\n    return n;\n}</code></pre><p>Follow-up: BST-a irundhaa null marker venaam, preorder + value bounds podhum (compact).</p>",
      level: "Hard", askedBy: "Google, LinkedIn",
    },
    {
      q: "LCA binary tree-la eppadi? BST-la enna maarum?",
      a: "<p><b>Binary tree</b>: postorder. Node null or p or q na adha return pannu. Left, right rendulayum non-null vandhaa indha node dhaan LCA. Illana non-null side-a mela anuppu. O(n).</p><pre class=\"kit-code\"><code>TreeNode lca(TreeNode root, TreeNode p, TreeNode q) {\n    if (root == null || root == p || root == q) return root;\n    TreeNode l = lca(root.left, p, q), r = lca(root.right, p, q);\n    if (l != null &amp;&amp; r != null) return root;   // split point\n    return l != null ? l : r;\n}</code></pre><p><b>BST</b>: values vachu direction theriyum: rendum chinna na left, rendum periya na right, illana split = answer. O(h), recursion kooda venaam.</p>",
      level: "Medium", askedBy: "Amazon, Microsoft, Meta",
    },
    {
      q: "LCA follow-up: p or q tree-la illaama irundhaa?",
      a: "<p>Mela irukka code p mattum irundhaa p-a return pannidum (thappu). Fix: rendu boolean <code>foundP, foundQ</code> vachu, <b>full traversal</b> pannanum (p kidaichaalum early return pannama children-um paakkanum, yena q adhukku keezha irukkalam). Kadaisila rendum true na mattum answer, illana null.</p><p>Other follow-ups: parent pointer irundhaa? Linked list intersection maadhiri p-oda ancestors-a HashSet-la pottu q-la irundhu mela po. Many queries? Binary lifting, O(log n) per query.</p>",
      level: "Hard",
    },
    {
      q: "Top view, bottom view, vertical order: horizontal distance (hd) eppadi use aagudhu?",
      a: "<p>Root hd = 0, left child = hd - 1, right child = hd + 1. Same hd = same vertical line.</p><ul><li><b>Top view</b>: ovvoru hd-kum <b>first</b> node (BFS-la first varudhu = mela irukkudhu).</li><li><b>Bottom view</b>: ovvoru hd-kum <b>last</b> node (overwrite pannikittey po).</li><li><b>Vertical order</b>: ovvoru hd-kum ellaa nodes-um list-a.</li></ul><p><code>TreeMap&lt;Integer, ...&gt;</code> use panna hd sorted-a kidaikkum, O(n log n). HashMap + minHd/maxHd track pannaa O(n). Analogy: building-a mela irundhu drone-la paakkureenga (top view), keezha irundhu paakkureenga (bottom view).</p>",
      level: "Medium", askedBy: "Amazon, Flipkart",
    },
    {
      q: "Top view-ku DFS use pannaa enna problem?",
      a: "<p>DFS-la left subtree-la deep-aa irukkura node, right subtree-la mela irukkura node-ku munnaadi visit aagalam, same hd-la. \"First visit = top\" nu assume pannaa thappu answer. DFS use pannanum na <code>hd → (level, val)</code> store panni, <b>chinna level</b> irundhaa mattum replace pannanum. BFS-la level order natural-a varudhu, adhanala BFS cleaner.</p><p>Bottom view-la DFS: level &gt;= stored level na replace (same level-la later node win pannum, GFG expectation).</p>",
      level: "Medium",
    },
    {
      q: "Left view / right view-a recursion-la eppadi O(n)-la?",
      a: "<p>Preorder-la level pass pannunga. <code>level == res.size()</code> na indha level-ku idhu first node, add pannunga. Left view-ku left first call, right view-ku right first call.</p><pre class=\"kit-code\"><code>void rightView(TreeNode n, int level, List&lt;Integer&gt; res) {\n    if (n == null) return;\n    if (level == res.size()) res.add(n.val);  // indha level-la first\n    rightView(n.right, level + 1, res);\n    rightView(n.left, level + 1, res);\n}</code></pre><p>Common trap: right view = \"right child-ah follow pannu\" illa. Right subtree short-a irundhaa left subtree node-um right view-la theriyum.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Distance K / burning tree-la parent map yen venum?",
      a: "<p>Tree-la child-ku mattum pointer irukku, aana fire / distance mela (parent-ku) kooda pogum. Adhanala first DFS/BFS-la <code>Map&lt;TreeNode, TreeNode&gt; parent</code> build pannrom. Apram tree-a <b>undirected graph</b> maadhiri treat panni target-la irundhu BFS: left, right, parent moonu neighbours. <code>visited</code> set illana child → parent → child nu loop aagum.</p><p>Distance K = BFS level K-la irukkura nodes. Burning tree = BFS evlo levels odudhu (minimum time). Rendum O(n) time, O(n) space.</p>",
      level: "Medium", askedBy: "Amazon, Flipkart",
    },
    {
      q: "Binary tree BST-aa nu check pannumbodhu common bug enna?",
      a: "<p>Bug: <code>node.left.val &lt; node.val &lt; node.right.val</code> nu immediate children mattum check pannradhu. Tree [5,1,6,null,null,3,7]: 6-oda left 3, local-a okay, aana 3 &lt; 5 root-oda right side-la irukka koodadhu.</p><p>Fix: <code>(min, max)</code> range pass pannunga (long use pannunga, <code>Integer.MIN_VALUE</code> node edge case-ku), or inorder strictly increasing-aa nu check pannunga.</p><pre class=\"kit-code\"><code>boolean valid(TreeNode n, long lo, long hi) {\n    if (n == null) return true;\n    if (n.val &lt;= lo || n.val &gt;= hi) return false;\n    return valid(n.left, lo, n.val) &amp;&amp; valid(n.right, n.val, hi);\n}</code></pre>",
      level: "Medium", askedBy: "Amazon, Bloomberg",
    },
    {
      q: "Dry run: tree [1,2,3,4,5,null,6]. Preorder, inorder, postorder, level order output enna?",
      a: "<p>Tree: 1-oda children 2, 3; 2-oda children 4, 5; 3-oda right child 6.</p><ul><li>Preorder (root L R): <b>1 2 4 5 3 6</b></li><li>Inorder (L root R): <b>4 2 5 1 3 6</b> (3-ku left illa, adhanala 3 apram 6)</li><li>Postorder (L R root): <b>4 5 2 6 3 1</b></li><li>Level order: <b>1 2 3 4 5 6</b></li></ul><p>Trick: postorder-la root eppavum last, preorder-la eppavum first. Height (edges) = 2, diameter = 4 (4→2→1→3→6).</p>",
      level: "Easy",
    },
    {
      q: "Path Sum-la root == null, targetSum == 0 na true-aa false-aa?",
      a: "<p><b>False.</b> Root-to-leaf path venum, empty tree-la leaf-e illa. Common bug: <code>if (root == null) return target == 0;</code> nu ezhudhuradhu. Idhu one-child node-la kooda thappu: [1,2], target 1 — 1-oda right null, target 1-1 = 0 aana 1 leaf illa, so false.</p><pre class=\"kit-code\"><code>boolean hasPathSum(TreeNode n, int t) {\n    if (n == null) return false;\n    if (n.left == null &amp;&amp; n.right == null) return t == n.val; // leaf-la mattum check\n    return hasPathSum(n.left, t - n.val) || hasPathSum(n.right, t - n.val);\n}</code></pre>",
      level: "Easy",
    },
    {
      q: "Maximum width problem-la index overflow eppadi aagudhu? Fix enna?",
      a: "<p>Heap indexing: left = 2i, right = 2i+1. Skewed-aa deep tree-la (depth 3000 maadhiri) index 2<sup>3000</sup> varaikkum pogum, <code>long</code> kooda overflow. Fix: ovvoru level start-la, adhoda first index-a ellaa index-layum minus pannunga (normalise). Appo index level width-ukulla dhaan irukkum.</p><pre class=\"kit-code\"><code>long base = q.peek().idx;          // level-oda first index\nfor (...) { long i = cur.idx - base; /* children: 2*i, 2*i+1 */ }</code></pre><p>Width = last index - first index + 1 per level.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Complete binary tree-la nodes-a O(n)-ku kammiya count panna mudiyuma?",
      a: "<p>Mudiyum: O(log<sup>2</sup> n). Leftmost path height-um rightmost path height-um same na adhu perfect tree, nodes = <code>2<sup>h</sup> - 1</code> direct formula. Illana <code>1 + count(left) + count(right)</code>. Ovvoru level-la oru side mattum recursion deep-aa pogum, ovvoru call-la O(log n) height calculation, so O(log n · log n).</p><pre class=\"kit-code\"><code>int countNodes(TreeNode root) {\n    if (root == null) return 0;\n    int lh = 0, rh = 0;\n    for (TreeNode t = root; t != null; t = t.left) lh++;\n    for (TreeNode t = root; t != null; t = t.right) rh++;\n    if (lh == rh) return (1 &lt;&lt; lh) - 1;      // perfect\n    return 1 + countNodes(root.left) + countNodes(root.right);\n}</code></pre>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Symmetric tree check-la common mistake enna?",
      a: "<p>Mistake: <code>isSymmetric(root.left) &amp;&amp; isSymmetric(root.right)</code> nu ovvoru subtree-um thaniya symmetric-aa nu check pannradhu. Correct: rendu subtree-um <b>mirror</b>-aa nu compare pannanum: outer pair (<code>a.left, b.right</code>) and inner pair (<code>a.right, b.left</code>).</p><pre class=\"kit-code\"><code>boolean mirror(TreeNode a, TreeNode b) {\n    if (a == null || b == null) return a == b;\n    return a.val == b.val &amp;&amp; mirror(a.left, b.right) &amp;&amp; mirror(a.right, b.left);\n}</code></pre><p>Kannadi munnaadi nikkura maadhiri: unga left kai kannadila right side-la theriyum.</p>",
      level: "Easy",
    },
    {
      q: "Tree-um graph-um enna vithiyaasam? Tree-a graph algorithm-la treat panna mudiyuma?",
      a: "<p>Tree = connected, acyclic graph. n nodes na exactly n - 1 edges. Root-la irundhu ovvoru node-kum <b>oru path mattum</b>. Adhanala tree DFS-la <code>visited</code> venaam (parent-la irundhu child-ku mattum poreenga, thirumba varave mudiyaadhu).</p><p>Aana parent edge add panna (distance K, burning tree) adhu undirected graph aagidum, appo <code>visited</code> kandippa venum. Graph \"is it a tree?\" check: edges == n - 1 and connected (or no cycle).</p>",
      level: "Easy",
    },
    {
      q: "Same tree / subtree of another tree-a O(n·m)-la irundhu O(n + m)-ku eppadi?",
      a: "<p>Naive: big tree-oda ovvoru node-layum <code>sameTree</code> call, O(n·m). Optimal: rendu tree-aiyum null markers-oda serialize pannunga (<code>\",1,#,#\"</code> maadhiri, value-ku munnaadi separator podanum, illana \"12\" kulla \"2\" match aagidum), apram string-la substring search KMP vachu: O(n + m).</p><p>Another way: Merkle hashing — ovvoru subtree-kum hash (val, leftHash, rightHash) compute panni compare. Collision risk-a mention pannunga.</p>",
      level: "Hard",
    },
    {
      q: "Binary tree-a in-place doubly linked list-a convert pannanum na edha pointer-a reuse pannuvom?",
      a: "<p><code>left</code> = prev, <code>right</code> = next. Inorder traversal-la <code>prev</code> global pointer vachukonga: current node visit aagumbodhu <code>prev.right = cur; cur.left = prev; prev = cur;</code>. First node-la prev null, adhu head. O(n) time, O(h) recursion space, extra nodes create pannala.</p><p>Circular DLL venum na kadaisila <code>head.left = tail; tail.right = head;</code>. Flatten to linked list (preorder, left null) idhukku cousin problem.</p>",
      level: "Hard", askedBy: "Microsoft, Amazon",
    },
  ],
  gfg: [
    {
      no: 1, title: "Count Leaves in Binary Tree", source: "GFG: Count Leaves in Binary Tree", difficulty: "Easy", pattern: "post-order DFS", scenario: "Basic subtree count", mustDo: true,
      question: "<p>Binary tree root kudukkuraanga. Evlo <b>leaf nodes</b> (left-um right-um null) irukku nu return pannanum.</p>",
      example: "Input: root = [4,8,10,7,null,5,1,3]\nOutput: 3\nWhy: leaves 3, 5, 1",
      approach: "<ol><li>Null na 0 return.</li><li>Rendu child-um null na idhu leaf, 1 return.</li><li>Illana left count + right count.</li></ol><p>Ovvoru node-um oru murai visit, so O(n).</p>",
      code: `int countLeaves(TreeNode root) {
    if (root == null) return 0;
    if (root.left == null && root.right == null) return 1; // leaf
    return countLeaves(root.left) + countLeaves(root.right);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 2, title: "Left View of Binary Tree", source: "GFG: Left View of Binary Tree", difficulty: "Easy", pattern: "pre-order DFS with level", scenario: "Views: ovvoru level-la first node", companies: "Amazon, Flipkart, Paytm", mustDo: true,
      question: "<p>Tree-a left side-la nindhu paatha theriyura nodes-a, mela irundhu keezha order-la return pannanum. Ovvoru level-la leftmost node.</p>",
      example: "Input: root = [1,2,3,null,4,null,null,null,5]\nOutput: [1,2,4,5]\nWhy: level 2-la 4 mattum, level 3-la 5 (right side-la irundhaalum left-la irundhu theriyum)",
      approach: "<ol><li>Preorder-la level pass pannrom, left child-a first call.</li><li><code>level == res.size()</code> na indha level-ku idhu first node, add pannu.</li><li>Left subtree short-a irundhaa right subtree node-um add aagum, adhu correct.</li></ol>",
      code: `List<Integer> leftView(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    dfs(root, 0, res);
    return res;
}
void dfs(TreeNode node, int level, List<Integer> res) {
    if (node == null) return;
    if (level == res.size()) res.add(node.val); // indha level-la first visit
    dfs(node.left, level + 1, res);
    dfs(node.right, level + 1, res);
}`,
      time: "O(n)", space: "O(h)",
      followUp: "BFS-la pannunga: ovvoru level-la i == 0 node-a add pannunga.",
    },
    {
      no: 3, title: "Reverse Level Order Traversal", source: "GFG: Reverse Level Order Traversal", difficulty: "Easy", pattern: "BFS level order", scenario: "Level order variant",
      question: "<p>Level order-a reverse-la print pannanum: last level first, ovvoru level-kulla left to right.</p>",
      example: "Input: root = [10,20,30,40,60]\nOutput: [40,60,20,30,10]",
      approach: "<ol><li>BFS pannrom, aana <b>right child first</b> queue-la podrom.</li><li>Ovvoru node-um stack-la push.</li><li>Stack-a pop pannaa: last level first, left to right order varum.</li></ol><p>Simple-a normal level lists eduthu reverse pannalaam, aana idhu single pass.</p>",
      code: `List<Integer> reverseLevelOrder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    Deque<TreeNode> q = new ArrayDeque<>();
    Deque<Integer> stack = new ArrayDeque<>();
    q.add(root);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        stack.push(node.val);
        if (node.right != null) q.add(node.right); // right first
        if (node.left != null) q.add(node.left);
    }
    while (!stack.isEmpty()) res.add(stack.pop());
    return res;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 4, title: "Children Sum in a Binary Tree", source: "GFG: Children Sum in a Binary Tree", difficulty: "Easy", pattern: "DFS check", scenario: "Node property check",
      question: "<p>Ovvoru non-leaf node-oda value = left child value + right child value (illaadha child = 0) aa nu check pannanum. Aamaa na 1, illana 0.</p>",
      example: "Input: root = [35,20,15,15,5,10,5]\nOutput: 1\nWhy: 20 = 15+5, 15 = 10+5, 35 = 20+15",
      approach: "<ol><li>Null or leaf na true.</li><li>Children values sum pannu, node.val-oda compare.</li><li>Rendu subtree-um recursive-a check pannu.</li></ol>",
      code: `int isSumProperty(TreeNode root) {
    return ok(root) ? 1 : 0;
}
boolean ok(TreeNode n) {
    if (n == null || (n.left == null && n.right == null)) return true;
    int sum = (n.left == null ? 0 : n.left.val) + (n.right == null ? 0 : n.right.val);
    return sum == n.val && ok(n.left) && ok(n.right);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 5, title: "Leaf at same level", source: "GFG: Leaf at same level", difficulty: "Easy", pattern: "pre-order DFS with level", scenario: "Ellaa leaf-um same depth-la irukkaa",
      question: "<p>Tree-la ellaa leaf nodes-um same level-la irukkaa nu sollanum.</p>",
      example: "Input: root = [1,2,3]\nOutput: true\nInput: root = [10,20,30,10,15]\nOutput: false (30 level 1, 10 / 15 level 2)",
      approach: "<ol><li>First leaf paakkumbodhu adhoda level-a <code>leafLevel</code>-la save.</li><li>Apram vara ovvoru leaf level-um adhoda match aaganum, illana false.</li></ol>",
      code: `int leafLevel;
boolean check(TreeNode root) {
    leafLevel = -1;
    return dfs(root, 0);
}
boolean dfs(TreeNode n, int level) {
    if (n == null) return true;
    if (n.left == null && n.right == null) {
        if (leafLevel == -1) leafLevel = level; // first leaf
        return leafLevel == level;
    }
    return dfs(n.left, level + 1) && dfs(n.right, level + 1);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 6, title: "K distance from root", source: "GFG: K distance from root", difficulty: "Easy", pattern: "pre-order DFS", scenario: "Oru specific level-la nodes",
      question: "<p>Root-la irundhu exactly <code>k</code> distance-la irukkura nodes-a left to right return pannanum.</p>",
      example: "Input: root = [1,3,2,null,null,4], k = 2\nOutput: [4]",
      approach: "<p>Ovvoru call-la k-a 1 kuraikkurom. k == 0 aana node indha level-la irukku, add pannu, keezha poga venaam. Left first call so order left to right.</p>",
      code: `List<Integer> kDistance(TreeNode root, int k) {
    List<Integer> res = new ArrayList<>();
    go(root, k, res);
    return res;
}
void go(TreeNode n, int k, List<Integer> res) {
    if (n == null) return;
    if (k == 0) { res.add(n.val); return; }
    go(n.left, k - 1, res);
    go(n.right, k - 1, res);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 7, title: "Transform to Sum Tree", source: "GFG: Transform to Sum Tree", difficulty: "Easy", pattern: "post-order DFS", scenario: "Children answer vachu node-a update",
      question: "<p>Ovvoru node value-ayum adhoda left subtree + right subtree-la irukkura <b>original</b> values sum-a maathanum. Leaves 0 aagum.</p>",
      example: "Input: root = [10,-2,6,8,-4,7,5]\nOutput: [20,4,12,0,0,0,0]\nWhy: 10-ku 8-4-2 + 7+5+6 = 20",
      approach: "<ol><li>Postorder: left subtree sum, right subtree sum (original values) first.</li><li>Node-oda old value save pannu, <code>node.val = l + r</code>.</li><li>Parent-ku <code>old + l + r</code> return pannu (full original subtree sum).</li></ol>",
      code: `void toSumTree(TreeNode root) {
    sum(root);
}
int sum(TreeNode n) {
    if (n == null) return 0;
    int old = n.val;
    int l = sum(n.left), r = sum(n.right);
    n.val = l + r;          // children subtrees sum
    return old + l + r;     // parent-ku original subtree sum
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 8, title: "Sum Tree", source: "GFG: Sum Tree", difficulty: "Medium", pattern: "post-order DFS with flag", scenario: "Subtree sum vachu validate", companies: "Amazon",
      question: "<p>Ovvoru non-leaf node-oda value = left subtree sum + right subtree sum aa nu check pannanum. Empty tree, leaf: sum tree dhaan.</p>",
      example: "Input: root = [3,1,2]\nOutput: true\nInput: root = [10,20,30,10,10]\nOutput: false",
      approach: "<ol><li>Naive: ovvoru node-kum subtree sum thirumba calculate, O(n<sup>2</sup>).</li><li>Optimal: postorder-la subtree sum return pannu, oru node fail aana global flag false.</li><li>Sum tree-a irundhaa subtree sum = 2 × node.val (leaf thavira), aana flag approach negative values-kum safe.</li></ol>",
      code: `boolean okFlag;
boolean isSumTree(TreeNode root) {
    okFlag = true;
    total(root);
    return okFlag;
}
int total(TreeNode n) {
    if (n == null) return 0;
    if (n.left == null && n.right == null) return n.val;
    int l = total(n.left), r = total(n.right);
    if (n.val != l + r) okFlag = false;
    return n.val + l + r;
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 9, title: "Top View of Binary Tree", source: "GFG: Top View of Binary Tree", difficulty: "Medium", pattern: "BFS + horizontal distance", scenario: "Views: ovvoru vertical line-la first node", companies: "Amazon, Walmart, Paytm", mustDo: true,
      question: "<p>Tree-a mela irundhu paatha theriyura nodes-a leftmost vertical line-la irundhu rightmost varaikkum return pannanum.</p>",
      example: "Input: root = [10,20,30,40,60,90,100]\nOutput: [40,20,10,30,100]\nWhy: 60, 90 hd 0-la, 10 mela irukkudhu",
      approach: "<ol><li>Root hd 0, left hd-1, right hd+1.</li><li>BFS (level order) pannrom; oru hd-ku <b>first</b> varra node dhaan top-la irukkum, <code>putIfAbsent</code>.</li><li><code>TreeMap</code> hd sorted-a kudukkum, values-a return.</li></ol><p>DFS pannaa level-um store pannanum, illana deep left node thappa win pannum.</p>",
      code: `List<Integer> topView(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    TreeMap<Integer, Integer> first = new TreeMap<>();
    Deque<TreeNode> q = new ArrayDeque<>();
    Deque<Integer> hds = new ArrayDeque<>();
    q.add(root); hds.add(0);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        int hd = hds.poll();
        first.putIfAbsent(hd, node.val);   // mela irundhu first theriyura node
        if (node.left != null) { q.add(node.left); hds.add(hd - 1); }
        if (node.right != null) { q.add(node.right); hds.add(hd + 1); }
    }
    res.addAll(first.values());
    return res;
}`,
      time: "O(n log n)", space: "O(n)",
      followUp: "TreeMap illama O(n)? HashMap + minHd tracking, apram minHd..maxHd loop.",
    },
    {
      no: 10, title: "Bottom View of Binary Tree", source: "GFG: Bottom View of Binary Tree", difficulty: "Medium", pattern: "BFS + horizontal distance", scenario: "Views: ovvoru vertical line-la last node", companies: "Amazon, Flipkart, Paytm", mustDo: true,
      question: "<p>Keezha irundhu paatha theriyura nodes, left to right. Same hd, same level-la rendu node irundhaa level order-la later varradhu dhaan.</p>",
      example: "Input: root = [20,8,22,5,3,null,25,null,null,10,14]\nOutput: [5,10,3,14,25]",
      approach: "<ol><li>Top view maadhiri BFS + hd.</li><li>Aana ovvoru node-um <code>map.put(hd, val)</code> nu <b>overwrite</b>: last-a varra (keezha irukkura) node win pannum.</li><li>Same level tie-la BFS order-la later node win, adhu GFG expectation.</li></ol>",
      code: `List<Integer> bottomView(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    TreeMap<Integer, Integer> last = new TreeMap<>();
    Deque<TreeNode> q = new ArrayDeque<>();
    Deque<Integer> hds = new ArrayDeque<>();
    q.add(root); hds.add(0);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        int hd = hds.poll();
        last.put(hd, node.val);            // overwrite: keezha irukkuradhu win
        if (node.left != null) { q.add(node.left); hds.add(hd - 1); }
        if (node.right != null) { q.add(node.right); hds.add(hd + 1); }
    }
    res.addAll(last.values());
    return res;
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 11, title: "Vertical Traversal of Binary Tree", source: "GFG: Vertical Tree Traversal", difficulty: "Medium", pattern: "BFS + horizontal distance", scenario: "Vertical order (GFG tie rule: level order)", companies: "Amazon, Flipkart, Microsoft",
      question: "<p>Ovvoru vertical line-oda nodes-a, leftmost line first-a return pannanum. Oru line-kulla mela irundhu keezha; same level-la level order-la munnaadi varradhu first. (LeetCode 987-la same position-ku value sort pannuvaanga, GFG-la illa: idhu dhaan difference.)</p>",
      example: "Input: root = [1,2,3,4,5,6,7,null,null,null,null,null,8,null,9]\nOutput: [[4],[2],[1,5,6],[3,8],[7],[9]]",
      approach: "<ol><li>BFS with hd, <code>TreeMap&lt;hd, List&gt;</code>.</li><li>BFS order already level-wise, left to right, so list-la append pannaa podhum.</li><li>DFS pannaa order thappa varum (deep left node munnaadi varum), adhanala BFS.</li></ol>",
      code: `List<List<Integer>> verticalOrder(TreeNode root) {
    TreeMap<Integer, List<Integer>> cols = new TreeMap<>();
    if (root != null) {
        Deque<TreeNode> q = new ArrayDeque<>();
        Deque<Integer> hds = new ArrayDeque<>();
        q.add(root); hds.add(0);
        while (!q.isEmpty()) {
            TreeNode node = q.poll();
            int hd = hds.poll();
            cols.computeIfAbsent(hd, x -> new ArrayList<>()).add(node.val);
            if (node.left != null) { q.add(node.left); hds.add(hd - 1); }
            if (node.right != null) { q.add(node.right); hds.add(hd + 1); }
        }
    }
    return new ArrayList<>(cols.values());
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 12, title: "Diagonal Traversal of Binary Tree", source: "GFG: Diagonal Tree Traversal", difficulty: "Medium", pattern: "queue + right chain", scenario: "Slope -1 diagonal lines", companies: "Amazon",
      question: "<p>Right-down diagonal lines-la (slope -1) nodes. First diagonal root-la start aagura right chain, apram adhoda left children-la start aagura diagonals.</p>",
      example: "Input: root = [8,3,10,1,6,null,14,null,null,4,7,13]\nOutput: [8,10,14,3,6,7,13,1,4]",
      approach: "<ol><li>Right child = same diagonal, left child = next diagonal.</li><li>Queue-la diagonal starts. Poll pannu, right chain-a follow panni ellaam add pannu, vazhila paakkura left children-a queue-la podu.</li><li>Queue FIFO, adhanala diagonal-by-diagonal order kidaikkum.</li></ol>",
      code: `List<Integer> diagonal(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    Deque<TreeNode> q = new ArrayDeque<>();
    q.add(root);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        while (node != null) {                 // same diagonal = right chain
            res.add(node.val);
            if (node.left != null) q.add(node.left); // next diagonal start
            node = node.right;
        }
    }
    return res;
}`,
      time: "O(n)", space: "O(n)",
    },
    {
      no: 13, title: "Boundary Traversal of binary tree", source: "GFG: Boundary Traversal of binary tree", difficulty: "Medium", pattern: "three-part DFS", scenario: "Left boundary + leaves + reverse right boundary", companies: "Amazon, Microsoft, Flipkart, Samsung", mustDo: true,
      question: "<p>Anti-clockwise boundary: root, left boundary (leaves illama), ellaa leaves left to right, right boundary (leaves illama) keezha irundhu mela.</p>",
      example: "Input: root = [1,2,3,4,5,6,7,null,null,8,9]\nOutput: [1,2,4,8,9,6,7,3]",
      approach: "<ol><li>Root leaf illana add.</li><li>Left boundary: root.left-la irundhu, left irundhaa left, illana right; leaf vandhaa stop.</li><li>Leaves: full DFS, left to right.</li><li>Right boundary: root.right-la irundhu, right irundhaa right illana left; list-la eduthu reverse-a add.</li></ol><p>Bug: root-a rendu murai add pannradhu, or leaf-a boundary-layum leaves-layum add pannradhu.</p>",
      code: `List<Integer> boundary(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    if (!isLeaf(root)) res.add(root.val);
    for (TreeNode c = root.left; c != null && !isLeaf(c); c = (c.left != null ? c.left : c.right))
        res.add(c.val);                         // left boundary
    addLeaves(root, res);                       // leaves
    List<Integer> right = new ArrayList<>();
    for (TreeNode c = root.right; c != null && !isLeaf(c); c = (c.right != null ? c.right : c.left))
        right.add(c.val);
    for (int i = right.size() - 1; i >= 0; i--) res.add(right.get(i)); // reverse
    return res;
}
boolean isLeaf(TreeNode n) { return n.left == null && n.right == null; }
void addLeaves(TreeNode n, List<Integer> res) {
    if (n == null) return;
    if (isLeaf(n)) { res.add(n.val); return; }
    addLeaves(n.left, res);
    addLeaves(n.right, res);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 14, title: "Sum of the Longest Bloodline of a Tree", source: "GFG: Sum of the Longest Bloodline of a Tree", difficulty: "Medium", pattern: "pre-order DFS with state", scenario: "Root-to-leaf path: length first, sum tie-break",
      question: "<p>Root-la irundhu leaf varaikkum longest path-oda nodes sum. Rendu path same length-a irundhaa periya sum edukkanum.</p>",
      example: "Input: root = [4,2,5,7,1,2,3,null,null,6]\nOutput: 13\nWhy: longest path 4-2-1-6, sum 13",
      approach: "<ol><li>Preorder-la (length, sum) keezha pass pannrom.</li><li>Leaf-la: length periyadhu na rendaiyum update; length same, sum periyadhu na sum mattum update.</li></ol>",
      code: `int bestLen, bestSum;
int sumOfLongRootToLeafPath(TreeNode root) {
    bestLen = 0; bestSum = 0;
    dfs(root, 0, 0);
    return bestSum;
}
void dfs(TreeNode n, int len, int sum) {
    if (n == null) return;
    len++; sum += n.val;
    if (n.left == null && n.right == null) {
        if (len > bestLen || (len == bestLen && sum > bestSum)) { bestLen = len; bestSum = sum; }
        return;
    }
    dfs(n.left, len, sum);
    dfs(n.right, len, sum);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 15, title: "Min distance between two given nodes of a Binary Tree", source: "GFG: Min distance between two given nodes of a Binary Tree", difficulty: "Medium", pattern: "LCA + depth", scenario: "Rendu node-kku naduvula edges", companies: "Amazon, Linkedin",
      question: "<p>Unique values irukka tree-la <code>a</code>, <code>b</code> rendu values kudukkuraanga. Avanga naduvula minimum edges evlo?</p>",
      example: "Input: root = [1,2,3], a = 2, b = 3\nOutput: 2   (2 → 1 → 3)",
      approach: "<ol><li>Path eppavum LCA vazhiya dhaan pogum.</li><li>LCA kandupidi (values vachu).</li><li>dist = depth(LCA → a) + depth(LCA → b).</li></ol>",
      code: `int findDist(TreeNode root, int a, int b) {
    TreeNode l = lca(root, a, b);
    return depth(l, a, 0) + depth(l, b, 0);
}
TreeNode lca(TreeNode n, int a, int b) {
    if (n == null || n.val == a || n.val == b) return n;
    TreeNode l = lca(n.left, a, b), r = lca(n.right, a, b);
    if (l != null && r != null) return n;
    return l != null ? l : r;
}
int depth(TreeNode n, int x, int d) {
    if (n == null) return -1;
    if (n.val == x) return d;
    int left = depth(n.left, x, d + 1);
    return left != -1 ? left : depth(n.right, x, d + 1);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 16, title: "Kth Ancestor in a Tree", source: "GFG: Kth Ancestor in a Tree", difficulty: "Medium", pattern: "post-order DFS returning distance", scenario: "Node-la irundhu k level mela", companies: "Amazon",
      question: "<p>Node value <code>node</code>, number <code>k</code>. Andha node-oda k-th ancestor value return pannanum, illana -1.</p>",
      example: "Input: root = [1,2,3,4,5], k = 2, node = 4\nOutput: 1   (4 → 2 → 1)",
      approach: "<ol><li>DFS returns: indha subtree-la target irundhaa target-la irundhu indha node evlo distance, illana -1.</li><li>Target-la 0. Child -1 illama return pannaa, parent distance = child + 1.</li><li>Distance == k aana adhu answer, save pannu.</li></ol><p>Path list store panni path[size-1-k] edukkalam, aana idhu extra list illama.</p>",
      code: `int ans;
int kthAncestor(TreeNode root, int k, int node) {
    ans = -1;
    find(root, k, node);
    return ans;
}
int find(TreeNode n, int k, int target) {
    if (n == null) return -1;
    if (n.val == target) return 0;
    int d = find(n.left, k, target);
    if (d == -1) d = find(n.right, k, target);
    if (d == -1) return -1;
    if (d + 1 == k) ans = n.val;        // k level mela vandhaachu
    return d + 1;
}`,
      time: "O(n)", space: "O(h)",
      followUp: "Niraiya queries na binary lifting: up[j][v] = 2^j-th ancestor, query O(log n).",
    },
    {
      no: 17, title: "Binary Tree to DLL", source: "GFG: Binary Tree to DLL", difficulty: "Hard", pattern: "inorder with prev pointer", scenario: "In-place structure change", companies: "Amazon, Microsoft, Goldman Sachs", mustDo: true,
      question: "<p>Binary tree-a in-place doubly linked list-a maathanum, order = inorder. <code>left</code> = prev, <code>right</code> = next. Head return pannanum.</p>",
      example: "Input: root = [10,12,15,25,30,36]\nOutput: 25 <-> 12 <-> 30 <-> 10 <-> 36 <-> 15",
      approach: "<ol><li>Inorder traversal, <code>prev</code> global.</li><li>prev null na idhu first node = head. Illana <code>prev.right = cur; cur.left = prev</code>.</li><li><code>prev = cur</code>. Right subtree-ku po.</li></ol><p>Right child-a modify pannradhu safe, yena cur-oda right subtree-a <code>cur</code> visit aagi <b>apram</b> dhaan recurse pannrom, adhu varaikkum cur.right maaraadhu.</p>",
      code: `TreeNode head, prev;
TreeNode bToDLL(TreeNode root) {
    head = null; prev = null;
    inorder(root);
    return head;
}
void inorder(TreeNode cur) {
    if (cur == null) return;
    inorder(cur.left);
    if (prev == null) head = cur;           // first node
    else { prev.right = cur; cur.left = prev; }
    prev = cur;
    inorder(cur.right);
}`,
      time: "O(n)", space: "O(h)",
      followUp: "Circular DLL venum na: head.left = prev; prev.right = head.",
    },
    {
      no: 18, title: "Maximum Path Sum between 2 Special Nodes", source: "GFG: Maximum Path Sum between 2 Special Nodes", difficulty: "Hard", pattern: "post-order DFS, return vs global", scenario: "Leaf-to-leaf max path", companies: "Amazon, Microsoft",
      question: "<p>Special node = exactly oru node-oda connect aana node (leaf; root-ku oru child mattum irundhaa root-um special). Rendu special nodes naduvula max path sum.</p>",
      example: "Input: root = [3,4,5,-10,4]\nOutput: 16\nWhy: 4 → 4 → 3 → 5",
      approach: "<ol><li>dfs(node) = node-la irundhu keezha oru leaf varaikkum max sum.</li><li>Leaf: val. Oru child mattum: andha side + val (leaf illaadha empty side-a edukka koodadhu).</li><li>Rendu child-um irundhaa: <code>best = max(best, l + r + val)</code>, parent-ku <code>max(l, r) + val</code>.</li><li>Root-ku oru child mattum na root-um special, so <code>best = max(best, dfs(root))</code>.</li></ol>",
      code: `int best;
int maxPathSum(TreeNode root) {
    best = Integer.MIN_VALUE;
    int down = dfs(root);
    if (root.left == null || root.right == null) best = Math.max(best, down); // root special
    return best;
}
int dfs(TreeNode n) {
    if (n.left == null && n.right == null) return n.val;
    if (n.left == null) return dfs(n.right) + n.val;
    if (n.right == null) return dfs(n.left) + n.val;
    int l = dfs(n.left), r = dfs(n.right);
    best = Math.max(best, l + r + n.val);   // leaf to leaf via n
    return Math.max(l, r) + n.val;
}`,
      time: "O(n)", space: "O(h)",
    },
  ],
});
