import java.util.*;

public class TrieVisualTest {
    static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean isEnd; }

    static class Trie {
        TrieNode root = new TrieNode();
        void insert(String word) {
            TrieNode cur = root;
            for (char c : word.toCharArray()) {
                int i = c - 'a';
                if (cur.next[i] == null) cur.next[i] = new TrieNode(); // pudhu node
                cur = cur.next[i];
            }
            cur.isEnd = true; // word inga mudiyudhu nu mark
        }
        TrieNode walk(String s) {
            TrieNode cur = root;
            for (char c : s.toCharArray()) {
                cur = cur.next[c - 'a'];
                if (cur == null) return null; // path illa
            }
            return cur;
        }
        boolean search(String word) {
            TrieNode node = walk(word);
            return node != null && node.isEnd; // full word venum
        }
        boolean startsWith(String prefix) { return walk(prefix) != null; }
    }

    static int countNodes(TrieNode n) {
        if (n == null) return 0;
        int c = 1;
        for (TrieNode k : n.next) c += countNodes(k);
        return c;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        Trie t1 = new Trie();
        for (String w : new String[]{"cat", "car", "cart"}) t1.insert(w);
        check(t1.search("car"), "scenario 1: search(car) = true");
        check(t1.startsWith("ca"), "scenario 1: startsWith(ca) = true");
        check(countNodes(t1.root) == 6, "scenario 1: 6 nodes (shared prefix)");

        Trie t2 = new Trie();
        for (String w : new String[]{"apple", "apt"}) t2.insert(w);
        check(!t2.search("app"), "scenario 2: search(app) = false (prefix only)");
        check(!t2.search("bat"), "scenario 2: search(bat) = false (miss)");
        check(t2.startsWith("app"), "scenario 2: startsWith(app) = true");
        check(countNodes(t2.root) == 7, "scenario 2: 7 nodes");

        Trie t3 = new Trie();
        t3.insert("banana");
        check(t3.search("banana"), "scenario 3: search(banana) = true");
        check(!t3.startsWith("bank"), "scenario 3: startsWith(bank) = false");
        check(countNodes(t3.root) == 7, "scenario 3: 7 nodes (chain)");
    }
}
