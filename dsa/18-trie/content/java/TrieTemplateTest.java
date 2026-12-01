import java.util.*;

public class TrieTemplateTest {

    // ===== 1. Template: array-of-26 Trie with counts =====
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;      // inga oru word mudiyudhu
        int prefixCount;    // indha node vazhiya pora words count
        int endCount;       // inga mudiyura words count (duplicates kooda)
    }

    static class Trie {
        TrieNode root = new TrieNode();

        void insert(String word) {
            TrieNode node = root;
            for (char ch : word.toCharArray()) {
                int i = ch - 'a';
                if (node.children[i] == null) node.children[i] = new TrieNode();
                node = node.children[i];
                node.prefixCount++;
            }
            node.isEnd = true;
            node.endCount++;
        }

        TrieNode walk(String s) {
            TrieNode node = root;
            for (char ch : s.toCharArray()) {
                node = node.children[ch - 'a'];
                if (node == null) return null;
            }
            return node;
        }

        boolean search(String word) {
            TrieNode node = walk(word);
            return node != null && node.isEnd;
        }

        boolean startsWith(String prefix) {
            return walk(prefix) != null;
        }

        int countWordsEqualTo(String word) {
            TrieNode node = walk(word);
            return node == null ? 0 : node.endCount;
        }

        int countWordsStartingWith(String prefix) {
            if (prefix.isEmpty()) return totalWords();
            TrieNode node = walk(prefix);
            return node == null ? 0 : node.prefixCount;
        }

        int totalWords() {
            int total = 0;
            for (TrieNode c : root.children) if (c != null) total += c.prefixCount;
            return total;
        }

        // delete: word irundha mattum counts-a kurai, count 0 aana branch-a cut pannu
        boolean delete(String word) {
            if (countWordsEqualTo(word) == 0) return false;
            TrieNode node = root;
            for (char ch : word.toCharArray()) {
                int i = ch - 'a';
                TrieNode next = node.children[i];
                next.prefixCount--;
                if (next.prefixCount == 0) { node.children[i] = null; return true; }
                node = next;
            }
            node.endCount--;
            if (node.endCount == 0) node.isEnd = false;
            return true;
        }
    }

    // ===== 2. HashMap children variant =====
    static class MapNode {
        Map<Character, MapNode> children = new HashMap<>();
        boolean isEnd;
    }

    static void mapInsert(MapNode root, String word) {
        MapNode node = root;
        for (char ch : word.toCharArray()) {
            node = node.children.computeIfAbsent(ch, k -> new MapNode());
        }
        node.isEnd = true;
    }

    static boolean mapSearch(MapNode root, String word) {
        MapNode node = root;
        for (char ch : word.toCharArray()) {
            node = node.children.get(ch);
            if (node == null) return false;
        }
        return node.isEnd;
    }

    // ===== 3. Wildcard search with DFS ('.' = any char) =====
    static boolean searchWild(TrieNode node, String word, int idx) {
        if (node == null) return false;
        if (idx == word.length()) return node.isEnd;
        char ch = word.charAt(idx);
        if (ch == '.') {
            for (TrieNode child : node.children) {
                if (searchWild(child, word, idx + 1)) return true;
            }
            return false;
        }
        return searchWild(node.children[ch - 'a'], word, idx + 1);
    }

    // ===== 4. Replace Words (shortest root) =====
    static String replaceWords(List<String> dictionary, String sentence) {
        Trie trie = new Trie();
        for (String root : dictionary) trie.insert(root);
        StringBuilder sb = new StringBuilder();
        for (String w : sentence.split(" ")) {
            if (sb.length() > 0) sb.append(' ');
            TrieNode node = trie.root;
            int cut = -1;
            for (int i = 0; i < w.length(); i++) {
                node = node.children[w.charAt(i) - 'a'];
                if (node == null) break;
                if (node.isEnd) { cut = i + 1; break; } // first (shortest) root
            }
            sb.append(cut == -1 ? w : w.substring(0, cut));
        }
        return sb.toString();
    }

    // ===== 5. Search Suggestions System (top 3 lexicographic) =====
    static class SugNode {
        SugNode[] children = new SugNode[26];
        List<String> top = new ArrayList<>(); // max 3 words, sorted order-la
    }

    static List<List<String>> suggestedProducts(String[] products, String searchWord) {
        Arrays.sort(products);
        SugNode root = new SugNode();
        for (String p : products) {
            SugNode node = root;
            for (char ch : p.toCharArray()) {
                int i = ch - 'a';
                if (node.children[i] == null) node.children[i] = new SugNode();
                node = node.children[i];
                if (node.top.size() < 3) node.top.add(p);
            }
        }
        List<List<String>> ans = new ArrayList<>();
        SugNode node = root;
        for (char ch : searchWord.toCharArray()) {
            node = (node == null) ? null : node.children[ch - 'a'];
            ans.add(node == null ? new ArrayList<>() : node.top);
        }
        return ans;
    }

    // ===== 6. Bitwise trie: Maximum XOR of two numbers =====
    static class BitNode {
        BitNode[] child = new BitNode[2];
    }

    static int findMaximumXOR(int[] nums) {
        if (nums.length < 2) return 0;
        BitNode root = new BitNode();
        int best = 0;
        for (int num : nums) {
            // insert num
            BitNode node = root;
            for (int b = 31; b >= 0; b--) {
                int bit = (num >>> b) & 1;
                if (node.child[bit] == null) node.child[bit] = new BitNode();
                node = node.child[bit];
            }
            // query: opposite bit-a greedy-a thedu
            node = root;
            int cur = 0;
            for (int b = 31; b >= 0; b--) {
                int bit = (num >>> b) & 1;
                if (node.child[1 - bit] != null) { cur |= (1 << b); node = node.child[1 - bit]; }
                else node = node.child[bit];
            }
            best = Math.max(best, cur);
        }
        return best;
    }

    // ===== 7. Word Search II (trie + grid DFS) =====
    static class WNode {
        WNode[] children = new WNode[26];
        String word; // end-la full word store pannrom
    }

    static List<String> findWords(char[][] board, String[] words) {
        WNode root = new WNode();
        for (String w : words) {
            WNode node = root;
            for (char ch : w.toCharArray()) {
                int i = ch - 'a';
                if (node.children[i] == null) node.children[i] = new WNode();
                node = node.children[i];
            }
            node.word = w;
        }
        List<String> res = new ArrayList<>();
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++)
                dfs(board, r, c, root, res);
        return res;
    }

    static void dfs(char[][] board, int r, int c, WNode parent, List<String> res) {
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return;
        char ch = board[r][c];
        if (ch == '#') return;
        WNode node = parent.children[ch - 'a'];
        if (node == null) return;               // prefix illa, prune
        if (node.word != null) { res.add(node.word); node.word = null; } // duplicate avoid
        board[r][c] = '#';
        dfs(board, r + 1, c, node, res);
        dfs(board, r - 1, c, node, res);
        dfs(board, r, c + 1, node, res);
        dfs(board, r, c - 1, node, res);
        board[r][c] = ch;
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // Template
        Trie t = new Trie();
        check(!t.search("a") && !t.startsWith("a"), "empty trie: search/startsWith false");
        check(t.startsWith(""), "empty prefix always true");
        t.insert("apple");
        check(t.search("apple"), "search apple -> true");
        check(!t.search("app"), "search app before insert -> false (isEnd flag)");
        check(t.startsWith("app"), "startsWith app -> true");
        t.insert("app");
        check(t.search("app"), "search app after insert -> true");
        t.insert("apple");
        t.insert("bat");
        check(t.countWordsEqualTo("apple") == 2, "duplicate apple count 2");
        check(t.countWordsStartingWith("app") == 3, "prefix app count 3");
        check(t.countWordsStartingWith("b") == 1, "prefix b count 1");
        check(t.countWordsStartingWith("z") == 0, "prefix z count 0");
        check(t.countWordsStartingWith("") == 4, "empty prefix = total words 4");
        Trie single = new Trie();
        single.insert("a");
        check(single.search("a") && !single.search("aa"), "single char word");

        // Delete
        check(t.delete("apple"), "delete one apple");
        check(t.search("apple") && t.countWordsEqualTo("apple") == 1, "one apple still there");
        check(t.delete("apple"), "delete second apple");
        check(!t.search("apple") && t.search("app"), "apple gone, app stays");
        check(!t.startsWith("appl"), "appl branch pruned");
        check(!t.delete("cat"), "delete missing word -> false");
        check(t.delete("bat") && !t.startsWith("b"), "delete bat prunes b");
        check(t.countWordsStartingWith("") == 1, "only app left");

        // HashMap variant
        MapNode mroot = new MapNode();
        mapInsert(mroot, "Hello");
        mapInsert(mroot, "He");
        check(mapSearch(mroot, "Hello") && mapSearch(mroot, "He"), "map trie: Hello, He found");
        check(!mapSearch(mroot, "Hel") && !mapSearch(mroot, "hello"), "map trie: Hel/hello missing");

        // Wildcard
        Trie w = new Trie();
        w.insert("bad"); w.insert("dad"); w.insert("mad");
        check(!searchWild(w.root, "pad", 0), "wild pad -> false");
        check(searchWild(w.root, "bad", 0), "wild bad -> true");
        check(searchWild(w.root, ".ad", 0), "wild .ad -> true");
        check(searchWild(w.root, "b..", 0), "wild b.. -> true");
        check(searchWild(w.root, "...", 0), "wild ... -> true");
        check(!searchWild(w.root, "..", 0), "wild .. -> false (length mismatch)");
        check(!searchWild(new Trie().root, ".", 0), "wild on empty trie -> false");

        // Replace words
        check(replaceWords(List.of("cat", "bat", "rat"), "the cattle was rattled by the battery")
                .equals("the cat was rat by the bat"), "replace words normal");
        check(replaceWords(List.of("a", "aa", "aaa"), "aadsfasf absbs bbab cadsfafs")
                .equals("a a bbab cadsfafs"), "replace words shortest root");
        check(replaceWords(List.of("xyz"), "abc").equals("abc"), "replace words no match");

        // Suggestions
        List<List<String>> s = suggestedProducts(
                new String[]{"mobile", "mouse", "moneypot", "monitor", "mousepad"}, "mouse");
        check(s.get(0).equals(List.of("mobile", "moneypot", "monitor")), "sugg m");
        check(s.get(2).equals(List.of("mouse", "mousepad")), "sugg mou");
        check(s.get(4).equals(List.of("mouse", "mousepad")), "sugg mouse");
        List<List<String>> s2 = suggestedProducts(new String[]{"havana"}, "tatiana");
        check(s2.size() == 7 && s2.get(0).isEmpty() && s2.get(6).isEmpty(), "sugg no match -> empty lists");

        // Max XOR
        check(findMaximumXOR(new int[]{3, 10, 5, 25, 2, 8}) == 28, "max xor 5^25 = 28");
        check(findMaximumXOR(new int[]{7}) == 0, "max xor single -> 0");
        check(findMaximumXOR(new int[]{4, 4}) == 0, "max xor duplicates -> 0");
        check(findMaximumXOR(new int[]{14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70}) == 127, "max xor -> 127");
        check(findMaximumXOR(new int[]{0, Integer.MAX_VALUE}) == Integer.MAX_VALUE, "max xor big value");

        // Word Search II
        char[][] board = {
            {'o', 'a', 'a', 'n'},
            {'e', 't', 'a', 'e'},
            {'i', 'h', 'k', 'r'},
            {'i', 'f', 'l', 'v'}
        };
        List<String> found = findWords(board, new String[]{"oath", "pea", "eat", "rain"});
        Collections.sort(found);
        check(found.equals(List.of("eat", "oath")), "word search II -> [eat, oath]");
        check(findWords(new char[][]{{'a', 'b'}, {'c', 'd'}}, new String[]{"abcb"}).isEmpty(), "cell reuse not allowed");
        check(findWords(new char[][]{{'a'}}, new String[]{"a", "a"}).equals(List.of("a")), "duplicate word listed once");
    }
}
