import java.util.*;

public class HashingTemplateTest {
    // Template: complement lookup (Two Sum)
    static int[] twoSum(int[] arr, int target) {
        Map<Integer, Integer> seen = new HashMap<>();   // value -> index
        for (int i = 0; i < arr.length; i++) {
            int need = target - arr[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};  // first lookup
            seen.put(arr[i], i);                                              // apram insert
        }
        return new int[]{-1, -1};
    }

    // 1. Frequency map
    static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
        for (char c : t.toCharArray()) {
            int left = freq.getOrDefault(c, 0) - 1;
            if (left < 0) return false;
            freq.put(c, left);
        }
        return true;
    }

    static int[] topKFrequent(int[] arr, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : arr) freq.merge(x, 1, Integer::sum);
        List<List<Integer>> bucket = new ArrayList<>();
        for (int i = 0; i <= arr.length; i++) bucket.add(new ArrayList<>());
        for (var e : freq.entrySet()) bucket.get(e.getValue()).add(e.getKey());
        int[] ans = new int[k];
        int idx = 0;
        for (int f = arr.length; f >= 1 && idx < k; f--)
            for (int x : bucket.get(f)) if (idx < k) ans[idx++] = x;
        return ans;
    }

    // 2. Canonical key
    static List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String s : strs) {
            char[] ch = s.toCharArray();
            Arrays.sort(ch);
            String key = new String(ch);
            groups.computeIfAbsent(key, x -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(groups.values());
    }

    // 3. Prefix sum + map
    static int subarraySum(int[] arr, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        count.put(0, 1);
        int prefix = 0, ans = 0;
        for (int x : arr) {
            prefix += x;
            ans += count.getOrDefault(prefix - k, 0);
            count.merge(prefix, 1, Integer::sum);
        }
        return ans;
    }

    static int findMaxLength(int[] arr) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int prefix = 0, best = 0;
        for (int i = 0; i < arr.length; i++) {
            prefix += arr[i] == 1 ? 1 : -1;
            if (first.containsKey(prefix)) best = Math.max(best, i - first.get(prefix));
            else first.put(prefix, i);
        }
        return best;
    }

    // 4. Set for O(1) existence
    static int longestConsecutive(int[] arr) {
        Set<Integer> set = new HashSet<>();
        for (int x : arr) set.add(x);
        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue;
            int len = 1;
            while (set.contains(x + len)) len++;
            best = Math.max(best, len);
        }
        return best;
    }

    static boolean isHappy(int n) {
        Set<Integer> seen = new HashSet<>();
        while (n != 1 && seen.add(n)) {
            int next = 0;
            while (n > 0) { int d = n % 10; next += d * d; n /= 10; }
            n = next;
        }
        return n == 1;
    }

    // 5. TreeMap floor
    static int floorOf(int[] arr, int x) {
        TreeMap<Integer, Integer> tm = new TreeMap<>();
        for (int v : arr) tm.merge(v, 1, Integer::sum);
        Integer f = tm.floorKey(x);
        return f == null ? -1 : f;
    }

    // 6. Hashing internals: chaining + rehash
    @SuppressWarnings("unchecked")
    static class MyHashMap {
        private LinkedList<int[]>[] buckets = new LinkedList[16];
        private int size = 0;
        private int idx(int key, int cap) { return Math.floorMod(Integer.hashCode(key), cap); }

        void put(int key, int val) {
            int b = idx(key, buckets.length);
            if (buckets[b] == null) buckets[b] = new LinkedList<>();
            for (int[] e : buckets[b]) if (e[0] == key) { e[1] = val; return; }
            buckets[b].add(new int[]{key, val});
            if (++size > buckets.length * 3 / 4) rehash();
        }
        int get(int key) {
            LinkedList<int[]> list = buckets[idx(key, buckets.length)];
            if (list != null) for (int[] e : list) if (e[0] == key) return e[1];
            return -1;
        }
        int capacity() { return buckets.length; }
        private void rehash() {
            LinkedList<int[]>[] old = buckets;
            buckets = new LinkedList[old.length * 2];
            for (LinkedList<int[]> list : old) if (list != null)
                for (int[] e : list) {
                    int b = idx(e[0], buckets.length);
                    if (buckets[b] == null) buckets[b] = new LinkedList<>();
                    buckets[b].add(e);
                }
        }
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template
        check(Arrays.equals(twoSum(new int[]{2, 7, 11, 15}, 9), new int[]{0, 1}), "twoSum normal -> [0,1]");
        check(Arrays.equals(twoSum(new int[]{3, 2, 4}, 6), new int[]{1, 2}), "twoSum no self-reuse -> [1,2]");
        check(Arrays.equals(twoSum(new int[]{3, 3}, 6), new int[]{0, 1}), "twoSum duplicates -> [0,1]");
        check(Arrays.equals(twoSum(new int[]{}, 5), new int[]{-1, -1}), "twoSum empty -> [-1,-1]");
        check(Arrays.equals(twoSum(new int[]{5}, 10), new int[]{-1, -1}), "twoSum single -> [-1,-1]");
        check(Arrays.equals(twoSum(new int[]{-3, 4, 3, 90}, 0), new int[]{0, 2}), "twoSum negatives -> [0,2]");
        // frequency
        check(isAnagram("anagram", "nagaram"), "anagram true");
        check(!isAnagram("rat", "car"), "anagram false");
        check(isAnagram("", ""), "anagram empty");
        int[] top = topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2);
        Arrays.sort(top);
        check(Arrays.equals(top, new int[]{1, 2}), "topK -> {1,2}");
        check(Arrays.equals(topKFrequent(new int[]{7}, 1), new int[]{7}), "topK single -> {7}");
        // canonical key
        List<List<String>> g = groupAnagrams(new String[]{"eat", "tea", "tan", "ate", "nat", "bat"});
        Set<Set<String>> gs = new HashSet<>();
        for (List<String> l : g) gs.add(new HashSet<>(l));
        check(gs.equals(Set.of(Set.of("eat", "tea", "ate"), Set.of("tan", "nat"), Set.of("bat"))), "groupAnagrams 3 groups");
        check(groupAnagrams(new String[]{""}).size() == 1, "groupAnagrams empty string -> 1 group");
        // prefix sum + map
        check(subarraySum(new int[]{1, 1, 1}, 2) == 2, "subarraySum [1,1,1],2 -> 2");
        check(subarraySum(new int[]{1, 2, 3}, 3) == 2, "subarraySum [1,2,3],3 -> 2");
        check(subarraySum(new int[]{1, -1, 0}, 0) == 3, "subarraySum negatives/zero -> 3");
        check(subarraySum(new int[]{}, 0) == 0, "subarraySum empty -> 0");
        check(findMaxLength(new int[]{0, 1, 0}) == 2, "contiguous array -> 2");
        check(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}) == 6, "contiguous array longer -> 6");
        check(findMaxLength(new int[]{1}) == 0, "contiguous array single -> 0");
        // set
        check(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}) == 4, "longestConsecutive -> 4");
        check(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}) == 9, "longestConsecutive dupes -> 9");
        check(longestConsecutive(new int[]{}) == 0, "longestConsecutive empty -> 0");
        check(isHappy(19), "happy 19 -> true");
        check(!isHappy(2), "happy 2 -> false (cycle)");
        check(isHappy(1), "happy 1 -> true");
        // treemap
        check(floorOf(new int[]{1, 5, 9}, 7) == 5, "floor 7 -> 5");
        check(floorOf(new int[]{1, 5, 9}, 0) == -1, "floor 0 -> -1");
        check(floorOf(new int[]{1, 5, 9}, 9) == 9, "floor exact -> 9");
        // internals
        MyHashMap m = new MyHashMap();
        for (int i = 0; i < 20; i++) m.put(i * 16, i);   // ellaam bucket 0-la collide aagum (cap 16)
        m.put(32, 99);                                    // update
        check(m.get(32) == 99, "MyHashMap update after collisions");
        check(m.get(16 * 19) == 19, "MyHashMap get after rehash");
        check(m.get(7) == -1, "MyHashMap missing -> -1");
        check(m.capacity() == 32, "MyHashMap rehash 16 -> 32");
        m.put(-5, 3);
        check(m.get(-5) == 3, "MyHashMap negative key");
    }
}
