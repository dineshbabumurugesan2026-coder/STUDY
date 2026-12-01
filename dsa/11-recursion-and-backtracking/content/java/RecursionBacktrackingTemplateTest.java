import java.util.*;

public class RecursionBacktrackingTemplateTest {

    // ---- Basics: base case + recursive case ----
    static int factorial(int n) {
        if (n <= 1) return 1;            // base case
        return n * factorial(n - 1);     // recursive case
    }

    // head recursion: call first, work after (return path-la print)
    static void printHead(int n, List<Integer> out) {
        if (n == 0) return;
        printHead(n - 1, out);
        out.add(n);
    }

    // tail recursion: work first, call last
    static void printTail(int n, List<Integer> out) {
        if (n == 0) return;
        out.add(n);
        printTail(n - 1, out);
    }

    static int sumTail(int n, int acc) {
        if (n == 0) return acc;
        return sumTail(n - 1, acc + n);
    }

    // ---- Template: choose -> explore -> un-choose (Permutations) ----
    static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    static void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {           // solution ready
            res.add(new ArrayList<>(path));          // copy podu, reference illa
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;                   // valid illa na skip
            used[i] = true; path.add(nums[i]);       // choose
            backtrack(nums, used, path, res);        // explore
            path.remove(path.size() - 1); used[i] = false; // un-choose
        }
    }

    // ---- Pattern 1: pick / not-pick (Subsets) ----
    static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        pick(nums, 0, new ArrayList<>(), res);
        return res;
    }

    static void pick(int[] nums, int i, List<Integer> path, List<List<Integer>> res) {
        if (i == nums.length) { res.add(new ArrayList<>(path)); return; }
        path.add(nums[i]);                  // pick
        pick(nums, i + 1, path, res);
        path.remove(path.size() - 1);       // undo
        pick(nums, i + 1, path, res);       // not pick
    }

    // ---- Pattern 2: duplicates (Subsets II) ----
    static List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        dup(nums, 0, new ArrayList<>(), res);
        return res;
    }

    static void dup(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue; // same level-la same value skip
            path.add(nums[i]);
            dup(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    // ---- Pattern 2b: Permutations II ----
    static List<List<Integer>> permuteUnique(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        permDup(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    static void permDup(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) { res.add(new ArrayList<>(path)); return; }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true; path.add(nums[i]);
            permDup(nums, used, path, res);
            path.remove(path.size() - 1); used[i] = false;
        }
    }

    // ---- Pattern 3: pruning (Combination Sum) ----
    static List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> res = new ArrayList<>();
        comb(candidates, 0, target, new ArrayList<>(), res);
        return res;
    }

    static void comb(int[] c, int start, int remain, List<Integer> path, List<List<Integer>> res) {
        if (remain == 0) { res.add(new ArrayList<>(path)); return; }
        for (int i = start; i < c.length; i++) {
            if (c[i] > remain) break;            // prune: sorted, adhanala innum periya values-um waste
            path.add(c[i]);
            comb(c, i, remain - c[i], path, res); // same element reuse ok, adhanala i
            path.remove(path.size() - 1);
        }
    }

    // ---- Pattern 4: Combinations (n choose k) ----
    static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> res = new ArrayList<>();
        choose(n, k, 1, new ArrayList<>(), res);
        return res;
    }

    static void choose(int n, int k, int start, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == k) { res.add(new ArrayList<>(path)); return; }
        for (int i = start; i <= n - (k - path.size()) + 1; i++) { // prune: podhumaana numbers illana stop
            path.add(i);
            choose(n, k, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    // ---- Pattern 5: constraint-based build (Generate Parentheses) ----
    static List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>();
        gen(n, 0, 0, new StringBuilder(), res);
        return res;
    }

    static void gen(int n, int open, int close, StringBuilder sb, List<String> res) {
        if (sb.length() == 2 * n) { res.add(sb.toString()); return; }
        if (open < n) { sb.append('('); gen(n, open + 1, close, sb, res); sb.deleteCharAt(sb.length() - 1); }
        if (close < open) { sb.append(')'); gen(n, open, close + 1, sb, res); sb.deleteCharAt(sb.length() - 1); }
    }

    // ---- Pattern 6: board / grid (N-Queens count) ----
    static int totalNQueens(int n) {
        return place(0, n, new boolean[n], new boolean[2 * n], new boolean[2 * n]);
    }

    static int place(int row, int n, boolean[] cols, boolean[] d1, boolean[] d2) {
        if (row == n) return 1;
        int count = 0;
        for (int c = 0; c < n; c++) {
            if (cols[c] || d1[row + c] || d2[row - c + n]) continue; // attack aagum, skip
            cols[c] = d1[row + c] = d2[row - c + n] = true;
            count += place(row + 1, n, cols, d1, d2);
            cols[c] = d1[row + c] = d2[row - c + n] = false;
        }
        return count;
    }

    // ---- Pattern 7: grid DFS backtracking (Word Search) ----
    static boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++)
                if (dfs(board, word, 0, r, c)) return true;
        return false;
    }

    static boolean dfs(char[][] b, String w, int i, int r, int c) {
        if (i == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;
        char tmp = b[r][c];
        b[r][c] = '#';                                   // visited mark (choose)
        boolean found = dfs(b, w, i + 1, r + 1, c) || dfs(b, w, i + 1, r - 1, c)
                     || dfs(b, w, i + 1, r, c + 1) || dfs(b, w, i + 1, r, c - 1);
        b[r][c] = tmp;                                   // restore (un-choose)
        return found;
    }

    // ---- Pattern 8: Palindrome Partitioning ----
    static List<List<String>> partition(String s) {
        List<List<String>> res = new ArrayList<>();
        part(s, 0, new ArrayList<>(), res);
        return res;
    }

    static void part(String s, int start, List<String> path, List<List<String>> res) {
        if (start == s.length()) { res.add(new ArrayList<>(path)); return; }
        for (int end = start; end < s.length(); end++) {
            if (!isPal(s, start, end)) continue;        // prune
            path.add(s.substring(start, end + 1));
            part(s, end + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    static boolean isPal(String s, int l, int r) {
        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
        return true;
    }

    // ---- bug demo: copy podaama reference add panna ----
    static List<List<Integer>> subsetsBuggy(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        buggy(nums, 0, new ArrayList<>(), res);
        return res;
    }

    static void buggy(int[] nums, int i, List<Integer> path, List<List<Integer>> res) {
        if (i == nums.length) { res.add(path); return; }   // BUG: reference
        path.add(nums[i]);
        buggy(nums, i + 1, path, res);
        path.remove(path.size() - 1);
        buggy(nums, i + 1, path, res);
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    static Set<List<Integer>> asSet(List<List<Integer>> l) { return new HashSet<>(l); }

    public static void main(String[] args) {
        // basics
        check(factorial(5) == 120, "factorial(5) = 120");
        check(factorial(0) == 1, "factorial(0) = 1 (base case)");
        List<Integer> h = new ArrayList<>(), t = new ArrayList<>();
        printHead(3, h); printTail(3, t);
        check(h.equals(List.of(1, 2, 3)), "head recursion prints 1 2 3");
        check(t.equals(List.of(3, 2, 1)), "tail recursion prints 3 2 1");
        check(sumTail(100, 0) == 5050, "tail sum 1..100 = 5050");

        // template: permutations
        List<List<Integer>> p = permute(new int[]{1, 2, 3});
        check(p.size() == 6 && asSet(p).size() == 6, "permute [1,2,3] -> 6 distinct");
        check(p.get(0).equals(List.of(1, 2, 3)) && p.get(5).equals(List.of(3, 2, 1)), "permute order first/last");
        check(permute(new int[]{7}).equals(List.of(List.of(7))), "permute single -> [[7]]");
        check(permute(new int[]{}).equals(List.of(List.of())), "permute empty -> [[]]");

        // subsets
        List<List<Integer>> s = subsets(new int[]{1, 2, 3});
        check(s.size() == 8 && asSet(s).size() == 8, "subsets [1,2,3] -> 8");
        check(s.get(0).equals(List.of(1, 2, 3)) && s.get(7).equals(List.of()), "subsets pick-first order");
        check(subsets(new int[]{}).equals(List.of(List.of())), "subsets empty -> [[]]");

        // duplicates
        List<List<Integer>> sd = subsetsWithDup(new int[]{2, 1, 2});
        check(sd.size() == 6 && asSet(sd).size() == 6, "subsetsWithDup [1,2,2] -> 6 unique");
        check(subsetsWithDup(new int[]{5, 5, 5}).size() == 4, "subsetsWithDup all same -> 4");
        List<List<Integer>> pu = permuteUnique(new int[]{1, 1, 2});
        check(pu.size() == 3 && asSet(pu).size() == 3, "permuteUnique [1,1,2] -> 3");

        // pruning
        List<List<Integer>> cs = combinationSum(new int[]{2, 3, 6, 7}, 7);
        check(cs.equals(List.of(List.of(2, 2, 3), List.of(7))), "combinationSum target 7 -> [[2,2,3],[7]]");
        check(combinationSum(new int[]{5}, 3).isEmpty(), "combinationSum impossible -> []");
        check(combine(4, 2).size() == 6, "combine(4,2) -> 6");
        check(combine(1, 1).equals(List.of(List.of(1))), "combine(1,1) -> [[1]]");

        // parentheses
        check(generateParenthesis(3).equals(List.of("((()))", "(()())", "(())()", "()(())", "()()()")), "parentheses n=3 -> 5");
        check(generateParenthesis(1).equals(List.of("()")), "parentheses n=1");

        // N-Queens
        check(totalNQueens(4) == 2, "4-Queens -> 2");
        check(totalNQueens(1) == 1, "1-Queen -> 1");
        check(totalNQueens(3) == 0, "3-Queens -> 0");
        check(totalNQueens(8) == 92, "8-Queens -> 92");

        // word search
        char[][] board = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};
        check(exist(board, "ABCCED"), "word search ABCCED -> true");
        check(!exist(board, "ABCB"), "word search ABCB (cell reuse) -> false");
        check(board[0][0] == 'A' && board[1][2] == 'C', "board restored after search");

        // palindrome partitioning
        check(partition("aab").equals(List.of(List.of("a", "a", "b"), List.of("aa", "b"))), "partition aab");

        // bug demo
        List<List<Integer>> bug = subsetsBuggy(new int[]{1, 2});
        check(bug.size() == 4 && bug.get(0).isEmpty(), "reference bug: every entry ends up empty");
    }
}
