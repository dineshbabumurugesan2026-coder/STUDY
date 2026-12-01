import java.util.*;

public class BinaryTreesVisualTest {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // heap-style array (i -> 2i+1, 2i+2) la irundhu tree build pannu
    static TreeNode build(Integer[] a, int i) {
        if (i >= a.length || a[i] == null) return null;
        TreeNode node = new TreeNode(a[i]);
        node.left = build(a, 2 * i + 1);
        node.right = build(a, 2 * i + 2);
        return node;
    }

    static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size(); // indha level-la evlo node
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

    static String fmt(List<List<Integer>> res) {
        StringBuilder sb = new StringBuilder("[");
        for (int k = 0; k < res.size(); k++) {
            if (k > 0) sb.append(",");
            sb.append("[");
            List<Integer> l = res.get(k);
            for (int j = 0; j < l.size(); j++) { if (j > 0) sb.append(","); sb.append(l.get(j)); }
            sb.append("]");
        }
        return sb.append("]").toString();
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        String s1 = fmt(levelOrder(build(new Integer[]{1, 2, 3, 4, 5, 6, 7}, 0)));
        check(s1.equals("[[1],[2,3],[4,5,6,7]]"), "scenario 1: balanced -> " + s1);
        String s2 = fmt(levelOrder(build(new Integer[]{10, null, 20, null, null, null, 30, null, null, null, null, null, null, null, 40}, 0)));
        check(s2.equals("[[10],[20],[30],[40]]"), "scenario 2: right skewed -> " + s2);
        String s3 = fmt(levelOrder(build(new Integer[]{1, 2, 3, null, 4, null, 5, null, null, 6}, 0)));
        check(s3.equals("[[1],[2,3],[4,5],[6]]"), "scenario 3: null gaps -> " + s3);
        check(fmt(levelOrder(null)).equals("[]"), "empty tree -> []");
        check(fmt(levelOrder(new TreeNode(42))).equals("[[42]]"), "single node -> [[42]]");
    }
}
