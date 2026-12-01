import java.util.*;

public class StackQueueVisualTest {
    static int[] nextGreater(int[] arr) {
        int n = arr.length;
        int[] res = new int[n];
        Arrays.fill(res, -1);               // default: greater illa
        Deque<Integer> stack = new ArrayDeque<>(); // indices store pannrom
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && arr[stack.peek()] < arr[i]) {
                int idx = stack.pop();      // arr[i] dhaan idx-oda answer
                res[idx] = arr[i];
            }
            stack.push(i);                  // i innum answer-ku wait pannum
        }
        return res;                         // stack-la meedhi irukkuravanga -1
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(Arrays.equals(nextGreater(new int[]{4, 5, 2, 10, 8}), new int[]{5, 10, 10, -1, -1}), "scenario 1: mixed -> [5,10,10,-1,-1]");
        check(Arrays.equals(nextGreater(new int[]{1, 3, 5, 7, 9}), new int[]{3, 5, 7, 9, -1}), "scenario 2: increasing -> [3,5,7,9,-1]");
        check(Arrays.equals(nextGreater(new int[]{9, 7, 5, 3, 1}), new int[]{-1, -1, -1, -1, -1}), "scenario 3: decreasing -> all -1");
        check(nextGreater(new int[]{}).length == 0, "empty array -> []");
        check(Arrays.equals(nextGreater(new int[]{2, 2, 3}), new int[]{3, 3, -1}), "duplicates -> [3,3,-1]");
    }
}
