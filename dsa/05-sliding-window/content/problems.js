/* Sliding Window: important interview problems, Easy -> Medium -> Hard. Java solutions, Tanglish explanations. */
DSAKit.problems([
  /* ======================= EASY ======================= */
  {
    no: 1, title: "Maximum Average Subarray I", source: "LeetCode 643", difficulty: "Easy", pattern: "fixed size window", scenario: "Window size k fixed-a irukkum podhu (basic template)", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p>Integer array <code>nums</code> and oru number <code>k</code> kudupaanga. Exactly <code>k</code> length irukka contiguous subarray-la maximum average enna-nu return pannanum. <code>1 &lt;= k &lt;= n &lt;= 10^5</code>, values negative-a kooda irukkalaam.</p>",
    example: "Input: nums = [1,12,-5,-6,50,3], k = 4\nOutput: 12.75\nWhy: [12,-5,-6,50] sum = 51, 51 / 4 = 12.75",
    approach: "<ol><li><b>Brute force:</b> ovvoru starting index-um eduthu k elements-a add pannu. O(n*k), n = 10^5, k = 10^5 aana TLE.</li><li><b>Yen slow:</b> adutha window-ku munnaadi window-oda k-1 elements same dhaan, aana thirumba add pannrom.</li><li><b>Optimal:</b> first k elements sum-a calculate pannu. Apram right-a oru step move pannum podhu <code>sum += nums[i] - nums[i-k]</code>: pudhu element add, pazhaya left element remove. Ovvoru step O(1).</li><li><b>Dry run:</b> first window [1,12,-5,-6] sum = 2. i=4: sum = 2 + 50 - 1 = 51 (best 51). i=5: sum = 51 + 3 - 12 = 42. Answer 51/4 = 12.75.</li><li>Sum-a mattum track pannrom, divide last-la oru thadava dhaan: precision issue varaadhu. <code>best</code>-a first window sum-la start pannu, 0-la illa (all negative case).</li></ol>",
    code: `double findMaxAverage(int[] nums, int k) {
    long sum = 0;
    for (int i = 0; i < k; i++) sum += nums[i];   // first window
    long best = sum;
    for (int i = k; i < nums.length; i++) {
        sum += nums[i] - nums[i - k];             // right add, left remove
        best = Math.max(best, sum);
    }
    return (double) best / k;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Length <b>at least</b> k irukka subarray-oda max average kettaa (LeetCode 644)? Appo answer-la binary search panni, 'average &gt;= x possible-aa' nu prefix sum vechu check pannanum.",
  },
  {
    no: 2, title: "Contains Duplicate II", source: "LeetCode 219", difficulty: "Easy", pattern: "fixed window + HashSet", scenario: "Window-kulla duplicate irukkaa nu check pannradhu", mustDo: true, companies: "Amazon, Google, Adobe",
    question: "<p>Array <code>nums</code> and <code>k</code> kudupaanga. <code>nums[i] == nums[j]</code> and <code>|i - j| &lt;= k</code> irukka rendu different index irundha <code>true</code>, illana <code>false</code>.</p>",
    example: "Input: nums = [1,2,3,1], k = 3\nOutput: true\nWhy: index 0 and 3-la 1 irukku, distance 3 <= k",
    approach: "<ol><li><b>Brute force:</b> ovvoru i-kum adutha k elements-a compare pannu: O(n*k).</li><li><b>Optimal:</b> last k elements mattum oru HashSet-la vechukko (adhu dhaan namma window). Pudhu element set-la already irundha distance &lt;= k nu artham, true.</li><li>Set size k-a thaandina, <code>nums[i-k]</code>-a remove pannu: window size k-la maintain aagum.</li><li><b>Dry run</b> [1,2,3,1], k=3: set {1} -&gt; {1,2} -&gt; {1,2,3} -&gt; i=3, 1 already set-la irukku -&gt; true.</li></ol>",
    code: `boolean containsNearbyDuplicate(int[] nums, int k) {
    Set<Integer> window = new HashSet<>();
    for (int i = 0; i < nums.length; i++) {
        if (!window.add(nums[i])) return true;   // already window-la irukku
        if (window.size() > k) window.remove(nums[i - k]); // size k-la vechukko
    }
    return false;
}`,
    time: "O(n)", space: "O(min(n, k))",
    followUp: "Contains Duplicate III (LeetCode 220): value difference &lt;= t-um venum. Appo TreeSet (floor/ceiling) or bucket idea use pannanum.",
  },
  {
    no: 3, title: "Best Time to Buy and Sell Stock", source: "LeetCode 121", difficulty: "Easy", pattern: "variable window (min so far)", scenario: "Left = best buy day, right = sell day", companies: "Amazon, Microsoft, Google, Flipkart",
    question: "<p><code>prices[i]</code> = i-th day stock price. Oru naal vaangi, adhukku apram oru naal vikkalaam. Maximum profit enna? Profit illana 0.</p>",
    example: "Input: prices = [7,1,5,3,6,4]\nOutput: 5\nWhy: day 1-la 1-ku vaangi, day 4-la 6-ku vittaa profit 5",
    approach: "<ol><li><b>Brute force:</b> ella (buy, sell) pair-um: O(n^2).</li><li><b>Window idea:</b> left = buy day, right = sell day. <code>prices[right] &lt; prices[left]</code> aana, pudhu cheap day kedaichirukku, so left-a right-ku jump pannu (window reset).</li><li>Illana profit = <code>prices[right] - prices[left]</code>, best-a update pannu.</li><li><b>Dry run:</b> left=7; right=1 cheaper -&gt; left=1; 5 -&gt; profit 4; 3 -&gt; 2; 6 -&gt; 5 (best); 4 -&gt; 3. Answer 5.</li></ol>",
    code: `int maxProfit(int[] prices) {
    int left = 0, best = 0;
    for (int right = 1; right < prices.length; right++) {
        if (prices[right] < prices[left]) left = right;   // cheaper buy day
        else best = Math.max(best, prices[right] - prices[left]);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Multiple transactions allowed (LeetCode 122) aana ella positive difference-um add pannu. Atmost 2 / k transactions na DP.",
  },
  {
    no: 4, title: "Minimum Recolors to Get K Consecutive Black Blocks", source: "LeetCode 2379", difficulty: "Easy", pattern: "fixed window + counter", scenario: "Fixed window-la oru count-a minimize pannradhu",
    question: "<p>String <code>blocks</code>-la 'W' (white) and 'B' (black) irukku. Oru white-a black-a maatha oru operation. Atleast oru thadava <code>k</code> consecutive black blocks varanum na minimum evlo operations?</p>",
    example: "Input: blocks = \"WBBWWBBWBW\", k = 7\nOutput: 3\nWhy: index 0..6 window \"WBBWWBB\"-la 3 W irukku, adha maathina podhum",
    approach: "<ol><li>Ovvoru k-size window-kum answer = adhula irukka 'W' count. Minimum W count dhaan answer.</li><li>First k chars-la W count eduthu, apram slide pannum podhu: incoming 'W' na +1, outgoing 'W' na -1.</li><li><b>Dry run</b> k=7: window 0..6 W=3; slide 1..7: 'W' in, 'W' out -&gt; 3; 2..8: 'B' in, 'B' out -&gt; 3; 3..9: 'W' in, 'B' out -&gt; 4. Min 3.</li></ol>",
    code: `int minimumRecolors(String blocks, int k) {
    int white = 0;
    for (int i = 0; i < k; i++) if (blocks.charAt(i) == 'W') white++;
    int best = white;
    for (int i = k; i < blocks.length(); i++) {
        if (blocks.charAt(i) == 'W') white++;       // incoming
        if (blocks.charAt(i - k) == 'W') white--;   // outgoing
        best = Math.min(best, white);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 5, title: "Substrings of Size Three with Distinct Characters", source: "LeetCode 1876", difficulty: "Easy", pattern: "fixed window count", scenario: "Fixed window-la ella valid windows-um count pannradhu",
    question: "<p>String <code>s</code> kudupaanga. Length 3 irukka substrings-la ella characters-um distinct-a irukka substrings evlo nu count pannanum (same substring rendu thadava vandhaa rendu thadava count).</p>",
    example: "Input: s = \"xyzzaz\"\nOutput: 1\nWhy: \"xyz\", \"yzz\", \"zza\", \"zaz\" - idhula \"xyz\" mattum good",
    approach: "<ol><li>Window size chinnadha (3) irukkradhaala direct-a moonu chars-a compare pannalaam: <code>a != b &amp;&amp; b != c &amp;&amp; a != c</code>.</li><li>General k-ku: frequency array + 'duplicate count' maintain panni slide pannu (problem 24 maadhiri).</li><li><b>Dry run:</b> i=2 \"xyz\" ok (count 1), \"yzz\" no, \"zza\" no, \"zaz\" no. Answer 1.</li></ol>",
    code: `int countGoodSubstrings(String s) {
    int count = 0;
    for (int i = 2; i < s.length(); i++) {
        char a = s.charAt(i - 2), b = s.charAt(i - 1), c = s.charAt(i);
        if (a != b && b != c && a != c) count++;   // window [i-2, i] distinct
    }
    return count;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 6, title: "Defuse the Bomb", source: "LeetCode 1652", difficulty: "Easy", pattern: "circular fixed window", scenario: "Circular array-la window (index % n)",
    question: "<p>Circular array <code>code</code> and <code>k</code>. k &gt; 0 na ovvoru <code>code[i]</code>-a adutha k numbers sum-a maathu; k &lt; 0 na munnaadi |k| numbers sum; k == 0 na 0. Ella replacements-um original array vechu dhaan.</p>",
    example: "Input: code = [5,7,1,4], k = 3\nOutput: [12,10,16,13]\nWhy: index 0 -> 7+1+4 = 12, index 1 -> 1+4+5 = 10 ...",
    approach: "<ol><li><b>Brute force:</b> ovvoru index-kum |k| elements add: O(n*k).</li><li><b>Window:</b> k &gt; 0 na index 0-ku window [1, k]; k &lt; 0 na window [n+k, n-1]. Andha window sum-a once calculate pannu.</li><li>Ovvoru i-kum answer = sum, apram window-a oru step move pannu: <code>sum -= code[start % n]; sum += code[(end+1) % n]</code>.</li><li><b>Dry run</b> k=3: window [1..3] sum 12 -&gt; res[0]=12; remove code[1]=7, add code[4%4]=5 -&gt; 10 -&gt; res[1]=10; remove 1 add 7 -&gt; 16; remove 4 add 1 -&gt; 13.</li></ol>",
    code: `int[] decrypt(int[] code, int k) {
    int n = code.length;
    int[] res = new int[n];
    if (k == 0) return res;
    int start = k > 0 ? 1 : n + k, end = k > 0 ? k : n - 1;
    int sum = 0;
    for (int i = start; i <= end; i++) sum += code[i % n];
    for (int i = 0; i < n; i++) {
        res[i] = sum;
        sum -= code[start % n];        // left remove
        start++; end++;
        sum += code[end % n];          // right add (circular)
    }
    return res;
}`,
    time: "O(n)", space: "O(1) extra (output thavira)",
  },

  /* ======================= MEDIUM ======================= */
  {
    no: 7, title: "Maximum Number of Vowels in a Substring of Given Length", source: "LeetCode 1456", difficulty: "Medium", pattern: "fixed window + counter", scenario: "String-la fixed window count", companies: "Amazon",
    question: "<p>String <code>s</code> and <code>k</code>. Length k irukka ella substrings-layum maximum evlo vowels (a, e, i, o, u) irukka mudiyum?</p>",
    example: "Input: s = \"abciiidef\", k = 3\nOutput: 3\nWhy: \"iii\"-la 3 vowels",
    approach: "<ol><li>First k chars vowel count. Apram slide: incoming vowel na +1, outgoing vowel na -1.</li><li>Count k-a reach aana early exit pannalaam (adhukku mela varaadhu).</li><li><b>Dry run:</b> \"abc\" = 1; \"bci\" = 1; \"cii\" = 2; \"iii\" = 3 = k, stop. Answer 3.</li></ol>",
    code: `int maxVowels(String s, int k) {
    int count = 0, best = 0;
    for (int i = 0; i < s.length(); i++) {
        if (isVowel(s.charAt(i))) count++;                    // incoming
        if (i >= k && isVowel(s.charAt(i - k))) count--;      // outgoing
        best = Math.max(best, count);
        if (best == k) return k;                              // idhukku mela varaadhu
    }
    return best;
}
boolean isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 8, title: "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold", source: "LeetCode 1343", difficulty: "Medium", pattern: "fixed window sum", scenario: "Fixed window-la condition satisfy aagura windows count",
    question: "<p>Array <code>arr</code>, <code>k</code>, <code>threshold</code>. Size k irukka subarrays-la average &gt;= threshold irukkradhu evlo?</p>",
    example: "Input: arr = [2,2,2,2,5,5,5,8], k = 3, threshold = 4\nOutput: 3\nWhy: [2,5,5], [5,5,5], [5,5,8] average 4, 5, 6",
    approach: "<ol><li>Average &gt;= threshold na <code>sum &gt;= k * threshold</code>. Division venaam, integer compare podhum (precision issue illa).</li><li>Sliding sum: <code>sum += arr[i] - arr[i-k]</code>, ovvoru full window-kum check pannu.</li><li><b>Dry run</b> target = 12: windows sums 6, 6, 9, 12 ok, 15 ok, 18 ok -&gt; 3.</li></ol>",
    code: `int numOfSubarrays(int[] arr, int k, int threshold) {
    int target = k * threshold, sum = 0, count = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (i >= k) sum -= arr[i - k];          // window k-a thaandina left remove
        if (i >= k - 1 && sum >= target) count++;
    }
    return count;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 9, title: "Longest Substring Without Repeating Characters", source: "LeetCode 3", difficulty: "Medium", pattern: "variable window (longest valid)", scenario: "Window-la duplicate allowed illa: expand right, shrink left", mustDo: true, companies: "Amazon, Google, Microsoft, Meta, Flipkart, Zoho",
    question: "<p>String <code>s</code> kudupaanga. Repeat aagadha characters mattum irukka longest substring-oda length return pannanum. s-la letters, digits, symbols, spaces irukkalaam; length 0 kooda aagalaam.</p>",
    example: "Input: s = \"abcabcbb\"\nOutput: 3\nWhy: \"abc\" - adhukku mela pona repeat varum",
    approach: "<ol><li><b>Brute force:</b> ella substrings-um eduthu set vechu check: O(n^3) or O(n^2).</li><li><b>Window:</b> [left, right] eppovume distinct chars mattum vechirukkum. Right-a extend pannum podhu <code>s[right]</code> already window-la irundha, left-a adhoda last index + 1-ku jump pannu.</li><li><code>lastIndex[c]</code> array (128 size) use pannaa while loop kooda venaam: <code>left = max(left, last[c] + 1)</code>. Max yen? Old index window-ku veliya irundha left pinnaadi poga koodaadhu.</li><li><b>Dry run</b> \"abcabcbb\": a,b,c -&gt; len 3. right=3 'a' last 0 -&gt; left 1. right=4 'b' -&gt; left 2. right=5 'c' -&gt; left 3. right=6 'b' last 4 -&gt; left 5. right=7 'b' last 6 -&gt; left 7. Best 3.</li><li>Edge: empty string -&gt; 0, ella same (\"bbbb\") -&gt; 1.</li></ol>",
    code: `int lengthOfLongestSubstring(String s) {
    int[] last = new int[128];
    Arrays.fill(last, -1);
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (last[c] >= left) left = last[c] + 1;   // duplicate window-kulla -> left jump
        last[c] = right;
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(charset) = O(128)",
    followUp: "Unicode string na array badhula <code>HashMap&lt;Character, Integer&gt;</code>. Actual substring venum na best update aagum podhu start index-um save pannu.",
  },
  {
    no: 10, title: "Longest Repeating Character Replacement", source: "LeetCode 424", difficulty: "Medium", pattern: "variable window + maxFreq", scenario: "Window valid-aa nu formula vechu check (len - maxFreq &lt;= k)", mustDo: true, companies: "Google, Amazon, Uber",
    question: "<p>Uppercase string <code>s</code> and <code>k</code>. Atmost k characters-a vera edha venaalum maathalaam. Appo kedaikkura ella-same-letter substring-oda max length enna?</p>",
    example: "Input: s = \"AABABBA\", k = 1\nOutput: 4\nWhy: index 3-la 'A'-va 'B' aakkuna \"ABBB\"... illa \"BBBB\" (index 2..5 la oru A maathu) length 4",
    approach: "<ol><li>Oru window-la evlo maathanum? <code>windowLen - maxFreq</code> (most common letter thavira matha ellam). Idhu &lt;= k na window valid.</li><li><b>Template:</b> right add pannu, count update, maxFreq update. <code>len - maxFreq &gt; k</code> aana left-a oru step shrink.</li><li><b>Trick:</b> shrink pannum podhu maxFreq-a decrease panna venaam. Yen? Answer increase aaganum na maxFreq increase aaganum; stale maxFreq irundhaa window size grow aagaadhu, adhanala answer thappu aagaadhu. Idhanaala O(26*n) illa, O(n).</li><li><b>Dry run</b> \"AABABBA\", k=1: AAB (max 2, 3-2=1 ok, len 3) -&gt; AABA (max 3, ok, len 4) -&gt; AABAB (max 3, 5-3=2 &gt;1, shrink -&gt; ABAB) -&gt; ABABB (max 3 B, 5-3=2, shrink -&gt; BABB) -&gt; BABBA shrink -&gt; ABBA. Best 4.</li></ol>",
    code: `int characterReplacement(String s, int k) {
    int[] count = new int[26];
    int left = 0, maxFreq = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        maxFreq = Math.max(maxFreq, ++count[s.charAt(right) - 'A']);
        while (right - left + 1 - maxFreq > k) {       // maatha vendiyadhu k-a thaandiduchu
            count[s.charAt(left) - 'A']--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(26)",
    followUp: "Max Consecutive Ones III (problem 14) idhoda binary version dhaan: '0'-va maathanum.",
  },
  {
    no: 11, title: "Permutation in String", source: "LeetCode 567", difficulty: "Medium", pattern: "fixed window + frequency match", scenario: "Anagram / permutation check: window size = pattern length", mustDo: true, companies: "Microsoft, Amazon, Meta",
    question: "<p>Rendu strings <code>s1</code>, <code>s2</code> (lowercase). s2-la s1-oda edhaavadhu permutation substring-a irundha <code>true</code>.</p>",
    example: "Input: s1 = \"ab\", s2 = \"eidbaooo\"\nOutput: true\nWhy: s2-la \"ba\" irukku, adhu \"ab\"-oda permutation",
    approach: "<ol><li>Permutation na same length + same frequency. So window size = s1.length() fixed.</li><li><b>Brute force:</b> ovvoru window-kum sort/compare: O(n * m log m).</li><li><b>Optimal:</b> <code>need[26]</code> = s1 freq. Window slide pannum podhu incoming char <code>need--</code>, outgoing <code>need++</code>. <code>matches</code> = evlo letters-ku need 0-va irukku nu count. 26 aana answer true.</li><li>Simple version: ovvoru step-um 26 counts compare (O(26n)), adhuvum ok. Keezha irukka code 'diff' counter use pannudhu: <code>diff</code> = need[c] != 0 irukka letters count.</li><li><b>Dry run</b> s1=ab: window \"ei\" diff 4, \"id\", \"db\", \"ba\" -&gt; a, b rendum 0 -&gt; diff 0 -&gt; true.</li></ol>",
    code: `boolean checkInclusion(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    if (m > n) return false;
    int[] need = new int[26];
    for (char c : s1.toCharArray()) need[c - 'a']++;
    int diff = 0;
    for (int x : need) if (x != 0) diff++;
    for (int i = 0; i < n; i++) {
        int in = s2.charAt(i) - 'a';
        if (need[in] == 0) diff++;
        need[in]--;
        if (need[in] == 0) diff--;
        if (i >= m) {                                // window m-a thaandina left remove
            int out = s2.charAt(i - m) - 'a';
            if (need[out] == 0) diff++;
            need[out]++;
            if (need[out] == 0) diff--;
        }
        if (diff == 0) return true;                  // ella letters balance
    }
    return false;
}`,
    time: "O(n + m)", space: "O(26)",
  },
  {
    no: 12, title: "Find All Anagrams in a String", source: "LeetCode 438", difficulty: "Medium", pattern: "fixed window + frequency match", scenario: "Ella matching windows-oda start index collect pannradhu", mustDo: true, companies: "Amazon, Microsoft, Google",
    question: "<p>Strings <code>s</code> and <code>p</code>. s-la p-oda anagram start aagura ella index-um list-a return pannanum.</p>",
    example: "Input: s = \"cbaebabacd\", p = \"abc\"\nOutput: [0,6]\nWhy: index 0 \"cba\", index 6 \"bac\"",
    approach: "<ol><li>Problem 11 same logic, aana true return pannaama match aagura ellaa window start <code>i - m + 1</code>-a list-la add pannrom.</li><li>Inga 26-size rendu arrays compare panra simple version: pCount and window count. <code>Arrays.equals</code> 26 steps, so total O(26n) = O(n).</li><li><b>Dry run</b> p=abc: window [0..2] \"cba\" equal -&gt; add 0. Slide... [6..8] \"bac\" equal -&gt; add 6.</li></ol>",
    code: `List<Integer> findAnagrams(String s, String p) {
    List<Integer> res = new ArrayList<>();
    int m = p.length();
    if (m > s.length()) return res;
    int[] need = new int[26], win = new int[26];
    for (char c : p.toCharArray()) need[c - 'a']++;
    for (int i = 0; i < s.length(); i++) {
        win[s.charAt(i) - 'a']++;
        if (i >= m) win[s.charAt(i - m) - 'a']--;          // outgoing
        if (i >= m - 1 && Arrays.equals(win, need)) res.add(i - m + 1);
    }
    return res;
}`,
    time: "O(26 * n)", space: "O(26)",
  },
  {
    no: 13, title: "Minimum Size Subarray Sum", source: "LeetCode 209", difficulty: "Medium", pattern: "variable window (shortest valid)", scenario: "Shortest window: valid aana varaikkum shrink pannradhu", mustDo: true, companies: "Amazon, Google, Meta, Goldman Sachs",
    question: "<p>Positive integers array <code>nums</code> and <code>target</code>. Sum &gt;= target irukka smallest contiguous subarray length enna? Illana 0.</p>",
    example: "Input: target = 7, nums = [2,3,1,2,4,3]\nOutput: 2\nWhy: [4,3] sum 7, length 2",
    approach: "<ol><li><b>Longest vs shortest:</b> longest-la invalid aana shrink pannrom. Shortest-la <b>valid-a irukkum varaikkum</b> shrink panni, ovvoru valid state-layum answer update pannrom.</li><li>Ellaam positive, adhanala right add pannaa sum yerum, left remove pannaa sum korayum: monotonic. Adhanala dhaan window work aagudhu.</li><li><b>Dry run:</b> 2,3,1,2 sum 8 &gt;= 7 -&gt; len 4, remove 2 -&gt; 6. add 4 -&gt; 10 -&gt; len 4, remove 3 -&gt; 7 -&gt; len 3, remove 1 -&gt; 6. add 3 -&gt; 9 -&gt; len 3, remove 2 -&gt; 7 -&gt; len 2, remove 4 -&gt; 3. Answer 2.</li><li>Negative numbers irundha idhu fail: problem 33 paarunga (prefix sum + deque).</li></ol>",
    code: `int minSubArrayLen(int target, int[] nums) {
    int left = 0, sum = 0, best = Integer.MAX_VALUE;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= target) {                   // valid-a irukkum podhe shrink
            best = Math.min(best, right - left + 1);
            sum -= nums[left++];
        }
    }
    return best == Integer.MAX_VALUE ? 0 : best;
}`,
    time: "O(n) (ovvoru element max 2 thadava touch)", space: "O(1)",
    followUp: "O(n log n) solution kettaa: prefix sum (sorted, ellam positive) mela ovvoru i-kum binary search.",
  },
  {
    no: 14, title: "Max Consecutive Ones III", source: "LeetCode 1004", difficulty: "Medium", pattern: "variable window + budget", scenario: "Window-la atmost k 'bad' elements allowed", mustDo: true, companies: "Meta, Amazon, Google",
    question: "<p>Binary array <code>nums</code> and <code>k</code>. Atmost k zeros-a 1-a flip pannalaam. Appo kedaikkura longest all-1 subarray length enna?</p>",
    example: "Input: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2\nOutput: 6\nWhy: index 5-10: [0,1,1,1,1,0] la rendu zero flip -> 6 ones",
    approach: "<ol><li>Question-a maathi yosi: 'atmost k zeros irukka longest window'. Flip pannradhu imaginary dhaan.</li><li>Right-la zero vandhaa <code>zeros++</code>. zeros &gt; k aana left-a move pannu, left-la zero pona <code>zeros--</code>.</li><li><b>Dry run</b> k=2: index 0..4 zeros 2 len 5; index 5 zero -&gt; 3, left 0..3 varaikkum move (index 3 zero poachu) -&gt; zeros 2, left 4. ... right 9: window 4..9 len 6. right 10 zero -&gt; shrink. Best 6.</li></ol>",
    code: `int longestOnes(int[] nums, int k) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < nums.length; right++) {
        if (nums[right] == 0) zeros++;
        while (zeros > k) {                      // budget thaandiduchu
            if (nums[left] == 0) zeros--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 15, title: "Longest Subarray of 1's After Deleting One Element", source: "LeetCode 1493", difficulty: "Medium", pattern: "variable window + budget", scenario: "Exactly oru element delete pannanum (k = 1 variant)",
    question: "<p>Binary array-la exactly oru element delete pannanum. Apram irukka longest all-1 subarray length enna? Ellaam 1-a irundhaalum oru element delete pannanum.</p>",
    example: "Input: nums = [0,1,1,1,0,1,1,0,1]\nOutput: 5\nWhy: index 4-la irukka 0-va delete pannaa [1,1,1,1,1]",
    approach: "<ol><li>Problem 14 with k = 1: atmost oru zero irukka longest window.</li><li>Aana delete compulsory, adhanala answer = <code>window length - 1</code>.</li><li>Ellaam 1 case: window = n, answer n - 1. Correct-a varum.</li><li><b>Dry run:</b> window 1..6 [1,1,1,0,1,1] oru zero, len 6 -&gt; answer 5.</li></ol>",
    code: `int longestSubarray(int[] nums) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < nums.length; right++) {
        if (nums[right] == 0) zeros++;
        while (zeros > 1) {
            if (nums[left++] == 0) zeros--;
        }
        best = Math.max(best, right - left);    // len - 1 (oru element delete)
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 16, title: "Fruit Into Baskets", source: "LeetCode 904", difficulty: "Medium", pattern: "variable window + HashMap (atmost 2 distinct)", scenario: "Window-la atmost K distinct values", mustDo: true, companies: "Google, Amazon",
    question: "<p><code>fruits[i]</code> = i-th tree-oda fruit type. Rendu baskets, ovvoru basket-la oru type mattum. Edha tree-la venaalum start panni right side continuous-a pickkanum. Max evlo fruits?</p>",
    example: "Input: fruits = [1,2,3,2,2]\nOutput: 4\nWhy: [2,3,2,2] - types 2 and 3 mattum",
    approach: "<ol><li>Story-a remove pannaa: 'atmost 2 distinct values irukka longest subarray'.</li><li>HashMap-la window freq. Right add. <code>map.size() &gt; 2</code> aana left element count-a korai, 0 aana map-la irundhu remove, left++.</li><li><b>Dry run:</b> [1,2] size 2 len 2; add 3 -&gt; size 3, remove 1 -&gt; window [2,3]; add 2 -&gt; [2,3,2]; add 2 -&gt; [2,3,2,2] len 4.</li><li>Count 0 aana <code>remove</code> panna marandhaa map.size() thappu aagum: common bug.</li></ol>",
    code: `int totalFruit(int[] fruits) {
    Map<Integer, Integer> freq = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < fruits.length; right++) {
        freq.merge(fruits[right], 1, Integer::sum);
        while (freq.size() > 2) {                       // 2 types-ku mela
            int f = fruits[left++];
            if (freq.merge(f, -1, Integer::sum) == 0) freq.remove(f);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(1) (map size max 3)",
  },
  {
    no: 17, title: "Longest Substring with At Most K Distinct Characters", source: "LeetCode 340", difficulty: "Medium", pattern: "variable window + HashMap (atmost K distinct)", scenario: "General K distinct (Fruit Into Baskets-oda general form)", companies: "Google, Meta, Amazon",
    question: "<p>String <code>s</code> and <code>k</code>. Atmost k distinct characters irukka longest substring length enna? (GFG-la 'Longest K unique characters substring' nu exactly k version-um irukku.)</p>",
    example: "Input: s = \"eceba\", k = 2\nOutput: 3\nWhy: \"ece\" - e, c rendu distinct mattum",
    approach: "<ol><li>Problem 16 same template, 2 badhula k. Char freq-ku 128-size array + <code>distinct</code> counter use pannaa HashMap overhead illa.</li><li>Count 0 -&gt; 1 aana distinct++, 1 -&gt; 0 aana distinct--.</li><li><b>Dry run</b> k=2: e,c,e -&gt; distinct 2 len 3; b -&gt; distinct 3, shrink: e (count 1), c (count 0, distinct 2) -&gt; window \"eb\". a -&gt; shrink -&gt; \"ba\". Best 3.</li><li>Edge: k = 0 -&gt; 0.</li></ol>",
    code: `int lengthOfLongestSubstringKDistinct(String s, int k) {
    int[] count = new int[128];
    int left = 0, distinct = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        if (count[s.charAt(right)]++ == 0) distinct++;
        while (distinct > k) {
            if (--count[s.charAt(left++)] == 0) distinct--;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(128)",
    followUp: "Exactly k distinct-a irukka longest kettaa: same code, aana <code>distinct == k</code> aana mattum best update pannu; yaarum illana -1.",
  },
  {
    no: 18, title: "Binary Subarrays With Sum", source: "LeetCode 930", difficulty: "Medium", pattern: "exactly K = atMost(K) - atMost(K-1)", scenario: "'Exactly' count kettaa at-most trick", mustDo: true, companies: "Google, Amazon",
    question: "<p>Binary array <code>nums</code> and <code>goal</code>. Sum exactly <code>goal</code> irukka non-empty subarrays evlo?</p>",
    example: "Input: nums = [1,0,1,0,1], goal = 2\nOutput: 4\nWhy: [1,0,1], [1,0,1,0], [0,1,0,1], [1,0,1]",
    approach: "<ol><li><b>Yen direct window work aagadhu:</b> sum == goal aana pinnum zeros add pannaa sum same-a irukkum; edhu varaikkum shrink pannanum nu theriyaadhu.</li><li><b>Trick:</b> <code>exactly(goal) = atMost(goal) - atMost(goal - 1)</code>. atMost count easy: ovvoru right-kum valid window [left, right] irundha, right-la mudiyura valid subarrays = <code>right - left + 1</code>.</li><li><b>Dry run:</b> atMost(2) = 14 (ellaa 15 subarrays thavira [1,0,1,0,1]), atMost(1) = 10. 14 - 10 = 4.</li><li>goal = 0 aana atMost(-1) = 0 return pannanum (<code>if (g &lt; 0) return 0</code>).</li><li>Alternative: prefix sum + HashMap (problem 32 maadhiri) kooda O(n), aana O(n) space.</li></ol>",
    code: `int numSubarraysWithSum(int[] nums, int goal) {
    return atMost(nums, goal) - atMost(nums, goal - 1);
}
int atMost(int[] nums, int g) {
    if (g < 0) return 0;
    int left = 0, sum = 0, count = 0;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum > g) sum -= nums[left++];
        count += right - left + 1;              // right-la mudiyura valid subarrays
    }
    return count;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 19, title: "Count Number of Nice Subarrays", source: "LeetCode 1248", difficulty: "Medium", pattern: "exactly K = atMost(K) - atMost(K-1)", scenario: "Odd count exactly k: binary-a maathi same trick", companies: "Amazon, Microsoft",
    question: "<p>Array <code>nums</code> and <code>k</code>. Exactly k odd numbers irukka subarrays ('nice') evlo?</p>",
    example: "Input: nums = [1,1,2,1,1], k = 3\nOutput: 2\nWhy: [1,1,2,1] and [1,2,1,1]",
    approach: "<ol><li>Odd = 1, even = 0 nu nenachaa idhu adhey Binary Subarrays With Sum (problem 18) dhaan.</li><li><code>atMost(k) - atMost(k-1)</code>. Window-la odd count &gt; k aana shrink.</li><li><b>Dry run:</b> atMost(3) = 14 (15 - full array), atMost(2) = 12. 14 - 12 = 2.</li></ol>",
    code: `int numberOfSubarrays(int[] nums, int k) {
    return atMostOdd(nums, k) - atMostOdd(nums, k - 1);
}
int atMostOdd(int[] nums, int k) {
    if (k < 0) return 0;
    int left = 0, odd = 0, count = 0;
    for (int right = 0; right < nums.length; right++) {
        odd += nums[right] & 1;
        while (odd > k) odd -= nums[left++] & 1;
        count += right - left + 1;
    }
    return count;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 20, title: "Number of Substrings Containing All Three Characters", source: "LeetCode 1358", difficulty: "Medium", pattern: "count windows (valid aana right side ellam valid)", scenario: "Atleast condition count: valid aana mudhal left-ku munnaadi ellam count",
    question: "<p>String <code>s</code>-la 'a', 'b', 'c' mattum. a, b, c moonum atleast oru thadava irukka substrings evlo?</p>",
    example: "Input: s = \"abcabc\"\nOutput: 10",
    approach: "<ol><li>Idhu 'atleast' condition: oru window valid-a irundhaa, adha left side extend pannaalum valid dhaan.</li><li>Ovvoru right-kum: window valid-a irukkum podhu left-a shrink pannu. Loop mudinja apram, <code>left</code> = 'right-la mudiyura valid substrings-oda start choices' count (0..left-1 ellam valid start).</li><li><b>Dry run</b> \"abcabc\": right=2 \"abc\" valid -&gt; shrink, left=1 -&gt; +1. right=3 \"bca\" valid -&gt; left 2 -&gt; +2. right=4 -&gt; left 3 -&gt; +3. right=5 -&gt; left 4 -&gt; +4. Total 10.</li></ol>",
    code: `int numberOfSubstrings(String s) {
    int[] count = new int[3];
    int left = 0, res = 0;
    for (int right = 0; right < s.length(); right++) {
        count[s.charAt(right) - 'a']++;
        while (count[0] > 0 && count[1] > 0 && count[2] > 0) {
            count[s.charAt(left++) - 'a']--;       // valid-a irukkum varaikkum shrink
        }
        res += left;                              // start 0..left-1 ellam valid
    }
    return res;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 21, title: "Subarray Product Less Than K", source: "LeetCode 713", difficulty: "Medium", pattern: "variable window count (product)", scenario: "Product condition + ovvoru right-kum (right - left + 1) count", companies: "Amazon, Google, Meta",
    question: "<p>Positive integers array <code>nums</code> and <code>k</code>. Product strictly &lt; k irukka contiguous subarrays evlo?</p>",
    example: "Input: nums = [10,5,2,6], k = 100\nOutput: 8\nWhy: [10],[5],[2],[6],[10,5],[5,2],[2,6],[5,2,6]",
    approach: "<ol><li>Ellaam positive, so product monotonic: extend pannaa yerum, shrink pannaa korayum.</li><li>Product &gt;= k aana divide panni left move. Apram <code>right - left + 1</code> subarrays right-la mudiyum, ellam valid.</li><li><b>Edge:</b> k &lt;= 1 na edhuvum &lt; k aagaadhu (positive product &gt;= 1), direct 0 return. Illana while loop left &gt; right aagidum.</li><li><b>Dry run:</b> 10 -&gt; +1; 50 -&gt; +2; 100 &gt;= 100, divide 10 -&gt; 10 -&gt; +2; 60 -&gt; +3. Total 8.</li></ol>",
    code: `int numSubarrayProductLessThanK(int[] nums, int k) {
    if (k <= 1) return 0;
    long prod = 1;
    int left = 0, count = 0;
    for (int right = 0; right < nums.length; right++) {
        prod *= nums[right];
        while (prod >= k) prod /= nums[left++];   // invalid -> shrink
        count += right - left + 1;
    }
    return count;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 22, title: "Maximum Points You Can Obtain from Cards", source: "LeetCode 1423", difficulty: "Medium", pattern: "reverse thinking (middle window minimize)", scenario: "Rendu end-la irundhu edukkuradhu = middle-la n-k window vidradhu", companies: "Google, Amazon",
    question: "<p><code>cardPoints</code> array. Ovvoru step-um left end or right end-la irundhu oru card edukkalaam, exactly k cards. Max total points?</p>",
    example: "Input: cardPoints = [1,2,3,4,5,6,1], k = 3\nOutput: 12\nWhy: right-la irundhu 1, 6, 5 -> 12",
    approach: "<ol><li><b>Brute force:</b> left-la i cards, right-la k-i cards: ellaa i-kum sum-a recompute: O(k^2).</li><li><b>Reverse idea:</b> edukkaama vidura cards eppovume middle-la oru contiguous block, size <code>n - k</code>. Total - (min sum of n-k window) = answer.</li><li>Alternative: left-la k cards-la start panni, oru card-a left-la irundhu remove, right-la irundhu add: same O(k).</li><li><b>Dry run:</b> total 22, n-k = 4 window min: [1,2,3,4]=10, [2,3,4,5]=14, [3,4,5,6]=18, [4,5,6,1]=16. Min 10 -&gt; 22 - 10 = 12.</li></ol>",
    code: `int maxScore(int[] cardPoints, int k) {
    int n = cardPoints.length, w = n - k, total = 0, sum = 0;
    for (int x : cardPoints) total += x;
    for (int i = 0; i < w; i++) sum += cardPoints[i];
    int minWin = sum;
    for (int i = w; i < n; i++) {
        sum += cardPoints[i] - cardPoints[i - w];   // n-k size window slide
        minWin = Math.min(minWin, sum);
    }
    return total - minWin;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 23, title: "Minimum Operations to Reduce X to Zero", source: "LeetCode 1658", difficulty: "Medium", pattern: "reverse thinking (longest middle window with sum)", scenario: "Ends-la remove = middle-la longest window with sum total - x",
    question: "<p>Positive array <code>nums</code> and <code>x</code>. Ovvoru operation-la left end or right end element-a remove panni x-la irundhu kazhikkalaam. x exactly 0 aaga minimum operations? Mudiyaadhu na -1.</p>",
    example: "Input: nums = [3,2,20,1,1,3], x = 10\nOutput: 5\nWhy: left-la 3,2 and right-la 1,1,3 -> 10",
    approach: "<ol><li>Remove pannradhu ends-la irundhu, so meedhi irukkradhu middle contiguous window, adhoda sum = <code>total - x</code>.</li><li>Minimum operations = n - (longest window with sum exactly total - x). Ellaam positive, so variable window work aagum.</li><li>target &lt; 0 na -1; target == 0 na full array remove (n).</li><li><b>Dry run:</b> total 30, target 20. Window [20] sum 20 length 1 -&gt; ops = 6 - 1 = 5.</li></ol>",
    code: `int minOperations(int[] nums, int x) {
    int total = 0;
    for (int v : nums) total += v;
    int target = total - x, n = nums.length;
    if (target < 0) return -1;
    int left = 0, sum = 0, longest = -1;
    for (int right = 0; right < n; right++) {
        sum += nums[right];
        while (sum > target) sum -= nums[left++];
        if (sum == target) longest = Math.max(longest, right - left + 1);
    }
    return longest == -1 ? -1 : n - longest;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 24, title: "Maximum Sum of Distinct Subarrays With Length K", source: "LeetCode 2461", difficulty: "Medium", pattern: "fixed window + HashMap + sum", scenario: "Fixed window-la rendu condition (distinct + sum) maintain", companies: "Amazon",
    question: "<p>Array <code>nums</code> and <code>k</code>. Length k irundhu, ella elements-um distinct-a irukka subarrays-la max sum enna? Edhuvum illana 0.</p>",
    example: "Input: nums = [1,5,4,2,9,9,9], k = 3\nOutput: 15\nWhy: [5,4,2]=11, [4,2,9]=15, [2,9,9] distinct illa",
    approach: "<ol><li>Fixed window size k. Sum + freq map maintain pannu.</li><li>Window full aana (size k) map.size() == k na ellam distinct, sum-a candidate aakku.</li><li>Sum overflow: values 10^5 * k 10^5 = 10^10, so <code>long</code>.</li><li><b>Dry run:</b> [1,5,4] distinct sum 10; [5,4,2] 11; [4,2,9] 15; [2,9,9] map size 2 skip; [9,9,9] skip. Best 15.</li></ol>",
    code: `long maximumSubarraySum(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    long sum = 0, best = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i];
        freq.merge(nums[i], 1, Integer::sum);
        if (i >= k) {                                    // outgoing element
            int out = nums[i - k];
            sum -= out;
            if (freq.merge(out, -1, Integer::sum) == 0) freq.remove(out);
        }
        if (i >= k - 1 && freq.size() == k) best = Math.max(best, sum);
    }
    return best;
}`,
    time: "O(n)", space: "O(k)",
  },
  {
    no: 25, title: "Grumpy Bookstore Owner", source: "LeetCode 1052", difficulty: "Medium", pattern: "fixed window on 'extra gain'", scenario: "Base answer + best fixed window bonus",
    question: "<p><code>customers[i]</code> = i-th minute customers, <code>grumpy[i] = 1</code> na owner grumpy, andha customers unhappy. Owner oru thadava <code>minutes</code> continuous minutes grumpy illaama irukka mudiyum. Max satisfied customers?</p>",
    example: "Input: customers = [1,0,1,2,1,1,7,5], grumpy = [0,1,0,1,0,1,0,1], minutes = 3\nOutput: 16\nWhy: base 1+1+1+7 = 10, last 3 minutes trick -> extra 1+5 = 6",
    approach: "<ol><li>Grumpy illaadha minutes customers eppovume satisfied: adhu <code>base</code>.</li><li>Trick use pannaa extra kedaikkradhu = window-la irukka grumpy minutes customers. Andha 'extra' oda max fixed window (size minutes) kandupidi.</li><li>Answer = base + maxExtra.</li><li><b>Dry run:</b> extra windows: [1..3] 0+2=2... [5..7] 1+5=6 max. 10 + 6 = 16.</li></ol>",
    code: `int maxSatisfied(int[] customers, int[] grumpy, int minutes) {
    int base = 0, extra = 0, best = 0;
    for (int i = 0; i < customers.length; i++) {
        if (grumpy[i] == 0) base += customers[i];
        else extra += customers[i];                          // window-la gain
        if (i >= minutes && grumpy[i - minutes] == 1) extra -= customers[i - minutes];
        best = Math.max(best, extra);
    }
    return base + best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 26, title: "Frequency of the Most Frequent Element", source: "LeetCode 1838", difficulty: "Medium", pattern: "sort + variable window (cost formula)", scenario: "Sort panni window cost = max * len - sum", companies: "Amazon, Google",
    question: "<p>Array <code>nums</code> and <code>k</code>. Oru operation-la edhaavadhu element-a +1 pannalaam, atmost k operations. Apram most frequent element-oda max frequency enna?</p>",
    example: "Input: nums = [1,2,4], k = 5\nOutput: 3\nWhy: 1 -> 4 (3 ops), 2 -> 4 (2 ops): [4,4,4]",
    approach: "<ol><li>Increase mattum pannalaam, so target value window-oda max-a irukkanum. Sort pannaa window-oda max = <code>nums[right]</code>.</li><li>Window-la ellaathayum nums[right] aakka cost = <code>nums[right] * len - windowSum</code>. Idhu &gt; k aana left shrink.</li><li>Overflow: 10^5 * 10^5 -&gt; <code>long</code> use pannu.</li><li><b>Dry run</b> [1,2,4]: right=2, cost = 4*3 - 7 = 5 &lt;= 5 -&gt; len 3.</li></ol>",
    code: `int maxFrequency(int[] nums, int k) {
    Arrays.sort(nums);
    long sum = 0;
    int left = 0, best = 0;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while ((long) nums[right] * (right - left + 1) - sum > k) {
            sum -= nums[left++];                 // cost adhigam -> shrink
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n log n) (sort)", space: "O(1) extra",
  },
  {
    no: 27, title: "Repeated DNA Sequences", source: "LeetCode 187", difficulty: "Medium", pattern: "fixed window + hashing", scenario: "Fixed length substrings-a hash panni repeat kandupidi", companies: "Amazon, LinkedIn",
    question: "<p>DNA string <code>s</code> ('A','C','G','T'). Oru thadavaikku mela varra ella 10-letter substrings-um return pannanum.</p>",
    example: "Input: s = \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\"\nOutput: [\"AAAAACCCCC\",\"CCCCCAAAAA\"]",
    approach: "<ol><li>Simple: ovvoru 10-length substring-um HashSet-la podu, already irundha result set-la add. O(10n).</li><li><b>Rolling hash version:</b> ovvoru letter-um 2 bits (A=0, C=1, G=2, T=3). 10 letters = 20 bits. Slide pannum podhu <code>hash = ((hash &lt;&lt; 2) | code) &amp; mask</code>: pazhaya letter thaana veliya poidum. Ovvoru step O(1).</li><li><b>Dry run:</b> \"AAAAACCCCC\" index 0-la first, index 10-la thirumba -&gt; add.</li></ol>",
    code: `List<String> findRepeatedDnaSequences(String s) {
    int[] code = new int[128];
    code['C'] = 1; code['G'] = 2; code['T'] = 3;
    Set<Integer> seen = new HashSet<>();
    Set<String> res = new HashSet<>();
    int hash = 0, mask = (1 << 20) - 1;
    for (int i = 0; i < s.length(); i++) {
        hash = ((hash << 2) | code[s.charAt(i)]) & mask;   // pudhu letter in, 11th letter out
        if (i >= 9 && !seen.add(hash)) res.add(s.substring(i - 9, i + 1));
    }
    return new ArrayList<>(res);
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 28, title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit", source: "LeetCode 1438", difficulty: "Medium", pattern: "variable window + two monotonic deques", scenario: "Window-oda max and min O(1)-la venum", companies: "Google, Uber, Amazon",
    question: "<p>Array <code>nums</code> and <code>limit</code>. Subarray-la edha rendu elements-oda absolute difference-um &lt;= limit irukkanum (adhaavadhu max - min &lt;= limit). Longest length?</p>",
    example: "Input: nums = [8,2,4,7], limit = 4\nOutput: 2\nWhy: [2,4] (diff 2) or [4,7] (diff 3)",
    approach: "<ol><li>Variable window, condition <code>max - min &lt;= limit</code>. Aana window max/min eppadi fast-a? Shrink pannum podhu max veliya poachunaa?</li><li><b>Two deques:</b> <code>maxQ</code> decreasing (front = max), <code>minQ</code> increasing (front = min). Values store pannrom.</li><li>Invalid aana left element front-la irundha poll pannu, left++.</li><li><b>Dry run:</b> [8] ok; [8,2] diff 6 -&gt; shrink, left=1; [2,4] ok len 2; [2,4,7] diff 5 -&gt; shrink -&gt; [4,7] len 2. Answer 2.</li><li>TreeMap kooda use pannalaam: O(n log n).</li></ol>",
    code: `int longestSubarray(int[] nums, int limit) {
    Deque<Integer> maxQ = new ArrayDeque<>(), minQ = new ArrayDeque<>();
    int left = 0, best = 0;
    for (int right = 0; right < nums.length; right++) {
        int x = nums[right];
        while (!maxQ.isEmpty() && maxQ.peekLast() < x) maxQ.pollLast();
        while (!minQ.isEmpty() && minQ.peekLast() > x) minQ.pollLast();
        maxQ.offerLast(x);
        minQ.offerLast(x);
        while (maxQ.peekFirst() - minQ.peekFirst() > limit) {   // invalid -> shrink
            if (maxQ.peekFirst() == nums[left]) maxQ.pollFirst();
            if (minQ.peekFirst() == nums[left]) minQ.pollFirst();
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n) amortized", space: "O(n)",
  },
  {
    no: 29, title: "Subarray Sum Equals K", source: "LeetCode 560", difficulty: "Medium", pattern: "prefix sum + HashMap (window fail aagura case)", scenario: "Negative numbers irukkum podhu sliding window work aagaadhu", mustDo: true, companies: "Meta, Amazon, Google, Microsoft",
    question: "<p>Integer array <code>nums</code> (negative-um irukkalaam) and <code>k</code>. Sum exactly k irukka subarrays count enna?</p>",
    example: "Input: nums = [1,-1,1,1], k = 2\nOutput: 2\nWhy: [1,1] (index 2..3) and [1,-1,1,1]",
    approach: "<ol><li><b>Yen window fail:</b> negative irundhaa right add pannaa sum korayalaam, left remove pannaa yeralaam. 'Invalid aana shrink' nu decide panna monotonic property illa.</li><li><b>Prefix sum:</b> sum(i+1..j) = pre[j] - pre[i] = k na pre[i] = pre[j] - k. Ovvoru j-kum, munnaadi <code>pre - k</code> evlo thadava vandhuchu nu HashMap-la paaru.</li><li><code>map.put(0, 1)</code> first: index 0-la irundhu start aagura subarrays-ku.</li><li><b>Dry run</b> k=2: pre 1 (need -1: 0), pre 0 (need -2: 0), pre 1 (need -1: 0), pre 2 (need 0: 1 thadava... map {0:2? }) -&gt; map-la 0 rendu thadava (start + after index 1) -&gt; +2. Answer 2.</li></ol>",
    code: `int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    freq.put(0, 1);                          // empty prefix
    int pre = 0, count = 0;
    for (int x : nums) {
        pre += x;
        count += freq.getOrDefault(pre - k, 0);
        freq.merge(pre, 1, Integer::sum);
    }
    return count;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Interviewer 'sliding window use pannalaamaa?' nu kettaa: ellaam non-negative na mattum dhaan (problem 18 maadhiri). Negative irundhaa prefix sum + HashMap.",
  },

  /* ======================= HARD ======================= */
  {
    no: 30, title: "Sliding Window Maximum", source: "LeetCode 239", difficulty: "Hard", pattern: "monotonic deque", scenario: "Fixed window-oda max ovvoru step-layum O(1)", mustDo: true, companies: "Amazon, Google, Microsoft, Flipkart, Zoho",
    question: "<p>Array <code>nums</code> and <code>k</code>. Size k window left-la irundhu right-ku oru oru step move aagudhu. Ovvoru position-layum window max-a array-a return pannanum.</p>",
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3,3,5,5,6,7]",
    approach: "<ol><li><b>Brute force:</b> ovvoru window-kum k elements scan: O(n*k). Max-heap: O(n log n), stale entries lazy remove.</li><li><b>Monotonic deque:</b> deque-la <b>index</b> store pannrom, values decreasing order-la. Front = current window max.</li><li>Pudhu element x vandhaa, back-la x-a vida chinna elements ellam pop: avanga eppovume max aaga mudiyaadhu (x avangala vida late-a pogum, periyadhum kooda). Cinema queue-la unga munnaadi kuttaiya irukkuravanga unga pinnaadi irundha theriyave maattaanga maadhiri.</li><li>Front index window-ku veliya (<code>&lt;= i - k</code>) poachunaa poll.</li><li><b>Dry run:</b> i=0 [1]; i=1 3 &gt; 1 pop -&gt; [3]; i=2 [3,-1] -&gt; out 3; i=3 [3,-1,-3] -&gt; 3; i=4 5 pops all, 3 index 1 already out -&gt; [5] -&gt; 5; i=5 [5,3] -&gt; 5; i=6 6 pops -&gt; 6; i=7 -&gt; 7.</li><li>Ovvoru index max oru push, oru pop: O(n) total.</li></ol>",
    code: `int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] res = new int[n - k + 1];
    Deque<Integer> dq = new ArrayDeque<>();          // indices, values decreasing
    for (int i = 0; i < n; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();     // window-ku veliya
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast(); // chinnavanga useless
        dq.offerLast(i);
        if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
    }
    return res;
}`,
    time: "O(n)", space: "O(k)",
    followUp: "Window minimum kettaa comparison-a reverse pannu (increasing deque). Stream-la data vandhaalum idhey deque work aagum.",
  },
  {
    no: 31, title: "Minimum Window Substring", source: "LeetCode 76", difficulty: "Hard", pattern: "variable window + need map + matched counter", scenario: "Shortest window containing all chars of t (duplicates-oda)", mustDo: true, companies: "Meta, Amazon, Google, Microsoft, Uber",
    question: "<p>Strings <code>s</code> and <code>t</code>. t-oda ella characters-um (duplicates count-oda) irukka s-oda smallest substring return pannanum. Illana \"\".</p>",
    example: "Input: s = \"ADOBECODEBANC\", t = \"ABC\"\nOutput: \"BANC\"",
    approach: "<ol><li><b>Brute force:</b> ella substrings-um check: O(n^2 * charset).</li><li><code>need[c]</code> = t-la c evlo thadava venum. <code>missing</code> = innum evlo chars venum (t.length()-la start).</li><li>Right add: <code>need[c] &gt; 0</code> aa irundhaa adhu useful char, <code>missing--</code>. Apram <code>need[c]--</code> (extra chars negative aagum).</li><li><code>missing == 0</code> aana window valid: answer update panni, left shrink. Left char-oda need 0 -&gt; 1 aana adhu thevaiyaana char poachu, missing++, loop stop.</li><li><b>Dry run:</b> right=5 \"ADOBEC\" valid (len 6). Shrink: 'A' remove -&gt; missing 1. ... right=10 'A' -&gt; valid \"DOBECODEBA\", shrink till \"CODEBA\" ... right=12 'C' -&gt; shrink till \"BANC\" len 4. Answer \"BANC\".</li><li>Answer-a ovvoru thadavaiyum substring pannaama start, length mattum save pannu.</li></ol>",
    code: `String minWindow(String s, String t) {
    if (t.length() > s.length()) return "";
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int left = 0, missing = t.length(), bestStart = 0, bestLen = Integer.MAX_VALUE;
    for (int right = 0; right < s.length(); right++) {
        if (need[s.charAt(right)]-- > 0) missing--;        // useful char kedaichudhu
        while (missing == 0) {                              // valid -> shrink
            if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
            if (++need[s.charAt(left++)] > 0) missing++;    // thevaiyaana char poachu
        }
    }
    return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
}`,
    time: "O(|s| + |t|)", space: "O(128)",
    followUp: "s romba perusu, t chinnadhu na 'filtered s' (t-la irukka chars mattum index-oda) mela window ottalaam. Subsequence version (LeetCode 727) DP / two pointer.",
  },
  {
    no: 32, title: "Subarrays with K Different Integers", source: "LeetCode 992", difficulty: "Hard", pattern: "exactly K = atMost(K) - atMost(K-1)", scenario: "Exactly K distinct subarrays count", mustDo: true, companies: "Amazon, Google",
    question: "<p>Array <code>nums</code> and <code>k</code>. Exactly k different integers irukka subarrays count enna? <code>1 &lt;= nums[i] &lt;= n</code>.</p>",
    example: "Input: nums = [1,2,1,2,3], k = 2\nOutput: 7\nWhy: [1,2],[2,1],[1,2],[2,3],[1,2,1],[2,1,2],[1,2,1,2]",
    approach: "<ol><li>Exactly k direct-a window-la count panna kashtam: oru window valid aana kooda, left-a konjam shrink pannaalum valid-a irukkalaam.</li><li><b>Trick:</b> atMost(k) - atMost(k-1). atMost-la ovvoru right-kum <code>right - left + 1</code> add.</li><li>Values 1..n, so HashMap badhula <code>int[n+1]</code> count array: fast.</li><li><b>Dry run:</b> atMost(2) = 12 (15 - 3 subarrays with 3 distinct: [1,2,1,2,3],[2,1,2,3],[1,2,3]), atMost(1) = 5 (singles). 12 - 5 = 7.</li></ol>",
    code: `int subarraysWithKDistinct(int[] nums, int k) {
    return atMostK(nums, k) - atMostK(nums, k - 1);
}
int atMostK(int[] nums, int k) {
    int[] count = new int[nums.length + 1];
    int left = 0, distinct = 0, res = 0;
    for (int right = 0; right < nums.length; right++) {
        if (count[nums[right]]++ == 0) distinct++;
        while (distinct > k) {
            if (--count[nums[left++]] == 0) distinct--;
        }
        res += right - left + 1;                 // right-la mudiyura subarrays
    }
    return res;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 33, title: "Shortest Subarray with Sum at Least K", source: "LeetCode 862", difficulty: "Hard", pattern: "prefix sum + monotonic deque", scenario: "Negative numbers + shortest window (209-oda hard version)", companies: "Google, Amazon, Goldman Sachs",
    question: "<p>Array <code>nums</code> (negative irukkalaam) and <code>k</code>. Sum &gt;= k irukka shortest non-empty subarray length? Illana -1.</p>",
    example: "Input: nums = [2,-1,2], k = 3\nOutput: 3",
    approach: "<ol><li>Problem 13 window inga fail: negative irundhaa left shrink pannaa sum yeralaam.</li><li>Prefix sums <code>P</code>. Subarray (i, j] sum = P[j] - P[i] &gt;= k, j - i minimum venum.</li><li>Deque-la prefix indices increasing P order-la. Ovvoru j-kum: front-la <code>P[j] - P[front] &gt;= k</code> aana answer update, front poll (adhukku mela adhu better answer kudukkaadhu: j innum perusaa dhaan aagum).</li><li>Back-la <code>P[back] &gt;= P[j]</code> aana pop: j late-um, smaller prefix-um, so back eppovume worse.</li><li><b>Dry run</b> P = [0,2,1,3]: j=1 dq [0,1]; j=2 P=1 &lt;= P[1]=2 pop 1 -&gt; [0,2]; j=3 P=3, 3-0 &gt;= 3 -&gt; len 3, poll 0; 3-1 = 2 no. Answer 3.</li><li>Prefix sum-ku <code>long</code>: overflow avoid.</li></ol>",
    code: `int shortestSubarray(int[] nums, int k) {
    int n = nums.length, best = Integer.MAX_VALUE;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    Deque<Integer> dq = new ArrayDeque<>();
    for (int j = 0; j <= n; j++) {
        while (!dq.isEmpty() && pre[j] - pre[dq.peekFirst()] >= k) {
            best = Math.min(best, j - dq.pollFirst());     // valid -> front use panni poll
        }
        while (!dq.isEmpty() && pre[dq.peekLast()] >= pre[j]) dq.pollLast();
        dq.offerLast(j);
    }
    return best == Integer.MAX_VALUE ? -1 : best;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 34, title: "Sliding Window Median", source: "LeetCode 480", difficulty: "Hard", pattern: "fixed window + two heaps / TreeSet", scenario: "Window median: order statistics maintain", companies: "Google, Amazon, Meta",
    question: "<p>Array <code>nums</code> and <code>k</code>. Ovvoru size-k window-kum median return pannanum (k even na middle rendu average, double).</p>",
    example: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [1.0,-1.0,-1.0,3.0,5.0,6.0]",
    approach: "<ol><li><b>Brute force:</b> ovvoru window sort: O(n k log k).</li><li><b>Two TreeSets</b> (index-a store, value-by compare, duplicates handle aaga index tie-break): <code>low</code> = chinna half, <code>high</code> = periya half. low.size() == high.size() or +1.</li><li>Add: low-la podu, low max-a high-ku move, size balance. Remove: endha set-la irukko adhula irundhu remove (TreeSet remove O(log k), PriorityQueue remove O(k)).</li><li>Median: k odd na low.last(), even na (low.last() + high.first()) / 2.0. Overflow avoid panna double-a convert panni add.</li><li><b>Dry run:</b> [1,3,-1] -&gt; low {-1,1}, high {3} -&gt; 1. Remove 1, add -3 -&gt; sorted [-3,-1,3] -&gt; -1 ...</li></ol>",
    code: `double[] medianSlidingWindow(int[] nums, int k) {
    Comparator<Integer> cmp = (a, b) -> nums[a] != nums[b] ? Integer.compare(nums[a], nums[b]) : a - b;
    TreeSet<Integer> low = new TreeSet<>(cmp), high = new TreeSet<>(cmp);
    double[] res = new double[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        if (i >= k && !low.remove(i - k)) high.remove(i - k);   // outgoing index
        low.add(i);
        high.add(low.pollLast());                 // low-oda max high-ku
        if (high.size() > low.size()) low.add(high.pollFirst()); // balance
        if (i >= k - 1) {
            res[i - k + 1] = k % 2 == 1 ? nums[low.last()]
                : ((double) nums[low.last()] + nums[high.first()]) / 2.0;
        }
    }
    return res;
}`,
    time: "O(n log k)", space: "O(k)",
    followUp: "Find Median from Data Stream (LeetCode 295) idhoda no-removal version: rendu PriorityQueue podhum.",
  },
  {
    no: 35, title: "Substring with Concatenation of All Words", source: "LeetCode 30", difficulty: "Hard", pattern: "word-level sliding window (wordLen offsets)", scenario: "Window step = oru word, char illa", companies: "Amazon, Microsoft",
    question: "<p>String <code>s</code> and same length words array <code>words</code>. Ella words-um (any order, duplicates count-oda) exactly ore thadava concatenate aagi s-la start aagura ella index-um return pannanum.</p>",
    example: "Input: s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]\nOutput: [0,9]",
    approach: "<ol><li><b>Brute force:</b> ovvoru index-layum words count map build panni check: O(n * m * w).</li><li><b>Window:</b> word length w. Start offset 0..w-1 ovvonnukkum, s-a w-size chunks-a paaru, chunks mela variable window ottu.</li><li>Chunk words map-la illa na window reset. Irundhaa window count++; adhu need-a vida adhigam aana left-la irundhu words remove. Window-la exactly m words aana left index answer.</li><li><b>Dry run</b> offset 0: \"bar\",\"foo\" -&gt; count 2 -&gt; add 0. \"the\" illa -&gt; reset. offset 0 continue: \"foo\",\"bar\" at 9 -&gt; add 9.</li></ol>",
    code: `List<Integer> findSubstring(String s, String[] words) {
    List<Integer> res = new ArrayList<>();
    int w = words[0].length(), m = words.length, n = s.length();
    Map<String, Integer> need = new HashMap<>();
    for (String word : words) need.merge(word, 1, Integer::sum);
    for (int off = 0; off < w; off++) {
        Map<String, Integer> win = new HashMap<>();
        int left = off, count = 0;
        for (int right = off; right + w <= n; right += w) {
            String word = s.substring(right, right + w);
            if (!need.containsKey(word)) { win.clear(); count = 0; left = right + w; continue; }
            win.merge(word, 1, Integer::sum);
            count++;
            while (win.get(word) > need.get(word)) {          // adhigama vandhuchu -> shrink
                win.merge(s.substring(left, left + w), -1, Integer::sum);
                left += w;
                count--;
            }
            if (count == m) res.add(left);
        }
    }
    return res;
}`,
    time: "O(n * w)", space: "O(m * w)",
  },
]);
