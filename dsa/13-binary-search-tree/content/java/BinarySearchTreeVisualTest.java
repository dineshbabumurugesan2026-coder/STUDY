public class BinarySearchTreeVisualTest {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    static TreeNode insert(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);   // empty tree-na idhu dhaan root
        TreeNode cur = root;
        while (true) {
            if (val < cur.val) {                        // chinna value: left side
                if (cur.left == null) { cur.left = new TreeNode(val); break; }
                cur = cur.left;
            } else {                                    // perusu / equal: right side
                if (cur.right == null) { cur.right = new TreeNode(val); break; }
                cur = cur.right;
            }
        }
        return root;
    }

    static TreeNode search(TreeNode root, int target) {
        TreeNode cur = root;
        while (cur != null && cur.val != target) {
            cur = target < cur.val ? cur.left : cur.right;
        }
        return cur;                                     // null-na target illa
    }

    static TreeNode build(int... values) {
        TreeNode root = null;
        for (int v : values) root = insert(root, v);
        return root;
    }

    static int height(TreeNode n) { return n == null ? 0 : 1 + Math.max(height(n.left), height(n.right)); }

    static void inorder(TreeNode n, StringBuilder sb) {
        if (n == null) return;
        inorder(n.left, sb); sb.append(n.val).append(' '); inorder(n.right, sb);
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        TreeNode t1 = build(50, 30, 70, 20, 40, 60, 80);
        TreeNode r1 = search(t1, 60);
        check(r1 != null && r1.val == 60, "scenario 1: balanced BST, search 60 -> found");
        check(height(t1) == 3, "scenario 1: balanced height 3");

        TreeNode t2 = build(40, 20, 60, 10, 30, 50, 70);
        check(search(t2, 35) == null, "scenario 2: search 35 -> null (not found)");

        TreeNode t3 = build(10, 20, 30, 40, 50);
        TreeNode r3 = search(t3, 50);
        check(r3 != null && r3.val == 50, "scenario 3: skewed BST, search 50 -> found");
        check(height(t3) == 5, "scenario 3: skewed height = n = 5");

        StringBuilder sb = new StringBuilder(); inorder(t1, sb);
        check(sb.toString().trim().equals("20 30 40 50 60 70 80"), "inorder of BST is sorted");
        check(search(null, 5) == null, "empty tree -> null");
        TreeNode dup = build(5, 5, 5);
        check(dup.right != null && dup.right.right != null, "duplicates go right");
    }
}
