import java.util.*;

public class BinarySearchTreeTemplateTest {
    // own nested TreeNode so other java files in this folder don't clash
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // ---- template: search / insert / delete ----
    static TreeNode search(TreeNode root, int target) {
        TreeNode cur = root;
        while (cur != null && cur.val != target) cur = target < cur.val ? cur.left : cur.right;
        return cur;
    }

    static TreeNode insert(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    static TreeNode delete(TreeNode root, int key) {
        if (root == null) return null;
        if (key < root.val) root.left = delete(root.left, key);
        else if (key > root.val) root.right = delete(root.right, key);
        else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            TreeNode succ = root.right;
            while (succ.left != null) succ = succ.left;
            root.val = succ.val;
            root.right = delete(root.right, succ.val);
        }
        return root;
    }

    // ---- validate ----
    static boolean isValidBST(TreeNode root) { return valid(root, Long.MIN_VALUE, Long.MAX_VALUE); }
    static boolean valid(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return valid(node.left, min, node.val) && valid(node.right, node.val, max);
    }

    // ---- kth smallest ----
    static int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode cur = root;
        while (cur != null || !stack.isEmpty()) {
            while (cur != null) { stack.push(cur); cur = cur.left; }
            cur = stack.pop();
            if (--k == 0) return cur.val;
            cur = cur.right;
        }
        return -1;
    }

    // ---- floor / ceil ----
    static int floor(TreeNode root, int key) {
        int ans = -1;
        while (root != null) {
            if (root.val == key) return key;
            if (root.val < key) { ans = root.val; root = root.right; }
            else root = root.left;
        }
        return ans;
    }
    static int ceil(TreeNode root, int key) {
        int ans = -1;
        while (root != null) {
            if (root.val == key) return key;
            if (root.val > key) { ans = root.val; root = root.left; }
            else root = root.right;
        }
        return ans;
    }

    // ---- successor / predecessor ----
    static TreeNode successor(TreeNode root, TreeNode p) {
        TreeNode ans = null;
        while (root != null) {
            if (root.val > p.val) { ans = root; root = root.left; }
            else root = root.right;
        }
        return ans;
    }
    static TreeNode predecessor(TreeNode root, TreeNode p) {
        TreeNode ans = null;
        while (root != null) {
            if (root.val < p.val) { ans = root; root = root.right; }
            else root = root.left;
        }
        return ans;
    }

    // ---- LCA ----
    static TreeNode lca(TreeNode root, TreeNode p, TreeNode q) {
        while (root != null) {
            if (p.val < root.val && q.val < root.val) root = root.left;
            else if (p.val > root.val && q.val > root.val) root = root.right;
            else return root;
        }
        return null;
    }

    // ---- iterator ----
    static class BSTIterator {
        private final Deque<TreeNode> stack = new ArrayDeque<>();
        BSTIterator(TreeNode root) { pushLeft(root); }
        private void pushLeft(TreeNode node) { while (node != null) { stack.push(node); node = node.left; } }
        boolean hasNext() { return !stack.isEmpty(); }
        int next() { TreeNode node = stack.pop(); pushLeft(node.right); return node.val; }
    }

    // ---- sorted array to BST ----
    static TreeNode sortedArrayToBST(int[] arr, int lo, int hi) {
        if (lo > hi) return null;
        int mid = lo + (hi - lo) / 2;
        TreeNode node = new TreeNode(arr[mid]);
        node.left = sortedArrayToBST(arr, lo, mid - 1);
        node.right = sortedArrayToBST(arr, mid + 1, hi);
        return node;
    }

    // ---- recover ----
    static TreeNode first, second, prev;
    static void recoverTree(TreeNode root) {
        first = second = prev = null;
        inorderRecover(root);
        int t = first.val; first.val = second.val; second.val = t;
    }
    static void inorderRecover(TreeNode node) {
        if (node == null) return;
        inorderRecover(node.left);
        if (prev != null && prev.val > node.val) {
            if (first == null) first = prev;
            second = node;
        }
        prev = node;
        inorderRecover(node.right);
    }

    // ---- helpers ----
    static TreeNode build(int... vals) {
        TreeNode root = null;
        for (int v : vals) root = insert(root, v);
        return root;
    }
    static List<Integer> inorder(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode cur = root;
        while (cur != null || !st.isEmpty()) {
            while (cur != null) { st.push(cur); cur = cur.left; }
            cur = st.pop(); out.add(cur.val); cur = cur.right;
        }
        return out;
    }
    static int height(TreeNode n) { return n == null ? 0 : 1 + Math.max(height(n.left), height(n.right)); }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // tree: 20 / 8, 22 / 4, 12 / 10, 14
        TreeNode t = build(20, 8, 22, 4, 12, 10, 14);
        check(inorder(t).equals(List.of(4, 8, 10, 12, 14, 20, 22)), "inorder of BST is sorted");
        check(search(t, 12) != null && search(t, 12).val == 12, "search found 12");
        check(search(t, 15) == null, "search missing 15 -> null");
        check(search(null, 1) == null, "search empty tree -> null");
        check(inorder(insert(null, 5)).equals(List.of(5)), "insert into empty tree");

        // delete 3 cases
        TreeNode d = build(20, 8, 22, 4, 12, 10, 14);
        d = delete(d, 4);
        check(inorder(d).equals(List.of(8, 10, 12, 14, 20, 22)) && isValidBST(d), "delete leaf 4");
        d = delete(d, 8);
        check(inorder(d).equals(List.of(10, 12, 14, 20, 22)) && isValidBST(d), "delete one-child node 8");
        d = delete(d, 20);
        check(inorder(d).equals(List.of(10, 12, 14, 22)) && d.val == 22 && isValidBST(d), "delete root with two children 20 -> successor 22");
        check(inorder(delete(d, 99)).equals(List.of(10, 12, 14, 22)), "delete missing key -> unchanged");
        check(delete(build(7), 7) == null, "delete only node -> empty");

        // validate
        check(isValidBST(t), "valid BST");
        check(isValidBST(null), "empty tree is valid");
        TreeNode bad = new TreeNode(5); bad.left = new TreeNode(4); bad.left.right = new TreeNode(6);
        check(!isValidBST(bad), "deep violation 5 / 4 \\ 6 -> invalid");
        TreeNode dup = new TreeNode(2); dup.left = new TreeNode(2);
        check(!isValidBST(dup), "duplicate value -> invalid (strict)");
        TreeNode edge = new TreeNode(Integer.MAX_VALUE); edge.left = new TreeNode(Integer.MIN_VALUE);
        check(isValidBST(edge), "Integer.MIN/MAX values handled with long bounds");

        // kth smallest
        check(kthSmallest(t, 1) == 4, "kth smallest k=1 -> 4");
        check(kthSmallest(t, 3) == 10, "kth smallest k=3 -> 10");
        check(kthSmallest(t, 7) == 22, "kth smallest k=n -> 22");
        check(kthSmallest(t, 8) == -1, "k > n -> -1");

        // floor / ceil
        check(floor(t, 13) == 12 && ceil(t, 13) == 14, "floor/ceil of 13 -> 12/14");
        check(floor(t, 12) == 12 && ceil(t, 12) == 12, "floor/ceil exact 12");
        check(floor(t, 2) == -1 && ceil(t, 30) == -1, "floor/ceil out of range -> -1");

        // successor / predecessor
        check(successor(t, search(t, 14)).val == 20, "successor of 14 -> 20");
        check(successor(t, search(t, 22)) == null, "successor of max -> null");
        check(predecessor(t, search(t, 10)).val == 8, "predecessor of 10 -> 8");
        check(predecessor(t, search(t, 4)) == null, "predecessor of min -> null");

        // LCA
        check(lca(t, search(t, 10), search(t, 14)).val == 12, "LCA(10,14) -> 12");
        check(lca(t, search(t, 4), search(t, 14)).val == 8, "LCA(4,14) -> 8");
        check(lca(t, search(t, 8), search(t, 10)).val == 8, "LCA where one is ancestor -> 8");
        check(lca(t, search(t, 4), search(t, 22)).val == 20, "LCA across root -> 20");

        // iterator
        BSTIterator it = new BSTIterator(t);
        List<Integer> seen = new ArrayList<>();
        while (it.hasNext()) seen.add(it.next());
        check(seen.equals(List.of(4, 8, 10, 12, 14, 20, 22)), "iterator returns sorted order");
        check(!new BSTIterator(null).hasNext(), "iterator on empty tree");

        // sorted array to BST
        int[] arr = {-10, -3, 0, 5, 9, 11, 15};
        TreeNode bal = sortedArrayToBST(arr, 0, arr.length - 1);
        check(isValidBST(bal) && height(bal) == 3 && inorder(bal).equals(List.of(-10, -3, 0, 5, 9, 11, 15)), "sorted array -> balanced BST height 3");
        check(sortedArrayToBST(new int[]{}, 0, -1) == null, "empty array -> null");

        // skewed vs balanced height
        check(height(build(1, 2, 3, 4, 5)) == 5, "sorted inserts make skewed BST (height n)");

        // TreeSet (Red-Black)
        TreeSet<Integer> set = new TreeSet<>(List.of(20, 8, 22, 4, 12));
        check(set.floor(10) == 8 && set.ceiling(10) == 12 && set.higher(12) == 20 && set.floor(1) == null, "TreeSet floor/ceiling/higher");

        // recover
        TreeNode r = build(20, 8, 22, 4, 12, 10, 14);
        TreeNode a8 = search(r, 8), a14 = search(r, 14);
        a8.val = 14; a14.val = 8; // swap 8 and 14
        check(!isValidBST(r), "swapped tree is invalid");
        recoverTree(r);
        check(isValidBST(r) && inorder(r).equals(List.of(4, 8, 10, 12, 14, 20, 22)), "recover non-adjacent swap");
        TreeNode r2 = new TreeNode(2); r2.left = new TreeNode(3); r2.right = new TreeNode(1);
        recoverTree(r2);
        check(isValidBST(r2), "recover root/leaf swap");
        TreeNode r3 = new TreeNode(1); r3.right = new TreeNode(2); r3.val = 2; r3.right.val = 1;
        recoverTree(r3);
        check(r3.val == 1 && r3.right.val == 2, "recover adjacent swap");
    }
}
