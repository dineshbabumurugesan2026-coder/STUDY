/* Binary Search Tree: interview questions + GFG problem cards. */
DSAKit.interview({
  intro: "<p>BST round-la interviewer paakuradhu onnu dhaan: <b>BST property-a use panni O(h)-la mudikkiriya, illa normal binary tree maadhiri O(n) traverse pannriya?</b> Indha questions-ku first neenga answer sollunga (aloud-a), apram open panni check pannunga. Ovvoru answer-um <b>enna, yen, edhu change aagudhu</b> nu sollum.</p>",
  questions: [
    {
      q: "BST property exact-a enna? \"left child chinna, right child periya\" nu sonna podhuma?",
      a: "<p>Podhadhu. Correct definition: oru node-oda <b>full left subtree-la irukura ellaa values-um</b> node-a vida chinna, <b>full right subtree-la ellaa values-um</b> periya. Immediate children mattum illa, whole subtree.</p><p>Example: root 10, left 5, 5-oda right child 12. 5 &lt; 12 correct, aana 12 root 10-oda left subtree-la irukku, adhanala idhu BST illa. Idhu dhaan #1 trap.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "BST-oda inorder traversal yen sorted-a varudhu?",
      a: "<p>Inorder = left, node, right. Left subtree-la ellaam node-a vida chinna, adhanala avanga first print aaguvaanga; apram node; apram right-la irukura periya values. Idhu recursive-a ovvoru subtree-kum true, adhanala full output ascending order.</p><p>Indha one fact vachu dhaan validate, kth smallest, recover BST, two sum on BST, merge two BSTs ellaam solve pannrom. Analogy: dictionary-la pages left to right padicha words alphabetical order-la varra maadhiri.</p>",
      level: "Easy",
    },
    {
      q: "BST search / insert / delete complexity enna? O(log n) nu sonna enna thappu?",
      a: "<p>Correct answer: <b>O(h)</b>, h = height. Balanced-a irundha h = log n, so O(log n). Aana sorted order-la insert panna (1,2,3,4,5) tree oru straight line (skewed) aagidum, h = n, so <b>worst case O(n)</b>.</p><p>Interview-la \"O(log n) average, O(n) worst for unbalanced BST; balanced BST (AVL / Red-Black) use panna guaranteed O(log n)\" nu sollunga.</p>",
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "Validate BST: node-a children kooda mattum compare panna yen wrong? Correct way enna?",
      a: "<p>Children check grandchildren violation-a pidikkadhu (mela sonna 10-5-12 example). Correct way: ovvoru node-kum allowed <b>(min, max) range</b> pass pannrom. Left-ku pogum podhu max = node.val, right-ku pogum podhu min = node.val.</p><pre class=\"kit-code\"><code>boolean valid(TreeNode node, long min, long max) {\n    if (node == null) return true;\n    if (node.val &lt;= min || node.val &gt;= max) return false; // range-ku veliya\n    return valid(node.left, min, node.val) &amp;&amp; valid(node.right, node.val, max);\n}\n// call: valid(root, Long.MIN_VALUE, Long.MAX_VALUE)</code></pre><p>Alternative: inorder-la prev value vachu strictly increasing-a nu check.</p>",
      level: "Medium", askedBy: "Amazon, Microsoft, Bloomberg",
    },
    {
      q: "Validate BST-la bounds-ku Integer.MIN_VALUE / MAX_VALUE use panna enna bug?",
      a: "<p>Node value-e <code>Integer.MAX_VALUE</code>-a irundha, <code>node.val &gt;= max</code> true aagi, valid tree-kum <b>wrong-a false return pannum</b>. Fix: <code>long</code> bounds (<code>Long.MIN_VALUE</code>, <code>Long.MAX_VALUE</code>) or <code>Integer</code> null bounds (<code>null</code> = no limit). Idhu README-la irukura common mistake, interviewer edge case-a kandippa kepaanga.</p>",
      level: "Medium",
    },
    {
      q: "BST-la delete pannum podhu 3 cases enna? Rendu children irundha yen inorder successor?",
      a: "<ol><li><b>Leaf</b>: direct-a null return pannu.</li><li><b>One child</b>: andha child-a parent kooda connect pannu (node-a skip).</li><li><b>Two children</b>: right subtree-la irukura minimum (inorder successor) value-a node-la copy pannu, apram right subtree-la andha successor-a delete pannu.</li></ol><p>Yen successor? Adhu left subtree-la irukura ellaathayum vida periya, right subtree-la irukura matha ellaathayum vida chinna. So node position-la vecha BST property break aagadhu. Inorder predecessor (left subtree max) kooda same reason-ku work aagum. Successor-ku max oru child dhaan irukkum (left illa), adhanala adha delete panradhu easy case.</p>",
      level: "Medium", askedBy: "Amazon, Oracle",
    },
    {
      q: "Insert into BST: recursive vs iterative edhu better?",
      a: "<p>Rendum O(h) time. Recursive O(h) stack space, skewed tree-la 10<sup>5</sup> depth-na StackOverflowError varalam. Iterative O(1) space: parent-a track panni, null position-la new node attach pannrom.</p><pre class=\"kit-code\"><code>TreeNode insert(TreeNode root, int key) {\n    TreeNode node = new TreeNode(key);\n    if (root == null) return node;\n    TreeNode cur = root;\n    while (true) {\n        if (key &lt; cur.val) { if (cur.left == null) { cur.left = node; break; } cur = cur.left; }\n        else { if (cur.right == null) { cur.right = node; break; } cur = cur.right; }\n    }\n    return root;\n}</code></pre>",
      level: "Easy",
    },
    {
      q: "Floor and ceil in BST eppadi O(h)-la kandupidippeenga?",
      a: "<p>Root-la start. Floor (key-a vida chinna or equal-la periyadhu): <code>node.val == key</code> na adhu dhaan answer. <code>node.val &lt; key</code> na idhu oru candidate, <code>ans = node.val</code> vachu right-ku poi innum nalla (periya) candidate thedrom. <code>node.val &gt; key</code> na left-ku. Ceil exact mirror.</p><p>Sorted array-la binary search floor maadhiri dhaan, BST already 'mid' structure-a irukku. Ovvoru step-um oru level keezha, so O(h), space O(1).</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Inorder successor kandupidikka parent pointer illana eppadi?",
      a: "<p>Rendu cases:</p><ol><li>Node-ku right subtree irundha: right subtree-oda leftmost node.</li><li>Illana: root-la irundhu search pannu. <code>node.val &gt; target</code> aana ovvoru time-um adha candidate-a save panni left-ku po (idhu 'last left turn ancestor').</li></ol><p>Actually rendaavadhu method mattume podhum: <code>succ = null; while (cur != null) { if (cur.val &gt; key) { succ = cur; cur = cur.left; } else cur = cur.right; }</code>. O(h) time, O(1) space.</p>",
      level: "Medium", askedBy: "Microsoft, Amazon",
    },
    {
      q: "LCA in BST-ku binary tree LCA code use pannalaama? Better way enna?",
      a: "<p>Use pannalam, aana adhu O(n). BST-la both p, q root-a vida chinna na LCA left-la; both periya na right-la; illana (split aagudhu, or oru node root-e) current node dhaan LCA. Ovvoru step-um oru level keezha, O(h) time, iterative-a O(1) space.</p><pre class=\"kit-code\"><code>while (root != null) {\n    if (p.val &lt; root.val &amp;&amp; q.val &lt; root.val) root = root.left;\n    else if (p.val &gt; root.val &amp;&amp; q.val &gt; root.val) root = root.right;\n    else return root; // split point\n}</code></pre>",
      level: "Medium", askedBy: "Amazon, Facebook",
    },
    {
      q: "Kth smallest-ku full inorder list build pannama eppadi?",
      a: "<p>Inorder pannum podhe counter vachukonga. Count k aana udane stop. Iterative stack version-la k pops-la mudinjidum: time O(h + k), space O(h).</p><p>Follow-up: \"Tree frequently modify aagudhu, kth smallest-um adikkadi kekuraanga\" na ovvoru node-la <b>left subtree size</b> store pannunga (order-statistic tree). Appo <code>k &lt;= leftSize</code> na left, <code>k == leftSize+1</code> na node, illana right-la <code>k - leftSize - 1</code>. O(h) per query.</p>",
      level: "Medium", askedBy: "Google, Amazon",
    },
    {
      q: "BST Iterator: next() O(1) amortized, space O(h) eppadi?",
      a: "<p>Stack-la root-la irundhu leftmost path push pannrom. <code>next()</code>: top pop pannu, adhoda right child-la irundhu marubadiyum leftmost path push pannu. <code>hasNext()</code>: stack empty illa-na true.</p><p>Ovvoru node-um oru murai push, oru murai pop, adhanala n calls-ku total O(n), avg O(1) per call. Stack-la oru nerathula max oru root-to-leaf path dhaan, O(h). Analogy: cinema queue-la ovvoruthara mattum ulla vidura maadhiri, full queue-a munnadiye list panna maatom.</p>",
      level: "Medium", askedBy: "Google, Facebook, LinkedIn",
    },
    {
      q: "BST-la duplicates eppadi handle pannuvenga?",
      a: "<p>Mudhalla interviewer-kitta kelunga: duplicates allowed-a? Moonu options:</p><ol><li>Convention: duplicates eppovume right-ku (<code>key &gt;= node.val</code> na right), or left-ku. Validate-layum adhe convention follow pannanum (oru side strict, oru side non-strict).</li><li>Node-la <code>count</code> field vachukonga: same value vandha count++ mattum. Delete-la count-- , 0 aana dhaan node remove. Height increase aagadhu, idhu best.</li><li>Java <code>TreeMap&lt;Integer,Integer&gt;</code> value-a frequency.</li></ol>",
      level: "Medium",
    },
    {
      q: "Sorted array-la irundhu BST build pannum podhu middle-a yen root-a edukkurom? First element-a root aakuna enna?",
      a: "<p>Middle root aana left-la paadhi, right-la paadhi, recursive-a same, so height = log n (height-balanced). First element-a root aakuna, ellaa elements-um right-ku poyi skewed linked list maadhiri aagidum, h = n, ellaa operations-um O(n).</p><p>Build time O(n) (ovvoru element oru node), recursion space O(log n).</p>",
      level: "Easy", askedBy: "Airbnb, Amazon",
    },
    {
      q: "AVL tree vs Red-Black tree: difference enna? Java TreeMap edhu use pannudhu?",
      a: "<p>Rendume self-balancing BST, guaranteed O(log n).</p><ul><li><b>AVL</b>: ovvoru node-la left height - right height ∈ {-1,0,1}. Strict balance, adhanala search konjam fast, aana insert/delete-la adhigama rotations.</li><li><b>Red-Black</b>: colour rules, height &lt;= 2·log(n+1). Loose balance, insert/delete-la kammi rotations (max 2-3), write-heavy-ku better.</li></ul><p>Java <code>TreeMap</code> / <code>TreeSet</code> = <b>Red-Black tree</b>. Java 8+ HashMap bucket-la collisions 8-a thaandina adhuvum red-black tree-a convert aagum.</p>",
      level: "Medium", askedBy: "Microsoft, Adobe",
    },
    {
      q: "TreeMap-la floorKey, ceilingKey, higherKey, lowerKey difference sollunga.",
      a: "<ul><li><code>floorKey(x)</code>: &lt;= x la periyadhu</li><li><code>ceilingKey(x)</code>: &gt;= x la chinnadhu</li><li><code>lowerKey(x)</code>: strictly &lt; x</li><li><code>higherKey(x)</code>: strictly &gt; x</li></ul><p>Illana <code>null</code> return pannum, adhanala <code>Integer</code> type-la vaanganum, <code>int</code>-a unbox panna NullPointerException. Ellaam O(log n). Calendar booking, stock price, interval problems-la idhu dhaan shortcut.</p>",
      level: "Easy",
    },
    {
      q: "Recover BST (rendu nodes swap aagirukku): idea enna? O(1) space possible-a?",
      a: "<p>Inorder sorted-a irukkanum. Swap aana, inorder-la 'drop' (prev &gt; cur) varum. Adjacent swap na oru drop: first = prev, second = cur. Far swap na rendu drops: first = first drop-oda prev, second = rendaavadhu drop-oda cur. Last-la first, second values swap.</p><p>Recursion / stack-oda O(h) space. Strict O(1) venum na <b>Morris traversal</b> (threaded inorder, temporary right pointers vachu, apram restore).</p>",
      level: "Hard", askedBy: "Microsoft, Amazon",
    },
    {
      q: "Dry run: empty BST-la 50, 30, 70, 20, 40, 60, 80 insert pannunga. Apram 30-a delete panna tree eppadi?",
      a: "<p>Insert apram: root 50; left 30 (children 20, 40); right 70 (children 60, 80). Level order: [50,30,70,20,40,60,80].</p><p>Delete 30: rendu children irukku. Inorder successor = 30-oda right subtree min = 40. 30-oda place-la 40 copy pannrom, right subtree-la irundha 40 (leaf) remove. Result level order: [50,40,70,20,null,60,80]. Inorder check: 20,40,50,60,70,80, still sorted.</p>",
      level: "Easy",
    },
    {
      q: "Output predict pannunga: 1,2,3,4,5 order-la insert pannina height enna? Search(5) ethana comparisons?",
      a: "<p>Ovvoru new value-um munnadi irukura ellaathayum vida periya, so ellaame right-ku: 1→2→3→4→5 chain. Height (edges) = 4, nodes count-la 5 levels. Search(5) = 5 comparisons, O(n). Idhu dhaan unbalanced BST worst case, idhanala dhaan AVL / Red-Black venum. Input shuffle panni insert panna expected height O(log n).</p>",
      level: "Easy",
    },
    {
      q: "Preorder mattum kuduthaa BST unique-a build panna mudiyuma? Binary tree-ku?",
      a: "<p>BST-ku <b>mudiyum</b>: preorder sort pannina inorder kidaikkum, so preorder + inorder = unique tree. Even better: upper bound vachu O(n)-la build pannalam: <code>build(bound)</code>, current value bound-a thaandina null return, illana node create panni <code>left = build(node.val)</code>, <code>right = build(bound)</code>.</p><p>Normal binary tree-ku preorder mattum podhadhu, inorder kooda venum. Postorder-kum same logic BST-ku work aagum (reverse-la process).</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Binary tree-la largest BST subtree: brute force vs optimal?",
      a: "<p>Brute: ovvoru node-layum validate call, O(n) × n = O(n<sup>2</sup>). Optimal: <b>postorder</b>-la ovvoru subtree-um parent-ku 4 info return pannum: isBST, size, min, max. Parent BST aaganum na: rendu children BST, <code>left.max &lt; node.val &lt; right.min</code>. Appo size = left.size + right.size + 1. Illana isBST false, size = max(left.size, right.size). Ovvoru node oru murai, O(n).</p><p>Trick: null subtree min = +∞, max = -∞ return panna conditions automatic-a pass aagum.</p>",
      level: "Hard", askedBy: "Amazon, Microsoft",
    },
    {
      q: "Rendu BST merge panni sorted list venum. Rendaiyum array-a convert panna space O(m+n). Better?",
      a: "<p>Rendu BST-kum rendu <b>iterative inorder stacks</b> (BST iterator maadhiri). Ovvoru step-um rendu top-la chinnadha pop panni output-la add, adhoda right subtree-oda left path push. Merge sort-oda merge step maadhiri.</p><p>Time O(m + n), extra space O(h1 + h2) (output list thavira). Follow-up: merged balanced BST venum na, sorted list-la middle root vachu build.</p>",
      level: "Medium", askedBy: "Amazon, Google",
    },
    {
      q: "Two Sum on BST: HashSet vs two-pointer on BST, edhu choose pannuvenga?",
      a: "<p>HashSet: any traversal, <code>k - val</code> set-la irukka nu check. O(n) time, O(n) space. Easy to code.</p><p>Two-pointer: oru forward inorder iterator (smallest first), oru reverse inorder iterator (largest first). Sum chinna na forward.next(), periya na reverse.next(). O(n) time, <b>O(h) space</b>. Space constraint sonna idhu dhaan expected answer.</p>",
      level: "Medium", askedBy: "Amazon, Facebook",
    },
    {
      q: "Stream-a numbers varudhu, ovvoru number-kum 'ippo varaikum ennoda chinna numbers ethana' nu sollanum. BST eppadi help pannum?",
      a: "<p>Ovvoru node-la <code>leftCount</code> (left subtree size) store pannunga. Insert pannum podhu left-ku pona <code>node.leftCount++</code>; right-ku pona answer-la <code>node.leftCount + 1</code> add pannunga (node-um adhoda left subtree-um chinna). Balanced-a irundha O(log n) per number.</p><p>Practical-a skewed aagalam, adhanala interview-la Fenwick tree / merge sort alternative-um mention pannunga (LeetCode 315 type).</p>",
      level: "Hard", askedBy: "Google",
    },
    {
      q: "Common bugs in BST code enna enna?",
      a: "<ul><li>Insert / delete recursive-la <code>root.left = insert(root.left, key)</code> nu assign panna marandhudradhu: pudhu node tree-la link aagadhu.</li><li>Validate-la children mattum check, int bounds overflow.</li><li>Delete two-children case-la successor-a copy panni, apram successor-a <b>right subtree-la</b> delete pannama ella tree-layum thedradhu / marandhudradhu.</li><li>Floor/ceil-la <code>ans</code> update pannama direct return.</li><li>Recursion depth: skewed BST 10<sup>5</sup> nodes-na StackOverflowError, iterative use pannunga.</li></ul>",
      level: "Medium",
    },
    {
      q: "Interview-la BST problem-a eppadi aloud explain pannanum (30 seconds)?",
      a: "<p>\"Idhu BST, adhanala left subtree ellaam chinna, right ellaam periya. Indha property vachu ovvoru step-layum oru side-a mattum pogalam, so time O(h): balanced-a irundha O(log n), skewed-na O(n). Sorted order venum na inorder use pannuven. Edge cases: empty tree, single node, key tree-la illadha case, duplicates, int boundary values. Recursion depth problem-na iterative version ezhudhuven.\"</p>",
      level: "Easy",
    },
  ],
  gfg: [
    {
      no: 1, title: "Minimum element in BST", source: "GFG: Minimum element in BST", difficulty: "Easy", pattern: "leftmost node", scenario: "BST property vachu direct-a oru side mattum pogradhu",
      question: "<p>Oru BST-oda root kudukuraanga. Tree-la irukura minimum value return pannanum. Tree empty-na -1.</p>",
      example: "Input: BST level order = [5,4,6,3,null,null,7,1]\nOutput: 1\nWhy: 5 -> 4 -> 3 -> 1, idhukku mela left illa",
      approach: "<ol><li>Brute: full traversal panni min edukkalam, O(n). Aana BST-la chinna values ellaam left-la dhaan.</li><li>Optimal: root-la irundhu <code>left</code> null aagura varaikkum left-ku po. Last node dhaan minimum.</li><li>Dry run: cur 5 → 4 → 3 → 1, 1.left null, answer 1.</li></ol>",
      code: `int minValue(TreeNode root) {
    if (root == null) return -1;          // empty tree
    TreeNode cur = root;
    while (cur.left != null) cur = cur.left; // left-most dhaan chinna
    return cur.val;
}`,
      time: "O(h)", space: "O(1)",
      followUp: "Maximum venum na right-most. Kth minimum venum na inorder counter.",
    },
    {
      no: 2, title: "Find the Closest Element in BST", source: "GFG: Find the Closest Element in BST", difficulty: "Easy", pattern: "guided search", scenario: "Key tree-la illana pakkathula irukura value",
      question: "<p>BST and oru <code>k</code> kudukuraanga. Tree-la irukura node values-la <code>|node.val - k|</code> minimum aana difference-a return pannanum.</p>",
      example: "Input: BST [10,2,11,1,5,null,null,null,null,3,6,null,4], k = 13\nOutput: 2\nWhy: closest value 11, |11 - 13| = 2",
      approach: "<ol><li>Brute: ellaa node-um check, O(n).</li><li>BST-la key-ku closest value search path-la dhaan irukkum (floor or ceil). So normal search pannrom, ovvoru node-la diff update pannrom.</li><li><code>k &lt; node.val</code> na left, illana right. Diff 0 aana early return.</li></ol>",
      code: `int minDiff(TreeNode root, int k) {
    int best = Integer.MAX_VALUE;
    TreeNode cur = root;
    while (cur != null) {
        best = Math.min(best, Math.abs(cur.val - k)); // search path-la ovvoru node-um candidate
        if (cur.val == k) return 0;
        cur = k < cur.val ? cur.left : cur.right;
    }
    return best;
}`,
      time: "O(h)", space: "O(1)",
    },
    {
      no: 3, title: "Floor in BST", source: "GFG: Floor in BST", difficulty: "Easy", pattern: "floor", scenario: "x-a vida chinna or equal-la periya value",
      question: "<p>BST and <code>x</code> kudukuraanga. <code>x</code>-oda floor (x-ku chinna or equal-a irukura values-la maximum) return pannanum. Illana -1.</p>",
      example: "Input: BST [2,81,null,42,87,null,66,null,null,45,90], x = 87\nOutput: 87\nInput: same tree, x = 1\nOutput: -1",
      approach: "<ol><li><code>node.val == x</code>: adhu dhaan answer.</li><li><code>node.val &lt; x</code>: idhu oru valid floor candidate, <code>ans = node.val</code>. Innum periya candidate right-la irukkalam, so right-ku po.</li><li><code>node.val &gt; x</code>: idhu floor aaga mudiyadhu, left-ku po.</li><li>Dry run x = 50 tree [8,5,12,null,null,10,60]... 8 &lt; 50 ans 8, right 12 &lt; 50 ans 12, right 60 &gt; 50 left null. Answer 12.</li></ol>",
      code: `int floor(TreeNode root, int x) {
    int ans = -1;
    while (root != null) {
        if (root.val == x) return x;
        if (root.val < x) { ans = root.val; root = root.right; } // candidate, innum periya thedu
        else root = root.left;
    }
    return ans;
}`,
      time: "O(h)", space: "O(1)",
    },
    {
      no: 4, title: "Ceil in BST", source: "GFG: Ceil in BST", difficulty: "Easy", pattern: "ceil", scenario: "x-a vida periya or equal-la chinna value",
      question: "<p>BST and <code>x</code>. <code>x</code>-oda ceil (x-ku periya or equal-a irukura values-la minimum) return pannanum. Illana -1.</p>",
      example: "Input: BST [5,1,7,null,2,null,null,null,3], x = 3\nOutput: 3\nInput: same, x = 6\nOutput: 7",
      approach: "<ol><li>Floor-oda mirror.</li><li><code>node.val &gt; x</code>: candidate, <code>ans = node.val</code>, innum chinna candidate-ku left-ku po.</li><li><code>node.val &lt; x</code>: right-ku po.</li><li>Equal na direct return.</li></ol>",
      code: `int findCeil(TreeNode root, int x) {
    int ans = -1;
    while (root != null) {
        if (root.val == x) return x;
        if (root.val > x) { ans = root.val; root = root.left; } // candidate, innum chinna thedu
        else root = root.right;
    }
    return ans;
}`,
      time: "O(h)", space: "O(1)",
    },
    {
      no: 5, title: "Kth largest element in BST", source: "GFG: Kth largest element in BST", difficulty: "Easy", pattern: "reverse inorder", scenario: "Sorted order-la k-th position, periya side-la irundhu",
      question: "<p>BST and <code>k</code>. Tree-la k-th largest value return pannanum (1 &lt;= k &lt;= n).</p>",
      example: "Input: BST [4,2,9], k = 2\nOutput: 4\nWhy: descending order 9, 4, 2",
      approach: "<ol><li>Inorder ascending. <b>Reverse inorder</b> (right, node, left) descending order kudukkum.</li><li>Counter vachu k-th visit-la answer save panni stop.</li><li>Brute: full list build panni <code>list.get(n-k)</code>, O(n) space. Idhu O(h) space, O(h + k) time.</li></ol>",
      code: `int count, result;
int kthLargest(TreeNode root, int k) {
    count = 0; result = -1;
    reverseInorder(root, k);
    return result;
}
void reverseInorder(TreeNode node, int k) {
    if (node == null || count >= k) return;   // k kidaichaachu na stop
    reverseInorder(node.right, k);            // periya side first
    if (++count == k) { result = node.val; return; }
    reverseInorder(node.left, k);
}`,
      time: "O(h + k)", space: "O(h)",
      followUp: "Recursion illama: stack vachu right path push panni iterative reverse inorder.",
    },
    {
      no: 6, title: "Count BST nodes that lie in a given range", source: "GFG: Count BST nodes that lie in a given range", difficulty: "Easy", pattern: "range pruning", scenario: "Range-ku veliya irukura subtree-a skip pannradhu",
      question: "<p>BST, <code>l</code>, <code>h</code> kudukuraanga. <code>l &lt;= val &lt;= h</code> aana nodes count return pannanum.</p>",
      example: "Input: BST [10,5,50,1,null,40,100], l = 5, h = 45\nOutput: 3\nWhy: 5, 10, 40",
      approach: "<ol><li>Brute: ellaa node-um check, O(n).</li><li>Pruning: <code>node.val &lt; l</code> na left subtree full-a range-ku keezha, so right mattum. <code>node.val &gt; h</code> na left mattum. Range-kulla na 1 + rendu side.</li><li>Time O(h + count), range-kulla irukura nodes-um avanga boundary path-um mattum visit.</li></ol>",
      code: `int getCount(TreeNode root, int l, int h) {
    if (root == null) return 0;
    if (root.val < l) return getCount(root.right, l, h);  // left full-a chinna, skip
    if (root.val > h) return getCount(root.left, l, h);   // right full-a periya, skip
    return 1 + getCount(root.left, l, h) + getCount(root.right, l, h);
}`,
      time: "O(h + count)", space: "O(h)",
    },
    {
      no: 7, title: "Print BST elements in given range", source: "GFG: Print BST elements in given range", difficulty: "Easy", pattern: "pruned inorder", scenario: "Range values sorted order-la venum",
      question: "<p>BST, <code>low</code>, <code>high</code>. Range-kulla irukura ellaa values-um <b>sorted order</b>-la list-a return pannanum.</p>",
      example: "Input: BST [17,4,18,2,9], low = 4, high = 24\nOutput: [4, 9, 17, 18]",
      approach: "<ol><li>Inorder sorted kudukkum, so inorder pannrom.</li><li>Pruning: <code>node.val &gt; low</code> irundha dhaan left-ku pogradhu useful (illana left-la ellaam low-ku keezha).</li><li><code>node.val &lt; high</code> irundha dhaan right-ku.</li><li>Node range-kulla na add.</li></ol>",
      code: `List<Integer> printNearNodes(TreeNode root, int low, int high) {
    List<Integer> res = new ArrayList<>();
    collect(root, low, high, res);
    return res;
}
void collect(TreeNode node, int low, int high, List<Integer> res) {
    if (node == null) return;
    if (node.val > low) collect(node.left, low, high, res);   // left-la innum valid values irukkalam
    if (node.val >= low && node.val <= high) res.add(node.val);
    if (node.val < high) collect(node.right, low, high, res);
}`,
      time: "O(h + count)", space: "O(h)",
    },
    {
      no: 8, title: "Predecessor and Successor", source: "GFG: Predecessor and Successor", difficulty: "Medium", pattern: "floor / ceil strict", scenario: "Key-oda just munnadi, just pinnadi values",
      companies: "Amazon, Microsoft, Flipkart",
      mustDo: true,
      question: "<p>BST and <code>key</code>. Inorder-la key-ku just munnadi varra value (predecessor, strictly chinna-la periyadhu) and just pinnadi varra value (successor, strictly periya-la chinnadhu) rendaiyum return pannanum. Illana -1. Key tree-la illamal kooda irukkalam.</p>",
      example: "Input: BST [50,30,70,20,40,60,80], key = 65\nOutput: pre = 60, suc = 70\nInput: same, key = 100\nOutput: pre = 80, suc = -1",
      approach: "<ol><li>Brute: inorder list, key position kandupidi, O(n).</li><li>Optimal rendu separate walks: successor-ku <code>node.val &gt; key</code> na candidate save, left-ku; illana right. Predecessor-ku <code>node.val &lt; key</code> na candidate save, right-ku; illana left.</li><li>Equal case automatic-a handle aagum (strict compare), key node-a skip panni correct side-ku pogum.</li><li>Dry run key 65 successor: 50 (no) → 70 (save 70, left) → 60 (no, right) null. suc = 70.</li></ol>",
      code: `int[] findPreSuc(TreeNode root, int key) {
    int pre = -1, suc = -1;
    TreeNode cur = root;
    while (cur != null) {                     // successor: strictly periya-la chinnadhu
        if (cur.val > key) { suc = cur.val; cur = cur.left; }
        else cur = cur.right;
    }
    cur = root;
    while (cur != null) {                     // predecessor: strictly chinna-la periyadhu
        if (cur.val < key) { pre = cur.val; cur = cur.right; }
        else cur = cur.left;
    }
    return new int[]{pre, suc};
}`,
      time: "O(h)", space: "O(1)",
      followUp: "Node reference return pannanum na int-ku badhila TreeNode save pannunga.",
    },
    {
      no: 9, title: "Check whether BST contains Dead End", source: "GFG: Check whether BST contains Dead End", difficulty: "Medium", pattern: "range (min, max) pass", scenario: "Positive integers BST-la innum edhuvum insert panna mudiyadha leaf",
      question: "<p>BST-la ellaam positive integers (&gt; 0). Oru <b>dead end</b> leaf-na adhukku keezha endha new value-um insert panna mudiyadhu (duplicates not allowed). Apdi oru leaf irukka nu sollanum.</p>",
      example: "Input: BST [8,5,9,2,7,null,null,1]\nOutput: true\nWhy: leaf 1: range (0, 2), 1-ku keezha 0 allowed illa, mela 2 already irukku. Dead end.",
      approach: "<ol><li>Ovvoru node-kum allowed open range (min, max). Root-ku (0, ∞), positive mattum so min = 0.</li><li>Leaf-la <code>max - min == 2</code> na, range-la irukura oru integer adhu leaf-e, so new value pogaradhukku idam illa: dead end.</li><li>Left-ku (min, node.val), right-ku (node.val, max).</li></ol>",
      code: `boolean isDeadEnd(TreeNode root) {
    return dfs(root, 0, Integer.MAX_VALUE);
}
boolean dfs(TreeNode node, int min, int max) {
    if (node == null) return false;
    if (node.left == null && node.right == null) return max - min == 2; // range-la idhu mattum dhaan
    return dfs(node.left, min, node.val) || dfs(node.right, node.val, max);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 10, title: "Binary Tree to BST", source: "GFG: Binary Tree to BST", difficulty: "Medium", pattern: "inorder + sort", scenario: "Structure maathama values-a rearrange panni BST aakradhu",
      question: "<p>Oru normal binary tree kudukuraanga. Tree <b>shape-a maathama</b>, values mattum rearrange panni BST aakanum. Root return pannanum.</p>",
      example: "Input: tree [1,2,3,4]\nOutput: BST [3,2,4,1]\nWhy: shape same, inorder positions-la sorted values [1,2,3,4] fill pannrom",
      approach: "<ol><li>BST-oda inorder sorted. So inorder position-la sorted values podanum.</li><li>Step 1: inorder pannni ellaa values collect.</li><li>Step 2: sort.</li><li>Step 3: marubadiyum inorder pannum podhu index pointer vachu node.val = sorted[idx++].</li></ol>",
      code: `int idx;
TreeNode binaryTreeToBST(TreeNode root) {
    List<Integer> vals = new ArrayList<>();
    collect(root, vals);
    Collections.sort(vals);                 // BST inorder = sorted
    idx = 0;
    fill(root, vals);
    return root;
}
void collect(TreeNode node, List<Integer> vals) {
    if (node == null) return;
    collect(node.left, vals); vals.add(node.val); collect(node.right, vals);
}
void fill(TreeNode node, List<Integer> vals) {
    if (node == null) return;
    fill(node.left, vals);
    node.val = vals.get(idx++);             // inorder position-ku next sorted value
    fill(node.right, vals);
}`,
      time: "O(n log n)", space: "O(n)",
    },
    {
      no: 11, title: "Preorder Traversal and BST", source: "GFG: Preorder Traversal and BST", difficulty: "Medium", pattern: "monotonic stack + lower bound", scenario: "Oru array valid BST preorder-a nu check",
      companies: "Amazon",
      question: "<p>Oru array kudukuraanga. Idhu edhavadhu BST-oda valid preorder traversal-a nu sollanum (1 = yes, 0 = no).</p>",
      example: "Input: arr = [2, 4, 3]\nOutput: 1\nInput: arr = [2, 4, 1]\nOutput: 0\nWhy: 4-oda right side-ku pona apram 2-a vida chinna 1 vara koodadhu",
      approach: "<ol><li>Preorder-la right subtree-ku move aana (periya value vandha), andha parent value ippo <b>lower bound</b> aagidum; idhukku apram varra ellaam adha vida periya-va irukkanum.</li><li>Stack decreasing-a maintain pannrom. Current value stack top-a vida periya na pop, popped value = new lower bound (root).</li><li>Current &lt; root na invalid.</li><li>Dry run [2,4,1]: push 2; 4 &gt; 2 pop, root = 2, push 4; 1 &lt; root 2, invalid.</li></ol>",
      code: `int canRepresentBST(int[] arr, int n) {
    Deque<Integer> stack = new ArrayDeque<>();
    int root = Integer.MIN_VALUE;           // ippo varaikkum lower bound
    for (int i = 0; i < n; i++) {
        if (arr[i] < root) return 0;        // right subtree-la chinna value vara koodadhu
        while (!stack.isEmpty() && stack.peek() < arr[i]) root = stack.pop();
        stack.push(arr[i]);
    }
    return 1;
}`,
      time: "O(n)", space: "O(n)",
      followUp: "Same idea vachu preorder-la irundhu BST-a O(n)-la build pannalam (upper bound recursion).",
    },
    {
      no: 12, title: "Brothers From Different Roots", source: "GFG: Brothers From Different Roots", difficulty: "Medium", pattern: "two iterators on two BSTs", scenario: "Rendu BST-la irundhu pairs with given sum",
      companies: "Amazon, Microsoft",
      question: "<p>Rendu BSTs (distinct values) and <code>x</code>. Oru value first BST-la irundhu, oru value second BST-la irundhu eduthu sum == x aagura pairs ethana nu count pannanum.</p>",
      example: "Input: BST1 [5,3,7,2,4,6,8], BST2 [10,6,15,3,8,11,18], x = 16\nOutput: 3\nWhy: (5,11), (6,10), (8,8)",
      approach: "<ol><li>Brute: BST1 ovvoru node-kum BST2-la <code>x - val</code> search, O(n1 · h2).</li><li>Optimal: BST1-ku forward inorder iterator (chinnadhu first), BST2-ku reverse inorder iterator (periyadhu first). Sorted array two-pointer maadhiri.</li><li>sum == x: count++, rendaiyum advance. sum &lt; x: forward advance. sum &gt; x: reverse advance.</li></ol>",
      code: `int countPairs(TreeNode root1, TreeNode root2, int x) {
    Deque<TreeNode> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>();
    pushLeft(s1, root1); pushRight(s2, root2);
    int count = 0;
    while (!s1.isEmpty() && !s2.isEmpty()) {
        TreeNode a = s1.peek(), b = s2.peek();
        int sum = a.val + b.val;
        if (sum == x) count++;
        if (sum <= x) { s1.pop(); pushLeft(s1, a.right); }   // chinna side-a munneru
        if (sum >= x) { s2.pop(); pushRight(s2, b.left); }   // periya side-a keezha iraku
    }
    return count;
}
void pushLeft(Deque<TreeNode> st, TreeNode node) { while (node != null) { st.push(node); node = node.left; } }
void pushRight(Deque<TreeNode> st, TreeNode node) { while (node != null) { st.push(node); node = node.right; } }`,
      time: "O(n1 + n2)", space: "O(h1 + h2)",
    },
    {
      no: 13, title: "Median of BST", source: "GFG: Median of BST", difficulty: "Medium", pattern: "count + inorder walk", scenario: "Sorted order-la middle value, extra list illama",
      question: "<p>BST kudukuraanga. Node values-oda median return pannanum. n odd na middle value; even na rendu middle values-oda average.</p>",
      example: "Input: BST [6,3,8,1,4,7,9]\nOutput: 6\nInput: BST [6,3,8,1,4,7]\nOutput: 5.0 ((4 + 6) / 2)",
      approach: "<ol><li>Brute: inorder list, middle edu, O(n) space.</li><li>Better: first pass-la n count. Second pass inorder-la position count pannittu (n+1)/2 and n/2+1 positions-la values edu.</li><li>Recursion stack mattum O(h). Morris traversal use panna O(1) space kooda.</li></ol>",
      code: `int pos, first, second;
double findMedian(TreeNode root) {
    int n = size(root);
    if (n == 0) return 0;
    pos = 0;
    int p1 = (n + 1) / 2, p2 = n / 2 + 1;     // odd na p1 == p2
    walk(root, p1, p2);
    return n % 2 == 1 ? first : (first + (double) second) / 2.0;
}
int size(TreeNode node) { return node == null ? 0 : 1 + size(node.left) + size(node.right); }
void walk(TreeNode node, int p1, int p2) {
    if (node == null || pos >= p2) return;
    walk(node.left, p1, p2);
    pos++;
    if (pos == p1) first = node.val;
    if (pos == p2) second = node.val;
    walk(node.right, p1, p2);
}`,
      time: "O(n)", space: "O(h)",
    },
    {
      no: 14, title: "Merge two BST 's", source: "GFG: Merge two BST 's", difficulty: "Medium", pattern: "two inorder stacks", scenario: "Rendu BST values-a sorted-a merge",
      companies: "Amazon, Google, Microsoft",
      mustDo: true,
      question: "<p>Rendu BSTs kudukuraanga. Rendu tree-layum irukura ellaa values-um sorted order-la oru list-a return pannanum.</p>",
      example: "Input: BST1 [5,3,6,2,4], BST2 [2,1,3,null,null,null,7,6]\nOutput: [1,2,2,3,3,4,5,6,6,7]",
      approach: "<ol><li>Brute: rendaiyum inorder list aakki merge, O(m + n) extra space.</li><li>Optimal: rendu iterative inorder stacks. Ovvoru step-um rendu tops-la chinnadha pop, list-la add, adhoda right child-la irundhu left path push.</li><li>Oru stack empty aana, innoru stack-la irundhu mattum edu (<code>s2.isEmpty() || s1.peek().val &lt;= s2.peek().val</code>).</li><li>Merge sort-oda merge step maadhiri, aana arrays illama.</li></ol>",
      code: `List<Integer> merge(TreeNode root1, TreeNode root2) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>();
    pushLeft(s1, root1); pushLeft(s2, root2);
    while (!s1.isEmpty() || !s2.isEmpty()) {
        Deque<TreeNode> from = (s2.isEmpty() || (!s1.isEmpty() && s1.peek().val <= s2.peek().val)) ? s1 : s2;
        TreeNode node = from.pop();          // rendu top-la chinnadhu
        res.add(node.val);
        pushLeft(from, node.right);          // adhoda next inorder nodes ready pannu
    }
    return res;
}
void pushLeft(Deque<TreeNode> st, TreeNode node) { while (node != null) { st.push(node); node = node.left; } }`,
      time: "O(m + n)", space: "O(h1 + h2)",
      followUp: "Merged result-a balanced BST-a venum na, list-la middle-a root aakki recursive-a build pannunga, O(m + n).",
    },
    {
      no: 15, title: "Largest BST", source: "GFG: Largest BST", difficulty: "Hard", pattern: "postorder info (isBST, size, min, max)", scenario: "Binary tree-kulla irukura biggest BST subtree",
      companies: "Amazon, Microsoft, Flipkart, Samsung",
      mustDo: true,
      question: "<p>Oru normal binary tree. Adhula irukura largest subtree (node + adhoda full descendants) BST-a irukkura, adhoda size return pannanum.</p>",
      example: "Input: tree [6,6,3,null,2,9,3,null,1,null,null,null,2]\nOutput: 2\nInput: tree [5,2,4,1,3]\nOutput: 3   (subtree rooted at 2: [2,1,3])",
      approach: "<ol><li>Brute: ovvoru node-la validate + size, O(n<sup>2</sup>).</li><li>Optimal postorder: ovvoru node children-kitta irundhu <code>{min, max, size, best}</code> vaangum.</li><li>Node BST aaganum na: <code>left.max &lt; node.val &lt; right.min</code> (children BST-na mattum indha info valid). Appo size = l.size + r.size + 1, min = min(l.min, node.val), max = max(r.max, node.val).</li><li>Illana: min = -∞, max = +∞ return panni parent BST aagaama block pannrom; best = max(l.best, r.best).</li><li>Null: min = +∞, max = -∞, size 0, so leaf automatic-a BST.</li></ol>",
      code: `int largestBst(TreeNode root) {
    return info(root)[3];
}
// returns {min, max, size (BST-na), best}
int[] info(TreeNode node) {
    if (node == null) return new int[]{Integer.MAX_VALUE, Integer.MIN_VALUE, 0, 0};
    int[] l = info(node.left), r = info(node.right);
    if (l[1] < node.val && node.val < r[0]) {          // idhu BST
        int size = l[2] + r[2] + 1;
        return new int[]{Math.min(l[0], node.val), Math.max(r[1], node.val), size, size};
    }
    // BST illa: parent-um BST aaga koodadhu, so impossible range return
    return new int[]{Integer.MIN_VALUE, Integer.MAX_VALUE, 0, Math.max(l[3], r[3])};
}`,
      time: "O(n)", space: "O(h)",
      followUp: "Largest BST-oda sum venum na (LeetCode 1373 Max Sum BST) size-ku badhila sum carry pannunga.",
    },
  ],
});
