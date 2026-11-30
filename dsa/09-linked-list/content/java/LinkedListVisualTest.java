public class LinkedListVisualTest {
    static class ListNode {
        int val; ListNode next;
        ListNode(int v) { val = v; }
    }

    static ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode next = curr.next; // next-a save pannu
            curr.next = prev;          // arrow-a pinnadi thiruppu
            prev = curr;               // prev oru step munnadi
            curr = next;               // curr oru step munnadi
        }
        return prev;                   // prev dhaan pudhu head
    }

    static ListNode build(int[] arr) {
        ListNode dummy = new ListNode(0), t = dummy;
        for (int x : arr) { t.next = new ListNode(x); t = t.next; }
        return dummy.next;
    }

    static String str(ListNode h) {
        StringBuilder sb = new StringBuilder();
        int guard = 0;
        for (; h != null && guard < 1000; h = h.next, guard++) sb.append(h.val).append(" -> ");
        return sb.append("null").toString();
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(str(reverseList(build(new int[]{1, 2, 3, 4, 5}))).equals("5 -> 4 -> 3 -> 2 -> 1 -> null"), "scenario 1: 5 nodes -> 5 4 3 2 1");
        check(str(reverseList(build(new int[]{7}))).equals("7 -> null"), "scenario 2: single node -> 7");
        check(str(reverseList(build(new int[]{10, 20}))).equals("20 -> 10 -> null"), "scenario 3: two nodes -> 20 10 (no cycle)");
        check(reverseList(null) == null, "extra: empty list -> null");
    }
}
