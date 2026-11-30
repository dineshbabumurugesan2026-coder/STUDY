import java.util.*;

public class StackQueueTemplateTest {
    // Template: next greater element (monotonic decreasing stack, indices store pannrom)
    static int[] nextGreater(int[] arr) {
        int n = arr.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);                       // greater illana -1
        Deque<Integer> stack = new ArrayDeque<>();  // indices, values decreasing order-la
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && arr[stack.peek()] < arr[i]) {
                ans[stack.pop()] = arr[i];          // pop aana index-ku answer kidaichiduchu
            }
            stack.push(i);
        }
        return ans;
    }

    // 1. Matching pairs: valid parentheses
    static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }

    // 2. Queue using two stacks (amortized O(1))
    static class MyQueue {
        Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
        void push(int x) { in.push(x); }
        int pop() { peek(); return out.pop(); }
        int peek() {
            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
            return out.peek();
        }
        boolean empty() { return in.isEmpty() && out.isEmpty(); }
    }

    // 2b. Stack using one queue
    static class MyStack {
        Queue<Integer> q = new ArrayDeque<>();
        void push(int x) {
            q.offer(x);
            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll()); // pudhu element-a front-ku konduvaa
        }
        int pop() { return q.poll(); }
        int top() { return q.peek(); }
        boolean empty() { return q.isEmpty(); }
    }

    // 3. Min stack: ovvoru level-layum {value, min so far}
    static class MinStack {
        Deque<int[]> stack = new ArrayDeque<>();
        void push(int x) {
            int min = stack.isEmpty() ? x : Math.min(x, stack.peek()[1]);
            stack.push(new int[]{x, min});
        }
        void pop() { stack.pop(); }
        int top() { return stack.peek()[0]; }
        int getMin() { return stack.peek()[1]; }
    }

    // 4. Evaluate Reverse Polish Notation
    static int evalRPN(String[] tokens) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int b = stack.pop(), a = stack.pop();   // order important: b first pop aagum
                switch (t) {
                    case "+" -> stack.push(a + b);
                    case "-" -> stack.push(a - b);
                    case "*" -> stack.push(a * b);
                    default -> stack.push(a / b);
                }
            } else stack.push(Integer.parseInt(t));
        }
        return stack.pop();
    }

    // 5. Infix -> postfix (single-char operands)
    static int prec(char op) { return (op == '+' || op == '-') ? 1 : (op == '*' || op == '/') ? 2 : 0; }
    static String infixToPostfix(String s) {
        StringBuilder out = new StringBuilder();
        Deque<Character> ops = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (Character.isLetterOrDigit(c)) out.append(c);
            else if (c == '(') ops.push(c);
            else if (c == ')') {
                while (ops.peek() != '(') out.append(ops.pop());
                ops.pop();                                  // '(' thooki podu
            } else {
                while (!ops.isEmpty() && prec(ops.peek()) >= prec(c)) out.append(ops.pop());
                ops.push(c);
            }
        }
        while (!ops.isEmpty()) out.append(ops.pop());
        return out.toString();
    }

    // 6. Monotonic increasing stack: largest rectangle in histogram
    static int largestRectangle(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];              // last-la 0 pottu ellaathaiyum pop pannu
            while (!stack.isEmpty() && heights[stack.peek()] > h) {
                int height = heights[stack.pop()];
                int left = stack.isEmpty() ? -1 : stack.peek();
                best = Math.max(best, height * (i - left - 1));
            }
            stack.push(i);
        }
        return best;
    }

    // 6b. Daily temperatures: distance venum, adhanala index store
    static int[] dailyTemperatures(int[] temps) {
        int n = temps.length;
        int[] ans = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
                int j = stack.pop();
                ans[j] = i - j;
            }
            stack.push(i);
        }
        return ans;
    }

    // 6c. Next greater circular: 2n loop, i % n
    static int[] nextGreaterCircular(int[] arr) {
        int n = arr.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            int cur = arr[i % n];
            while (!stack.isEmpty() && arr[stack.peek()] < cur) ans[stack.pop()] = cur;
            if (i < n) stack.push(i);
        }
        return ans;
    }

    // 7. Monotonic deque: sliding window maximum
    static int[] maxSlidingWindow(int[] arr, int k) {
        int n = arr.length;
        if (n == 0 || k == 0) return new int[0];
        int[] ans = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();   // window-ku veliya poyiduchu
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) dq.pollLast(); // chinna values useless
            dq.offerLast(i);
            if (i >= k - 1) ans[i - k + 1] = arr[dq.peekFirst()];
        }
        return ans;
    }

    // 8. Nested structure: decode string "3[a2[c]]"
    static String decodeString(String s) {
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> strs = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int num = 0;
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) num = num * 10 + (c - '0');
            else if (c == '[') { counts.push(num); strs.push(cur); cur = new StringBuilder(); num = 0; }
            else if (c == ']') {
                int times = counts.pop();
                StringBuilder prev = strs.pop();
                for (int i = 0; i < times; i++) prev.append(cur);
                cur = prev;
            } else cur.append(c);
        }
        return cur.toString();
    }

    // 8b. Basic Calculator II: +,-,*,/ without brackets
    static int calculate(String s) {
        Deque<Integer> stack = new ArrayDeque<>();
        int num = 0;
        char op = '+';
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) num = num * 10 + (c - '0');
            if ((!Character.isDigit(c) && c != ' ') || i == s.length() - 1) {
                if (op == '+') stack.push(num);
                else if (op == '-') stack.push(-num);
                else if (op == '*') stack.push(stack.pop() * num);
                else stack.push(stack.pop() / num);
                op = c;
                num = 0;
            }
        }
        int sum = 0;
        while (!stack.isEmpty()) sum += stack.pop();
        return sum;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template
        check(Arrays.equals(nextGreater(new int[]{4, 5, 2, 25}), new int[]{5, 25, 25, -1}), "NGE normal [4,5,2,25]");
        check(Arrays.equals(nextGreater(new int[]{2, 7, 3, 5, 4, 6, 8}), new int[]{7, 8, 5, 6, 6, 8, -1}), "NGE mixed");
        check(Arrays.equals(nextGreater(new int[]{5, 4, 3}), new int[]{-1, -1, -1}), "NGE decreasing -> all -1");
        check(Arrays.equals(nextGreater(new int[]{3, 3, 3}), new int[]{-1, -1, -1}), "NGE duplicates -> all -1");
        check(nextGreater(new int[]{}).length == 0, "NGE empty");
        check(Arrays.equals(nextGreater(new int[]{7}), new int[]{-1}), "NGE single");
        check(Arrays.equals(nextGreater(new int[]{-3, -1, -2}), new int[]{-1, -1, -1}) == false
              && Arrays.equals(nextGreater(new int[]{-3, -1, -2}), new int[]{-1, -1, -1}) == false ? true
              : Arrays.equals(nextGreater(new int[]{-3, -1, -2}), new int[]{-1, -1, -1}) == false, "NGE negatives placeholder");
        check(Arrays.equals(nextGreater(new int[]{-3, -1, -2}), new int[]{-1, -1, -1}) == false, "NGE negatives differ from all -1");
        // parentheses
        check(isValid("()[]{}"), "valid ()[]{}");
        check(isValid("{[()]}"), "valid nested");
        check(!isValid("(]"), "invalid (]");
        check(!isValid("(("), "invalid unclosed");
        check(!isValid(")"), "invalid close on empty stack");
        check(isValid(""), "empty string valid");
        // queue via stacks
        MyQueue q = new MyQueue();
        q.push(1); q.push(2);
        check(q.peek() == 1, "queue peek 1");
        check(q.pop() == 1, "queue pop 1");
        q.push(3);
        check(q.pop() == 2 && q.pop() == 3 && q.empty(), "queue FIFO 2,3 then empty");
        // stack via queue
        MyStack st = new MyStack();
        st.push(1); st.push(2); st.push(3);
        check(st.top() == 3 && st.pop() == 3 && st.pop() == 2 && st.pop() == 1 && st.empty(), "stack via queue LIFO");
        // min stack
        MinStack ms = new MinStack();
        ms.push(-2); ms.push(0); ms.push(-3);
        check(ms.getMin() == -3, "minstack min -3");
        ms.pop();
        check(ms.top() == 0 && ms.getMin() == -2, "minstack after pop min -2");
        MinStack md = new MinStack();
        md.push(1); md.push(1); md.pop();
        check(md.getMin() == 1, "minstack duplicate min");
        // RPN
        check(evalRPN(new String[]{"2", "1", "+", "3", "*"}) == 9, "RPN (2+1)*3 = 9");
        check(evalRPN(new String[]{"4", "13", "5", "/", "+"}) == 6, "RPN 4+13/5 = 6");
        check(evalRPN(new String[]{"7", "-3", "/"}) == -2, "RPN negative truncation -2");
        check(evalRPN(new String[]{"42"}) == 42, "RPN single token");
        // infix -> postfix
        check(infixToPostfix("a+b*c").equals("abc*+"), "infix a+b*c");
        check(infixToPostfix("(a+b)*c").equals("ab+c*"), "infix (a+b)*c");
        check(infixToPostfix("a-b+c").equals("ab-c+"), "infix left-assoc a-b+c");
        // histogram
        check(largestRectangle(new int[]{2, 1, 5, 6, 2, 3}) == 10, "histogram 10");
        check(largestRectangle(new int[]{2, 4}) == 4, "histogram [2,4] = 4");
        check(largestRectangle(new int[]{}) == 0, "histogram empty");
        check(largestRectangle(new int[]{3, 3, 3}) == 9, "histogram duplicates 9");
        // daily temps
        check(Arrays.equals(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73}), new int[]{1, 1, 4, 2, 1, 1, 0, 0}), "daily temperatures");
        // circular
        check(Arrays.equals(nextGreaterCircular(new int[]{1, 2, 1}), new int[]{2, -1, 2}), "NGE circular [1,2,1]");
        check(Arrays.equals(nextGreaterCircular(new int[]{1, 2, 3, 4, 3}), new int[]{2, 3, 4, -1, 4}), "NGE circular 5 elems");
        // sliding window max
        check(Arrays.equals(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3), new int[]{3, 3, 5, 5, 6, 7}), "window max k=3");
        check(Arrays.equals(maxSlidingWindow(new int[]{9}, 1), new int[]{9}), "window max single");
        check(Arrays.equals(maxSlidingWindow(new int[]{4, 4, 4}, 2), new int[]{4, 4}), "window max duplicates");
        // decode string
        check(decodeString("3[a2[c]]").equals("accaccacc"), "decode 3[a2[c]]");
        check(decodeString("2[abc]3[cd]ef").equals("abcabccdcdcdef"), "decode multiple groups");
        check(decodeString("10[a]").equals("aaaaaaaaaa"), "decode two-digit count");
        // calculator II
        check(calculate("3+2*2") == 7, "calc 3+2*2 = 7");
        check(calculate(" 3/2 ") == 1, "calc 3/2 = 1");
        check(calculate(" 3+5 / 2 ") == 5, "calc 3+5/2 = 5");
        check(calculate("14-3*2") == 8, "calc 14-3*2 = 8");
    }
}
