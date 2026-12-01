import java.util.*;

public class LinkedListTemplateTest {
    // nested classes: vera Java file-la ListNode irundhaalum clash aagadhu
    static class ListNode {
        int val; ListNode next;
        ListNode(int v) { val = v; }
        ListNode(int v, ListNode n) { val = v; next = n; }
    }

    static class DNode {
        int val; DNode prev, next;
        DNode(int v) { val = v; }
    }

    static class Node {
        int val; Node next, random;
        Node(int v) { val = v; }
    }

    // ---------- basic operations: insert / delete / search ----------
    static ListNode insertAtHead(ListNode head, int val) {
        ListNode node = new ListNode(val);
        node.next = head;            // pudhu node old head-a point pannum
        return node;                 // pudhu node dhaan ippo head
    }

    static ListNode insertAtTail(ListNode head, int val) {
        ListNode dummy = new ListNode(0, head);
        ListNode cur = dummy;
        while (cur.next != null) cur = cur.next;   // last node varaikkum po
        cur.next = new ListNode(val);
        return dummy.next;
    }

    static ListNode deleteValue(ListNode head, int val) {
        ListNode dummy = new ListNode(0, head);    // head-ae delete aanaalum safe
        ListNode prev = dummy;
        while (prev.next != null) {
            if (prev.next.val == val) { prev.next = prev.next.next; break; }
            prev = prev.next;
        }
        return dummy.next;
    }

    static boolean search(ListNode head, int target) {
        for (ListNode cur = head; cur != null; cur = cur.next)
            if (cur.val == target) return true;
        return false;
    }

    // ---------- doubly linked list ----------
    static DNode dllInsertAfter(DNode node, int val) {
        DNode x = new DNode(val);
        x.prev = node;
        x.next = node.next;
        if (node.next != null) node.next.prev = x;
        node.next = x;
        return x;
    }

    static void dllRemove(DNode node) {
        if (node.prev != null) node.prev.next = node.next;
        if (node.next != null) node.next.prev = node.prev;
        node.prev = node.next = null;
    }

    // ---------- template: iterative reverse ----------
    static ListNode reverse(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode next = cur.next;   // 1. next-a save pannu
            cur.next = prev;            // 2. link-a thiruppu
            prev = cur;                 // 3. prev munnadi po
            cur = next;                 // 4. cur munnadi po
        }
        return prev;
    }

    static ListNode reverseRecursive(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode newHead = reverseRecursive(head.next);
        head.next.next = head;   // next node ennai point pannattum
        head.next = null;        // pazhaya link-a cut pannu
        return newHead;
    }

    // ---------- fast & slow ----------
    static ListNode middle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;   // even length-na second middle
    }

    static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    static ListNode cycleStart(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                ListNode p = head;
                while (p != slow) { p = p.next; slow = slow.next; }
                return p;
            }
        }
        return null;
    }

    static ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i <= n; i++) fast = fast.next;   // n+1 step gap
        while (fast != null) { fast = fast.next; slow = slow.next; }
        slow.next = slow.next.next;
        return dummy.next;
    }

    static boolean isPalindrome(ListNode head) {
        ListNode mid = middle(head);
        ListNode second = reverse(mid);
        ListNode p = head, q = second;
        boolean ok = true;
        while (q != null) {
            if (p.val != q.val) { ok = false; break; }
            p = p.next; q = q.next;
        }
        reverse(second);   // list-a pazhaya maadhiri restore pannu
        return ok;
    }

    // ---------- merge two sorted ----------
    static ListNode mergeTwo(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }

    static ListNode mergeK(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((x, y) -> Integer.compare(x.val, y.val));
        for (ListNode l : lists) if (l != null) pq.offer(l);
        ListNode dummy = new ListNode(0), tail = dummy;
        while (!pq.isEmpty()) {
            ListNode node = pq.poll();
            tail.next = node; tail = node;
            if (node.next != null) pq.offer(node.next);
        }
        return dummy.next;
    }

    static ListNode sortList(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head, fast = head.next;   // first middle edukka fast = head.next
        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
        ListNode right = slow.next;
        slow.next = null;
        return mergeTwo(sortList(head), sortList(right));
    }

    // ---------- reverse in k groups ----------
    static ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0, head);
        ListNode groupPrev = dummy;
        while (true) {
            ListNode kth = groupPrev;
            for (int i = 0; i < k && kth != null; i++) kth = kth.next;
            if (kth == null) break;                // k node illa, apdiye vidu
            ListNode groupNext = kth.next;
            ListNode prev = groupNext, cur = groupPrev.next;
            while (cur != groupNext) {
                ListNode next = cur.next;
                cur.next = prev;
                prev = cur;
                cur = next;
            }
            ListNode oldFirst = groupPrev.next;    // idhu ippo group-oda last
            groupPrev.next = kth;
            groupPrev = oldFirst;
        }
        return dummy.next;
    }

    // ---------- deep copy with random ----------
    static Node copyRandomList(Node head) {
        if (head == null) return null;
        for (Node cur = head; cur != null; cur = cur.next.next) {   // 1. interleave
            Node copy = new Node(cur.val);
            copy.next = cur.next;
            cur.next = copy;
        }
        for (Node cur = head; cur != null; cur = cur.next.next)     // 2. random set
            cur.next.random = (cur.random == null) ? null : cur.random.next;
        Node dummy = new Node(0), tail = dummy;
        for (Node cur = head; cur != null; cur = cur.next) {        // 3. pirichu edu
            Node copy = cur.next;
            cur.next = copy.next;
            tail.next = copy; tail = copy;
        }
        return dummy.next;
    }

    static Node copyRandomListMap(Node head) {
        Map<Node, Node> map = new HashMap<>();
        for (Node cur = head; cur != null; cur = cur.next) map.put(cur, new Node(cur.val));
        for (Node cur = head; cur != null; cur = cur.next) {
            map.get(cur).next = map.get(cur.next);
            map.get(cur).random = map.get(cur.random);
        }
        return map.get(head);
    }

    // ---------- helpers ----------
    static ListNode build(int... vals) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : vals) { tail.next = new ListNode(v); tail = tail.next; }
        return dummy.next;
    }

    static String str(ListNode head) {
        List<Integer> out = new ArrayList<>();
        for (ListNode c = head; c != null; c = c.next) out.add(c.val);
        return out.toString();
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // basic ops
        ListNode h = insertAtHead(null, 2);
        h = insertAtHead(h, 1);
        h = insertAtTail(h, 3);
        check(str(h).equals("[1, 2, 3]"), "insert head/tail -> [1, 2, 3]");
        check(search(h, 3) && !search(h, 9), "search 3 found, 9 missing");
        check(str(deleteValue(h, 1)).equals("[2, 3]"), "delete head via dummy -> [2, 3]");
        check(deleteValue(build(5), 5) == null, "delete only node -> empty");
        check(insertAtTail(null, 7).val == 7, "insert tail on empty list");

        // doubly
        DNode a = new DNode(1);
        DNode c = dllInsertAfter(a, 3);
        DNode b = dllInsertAfter(a, 2);
        check(a.next == b && b.next == c && c.prev == b && b.prev == a, "DLL insert after -> 1 <-> 2 <-> 3");
        dllRemove(b);
        check(a.next == c && c.prev == a, "DLL remove middle -> 1 <-> 3");

        // reverse
        check(str(reverse(build(1, 2, 3, 4, 5))).equals("[5, 4, 3, 2, 1]"), "reverse normal -> [5,4,3,2,1]");
        check(reverse(null) == null, "reverse empty -> null");
        check(str(reverse(build(7))).equals("[7]"), "reverse single -> [7]");
        check(str(reverseRecursive(build(1, 2, 3))).equals("[3, 2, 1]"), "reverse recursive -> [3,2,1]");
        check(str(reverse(build(2, 2, 1))).equals("[1, 2, 2]"), "reverse duplicates -> [1,2,2]");

        // fast & slow
        check(middle(build(1, 2, 3, 4, 5)).val == 3, "middle odd -> 3");
        check(middle(build(1, 2, 3, 4, 5, 6)).val == 4, "middle even -> 4 (second middle)");
        check(middle(null) == null, "middle empty -> null");
        ListNode cyc = build(3, 2, 0, -4);
        ListNode entry = cyc.next;
        cyc.next.next.next.next = entry;   // -4 -> 2
        check(hasCycle(cyc), "cycle present -> true");
        check(cycleStart(cyc) == entry, "cycle start -> node 2");
        check(!hasCycle(build(1, 2)) && cycleStart(build(1)) == null, "no cycle -> false / null");
        check(str(removeNthFromEnd(build(1, 2, 3, 4, 5), 2)).equals("[1, 2, 3, 5]"), "remove 2nd from end");
        check(removeNthFromEnd(build(1), 1) == null, "remove only node -> empty");
        check(isPalindrome(build(1, 2, 2, 1)) && isPalindrome(build(1)) && !isPalindrome(build(1, 2)), "palindrome checks");

        // merge
        check(str(mergeTwo(build(1, 2, 4), build(1, 3, 4))).equals("[1, 1, 2, 3, 4, 4]"), "merge two sorted with duplicates");
        check(mergeTwo(null, null) == null && str(mergeTwo(null, build(0))).equals("[0]"), "merge with empty lists");
        check(str(mergeK(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})).equals("[1, 1, 2, 3, 4, 4, 5, 6]"), "merge k sorted");
        check(mergeK(new ListNode[]{}) == null, "merge k empty -> null");
        check(str(sortList(build(-1, 5, 3, 4, 0))).equals("[-1, 0, 3, 4, 5]"), "sort list with negatives");

        // k group
        check(str(reverseKGroup(build(1, 2, 3, 4, 5), 2)).equals("[2, 1, 4, 3, 5]"), "reverse k=2 -> [2,1,4,3,5]");
        check(str(reverseKGroup(build(1, 2, 3, 4, 5), 3)).equals("[3, 2, 1, 4, 5]"), "reverse k=3 leftover untouched");
        check(str(reverseKGroup(build(1, 2), 1)).equals("[1, 2]"), "reverse k=1 -> same");

        // deep copy
        Node n1 = new Node(7), n2 = new Node(13), n3 = new Node(11);
        n1.next = n2; n2.next = n3;
        n2.random = n1; n3.random = n3;
        for (int t = 0; t < 2; t++) {
            Node cp = (t == 0) ? copyRandomList(n1) : copyRandomListMap(n1);
            boolean ok = cp != n1 && cp.val == 7 && cp.next.val == 13 && cp.next.random == cp
                && cp.random == null && cp.next.next.random == cp.next.next && cp.next.next != n3
                && n1.next == n2 && n2.next == n3 && n3.next == null;
            check(ok, (t == 0 ? "interleave" : "HashMap") + " deep copy, original untouched");
        }
        check(copyRandomList(null) == null, "deep copy empty -> null");
    }
}
