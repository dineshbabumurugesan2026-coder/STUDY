import java.util.*;

public class RecursionBacktrackingVisualTest {
    static List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);  // duplicates pakkathula varanum
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), res);
        return res;
    }

    static void backtrack(int[] nums, int start, List<Integer> path,
                          List<List<Integer>> res) {
        res.add(new ArrayList<>(path));  // copy podu, reference illa
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;  // same level duplicate skip
            path.add(nums[i]);                  // choose
            backtrack(nums, i + 1, path, res);  // explore
            path.remove(path.size() - 1);       // un-choose (backtrack)
        }
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(subsetsWithDup(new int[]{1, 2, 3}).toString()
                .equals("[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]"), "scenario 1: [1,2,3] -> 8 subsets");
        check(subsetsWithDup(new int[]{2, 1, 2}).toString()
                .equals("[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]"), "scenario 2: [2,1,2] -> 6 unique subsets");
        check(subsetsWithDup(new int[]{4, 4, 4}).toString()
                .equals("[[], [4], [4, 4], [4, 4, 4]]"), "scenario 3: [4,4,4] -> 4 subsets");
        check(subsetsWithDup(new int[]{}).toString().equals("[[]]"), "empty -> [[]]");
        check(subsetsWithDup(new int[]{5}).toString().equals("[[], [5]]"), "single -> [[], [5]]");
    }
}
