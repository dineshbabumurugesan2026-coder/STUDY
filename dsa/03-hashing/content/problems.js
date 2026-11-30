/* Hashing (HashMap / HashSet) problems: Easy -> Medium -> Hard, every pattern covered. */
DSAKit.problems([
  /* ===================== EASY ===================== */
  {
    no: 1, title: "Two Sum", source: "LeetCode 1", difficulty: "Easy", pattern: "complement lookup",
    scenario: "Pair with target sum: 'enaku thevaiyaana partner munnaadiye vandhaacha?'", mustDo: true,
    companies: "Amazon, Google, Microsoft, Flipkart, Adobe",
    question: "<p>Integer array <code>nums</code> and oru <code>target</code> kudupaanga. Rendu different index <code>i</code>, <code>j</code> kandupidikkanum, <code>nums[i] + nums[j] == target</code> aaganum. Exactly oru answer dhaan irukkum nu guarantee. Same element-a rendu thadava use panna koodadhu.</p>",
    example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nWhy: nums[0] + nums[1] = 2 + 7 = 9",
    approach: "<ol><li><b>Brute force:</b> ella pair-um (i, j) check pannrom: O(n²). n = 10^4-na 10^8 operations, slow.</li><li><b>Optimal idea:</b> ovvoru <code>nums[i]</code>-kum thevaiyaana partner <code>need = target - nums[i]</code>. Adhu munnaadi paartha elements-la irukka nu O(1)-la check panna oru <code>HashMap&lt;value, index&gt;</code> vechukkalaam.</li><li>Order mukkiyam: <b>mudhalla check, apram put</b>. Appo dhaan same element-a rendu thadava use panna maattom (e.g. [3], target 6).</li><li><b>Dry run:</b> i=0, val=2, need=7, map {} la illa → map {2:0}. i=1, val=7, need=2, map-la irukku (index 0) → return [0,1].</li></ol>",
    code: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>(); // value -> index
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i}; // partner kedachaachu
        seen.put(nums[i], i); // check panna apram dhaan put
    }
    return new int[]{-1, -1};
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Array sorted-a irundha? HashMap venaam, two pointers O(1) space (LeetCode 167). Ella unique pairs-um venum na? Set-la seen pairs track pannu.",
  },
  {
    no: 2, title: "Contains Duplicate", source: "LeetCode 217", difficulty: "Easy", pattern: "set for O(1) existence",
    scenario: "Duplicate irukka nu check: 'munnaadi paartha maadhiri irukke?'", mustDo: true, companies: "Amazon, Apple, Microsoft",
    question: "<p>Integer array <code>nums</code> kudupaanga. Edhaavadhu value rendu thadava or adhukku mela vandha <code>true</code>, ella value-um distinct-na <code>false</code>.</p>",
    example: "Input: nums = [1,2,3,1]\nOutput: true\nWhy: 1 rendu thadava varudhu",
    approach: "<ol><li><b>Brute force:</b> ella pair-um compare: O(n²).</li><li><b>Sort:</b> sort panni adjacent compare: O(n log n), O(1) extra (in-place sort).</li><li><b>Optimal:</b> <code>HashSet</code>. Cinema hall entry maadhiri: ticket scan pannumbodhu already scan aana ticket-na alarm. <code>set.add(x)</code> already irundha <code>false</code> return pannum, adha vechu udane <code>true</code> return.</li><li><b>Dry run:</b> [1,2,3,1]: add 1 ✓, add 2 ✓, add 3 ✓, add 1 → false → duplicate, return true.</li></ol>",
    code: `boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return true; // add false-na already irukku
    }
    return false;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Memory romba kammi-na? Sort panni adjacent check (O(n log n), O(1)). Values 0..n-1 range-la irundha index-a marker-a use pannalaam.",
  },
  {
    no: 3, title: "Valid Anagram", source: "LeetCode 242", difficulty: "Easy", pattern: "frequency map",
    scenario: "Rendu string-la same characters same count-la irukka", mustDo: true, companies: "Amazon, Bloomberg, Microsoft",
    question: "<p>Rendu string <code>s</code>, <code>t</code> kudupaanga (lowercase letters). <code>t</code> enbadhu <code>s</code>-oda anagram-a (same letters, same count, order mattum vera) nu return pannanum.</p>",
    example: "Input: s = \"anagram\", t = \"nagaram\"\nOutput: true",
    approach: "<ol><li><b>Sort approach:</b> rendaiyum sort panni equal-a nu paaru: O(n log n).</li><li><b>Optimal:</b> 26 letters mattum dhaan, so <code>int[26]</code> frequency array (idhuvum oru hash table dhaan, key = <code>c - 'a'</code>). <code>s</code>-la ++, <code>t</code>-la --. Kadaisila ella count-um 0-na anagram.</li><li>Length vera-na udane false: idhu cheap edge case check.</li><li><b>Dry run:</b> s=\"ab\", t=\"ba\": a:+1-1=0, b:+1-1=0 → true.</li></ol>",
    code: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++; // s-la vandha +1
        count[t.charAt(i) - 'a']--; // t-la vandha -1
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
    time: "O(n)", space: "O(1) (26 size fixed)",
    followUp: "Unicode characters irundha? int[26] work aagadhu, HashMap&lt;Character, Integer&gt; use pannu.",
  },
  {
    no: 4, title: "Ransom Note", source: "LeetCode 383", difficulty: "Easy", pattern: "frequency map",
    scenario: "Oru collection-la irundhu innoru collection build panna mudiyuma", mustDo: true, companies: "Microsoft, Apple",
    question: "<p><code>ransomNote</code> and <code>magazine</code> rendu string. Magazine-la irukka letters-a vechu ransom note ezhudha mudiyuma? Ovvoru magazine letter-um oru thadava dhaan use pannalaam.</p>",
    example: "Input: ransomNote = \"aa\", magazine = \"aab\"\nOutput: true\nWhy: magazine-la 'a' rendu irukku, note-ku rendu dhaan venum",
    approach: "<ol><li>Magazine-a oru kadai stock maadhiri nenachukko: ovvoru letter-um evlo stock irukku nu <code>int[26]</code>-la count pannu.</li><li>Note-la ovvoru letter-kum stock-la irundhu onnu kazhi. Stock 0-ku keezha (negative) pona, adha vaanga mudiyaadhu → false.</li><li><b>Dry run:</b> magazine \"aab\" → a:2, b:1. Note 'a' → a:1, 'a' → a:0. Ellam ok → true.</li></ol>",
    code: `boolean canConstruct(String ransomNote, String magazine) {
    int[] stock = new int[26];
    for (char c : magazine.toCharArray()) stock[c - 'a']++;
    for (char c : ransomNote.toCharArray()) {
        if (--stock[c - 'a'] < 0) return false; // stock theernduduchu
    }
    return true;
}`,
    time: "O(m + n)", space: "O(1)",
  },
  {
    no: 5, title: "Isomorphic Strings", source: "LeetCode 205", difficulty: "Easy", pattern: "two-way mapping",
    scenario: "One-to-one mapping (bijection) check", mustDo: true, companies: "Google, LinkedIn, Amazon",
    question: "<p>Rendu string <code>s</code>, <code>t</code> (same length). <code>s</code>-la ovvoru character-ayum vera oru character-a replace panni <code>t</code> kedaikkuma? Oru char eppovum same char-ku dhaan map aaganum, rendu vera vera char same char-ku map aaga koodadhu.</p>",
    example: "Input: s = \"egg\", t = \"add\"\nOutput: true\nWhy: e→a, g→d\nInput: s = \"badc\", t = \"baba\" → false (a→a, d→a: rendu char 'a'-ku map aagudhu)",
    approach: "<ol><li>Oru map <code>s→t</code> mattum podhaadhu: \"badc\"/\"baba\"-la s→t consistent-a dhaan irukkum, aana d and a rendum 'a'-ku pogudhu. Adhanala <b>rendu map</b> venum: <code>s→t</code> and <code>t→s</code>.</li><li>Ovvoru position-la: <code>a = s[i]</code>, <code>b = t[i]</code>. <code>sToT</code>-la a irundhu adhu b illana false. <code>tToS</code>-la b irundhu adhu a illana false. Illana rendaiyum put pannu.</li><li><b>Dry run</b> \"egg\"/\"add\": e↔a put, g↔d put, g→d already, d→g already → true.</li></ol>",
    code: `boolean isIsomorphic(String s, String t) {
    Map<Character, Character> sToT = new HashMap<>(), tToS = new HashMap<>();
    for (int i = 0; i < s.length(); i++) {
        char a = s.charAt(i), b = t.charAt(i);
        if (sToT.containsKey(a) && sToT.get(a) != b) return false; // a vera char-ku map aachu
        if (tToS.containsKey(b) && tToS.get(b) != a) return false; // b-ku vera owner irukku
        sToT.put(a, b);
        tToS.put(b, a);
    }
    return true;
}`,
    time: "O(n)", space: "O(1) (alphabet size bounded)",
    followUp: "Word Pattern (LeetCode 290) same logic, characters-ku badhila words.",
  },
  {
    no: 6, title: "Word Pattern", source: "LeetCode 290", difficulty: "Easy", pattern: "two-way mapping",
    scenario: "Char ↔ word bijection", companies: "Uber, Dropbox",
    question: "<p><code>pattern</code> (letters) and <code>s</code> (space-separated words) kudupaanga. Pattern-la ovvoru letter-um oru unique word-ku exact-a map aagudha nu check pannanum.</p>",
    example: "Input: pattern = \"abba\", s = \"dog cat cat dog\"\nOutput: true",
    approach: "<ol><li>Mudhalla word count != pattern length-na udane false.</li><li>Isomorphic strings maadhiri rendu map: <code>char→word</code> and <code>word→char</code>. Ovvoru index-layum rendu direction-um consistent-a nu paaru.</li><li>String compare <code>equals</code> use pannanum, <code>==</code> illa.</li></ol>",
    code: `boolean wordPattern(String pattern, String s) {
    String[] words = s.split(" ");
    if (words.length != pattern.length()) return false;
    Map<Character, String> cw = new HashMap<>();
    Map<String, Character> wc = new HashMap<>();
    for (int i = 0; i < words.length; i++) {
        char c = pattern.charAt(i);
        String w = words[i];
        if (cw.containsKey(c) && !cw.get(c).equals(w)) return false;
        if (wc.containsKey(w) && wc.get(w) != c) return false;
        cw.put(c, w);
        wc.put(w, c);
    }
    return true;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 7, title: "Happy Number", source: "LeetCode 202", difficulty: "Easy", pattern: "set for cycle detection",
    scenario: "Process loop-la maattikittaa kandupidikka", mustDo: true, companies: "Amazon, Uber",
    question: "<p>Oru number <code>n</code>. Adhoda digits-oda squares-a koottu, adha pudhu n-a vechu repeat pannu. Kadaisila 1 vandha happy (<code>true</code>). 1 varaama oru cycle-la sutthi vandha <code>false</code>.</p>",
    example: "Input: n = 19\nOutput: true\nWhy: 1²+9²=82 → 8²+2²=68 → 6²+8²=100 → 1²+0²+0²=1",
    approach: "<ol><li>Key insight: values ellam chinna range-ku vandhudum (3-digit number-ku max 243). So rendu mudivu dhaan: 1-a reach pannum, illa cycle.</li><li><code>HashSet</code>-la paartha numbers-a store pannu. Pudhu number already set-la irundha cycle → false.</li><li><b>Dry run</b> n=2: 2→4→16→37→58→89→145→42→20→4 → 4 already paathachu → false.</li><li>O(1) space venum na Floyd slow/fast pointer (linked list cycle maadhiri).</li></ol>",
    code: `boolean isHappy(int n) {
    Set<Integer> seen = new HashSet<>();
    while (n != 1 && seen.add(n)) { // add false-na cycle
        n = digitSquareSum(n);
    }
    return n == 1;
}
int digitSquareSum(int n) {
    int sum = 0;
    while (n > 0) {
        int d = n % 10;
        sum += d * d;
        n /= 10;
    }
    return sum;
}`,
    time: "O(log n) per step, few steps", space: "O(log n) for set",
    followUp: "Set illama pannu: slow = next(n), fast = next(next(n)); meet pannina idam 1-a nu paaru (Floyd).",
  },
  {
    no: 8, title: "Intersection of Two Arrays II", source: "LeetCode 350", difficulty: "Easy", pattern: "frequency map",
    scenario: "Rendu array common elements (duplicates oda)", companies: "Facebook, Amazon",
    question: "<p>Rendu array <code>nums1</code>, <code>nums2</code>. Rendu-laiyum common-a irukka elements-a return pannu; ovvoru element-um rendu array-laiyum evlo min count irukko avlo thadava varanum.</p>",
    example: "Input: nums1 = [1,2,2,1], nums2 = [2,2]\nOutput: [2,2]",
    approach: "<ol><li>Chinna array-oda frequency map build pannu (memory kammi).</li><li>Periya array-la ovvoru x-kum map-la count &gt; 0 irundha answer-la add panni count-a 1 kuraikku.</li><li><b>Dry run:</b> freq {1:2, 2:2}. nums2: 2 → add, {2:1}; 2 → add, {2:0} → [2,2].</li></ol>",
    code: `int[] intersect(int[] nums1, int[] nums2) {
    if (nums1.length > nums2.length) return intersect(nums2, nums1); // chinnadhu map-ku
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums1) freq.merge(x, 1, Integer::sum);
    List<Integer> res = new ArrayList<>();
    for (int x : nums2) {
        int c = freq.getOrDefault(x, 0);
        if (c > 0) { res.add(x); freq.put(x, c - 1); }
    }
    int[] ans = new int[res.size()];
    for (int i = 0; i < ans.length; i++) ans[i] = res.get(i);
    return ans;
}`,
    time: "O(m + n)", space: "O(min(m, n))",
    followUp: "Rendum sorted-a irundha? Two pointers, O(1) extra. nums2 disk-la irundha (memory-ku fit aagaadhu)? nums1 map memory-la, nums2-a chunk chunk-a stream pannu.",
  },
  {
    no: 9, title: "First Unique Character in a String", source: "LeetCode 387", difficulty: "Easy", pattern: "frequency map + second pass",
    scenario: "Count first, then order-la scan", companies: "Amazon, Bloomberg, Microsoft",
    question: "<p>String <code>s</code>-la repeat aagaadha mudhal character-oda index return pannu. Illana <code>-1</code>.</p>",
    example: "Input: s = \"loveleetcode\"\nOutput: 2\nWhy: 'v' oru thadava dhaan varudhu, adhu index 2",
    approach: "<ol><li>Pass 1: ovvoru char-oda count <code>int[26]</code>-la.</li><li>Pass 2: string-a order-la scan panni count == 1 aana mudhal index-a return.</li><li>Yen rendu pass? Count theriyaama 'unique' nu solla mudiyaadhu; order theriyaama 'first' nu solla mudiyaadhu.</li></ol>",
    code: `int firstUniqChar(String s) {
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    for (int i = 0; i < s.length(); i++) {
        if (count[s.charAt(i) - 'a'] == 1) return i;
    }
    return -1;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Stream-a characters varudhu na (one pass)? LinkedHashMap / queue + count vechu first unique-a maintain pannu.",
  },
  {
    no: 10, title: "Contains Duplicate II", source: "LeetCode 219", difficulty: "Easy", pattern: "map of last index",
    scenario: "Duplicate k distance-kulla irukka", companies: "Amazon, Airbnb",
    question: "<p><code>nums</code> and <code>k</code>. <code>nums[i] == nums[j]</code> and <code>|i - j| &lt;= k</code> aana rendu distinct index irundha <code>true</code>.</p>",
    example: "Input: nums = [1,2,3,1], k = 3\nOutput: true\nWhy: index 0 and 3, distance 3 ≤ 3",
    approach: "<ol><li>Map-la ovvoru value-oda <b>last seen index</b> vechukko.</li><li>Pudhu i-la value already map-la irundhu <code>i - last &lt;= k</code>-na true. Illana last index-a i-a update pannu (latest dhaan best, adhu dhaan closest).</li><li>Alternative: size k sliding window HashSet.</li></ol>",
    code: `boolean containsNearbyDuplicate(int[] nums, int k) {
    Map<Integer, Integer> last = new HashMap<>(); // value -> last index
    for (int i = 0; i < nums.length; i++) {
        Integer j = last.get(nums[i]);
        if (j != null && i - j <= k) return true;
        last.put(nums[i], i); // latest index update
    }
    return false;
}`,
    time: "O(n)", space: "O(min(n, k))",
    followUp: "Contains Duplicate III (LeetCode 220): value difference ≤ t kooda venum → bucket hashing or TreeSet.",
  },
  {
    no: 11, title: "Longest Palindrome", source: "LeetCode 409", difficulty: "Easy", pattern: "frequency map (even/odd counts)",
    scenario: "Counts vechu arrange pannra problem", companies: "Google, Amazon",
    question: "<p>String <code>s</code> (upper + lower letters) characters-a vechu build panna mudiyara longest palindrome-oda length return pannu. Case-sensitive.</p>",
    example: "Input: s = \"abccccdd\"\nOutput: 7\nWhy: \"dccaccd\"",
    approach: "<ol><li>Palindrome-la ovvoru char-um jodi jodi-a (pair) varanum, middle-la mattum oru single allowed.</li><li>Ovvoru char count c-kum <code>c / 2 * 2</code> length add pannu. Edhaavadhu count odd-a irundha last-la +1 (middle).</li><li><b>Dry run:</b> a:1,b:1,c:4,d:2 → 0+0+4+2 = 6, odd irukku → 7.</li></ol>",
    code: `int longestPalindrome(String s) {
    int[] count = new int[128];
    for (char c : s.toCharArray()) count[c]++;
    int len = 0;
    boolean hasOdd = false;
    for (int c : count) {
        len += c / 2 * 2; // pairs mattum
        if (c % 2 == 1) hasOdd = true;
    }
    return hasOdd ? len + 1 : len;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 12, title: "Design HashMap", source: "LeetCode 706", difficulty: "Easy", pattern: "hashing internals (chaining)",
    scenario: "HashMap ulla eppadi work aagudhu: buckets + collisions", companies: "Amazon, Microsoft, Zoho",
    question: "<p>Built-in hash table library use pannaama <code>MyHashMap</code> design pannu: <code>put(key, value)</code>, <code>get(key)</code> (illana -1), <code>remove(key)</code>. Keys/values 0..10^6.</p>",
    example: "put(1,1), put(2,2), get(1) → 1, get(3) → -1, put(2,1), get(2) → 1, remove(2), get(2) → -1",
    approach: "<ol><li>Post office maadhiri: letters-a pincode (hash) vechu oru box (bucket)-la podrom. Rendu letter same box-ku vandha (collision) adhe box-la oru list-a vechukkalaam: idhu <b>separate chaining</b>.</li><li><code>hash(key) = key % SIZE</code>. SIZE oru prime (e.g. 1009) na keys nalla spread aagum.</li><li>put: bucket-la key irundha value update, illana append. get/remove: bucket list-a scan.</li><li>Average O(1 + load factor); ellam oru bucket-ku pona worst O(n). Real Java HashMap load factor 0.75 thaandina capacity double panni rehash pannum; Java 8+ la oru bucket 8 entries thaandina red-black tree aagum (worst O(log n)).</li></ol>",
    code: `static class MyHashMap {
    private static final int SIZE = 1009; // prime, nalla spread
    private final List<List<int[]>> buckets = new ArrayList<>();
    MyHashMap() {
        for (int i = 0; i < SIZE; i++) buckets.add(new LinkedList<>());
    }
    private List<int[]> bucket(int key) { return buckets.get(key % SIZE); }
    void put(int key, int value) {
        for (int[] e : bucket(key)) {
            if (e[0] == key) { e[1] = value; return; } // already irukku, update
        }
        bucket(key).add(new int[]{key, value}); // chain-la append
    }
    int get(int key) {
        for (int[] e : bucket(key)) if (e[0] == key) return e[1];
        return -1;
    }
    void remove(int key) {
        bucket(key).removeIf(e -> e[0] == key);
    }
}`,
    time: "O(1) average, O(n) worst", space: "O(n + SIZE)",
    followUp: "Open addressing (linear probing) la eppadi remove pannuva? Tombstone marker venum. Load factor eppo rehash pannanum?",
  },

  /* ===================== MEDIUM ===================== */
  {
    no: 13, title: "Group Anagrams", source: "LeetCode 49", difficulty: "Medium", pattern: "canonical key",
    scenario: "Equivalent items-a oru group-a serkka (sorted string / count key)", mustDo: true,
    companies: "Amazon, Microsoft, Google, Facebook, Uber",
    question: "<p>Strings array <code>strs</code>. Anagrams-a ellam oru group-a serthu list of groups return pannu (any order).</p>",
    example: "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"eat\",\"tea\",\"ate\"],[\"tan\",\"nat\"],[\"bat\"]]",
    approach: "<ol><li><b>Brute force:</b> ovvoru pair-um anagram-a nu check panni group pannradhu: O(n² · k).</li><li><b>Canonical key idea:</b> anagram-a irukkra ellathukum oru <i>same signature</i> irukkum. Library-la books-a subject code vechu adukkura maadhiri.</li><li>Key option 1: sorted string (\"eat\" → \"aet\"): O(k log k) per word.</li><li>Key option 2: 26 counts-a string-a (\"#1#0#0...\"): O(k) per word. Count key-ku separator mukkiyam, illana counts 1,11 and 11,1 confuse aagum.</li><li><code>Map&lt;String, List&lt;String&gt;&gt;</code>-la <code>computeIfAbsent(key, ...)</code> panni add.</li><li><b>Dry run:</b> eat→aet [eat]; tea→aet [eat,tea]; tan→ant [tan]; ate→aet [eat,tea,ate]; nat→ant; bat→abt.</li></ol>",
    code: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> groups = new HashMap<>();
    for (String s : strs) {
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        StringBuilder key = new StringBuilder();
        for (int c : count) key.append('#').append(c); // separator mukkiyam
        groups.computeIfAbsent(key.toString(), x -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(groups.values());
}`,
    time: "O(n · k) (k = max word length)", space: "O(n · k)",
    followUp: "Key-a int[] direct-a vecha enna aagum? Arrays reference equality use pannum, so String / List key-a convert pannanum (mutable array key-a podaadha).",
  },
  {
    no: 14, title: "Top K Frequent Elements", source: "LeetCode 347", difficulty: "Medium", pattern: "frequency map + bucket sort",
    scenario: "Top-k by frequency", mustDo: true, companies: "Amazon, Facebook, Google, Microsoft, Flipkart",
    question: "<p><code>nums</code> and <code>k</code>. Most frequent <code>k</code> elements return pannu (any order). Answer unique nu guarantee. O(n log n)-a vida better venum.</p>",
    example: "Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]",
    approach: "<ol><li>Step 1 eppovum: <code>HashMap</code>-la frequency count.</li><li><b>Option A:</b> entries-a frequency-la sort: O(n log n).</li><li><b>Option B:</b> size-k min-heap: O(n log k).</li><li><b>Option C (optimal):</b> bucket sort. Frequency max n dhaan. <code>bucket[f]</code> = f thadava vandha elements list. Right-la irundhu (n → 1) k elements eduthaa podhum: O(n).</li><li><b>Dry run:</b> freq {1:3, 2:2, 3:1} → bucket[3]=[1], bucket[2]=[2], bucket[1]=[3]. f=6..1 scan: 1 eduthom, 2 eduthom → k=2 done.</li></ol>",
    code: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums) freq.merge(x, 1, Integer::sum);
    List<List<Integer>> bucket = new ArrayList<>();
    for (int i = 0; i <= nums.length; i++) bucket.add(new ArrayList<>());
    for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
        bucket.get(e.getValue()).add(e.getKey()); // freq index-la podu
    }
    int[] ans = new int[k];
    int idx = 0;
    for (int f = nums.length; f >= 1 && idx < k; f--) { // high freq-la irundhu
        for (int x : bucket.get(f)) {
            if (idx == k) break;
            ans[idx++] = x;
        }
    }
    return ans;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Top K Frequent Words (LeetCode 692): tie-la lexicographic order venum → heap with custom comparator. Stream-a data varudhu na min-heap of size k.",
  },
  {
    no: 15, title: "Longest Consecutive Sequence", source: "LeetCode 128", difficulty: "Medium", pattern: "set for O(1) existence",
    scenario: "Sequence start-a mattum kandupidichu count pannradhu", mustDo: true, companies: "Google, Amazon, Microsoft, Facebook",
    question: "<p>Unsorted <code>nums</code>. Longest consecutive elements sequence-oda length (e.g. 1,2,3,4) return pannu. O(n)-la venum.</p>",
    example: "Input: nums = [100,4,200,1,3,2]\nOutput: 4\nWhy: [1,2,3,4]",
    approach: "<ol><li><b>Sort approach:</b> sort panni run count: O(n log n), aana question O(n) kekudhu.</li><li><b>Set idea:</b> ellathayum HashSet-la podu. Ovvoru x-kum <code>x - 1</code> set-la <b>illana</b> mattum adhu oru sequence-oda start. Appo x, x+1, x+2... nu count pannu.</li><li>Yen O(n)? Start illaadha numbers-la while loop odave odaadhu. So ovvoru number-um max rendu thadava touch aagum.</li><li><b>Dry run:</b> set {100,4,200,1,3,2}. 100: 99 illa → start, length 1. 4: 3 irukku → skip. 200 → 1. 1: 0 illa → 1,2,3,4 → length 4. Best = 4.</li><li>Loop-a <code>set</code> mela podu, <code>nums</code> mela illa: duplicates neraya irundha repeated work varum.</li></ol>",
    code: `int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    int best = 0;
    for (int x : set) {
        if (set.contains(x - 1)) continue; // start illa, skip
        int len = 1;
        while (set.contains(x + len)) len++; // sequence extend
        best = Math.max(best, len);
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Union-Find vechum pannalaam (x and x+1 union). Actual sequence-um venum na start and best length store pannu.",
  },
  {
    no: 16, title: "Subarray Sum Equals K", source: "LeetCode 560", difficulty: "Medium", pattern: "prefix sum + map",
    scenario: "Negatives irukkum podhu subarray count (sliding window work aagaadhu)", mustDo: true,
    companies: "Facebook, Google, Amazon, Microsoft, Flipkart",
    question: "<p><code>nums</code> (negatives kooda irukkalaam) and <code>k</code>. Sum exactly <code>k</code> aana continuous subarrays evlo irukku nu count pannu.</p>",
    example: "Input: nums = [1,2,3], k = 3\nOutput: 2\nWhy: [1,2] and [3]",
    approach: "<ol><li><b>Brute force:</b> ella (i, j) subarray sum: O(n²).</li><li>Sliding window yen work aagaadhu? Negatives irundha window expand pannaa sum kooda kuraiyalaam; monotonic illa.</li><li><b>Prefix idea:</b> <code>sum(i+1..j) = pre[j] - pre[i]</code>. Idhu k aaganum na <code>pre[i] = pre[j] - k</code>. So ippo varaikkum <code>pre[j] - k</code> evlo thadava vandhuchu nu map-la paarthaa podhum.</li><li><b>Map-la {0:1} initialise pannanum</b>: index 0-la irundhe start aagura subarray-ku (pre[j] == k) idhu dhaan count.</li><li><b>Dry run</b> [1,2,3], k=3: map {0:1}. sum=1, need -2 → 0; map {0:1,1:1}. sum=3, need 0 → +1; map +{3:1}. sum=6, need 3 → +1. Total 2.</li></ol>",
    code: `int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefCount = new HashMap<>();
    prefCount.put(0, 1); // empty prefix, idha marakkaadha
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        count += prefCount.getOrDefault(sum - k, 0); // munnaadi sum-k evlo thadava
        prefCount.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "All positive-na sliding window O(1) space. Longest subarray with sum k venum na first index store pannu (problem 20).",
  },
  {
    no: 17, title: "Contiguous Array", source: "LeetCode 525", difficulty: "Medium", pattern: "prefix sum + map (first index)",
    scenario: "0-va -1 aakki equal count = sum 0 aakkura trick", mustDo: true, companies: "Facebook, Amazon, Microsoft",
    question: "<p>Binary array <code>nums</code>. Equal number of 0 and 1 irukka longest contiguous subarray-oda length return pannu.</p>",
    example: "Input: nums = [0,1,0]\nOutput: 2\nWhy: [0,1] or [1,0]",
    approach: "<ol><li>Trick: 0-va -1-a nenachukko. Appo 'equal 0 and 1' = 'sum 0'.</li><li>Prefix sum rendu index-la same-a irundha, naduvula irukka subarray sum 0. Longest venum, so ovvoru prefix-oda <b>first index</b> mattum store pannu (update pannaadha).</li><li><code>first.put(0, -1)</code>: starting-la irundhe balanced aana subarray-ku.</li><li><b>Dry run</b> [0,1,0]: map {0:-1}. i0: sum -1, new → {-1:0}. i1: sum 0, seen at -1 → len 2. i2: sum -1, seen at 0 → len 2. Answer 2.</li></ol>",
    code: `int findMaxLength(int[] nums) {
    Map<Integer, Integer> first = new HashMap<>(); // prefix -> first index
    first.put(0, -1);
    int sum = 0, best = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i] == 0 ? -1 : 1;
        if (first.containsKey(sum)) best = Math.max(best, i - first.get(sum));
        else first.put(sum, i); // first time mattum store
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Map-ku badhila size 2n+1 int array use pannalaam (sum range -n..n), constant factor faster.",
  },
  {
    no: 18, title: "Subarray Sums Divisible by K", source: "LeetCode 974", difficulty: "Medium", pattern: "prefix sum + map (remainder key)",
    scenario: "Divisibility: same remainder prefixes", companies: "Amazon, Twilio",
    question: "<p><code>nums</code> (negatives irukkalaam) and <code>k</code>. Sum <code>k</code>-aal divide aagura non-empty subarrays count return pannu.</p>",
    example: "Input: nums = [4,5,0,-2,-3,1], k = 5\nOutput: 7",
    approach: "<ol><li>Rendu prefix-oda remainder same-a irundha, naduvula irukka subarray sum k-ku multiple.</li><li>So key = <code>prefix % k</code>, count of each remainder. <code>{0:1}</code> initialise.</li><li><b>Negative trap:</b> Java-la <code>-2 % 5 = -2</code>. Adha <code>((sum % k) + k) % k</code> panni 3-a maathanum, illana -2 and 3 vera vera key aagidum.</li></ol>",
    code: `int subarraysDivByK(int[] nums, int k) {
    int[] remCount = new int[k]; // remainder -> count (array as hash)
    remCount[0] = 1;
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        int rem = ((sum % k) + k) % k; // negative fix
        count += remCount[rem];
        remCount[rem]++;
    }
    return count;
}`,
    time: "O(n)", space: "O(k)",
  },
  {
    no: 19, title: "Continuous Subarray Sum", source: "LeetCode 523", difficulty: "Medium", pattern: "prefix sum + map (remainder → first index)",
    scenario: "Length ≥ 2 condition oda divisibility", companies: "Facebook, Amazon",
    question: "<p><code>nums</code> (non-negative) and <code>k</code>. Length at least 2 irukka oru subarray, sum k-oda multiple (0 kooda multiple dhaan) irundha <code>true</code>.</p>",
    example: "Input: nums = [23,2,4,6,7], k = 6\nOutput: true\nWhy: [2,4] sum 6",
    approach: "<ol><li>Problem 18 maadhiri remainder key, aana ippo count illa, <b>first index</b> store pannrom (length check-ku).</li><li><code>first.put(0, -1)</code>. Same remainder munnaadi index j-la irundhu <code>i - j &gt;= 2</code>-na true.</li><li>First index-a mattum vechukko; update pannina distance kuraiyum.</li></ol>",
    code: `boolean checkSubarraySum(int[] nums, int k) {
    Map<Integer, Integer> first = new HashMap<>(); // remainder -> first index
    first.put(0, -1);
    int sum = 0;
    for (int i = 0; i < nums.length; i++) {
        sum = (sum + nums[i]) % k;
        Integer j = first.get(sum);
        if (j == null) first.put(sum, i);
        else if (i - j >= 2) return true; // length 2 or more
    }
    return false;
}`,
    time: "O(n)", space: "O(min(n, k))",
  },
  {
    no: 20, title: "Longest Sub-Array with Sum K", source: "GFG: Longest Sub-Array with Sum K", difficulty: "Medium", pattern: "prefix sum + map (first index)",
    scenario: "Count illa, longest length venum (negatives oda)", companies: "Amazon, Microsoft, Zoho",
    question: "<p>Array <code>arr</code> (positive, negative, zero) and <code>k</code>. Sum k aana longest subarray-oda length return pannu. Illana 0.</p>",
    example: "Input: arr = [10,5,2,7,1,-10], k = 15\nOutput: 6\nWhy: full array sum = 15",
    approach: "<ol><li>Problem 16 maadhiri <code>pre[i] = pre[j] - k</code> theduroom, aana count-ku badhila <b>earliest index</b> venum (longest-ku left most start best).</li><li><code>putIfAbsent(sum, i)</code>: first occurrence-a mattum store.</li><li><code>first.put(0, -1)</code> start-la irundhe subarray-ku.</li><li><b>Dry run:</b> prefixes 10,15,17,24,25,15. i=1 sum 15 → need 0 at -1 → len 2. i=5 sum 15 → need 0 → len 6.</li></ol>",
    code: `int longestSubarrayWithSumK(int[] arr, int k) {
    Map<Long, Integer> first = new HashMap<>(); // prefix -> earliest index
    first.put(0L, -1);
    long sum = 0;
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        Integer j = first.get(sum - k);
        if (j != null) best = Math.max(best, i - j);
        first.putIfAbsent(sum, i); // earliest mattum
    }
    return best;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Only positives-na sliding window O(1) space-la pannalaam.",
  },
  {
    no: 21, title: "Count Subarrays with Given XOR", source: "GFG: Count Subarrays with given XOR", difficulty: "Medium", pattern: "prefix XOR + map",
    scenario: "Sum-ku badhila XOR condition", companies: "Amazon, Flipkart",
    question: "<p>Integer array <code>arr</code> and <code>k</code>. XOR of all elements exactly <code>k</code> aagura subarrays count return pannu.</p>",
    example: "Input: arr = [4,2,2,6,4], k = 6\nOutput: 4\nWhy: [4,2], [4,2,2,6,4], [2,2,6], [6]",
    approach: "<ol><li>Prefix XOR <code>px</code>. Subarray (i+1..j) XOR = <code>px[j] ^ px[i]</code>. Idhu k aaganum na <code>px[i] = px[j] ^ k</code>.</li><li>Adhe Subarray Sum K template, minus-ku badhila XOR. <code>{0:1}</code> initialise.</li><li><b>Dry run:</b> px: 4,6,4,2,6. j0: need 2 → 0. j1 px 6: need 0 → 1. j2 px 4: need 2 → 0. j3 px 2: need 4 → 2 (index 0, 2). j4 px 6: need 0 → 1. Total 4.</li></ol>",
    code: `int subarraysWithXorK(int[] arr, int k) {
    Map<Integer, Integer> cnt = new HashMap<>();
    cnt.put(0, 1);
    int px = 0, count = 0;
    for (int x : arr) {
        px ^= x;
        count += cnt.getOrDefault(px ^ k, 0); // partner prefix
        cnt.merge(px, 1, Integer::sum);
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 22, title: "Valid Sudoku", source: "LeetCode 36", difficulty: "Medium", pattern: "set per group (row / column / box)",
    scenario: "Multi-dimensional duplicate check with composite key", mustDo: true, companies: "Amazon, Apple, Uber, Microsoft",
    question: "<p>9x9 board (chars '1'-'9' or '.'). Filled cells mattum check: ovvoru row, column, 3x3 box-la 1-9 repeat aaga koodadhu. Solvable-a nu check panna vendaam.</p>",
    example: "Input: oru board-la row 0-la rendu '5' irundha\nOutput: false",
    approach: "<ol><li>27 groups: 9 rows, 9 cols, 9 boxes. Ovvoru group-kum 'indha digit paathachaa' nu track pannanum.</li><li>Box index = <code>(r / 3) * 3 + c / 3</code>: idhu dhaan key trick.</li><li>Digits 1-9 mattum, so HashSet-ku badhila <code>boolean[9][9]</code> (group × digit) podhum. Alternative: one HashSet with string keys \"5 in row 0\", \"5 in col 3\", \"5 in box 1\".</li><li>Already true-na duplicate → false.</li></ol>",
    code: `boolean isValidSudoku(char[][] board) {
    boolean[][] row = new boolean[9][9], col = new boolean[9][9], box = new boolean[9][9];
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') continue;
            int d = board[r][c] - '1';
            int b = (r / 3) * 3 + c / 3; // box number 0..8
            if (row[r][d] || col[c][d] || box[b][d]) return false; // repeat
            row[r][d] = col[c][d] = box[b][d] = true;
        }
    }
    return true;
}`,
    time: "O(81) = O(1)", space: "O(1)",
    followUp: "Sudoku Solver (LeetCode 37): idhe sets + backtracking.",
  },
  {
    no: 23, title: "4Sum II", source: "LeetCode 454", difficulty: "Medium", pattern: "meet in the middle (pair sums in map)",
    scenario: "Four arrays: rendu rendu-a split panni complement lookup", mustDo: true, companies: "Amazon, Google",
    question: "<p>Naalu array <code>A, B, C, D</code>, ellam length n (≤ 200). <code>A[i]+B[j]+C[k]+D[l] == 0</code> aagura tuples count return pannu.</p>",
    example: "Input: A=[1,2], B=[-2,-1], C=[-1,2], D=[0,2]\nOutput: 2",
    approach: "<ol><li><b>Brute force:</b> naalu loops O(n⁴) = 1.6 × 10^9, TLE.</li><li><b>Split:</b> A+B ella pair sums-oda count map-la podu (O(n²)). Apram C+D ovvoru pair-kum <code>-(c+d)</code> map-la evlo irukku nu add pannu.</li><li>Two Sum idea dhaan, aana 'element'-ku badhila 'pair sum'.</li><li><b>Dry run:</b> A+B sums: -1,0,0,1 → {-1:1,0:2,1:1}. C+D: -1,1,0,4 → need 1,-1,0,-4 → 1+1+2... wait 0 kku need 0 → 2? Careful: C+D = (-1+0)=-1 need 1 → 1; (-1+2)=1 need -1 → 1; (2+0)=2 need -2 → 0; (2+2)=4 → 0. Total 2.</li></ol>",
    code: `int fourSumCount(int[] A, int[] B, int[] C, int[] D) {
    Map<Integer, Integer> ab = new HashMap<>();
    for (int a : A)
        for (int b : B) ab.merge(a + b, 1, Integer::sum);
    int count = 0;
    for (int c : C)
        for (int d : D) count += ab.getOrDefault(-(c + d), 0); // complement pair
    return count;
}`,
    time: "O(n²)", space: "O(n²)",
    followUp: "k arrays-a generalize pannu: first k/2 arrays sums map-la, remaining k/2 lookup → O(n^(k/2)).",
  },
  {
    no: 24, title: "Insert Delete GetRandom O(1)", source: "LeetCode 380", difficulty: "Medium", pattern: "map + array (index map, swap with last)",
    scenario: "Design: O(1) delete + O(1) random", mustDo: true, companies: "Amazon, Google, Facebook, Microsoft, Uber",
    question: "<p><code>RandomizedSet</code> design pannu: <code>insert(val)</code> (illana true), <code>remove(val)</code> (irundha true), <code>getRandom()</code> (equal probability). Ellam average O(1).</p>",
    example: "insert(1) → true, remove(2) → false, insert(2) → true, getRandom() → 1 or 2, remove(1) → true, getRandom() → 2",
    approach: "<ol><li>HashSet mattum: insert/remove O(1), aana random index-la edukka mudiyaadhu.</li><li>ArrayList mattum: random O(1), aana remove(value) O(n).</li><li><b>Rendum serthu:</b> list-la values, map-la <code>value → index</code>.</li><li><b>Remove trick:</b> remove panna vendiya element-a last element kooda <b>swap</b> panni, last-a remove (O(1)). Moved element-oda index-a map-la update pannu.</li><li><b>Dry run:</b> list [1,2,3], map {1:0,2:1,3:2}. remove(1): last = 3 → list[0] = 3, map {3:0}, list remove last → [3,2], map remove 1.</li></ol>",
    code: `static class RandomizedSet {
    private final Map<Integer, Integer> pos = new HashMap<>(); // value -> index
    private final List<Integer> list = new ArrayList<>();
    private final Random rnd = new Random();
    boolean insert(int val) {
        if (pos.containsKey(val)) return false;
        pos.put(val, list.size());
        list.add(val);
        return true;
    }
    boolean remove(int val) {
        Integer i = pos.get(val);
        if (i == null) return false;
        int last = list.get(list.size() - 1);
        list.set(i, last);          // last-a hole-la podu
        pos.put(last, i);
        list.remove(list.size() - 1); // end-la remove O(1)
        pos.remove(val);
        return true;
    }
    int getRandom() {
        return list.get(rnd.nextInt(list.size()));
    }
}`,
    time: "O(1) average per op", space: "O(n)",
    followUp: "Duplicates allowed (LeetCode 381): map value → Set of indices.",
  },
  {
    no: 25, title: "LRU Cache", source: "LeetCode 146", difficulty: "Medium", pattern: "HashMap + doubly linked list",
    scenario: "Design: O(1) get/put with eviction order", mustDo: true,
    companies: "Amazon, Microsoft, Google, Facebook, Flipkart, Atlassian, Zoho",
    question: "<p>Capacity kudutha <code>LRUCache</code>: <code>get(key)</code> (illana -1) and <code>put(key, value)</code>. Capacity full aana <b>least recently used</b> key-a evict pannanum. Rendum O(1) average.</p>",
    example: "cap=2: put(1,1), put(2,2), get(1) → 1, put(3,3) (2 evict), get(2) → -1, put(4,4) (1 evict), get(1) → -1, get(3) → 3, get(4) → 4",
    approach: "<ol><li>Mobile-la recent apps list maadhiri: use pannina app front-ku varum, rombo naal use pannaadhadhu last-la irundhu close aagum.</li><li>O(1) lookup → <code>HashMap&lt;key, node&gt;</code>. O(1) 'move to front' and 'remove last' → <b>doubly linked list</b> (prev pointer irundha dhaan O(1) unlink).</li><li>Dummy <code>head</code> and <code>tail</code> sentinel nodes vechaa null checks illa.</li><li>get: map-la node edu, unlink, front-la insert. put: irundha value update + front; illana pudhu node front-la, size &gt; cap-na <code>tail.prev</code>-a unlink panni map-la irundhum remove.</li><li>Shortcut (interviewer allow pannina): <code>LinkedHashMap(cap, 0.75f, true)</code> + <code>removeEldestEntry</code>.</li></ol>",
    code: `static class LRUCache {
    static class DNode {
        int key, val;
        DNode prev, next;
        DNode(int k, int v) { key = k; val = v; }
    }
    private final int cap;
    private final Map<Integer, DNode> map = new HashMap<>();
    private final DNode head = new DNode(0, 0), tail = new DNode(0, 0); // sentinels
    LRUCache(int capacity) {
        cap = capacity;
        head.next = tail;
        tail.prev = head;
    }
    private void unlink(DNode n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFront(DNode n) {
        n.next = head.next; n.prev = head;
        head.next.prev = n; head.next = n;
    }
    int get(int key) {
        DNode n = map.get(key);
        if (n == null) return -1;
        unlink(n); addFront(n); // recently used aachu
        return n.val;
    }
    void put(int key, int value) {
        DNode n = map.get(key);
        if (n != null) { n.val = value; unlink(n); addFront(n); return; }
        n = new DNode(key, value);
        map.put(key, n);
        addFront(n);
        if (map.size() > cap) { // LRU = tail-ku munnaadi irukkradhu
            DNode lru = tail.prev;
            unlink(lru);
            map.remove(lru.key);
        }
    }
}`,
    time: "O(1) per op", space: "O(capacity)",
    followUp: "Thread-safe-a eppadi? LFU Cache (problem 35). Node-la key yen store pannrom? Evict pannumbodhu map-la irundhu remove panna.",
  },
  {
    no: 26, title: "Longest Substring Without Repeating Characters", source: "LeetCode 3", difficulty: "Medium", pattern: "sliding window + last index map",
    scenario: "Map vechu window left-a jump pannradhu", mustDo: true, companies: "Amazon, Google, Microsoft, Bloomberg, Adobe",
    question: "<p>String <code>s</code>-la repeat characters illaadha longest substring-oda length return pannu.</p>",
    example: "Input: s = \"abcabcbb\"\nOutput: 3\nWhy: \"abc\"",
    approach: "<ol><li><b>Brute force:</b> ella substring-um check: O(n³) / O(n²).</li><li><b>Optimal:</b> window [left, right]. Map-la ovvoru char-oda last index. <code>s[right]</code> window-kulla munnaadi vandhirundha (last index ≥ left), <code>left = last + 1</code>-ku jump.</li><li><code>Math.max</code> mukkiyam: pazhaya index window-ku veliya irundha left pinnaadi poga koodadhu (e.g. \"abba\").</li><li><b>Dry run</b> \"abba\": a→0, b→1 (len 2), b again last 1 → left 2, a again last 0 &lt; left → left 2 dhaan, len 2.</li></ol>",
    code: `int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> last = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (last.containsKey(c)) left = Math.max(left, last.get(c) + 1); // pinnaadi poga koodadhu
        last.put(c, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(min(n, alphabet))",
  },
  {
    no: 27, title: "Sort Characters By Frequency", source: "LeetCode 451", difficulty: "Medium", pattern: "frequency map + bucket",
    scenario: "Frequency-la order pannradhu", companies: "Amazon, Google, Bloomberg",
    question: "<p>String <code>s</code>-a characters frequency decreasing order-la arrange panni return pannu. Same char ellam serndhu irukkanum.</p>",
    example: "Input: s = \"tree\"\nOutput: \"eert\" (or \"eetr\")",
    approach: "<ol><li>Count map. Apram frequency-wise bucket (top-k maadhiri), highest bucket-la irundhu ovvoru char-ayum f thadava append.</li><li>Alternative: entries sort by count O(k log k), k = distinct chars (small).</li></ol>",
    code: `String frequencySort(String s) {
    Map<Character, Integer> freq = new HashMap<>();
    for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
    List<List<Character>> bucket = new ArrayList<>();
    for (int i = 0; i <= s.length(); i++) bucket.add(new ArrayList<>());
    for (Map.Entry<Character, Integer> e : freq.entrySet()) bucket.get(e.getValue()).add(e.getKey());
    StringBuilder sb = new StringBuilder();
    for (int f = s.length(); f >= 1; f--) {
        for (char c : bucket.get(f)) sb.append(String.valueOf(c).repeat(f)); // f thadava
    }
    return sb.toString();
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 28, title: "Find All Anagrams in a String", source: "LeetCode 438", difficulty: "Medium", pattern: "fixed window + frequency array",
    scenario: "Sliding window-la frequency compare", companies: "Amazon, Facebook, Microsoft",
    question: "<p><code>s</code> and <code>p</code>. <code>p</code>-oda anagram-a irukka <code>s</code> substrings-oda start indices ellam return pannu.</p>",
    example: "Input: s = \"cbaebabacd\", p = \"abc\"\nOutput: [0,6]",
    approach: "<ol><li>Window size = p.length() fixed. <code>need[26]</code> = p counts, <code>win[26]</code> = current window counts.</li><li>Right-la char add, size thaandina left char remove. Window size sariyaa irundha <code>Arrays.equals(need, win)</code> (26 compare = O(1)).</li><li>Ovvoru step-la full substring sort panna vendaam: adhu dhaan saving.</li></ol>",
    code: `List<Integer> findAnagrams(String s, String p) {
    List<Integer> res = new ArrayList<>();
    if (p.length() > s.length()) return res;
    int[] need = new int[26], win = new int[26];
    for (char c : p.toCharArray()) need[c - 'a']++;
    int m = p.length();
    for (int right = 0; right < s.length(); right++) {
        win[s.charAt(right) - 'a']++;
        if (right >= m) win[s.charAt(right - m) - 'a']--; // left char out
        if (right >= m - 1 && Arrays.equals(need, win)) res.add(right - m + 1);
    }
    return res;
}`,
    time: "O(26 · n) = O(n)", space: "O(1)",
    followUp: "Permutation in String (LeetCode 567) idhe code, first match-la true return.",
  },
  {
    no: 29, title: "Find Duplicate Subtrees", source: "LeetCode 652", difficulty: "Medium", pattern: "canonical key (serialization)",
    scenario: "Structure-a string key-a maathi hash pannradhu", companies: "Google, Amazon",
    question: "<p>Binary tree <code>root</code>. Same structure + same values-oda repeat aagura subtrees-oda root nodes return pannu (ovvoru type-kum oru node dhaan).</p>",
    example: "Input: root = [1,2,3,4,null,2,4,null,null,4]\nOutput: [[2,4],[4]]",
    approach: "<ol><li>Rendu subtree same-a nu compare panna ovvoru pair-um O(n) → O(n³) total.</li><li><b>Canonical key:</b> ovvoru subtree-ayum postorder string-a serialize pannu: <code>left + \",\" + right + \",\" + val</code>, null-ku \"#\". Same string = same subtree.</li><li>Map&lt;String, count&gt;. Count exactly 2 aagumbodhu mattum answer-la add (duplicate add aagaama).</li><li>Null marker illana [1,2] and [1,null,2] same string tharum: adhanala \"#\" venum.</li></ol>",
    code: `List<TreeNode> findDuplicateSubtrees(TreeNode root) {
    Map<String, Integer> seen = new HashMap<>();
    List<TreeNode> res = new ArrayList<>();
    serialize(root, seen, res);
    return res;
}
String serialize(TreeNode node, Map<String, Integer> seen, List<TreeNode> res) {
    if (node == null) return "#";
    String key = serialize(node.left, seen, res) + "," + serialize(node.right, seen, res) + "," + node.val;
    int c = seen.merge(key, 1, Integer::sum);
    if (c == 2) res.add(node); // second time mattum add
    return key;
}`,
    time: "O(n²) worst (string build), O(n) with id-based keys", space: "O(n²)",
    followUp: "O(n) venum na ovvoru unique triple (leftId, val, rightId)-ku oru integer id kudu, string-ku badhila id-a key-a use pannu.",
  },
  {
    no: 30, title: "Time Based Key-Value Store", source: "LeetCode 981", difficulty: "Medium", pattern: "HashMap + TreeMap (ordered map)",
    scenario: "HashMap vs TreeMap: floor / ceiling query venum podhu", companies: "Google, Amazon, Netflix, Uber",
    question: "<p><code>TimeMap</code>: <code>set(key, value, timestamp)</code> and <code>get(key, timestamp)</code>. get, timestamp-ku <b>samamaana or chinna</b> latest timestamp-oda value return pannanum; illana \"\".</p>",
    example: "set(\"foo\",\"bar\",1), get(\"foo\",1) → \"bar\", get(\"foo\",3) → \"bar\", set(\"foo\",\"bar2\",4), get(\"foo\",4) → \"bar2\", get(\"foo\",5) → \"bar2\"",
    approach: "<ol><li>Key lookup-ku HashMap. Aana ovvoru key-kulla 'timestamp ≤ t la biggest' venum: idhu ordered query, HashMap-la mudiyaadhu.</li><li><code>TreeMap&lt;Integer, String&gt;</code>-la <code>floorEntry(t)</code> O(log n)-la tharum.</li><li>Timestamps increasing-a varum nu guarantee irundha, ArrayList + binary search kooda podhum.</li><li>Rule: exact lookup → HashMap O(1); sorted order / floor / ceiling / range → TreeMap O(log n).</li></ol>",
    code: `static class TimeMap {
    private final Map<String, TreeMap<Integer, String>> store = new HashMap<>();
    void set(String key, String value, int timestamp) {
        store.computeIfAbsent(key, k -> new TreeMap<>()).put(timestamp, value);
    }
    String get(String key, int timestamp) {
        TreeMap<Integer, String> tm = store.get(key);
        if (tm == null) return "";
        Map.Entry<Integer, String> e = tm.floorEntry(timestamp); // <= timestamp latest
        return e == null ? "" : e.getValue();
    }
}`,
    time: "set O(log n), get O(log n)", space: "O(n)",
  },
  {
    no: 31, title: "Brick Wall", source: "LeetCode 554", difficulty: "Medium", pattern: "frequency map of positions",
    scenario: "Most common position kandupidikka (count of edges)", companies: "Facebook, Amazon",
    question: "<p>Wall-la rows of bricks (ovvoru row-um brick widths list, total width same). Top-la irundhu bottom-ku oru vertical line pottaa, minimum evlo bricks cross aagum? Wall-oda rendu edge-la poda koodadhu.</p>",
    example: "Input: wall = [[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]\nOutput: 2",
    approach: "<ol><li>Line brick edge-la pona adha cross pannaadhu. So most rows-la edge irukka position-a kandupidi.</li><li>Ovvoru row-la prefix sum (last brick thavira) = edge positions. Map-la count.</li><li>Answer = rows - max edge count.</li></ol>",
    code: `int leastBricks(List<List<Integer>> wall) {
    Map<Integer, Integer> edges = new HashMap<>();
    int maxEdges = 0;
    for (List<Integer> row : wall) {
        int pos = 0;
        for (int i = 0; i < row.size() - 1; i++) { // last edge = wall boundary, skip
            pos += row.get(i);
            maxEdges = Math.max(maxEdges, edges.merge(pos, 1, Integer::sum));
        }
    }
    return wall.size() - maxEdges;
}`,
    time: "O(total bricks)", space: "O(distinct edges)",
  },

  /* ===================== HARD ===================== */
  {
    no: 32, title: "First Missing Positive", source: "LeetCode 41", difficulty: "Hard", pattern: "array as hash table (index hashing)",
    scenario: "O(1) space-la hashing: array-ve map", companies: "Amazon, Google, Microsoft, Facebook",
    question: "<p>Unsorted <code>nums</code>. Missing aana smallest positive integer return pannu. O(n) time and O(1) extra space.</p>",
    example: "Input: nums = [3,4,-1,1]\nOutput: 2",
    approach: "<ol><li><b>HashSet approach:</b> ellathayum set-la podu, 1, 2, 3... check. O(n) time, aana O(n) space.</li><li>Answer eppovum 1..n+1 kulla dhaan. So array-ve oru hash table: value v (1..n) <b>index v-1</b>-la irukkanum.</li><li>Cyclic placement: <code>nums[i]</code> 1..n range-la irundhu sariyaana idathula illana swap. Swap aana pudhu value-kum repeat (while).</li><li>Apram first <code>nums[i] != i+1</code> index-la answer <code>i+1</code>. Ellam sari-na n+1.</li><li><b>Dry run</b> [3,4,-1,1]: i0: 3 → swap with idx2 → [-1,4,3,1]; -1 skip. i1: 4 → idx3 → [-1,1,3,4]; 1 → idx0 → [1,-1,3,4]. Scan: idx1 has -1 → answer 2.</li></ol>",
    code: `int firstMissingPositive(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        // nums[i] correct slot nums[i]-1 la illana swap
        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            int j = nums[i] - 1;
            int tmp = nums[i]; nums[i] = nums[j]; nums[j] = tmp;
        }
    }
    for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;
    return n + 1;
}`,
    time: "O(n) (each swap fixes one slot)", space: "O(1)",
    followUp: "Duplicates irundha infinite loop aagaama <code>nums[nums[i]-1] != nums[i]</code> check dhaan kaapathudhu.",
  },
  {
    no: 33, title: "Max Points on a Line", source: "LeetCode 149", difficulty: "Hard", pattern: "canonical key (normalized slope)",
    scenario: "Floating point illaama tuple key (dy/g, dx/g)", companies: "Google, Amazon, LinkedIn, Apple",
    question: "<p>2D plane-la <code>points[i] = [x, y]</code> (distinct). Oru straight line-la max evlo points irukka mudiyum nu return pannu.</p>",
    example: "Input: points = [[1,1],[2,2],[3,3]]\nOutput: 3",
    approach: "<ol><li>Ovvoru point i-a anchor-a vechu, matha ella j-kum slope kandupidi. Same slope = same line (i through).</li><li>Slope-a double-a vecha precision problem. Badhila <code>(dy/g, dx/g)</code> with <code>g = gcd(|dy|, |dx|)</code> and sign normalize (dx negative-na rendaiyum negate; dx 0-na dy = 1). Idhu canonical key.</li><li>Map&lt;String, count&gt; per anchor; best = max count + 1 (anchor itself).</li></ol>",
    code: `int maxPoints(int[][] points) {
    int n = points.length, best = Math.min(n, 1);
    for (int i = 0; i < n; i++) {
        Map<String, Integer> slopes = new HashMap<>();
        for (int j = i + 1; j < n; j++) {
            int dx = points[j][0] - points[i][0], dy = points[j][1] - points[i][1];
            int g = gcd(Math.abs(dx), Math.abs(dy));
            dx /= g; dy /= g;
            if (dx < 0 || (dx == 0 && dy < 0)) { dx = -dx; dy = -dy; } // sign normalize
            int c = slopes.merge(dy + "/" + dx, 1, Integer::sum);
            best = Math.max(best, c + 1); // +1 anchor
        }
    }
    return best;
}
int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`,
    time: "O(n² · log V)", space: "O(n)",
  },
  {
    no: 34, title: "Minimum Window Substring", source: "LeetCode 76", difficulty: "Hard", pattern: "variable window + need/have frequency",
    scenario: "Frequency map + 'formed' counter vechu window shrink", companies: "Facebook, Amazon, Google, Microsoft, Uber",
    question: "<p><code>s</code> and <code>t</code>. <code>t</code>-oda ella characters-um (duplicates oda) irukka <code>s</code>-oda smallest substring return pannu. Illana \"\".</p>",
    example: "Input: s = \"ADOBECODEBANC\", t = \"ABC\"\nOutput: \"BANC\"",
    approach: "<ol><li><code>need[128]</code> = t counts. <code>missing</code> = t.length() (innum evlo chars venum).</li><li>Right expand: <code>need[c] &gt; 0</code>-na adhu useful, missing--. Apram need[c]-- (negative = extra).</li><li><code>missing == 0</code> aana window valid: answer update panni left shrink. Left char-a remove pannumbodhu need[c]++; adhu &gt; 0 aana missing++ (ippo window invalid).</li><li>Ovvoru char max rendu thadava touch → O(n).</li></ol>",
    code: `String minWindow(String s, String t) {
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int missing = t.length(), left = 0, bestLen = Integer.MAX_VALUE, bestStart = 0;
    for (int right = 0; right < s.length(); right++) {
        if (need[s.charAt(right)]-- > 0) missing--; // useful char
        while (missing == 0) { // valid window, shrink
            if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
            if (++need[s.charAt(left)] > 0) missing++; // venumaana char pochu
            left++;
        }
    }
    return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
}`,
    time: "O(|s| + |t|)", space: "O(1) (128 fixed)",
  },
  {
    no: 35, title: "LFU Cache", source: "LeetCode 460", difficulty: "Hard", pattern: "multiple hash maps (key→val, key→freq, freq→ordered set)",
    scenario: "Design: frequency + recency eviction O(1)", companies: "Amazon, Google, Microsoft",
    question: "<p><code>LFUCache(capacity)</code>: <code>get(key)</code>, <code>put(key, value)</code>. Full aana <b>least frequently used</b> key evict; tie-na adhula least recently used. Rendum O(1).</p>",
    example: "cap=2: put(1,1), put(2,2), get(1) → 1 (freq1=2), put(3,3) → 2 evict (freq 1), get(2) → -1, get(3) → 3, put(4,4) → 1 and 3 rendum freq 2, 1 older → evict 1",
    approach: "<ol><li>Moonu map: <code>vals</code> (key → value), <code>freq</code> (key → use count), <code>buckets</code> (count → <code>LinkedHashSet</code> of keys, insertion order = recency).</li><li><code>minFreq</code> track pannu: evict pannumbodhu <code>buckets.get(minFreq)</code>-oda first key.</li><li>Touch (get / update): key-a f bucket-la irundhu f+1 bucket-ku move. f bucket empty aagi f == minFreq-na minFreq++.</li><li>Pudhu key: venumna evict, apram freq 1, minFreq = 1.</li></ol>",
    code: `static class LFUCache {
    private final int cap;
    private int minFreq = 0;
    private final Map<Integer, Integer> vals = new HashMap<>(), freq = new HashMap<>();
    private final Map<Integer, LinkedHashSet<Integer>> buckets = new HashMap<>();
    LFUCache(int capacity) { cap = capacity; }
    private void touch(int key) {
        int f = freq.get(key);
        freq.put(key, f + 1);
        buckets.get(f).remove(key);
        if (buckets.get(f).isEmpty() && f == minFreq) minFreq++; // min bucket kaali
        buckets.computeIfAbsent(f + 1, x -> new LinkedHashSet<>()).add(key);
    }
    int get(int key) {
        if (!vals.containsKey(key)) return -1;
        touch(key);
        return vals.get(key);
    }
    void put(int key, int value) {
        if (cap <= 0) return;
        if (vals.containsKey(key)) { vals.put(key, value); touch(key); return; }
        if (vals.size() == cap) {
            int evict = buckets.get(minFreq).iterator().next(); // LFU + oldest
            buckets.get(minFreq).remove(evict);
            vals.remove(evict);
            freq.remove(evict);
        }
        vals.put(key, value);
        freq.put(key, 1);
        buckets.computeIfAbsent(1, x -> new LinkedHashSet<>()).add(key);
        minFreq = 1;
    }
}`,
    time: "O(1) average per op", space: "O(capacity)",
  },
  {
    no: 36, title: "Number of Submatrices That Sum to Target", source: "LeetCode 1074", difficulty: "Hard", pattern: "2D → 1D reduction + prefix sum map",
    scenario: "Matrix-la subarray sum K pattern", companies: "Google, Amazon",
    question: "<p><code>matrix</code> (r × c, negatives irukkalaam) and <code>target</code>. Sum target aana non-empty submatrices count return pannu.</p>",
    example: "Input: matrix = [[0,1,0],[1,1,1],[0,1,0]], target = 0\nOutput: 4\nWhy: naalu corner 0 cells",
    approach: "<ol><li>Brute force ella rectangles: O(r²c²) with 2D prefix, innum slow for big.</li><li>Rendu column boundary <code>c1 ≤ c2</code> fix pannu. Ovvoru row-kum c1..c2 sum = oru single number. Ippo adhu oru 1D array: <b>Subarray Sum Equals K</b> (problem 16) apply pannu.</li><li>Row-wise prefix sums vechaa c1..c2 row sum O(1).</li><li>Total O(c² · r).</li></ol>",
    code: `int numSubmatrixSumTarget(int[][] matrix, int target) {
    int rows = matrix.length, cols = matrix[0].length;
    int[][] pre = new int[rows][cols + 1]; // row-wise prefix
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) pre[r][c + 1] = pre[r][c] + matrix[r][c];
    int count = 0;
    for (int c1 = 0; c1 < cols; c1++) {
        for (int c2 = c1; c2 < cols; c2++) {
            Map<Integer, Integer> seen = new HashMap<>();
            seen.put(0, 1);
            int sum = 0;
            for (int r = 0; r < rows; r++) {
                sum += pre[r][c2 + 1] - pre[r][c1]; // indha row strip sum
                count += seen.getOrDefault(sum - target, 0);
                seen.merge(sum, 1, Integer::sum);
            }
        }
    }
    return count;
}`,
    time: "O(c² · r)", space: "O(r · c)",
  },
]);
