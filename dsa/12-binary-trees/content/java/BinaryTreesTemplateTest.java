import java.util.*;

public class BinaryTreesTemplateTest {
    // LeetCode-style TreeNode (nested to avoid clashing with other files in this folder)
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode() {}
        TreeNode(int v) { val = v; }
        TreeNode(int v, TreeNode l, TreeNode r) { val = v; left = l; right = r; }
    }

    // level-order array (null = missing) la irundhu tree build pannu
    static TreeNode build(Integer... a) {
        if (a.length == 0 || a[0] == null) return null;
        TreeNode root = new TreeNode(a[0]);
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int i = 1;
        while (!q.isEmpty() && i < a.length) {
            TreeNode node = q.poll();
            if (i < a.length && a[i] != null) { node.left = new TreeNode(a[i]); q.offer(node.left); }
            i++;
            if (i < a.length && a[i] != null) { node.right = new TreeNode(a[i]); q.offer(node.right); }
            i++;
        }
        return root;
    }

    static TreeNode find(TreeNode root, int v) {
        if (root == null || root.val == v) return root;
        TreeNode l = find(root.left, v);
        return l != null ? l : find(root.right, v);
    }

    // ---------- Template: height + diameter ----------
    static int diameter = 0;
    static int height(TreeNode root) {
        if (root == null) return 0;
        int l = height(root.left);
        int r = height(root.right);
        diameter = Math.max(diameter, l + r);
        return 1 + Math.max(l, r);
    }
    static int diameterOfBinaryTree(TreeNode root) {
        diameter = 0;
        height(root);
        return diameter;
    }

    // ---------- 1. Traversals ----------
    static void inorderRec(TreeNode root, List<Integer> res) {
        if (root == null) return;
        inorderRec(root.left, res); res.add(root.val); inorderRec(root.right, res);
    }
    static List<Integer> inorderIterative(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode cur = root;
        while (cur != null || !stack.isEmpty()) {
            while (cur != null) { stack.push(cur); cur = cur.left; }
            cur = stack.pop();
            res.add(cur.val);
            cur = cur.right;
        }
        return res;
    }
    static List<Integer> preorderIterative(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            res.add(node.val);
            if (node.right != null) stack.push(node.right);
            if (node.left != null) stack.push(node.left);
        }
        return res;
    }
    static List<Integer> postorderIterative(TreeNode root) {
        LinkedList<Integer> res = new LinkedList<>();
        if (root == null) return res;
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            res.addFirst(node.val);
            if (node.left != null) stack.push(node.left);
            if (node.right != null) stack.push(node.right);
        }
        return res;
    }

    // ---------- 2. Morris ----------
    static List<Integer> morrisInorder(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        TreeNode cur = root;
        while (cur != null) {
            if (cur.left == null) { res.add(cur.val); cur = cur.right; continue; }
            TreeNode pre = cur.left;
            while (pre.right != null && pre.right != cur) pre = pre.right;
            if (pre.right == null) { pre.right = cur; cur = cur.left; }
            else { pre.right = null; res.add(cur.val); cur = cur.right; }
        }
        return res;
    }

    // ---------- 3. BFS ----------
    static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode node = q.poll();
                level.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            res.add(level);
        }
        return res;
    }
    static List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        for (List<Integer> level : levelOrder(root)) res.add(level.get(level.size() - 1));
        return res;
    }
    static List<Integer> leftSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        for (List<Integer> level : levelOrder(root)) res.add(level.get(0));
        return res;
    }
    static List<List<Integer>> zigzag(TreeNode root) {
        List<List<Integer>> res = levelOrder(root);
        for (int i = 1; i < res.size(); i += 2) Collections.reverse(res.get(i));
        return res;
    }
    static int minDepth(TreeNode root) {
        if (root == null) return 0;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int depth = 1;
        while (!q.isEmpty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = q.poll();
                if (node.left == null && node.right == null) return depth;
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            depth++;
        }
        return depth;
    }

    // ---------- 4. Views ----------
    static List<Integer> columnView(TreeNode root, boolean top) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        TreeMap<Integer, Integer> first = new TreeMap<>();
        Queue<TreeNode> q = new ArrayDeque<>();
        Queue<Integer> cols = new ArrayDeque<>();
        q.offer(root); cols.offer(0);
        while (!q.isEmpty()) {
            TreeNode node = q.poll(); int c = cols.poll();
            if (top) first.putIfAbsent(c, node.val); else first.put(c, node.val);
            if (node.left != null) { q.offer(node.left); cols.offer(c - 1); }
            if (node.right != null) { q.offer(node.right); cols.offer(c + 1); }
        }
        res.addAll(first.values());
        return res;
    }
    static List<Integer> topView(TreeNode root) { return columnView(root, true); }
    static List<Integer> bottomView(TreeNode root) { return columnView(root, false); }

    // ---------- 5. Post-order ----------
    static int checkHeight(TreeNode root) {
        if (root == null) return 0;
        int l = checkHeight(root.left);
        if (l == -1) return -1;
        int r = checkHeight(root.right);
        if (r == -1 || Math.abs(l - r) > 1) return -1;
        return 1 + Math.max(l, r);
    }
    static boolean isBalanced(TreeNode root) { return checkHeight(root) != -1; }

    static int maxSum;
    static int gain(TreeNode root) {
        if (root == null) return 0;
        int l = Math.max(0, gain(root.left));
        int r = Math.max(0, gain(root.right));
        maxSum = Math.max(maxSum, root.val + l + r);
        return root.val + Math.max(l, r);
    }
    static int maxPathSum(TreeNode root) { maxSum = Integer.MIN_VALUE; gain(root); return maxSum; }

    // ---------- 6. Pre-order ----------
    static boolean hasPathSum(TreeNode root, int target) {
        if (root == null) return false;
        if (root.left == null && root.right == null) return target == root.val;
        return hasPathSum(root.left, target - root.val) || hasPathSum(root.right, target - root.val);
    }
    static int goodNodes(TreeNode root, int maxSoFar) {
        if (root == null) return 0;
        int good = root.val >= maxSoFar ? 1 : 0;
        int m = Math.max(maxSoFar, root.val);
        return good + goodNodes(root.left, m) + goodNodes(root.right, m);
    }
    static void allPaths(TreeNode root, int target, List<Integer> path, List<List<Integer>> res) {
        if (root == null) return;
        path.add(root.val);
        if (root.left == null && root.right == null && target == root.val) res.add(new ArrayList<>(path));
        allPaths(root.left, target - root.val, path, res);
        allPaths(root.right, target - root.val, path, res);
        path.remove(path.size() - 1);
    }
    // Path Sum III: prefix sum + HashMap on tree
    static int pathSumIII(TreeNode root, int target) {
        Map<Long, Integer> prefix = new HashMap<>();
        prefix.put(0L, 1);
        return countPaths(root, 0L, target, prefix);
    }
    static int countPaths(TreeNode node, long cur, int target, Map<Long, Integer> prefix) {
        if (node == null) return 0;
        cur += node.val;
        int count = prefix.getOrDefault(cur - target, 0);
        prefix.merge(cur, 1, Integer::sum);
        count += countPaths(node.left, cur, target, prefix) + countPaths(node.right, cur, target, prefix);
        prefix.merge(cur, -1, Integer::sum);   // backtrack
        return count;
    }

    // ---------- Same / symmetric / invert / subtree ----------
    static boolean isSame(TreeNode a, TreeNode b) {
        if (a == null || b == null) return a == b;
        return a.val == b.val && isSame(a.left, b.left) && isSame(a.right, b.right);
    }
    static boolean isMirror(TreeNode a, TreeNode b) {
        if (a == null || b == null) return a == b;
        return a.val == b.val && isMirror(a.left, b.right) && isMirror(a.right, b.left);
    }
    static boolean isSymmetric(TreeNode root) { return root == null || isMirror(root.left, root.right); }
    static TreeNode invert(TreeNode root) {
        if (root == null) return null;
        TreeNode t = root.left; root.left = invert(root.right); root.right = invert(t);
        return root;
    }
    static boolean isSubtree(TreeNode root, TreeNode sub) {
        if (root == null) return sub == null;
        return isSame(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);
    }

    // ---------- 7. LCA ----------
    static TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode l = lowestCommonAncestor(root.left, p, q);
        TreeNode r = lowestCommonAncestor(root.right, p, q);
        if (l != null && r != null) return root;
        return l != null ? l : r;
    }

    // ---------- 8. Build from preorder + inorder ----------
    static int preIdx;
    static Map<Integer, Integer> inPos;
    static TreeNode buildTree(int[] preorder, int[] inorder) {
        preIdx = 0;
        inPos = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) inPos.put(inorder[i], i);
        return buildRange(preorder, 0, inorder.length - 1);
    }
    static TreeNode buildRange(int[] preorder, int lo, int hi) {
        if (lo > hi) return null;
        TreeNode root = new TreeNode(preorder[preIdx++]);
        int mid = inPos.get(root.val);
        root.left = buildRange(preorder, lo, mid - 1);
        root.right = buildRange(preorder, mid + 1, hi);
        return root;
    }

    // ---------- 9. Serialize ----------
    static String serialize(TreeNode root) { StringBuilder sb = new StringBuilder(); ser(root, sb); return sb.toString(); }
    static void ser(TreeNode node, StringBuilder sb) {
        if (node == null) { sb.append("#,"); return; }
        sb.append(node.val).append(',');
        ser(node.left, sb); ser(node.right, sb);
    }
    static TreeNode deserialize(String data) { return des(new ArrayDeque<>(Arrays.asList(data.split(",")))); }
    static TreeNode des(Deque<String> tokens) {
        String t = tokens.poll();
        if (t.equals("#")) return null;
        TreeNode node = new TreeNode(Integer.parseInt(t));
        node.left = des(tokens); node.right = des(tokens);
        return node;
    }

    // ---------- 10. Distance K ----------
    static List<Integer> distanceK(TreeNode root, TreeNode target, int k) {
        Map<TreeNode, TreeNode> parent = new HashMap<>();
        fillParent(root, null, parent);
        Queue<TreeNode> q = new ArrayDeque<>();
        Set<TreeNode> seen = new HashSet<>();
        q.offer(target); seen.add(target);
        int dist = 0;
        while (!q.isEmpty() && dist < k) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = q.poll();
                for (TreeNode nb : new TreeNode[]{node.left, node.right, parent.get(node)})
                    if (nb != null && seen.add(nb)) q.offer(nb);
            }
            dist++;
        }
        List<Integer> res = new ArrayList<>();
        for (TreeNode node : q) res.add(node.val);
        return res;
    }
    static void fillParent(TreeNode node, TreeNode par, Map<TreeNode, TreeNode> parent) {
        if (node == null) return;
        parent.put(node, par);
        fillParent(node.left, node, parent);
        fillParent(node.right, node, parent);
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        //        1
        //      /   \
        //     2     3
        //    / \
        //   4   5
        TreeNode t = build(1, 2, 3, 4, 5);
        TreeNode empty = null;
        TreeNode single = build(7);
        TreeNode skew = build(1, 2, null, 3, null, 4);   // left skewed

        // template
        check(diameterOfBinaryTree(t) == 3, "diameter [1,2,3,4,5] -> 3 (4-2-1-3)");
        check(height(t) == 3, "height [1,2,3,4,5] -> 3 nodes");
        check(diameterOfBinaryTree(empty) == 0, "diameter empty -> 0");
        check(diameterOfBinaryTree(single) == 0, "diameter single -> 0");
        check(diameterOfBinaryTree(skew) == 3 && height(skew) == 4, "skewed: diameter 3, height 4");

        // traversals
        List<Integer> rec = new ArrayList<>(); inorderRec(t, rec);
        check(rec.equals(List.of(4, 2, 5, 1, 3)), "inorder recursive");
        check(inorderIterative(t).equals(List.of(4, 2, 5, 1, 3)), "inorder iterative");
        check(preorderIterative(t).equals(List.of(1, 2, 4, 5, 3)), "preorder iterative");
        check(postorderIterative(t).equals(List.of(4, 5, 2, 3, 1)), "postorder iterative");
        check(inorderIterative(empty).isEmpty() && preorderIterative(empty).isEmpty() && postorderIterative(empty).isEmpty(), "traversals empty");
        check(morrisInorder(t).equals(List.of(4, 2, 5, 1, 3)), "morris inorder");
        check(inorderIterative(t).equals(List.of(4, 2, 5, 1, 3)), "morris restored tree");

        // BFS
        check(levelOrder(t).equals(List.of(List.of(1), List.of(2, 3), List.of(4, 5))), "level order");
        check(levelOrder(empty).isEmpty(), "level order empty");
        check(zigzag(t).equals(List.of(List.of(1), List.of(3, 2), List.of(4, 5))), "zigzag");
        check(rightSideView(t).equals(List.of(1, 3, 5)), "right view");
        check(leftSideView(t).equals(List.of(1, 2, 4)), "left view");
        check(minDepth(t) == 2 && minDepth(empty) == 0 && minDepth(skew) == 4, "min depth");

        // views
        check(topView(t).equals(List.of(4, 2, 1, 3)), "top view");
        check(bottomView(t).equals(List.of(4, 2, 5, 3)), "bottom view (5 overwrites 1 at col 0)");
        check(topView(empty).isEmpty(), "top view empty");

        // post-order
        check(isBalanced(t) && isBalanced(empty) && !isBalanced(skew), "balanced");
        check(maxPathSum(build(-10, 9, 20, null, null, 15, 7)) == 42, "max path sum -> 42");
        check(maxPathSum(build(-3)) == -3, "max path sum single negative -> -3");
        check(maxPathSum(build(-2, -1)) == -1, "max path sum all negative -> -1");

        // pre-order
        TreeNode ps = build(5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1);
        check(hasPathSum(ps, 22) && !hasPathSum(ps, 100) && !hasPathSum(empty, 0), "path sum");
        check(!hasPathSum(build(1, 2), 1), "path sum: non-leaf root not counted");
        List<List<Integer>> paths = new ArrayList<>();
        allPaths(ps, 22, new ArrayList<>(), paths);
        check(paths.equals(List.of(List.of(5, 4, 11, 2), List.of(5, 8, 4, 5))), "path sum II");
        check(goodNodes(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE) == 4, "good nodes -> 4");
        check(goodNodes(build(2, 2, 2), Integer.MIN_VALUE) == 3, "good nodes duplicates -> 3");
        check(pathSumIII(build(10, 5, -3, 3, 2, null, 11, 3, -2, null, 1), 8) == 3, "path sum III -> 3");

        // same / symmetric / invert / subtree
        check(isSame(build(1, 2, 3), build(1, 2, 3)) && !isSame(build(1, 2), build(1, null, 2)), "same tree");
        check(isSymmetric(build(1, 2, 2, 3, 4, 4, 3)) && !isSymmetric(build(1, 2, 2, null, 3, null, 3)), "symmetric");
        check(levelOrder(invert(build(4, 2, 7, 1, 3, 6, 9))).equals(List.of(List.of(4), List.of(7, 2), List.of(9, 6, 3, 1))), "invert");
        check(isSubtree(build(3, 4, 5, 1, 2), build(4, 1, 2)) && !isSubtree(build(3, 4, 5, 1, 2, null, null, null, null, 0), build(4, 1, 2)), "subtree");

        // LCA
        TreeNode lt = build(3, 5, 1, 6, 2, 0, 8, null, null, 7, 4);
        check(lowestCommonAncestor(lt, find(lt, 5), find(lt, 1)).val == 3, "LCA(5,1) -> 3");
        check(lowestCommonAncestor(lt, find(lt, 5), find(lt, 4)).val == 5, "LCA(5,4) -> 5 (ancestor itself)");

        // build tree
        TreeNode b = buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7});
        check(isSame(b, build(3, 9, 20, null, null, 15, 7)), "build from preorder + inorder");
        check(buildTree(new int[]{}, new int[]{}) == null, "build empty");

        // serialize
        check(serialize(t).equals("1,2,4,#,#,5,#,#,3,#,#,"), "serialize");
        check(isSame(deserialize(serialize(ps)), ps), "serialize -> deserialize round trip");
        check(deserialize(serialize(empty)) == null, "serialize empty");

        // distance K
        List<Integer> dk = distanceK(lt, find(lt, 5), 2);
        Collections.sort(dk);
        check(dk.equals(List.of(1, 4, 7)), "distance K=2 from 5 -> [1,4,7]");
        check(distanceK(single, single, 3).isEmpty(), "distance K single -> []");
    }
}
