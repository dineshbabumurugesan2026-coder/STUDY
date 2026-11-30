import java.util.*;

public class StringsTemplateTest {
    // ---------- Template: two pointer palindrome check (alphanumeric mattum, case ignore) ----------
    static boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            char a = s.charAt(left), b = s.charAt(right);
            if (!Character.isLetterOrDigit(a)) { left++; continue; }   // junk char-a skip pannu
            if (!Character.isLetterOrDigit(b)) { right--; continue; }
            if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false;
            left++;
            right--;
        }
        return true;
    }

    // ---------- Template: frequency array (lowercase a-z) ----------
    static int[] countFreq(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;   // 'c' - 'a' = 2 -> index 2
        return freq;
    }

    // ---------- Immutability: StringBuilder ----------
    static String repeatJoin(String[] words) {
        StringBuilder sb = new StringBuilder();
        for (String w : words) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(w);                       // += pannaa ovvoru murai-yum pudhu String, O(n^2)
        }
        return sb.toString();
    }

    // ---------- 1. Frequency array: Valid Anagram ----------
    static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int f : freq) if (f != 0) return false;
        return true;
    }

    // ---------- 1b. Group Anagrams (count key) ----------
    static List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String w : strs) {
            int[] freq = new int[26];
            for (char c : w.toCharArray()) freq[c - 'a']++;
            String key = Arrays.toString(freq);            // "[1, 0, 0, ...]" maadhiri key
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }

    // ---------- 2. Expand around center ----------
    static String longestPalindrome(String s) {
        if (s.isEmpty()) return "";
        int start = 0, best = 1;
        for (int i = 0; i < s.length(); i++) {
            int odd = expand(s, i, i);        // "aba" maadhiri
            int even = expand(s, i, i + 1);   // "abba" maadhiri
            int len = Math.max(odd, even);
            if (len > best) { best = len; start = i - (len - 1) / 2; }
        }
        return s.substring(start, start + best);
    }

    static int expand(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;   // loop mudinjappo oru step extra poyirukkum
    }

    static int countPalindromes(String s) {
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            for (int[] c : new int[][]{{i, i}, {i, i + 1}}) {
                int left = c[0], right = c[1];
                while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
                    count++;
                    left--;
                    right++;
                }
            }
        }
        return count;
    }

    // ---------- 3. Sliding window: Minimum Window Substring ----------
    static String minWindow(String s, String t) {
        if (t.isEmpty() || s.length() < t.length()) return "";
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int missing = t.length(), left = 0, bestLen = Integer.MAX_VALUE, bestStart = 0;
        for (int right = 0; right < s.length(); right++) {
            if (need[s.charAt(right)]-- > 0) missing--;          // useful char vandhuchu
            while (missing == 0) {                                // valid window, shrink pannu
                if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
                if (++need[s.charAt(left)] > 0) missing++;        // useful char poyiduchu
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }

    static int longestUniqueSubstring(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (last[c] >= left) left = last[c] + 1;   // repeat aana, left-a jump pannu
            last[c] = right;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    // ---------- 4. KMP ----------
    static int[] buildLps(String p) {
        int[] lps = new int[p.length()];
        int len = 0;   // ippo match aana prefix length
        for (int i = 1; i < p.length(); ) {
            if (p.charAt(i) == p.charAt(len)) lps[i++] = ++len;
            else if (len > 0) len = lps[len - 1];   // pinnaadi poga vendaam, chinna prefix try pannu
            else lps[i++] = 0;
        }
        return lps;
    }

    static int kmpSearch(String text, String pat) {
        if (pat.isEmpty()) return 0;
        int[] lps = buildLps(pat);
        int j = 0;
        for (int i = 0; i < text.length(); i++) {
            while (j > 0 && text.charAt(i) != pat.charAt(j)) j = lps[j - 1];
            if (text.charAt(i) == pat.charAt(j)) j++;
            if (j == pat.length()) return i - j + 1;
        }
        return -1;
    }

    static String shortestPalindrome(String s) {
        String combo = s + "#" + new StringBuilder(s).reverse();
        int[] lps = buildLps(combo);
        int keep = lps[combo.length() - 1];   // start-la irukkura longest palindrome prefix
        return new StringBuilder(s.substring(keep)).reverse() + s;
    }

    // ---------- 5. Rabin-Karp ----------
    static int rabinKarp(String text, String pat) {
        int n = text.length(), m = pat.length();
        if (m == 0) return 0;
        if (m > n) return -1;
        long MOD = 1_000_000_007L, BASE = 31, power = 1;
        for (int i = 1; i < m; i++) power = power * BASE % MOD;   // BASE^(m-1)
        long hp = 0, ht = 0;
        for (int i = 0; i < m; i++) {
            hp = (hp * BASE + pat.charAt(i)) % MOD;
            ht = (ht * BASE + text.charAt(i)) % MOD;
        }
        for (int i = 0; ; i++) {
            if (hp == ht && text.regionMatches(i, pat, 0, m)) return i;   // collision-a verify pannu
            if (i + m >= n) return -1;
            ht = (ht - text.charAt(i) * power % MOD + MOD) % MOD;        // left char remove
            ht = (ht * BASE + text.charAt(i + m)) % MOD;                 // right char add
        }
    }

    static List<String> repeatedDna(String s) {
        Set<Integer> seen = new HashSet<>();
        Set<String> ans = new HashSet<>();
        int hash = 0, mask = (1 << 20) - 1;
        for (int i = 0; i < s.length(); i++) {
            hash = ((hash << 2) | code(s.charAt(i))) & mask;   // 10 chars x 2 bits = 20 bits
            if (i >= 9 && !seen.add(hash)) ans.add(s.substring(i - 9, i + 1));
        }
        return new ArrayList<>(ans);
    }

    static int code(char c) { return c == 'A' ? 0 : c == 'C' ? 1 : c == 'G' ? 2 : 3; }

    // ---------- 6. Z-algorithm ----------
    static int[] zArray(String s) {
        int n = s.length();
        int[] z = new int[n];
        int l = 0, r = 0;
        for (int i = 1; i < n; i++) {
            if (i < r) z[i] = Math.min(r - i, z[i - l]);                 // box-kulla irundha reuse
            while (i + z[i] < n && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;
            if (i + z[i] > r) { l = i; r = i + z[i]; }
        }
        return z;
    }

    static int zSearch(String text, String pat) {
        if (pat.isEmpty()) return 0;
        String combo = pat + "$" + text;
        int[] z = zArray(combo);
        for (int i = pat.length() + 1; i < combo.length(); i++)
            if (z[i] == pat.length()) return i - pat.length() - 1;
        return -1;
    }

    // ---------- 7. Stack ----------
    static boolean validBrackets(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }

    static String decodeString(String s) {
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> stack = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) k = k * 10 + (c - '0');   // "12[" maadhiri multi-digit
            else if (c == '[') { counts.push(k); stack.push(cur); cur = new StringBuilder(); k = 0; }
            else if (c == ']') {
                StringBuilder prev = stack.pop();
                int times = counts.pop();
                for (int i = 0; i < times; i++) prev.append(cur);
                cur = prev;
            } else cur.append(c);
        }
        return cur.toString();
    }

    static String removeAdjacentDuplicates(String s) {
        StringBuilder sb = new StringBuilder();   // StringBuilder-a stack maadhiri use pannrom
        for (char c : s.toCharArray()) {
            int last = sb.length() - 1;
            if (last >= 0 && sb.charAt(last) == c) sb.deleteCharAt(last);
            else sb.append(c);
        }
        return sb.toString();
    }

    // ---------- 8. Parsing ----------
    static int myAtoi(String s) {
        int i = 0, n = s.length(), sign = 1;
        long num = 0;
        while (i < n && s.charAt(i) == ' ') i++;                    // leading spaces skip
        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) sign = s.charAt(i++) == '-' ? -1 : 1;
        while (i < n && Character.isDigit(s.charAt(i))) {
            num = num * 10 + (s.charAt(i++) - '0');
            if (sign * num > Integer.MAX_VALUE) return Integer.MAX_VALUE;   // overflow clamp
            if (sign * num < Integer.MIN_VALUE) return Integer.MIN_VALUE;
        }
        return (int) (sign * num);
    }

    static String reverseWords(String s) {
        String[] words = s.trim().split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]);
            if (i > 0) sb.append(' ');
        }
        return sb.toString();
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        // template
        check(isPalindrome("A man, a plan, a canal: Panama"), "palindrome with junk chars -> true");
        check(!isPalindrome("race a car"), "race a car -> false");
        check(isPalindrome(""), "empty string palindrome -> true");
        check(isPalindrome(".,"), "only junk -> true");
        check(countFreq("abca")[0] == 2 && countFreq("abca")[2] == 1, "freq of abca: a=2, c=1");
        check(repeatJoin(new String[]{"hi", "da", "machan"}).equals("hi da machan"), "StringBuilder join");
        check(repeatJoin(new String[]{}).equals(""), "StringBuilder join empty");

        // frequency
        check(isAnagram("anagram", "nagaram"), "anagram -> true");
        check(!isAnagram("rat", "car"), "rat/car -> false");
        check(isAnagram("", ""), "empty anagram -> true");
        check(!isAnagram("aab", "abb"), "duplicates differ -> false");
        check(groupAnagrams(new String[]{"eat", "tea", "tan", "ate", "nat", "bat"}).size() == 3, "group anagrams -> 3 groups");
        check(groupAnagrams(new String[]{""}).size() == 1, "group anagrams single empty -> 1 group");

        // expand around center
        String lp = longestPalindrome("babad");
        check(lp.equals("bab") || lp.equals("aba"), "longest palindrome babad -> bab/aba");
        check(longestPalindrome("cbbd").equals("bb"), "longest palindrome cbbd -> bb (even)");
        check(longestPalindrome("a").equals("a"), "single char -> a");
        check(longestPalindrome("").equals(""), "empty -> empty");
        check(countPalindromes("aaa") == 6, "count palindromes aaa -> 6");
        check(countPalindromes("abc") == 3, "count palindromes abc -> 3");

        // sliding window
        check(minWindow("ADOBECODEBANC", "ABC").equals("BANC"), "min window -> BANC");
        check(minWindow("a", "aa").equals(""), "min window impossible -> empty");
        check(minWindow("a", "a").equals("a"), "min window single -> a");
        check(longestUniqueSubstring("abcabcbb") == 3, "longest unique abcabcbb -> 3");
        check(longestUniqueSubstring("") == 0, "longest unique empty -> 0");
        check(longestUniqueSubstring("abba") == 2, "longest unique abba -> 2");

        // KMP
        check(Arrays.equals(buildLps("aabaaab"), new int[]{0, 1, 0, 1, 2, 2, 3}), "lps of aabaaab");
        check(kmpSearch("sadbutsad", "sad") == 0, "kmp sadbutsad/sad -> 0");
        check(kmpSearch("leetcode", "leeto") == -1, "kmp missing -> -1");
        check(kmpSearch("aaaab", "aab") == 2, "kmp overlap -> 2");
        check(kmpSearch("abc", "") == 0, "kmp empty pattern -> 0");
        check(shortestPalindrome("aacecaaa").equals("aaacecaaa"), "shortest palindrome aacecaaa");
        check(shortestPalindrome("abcd").equals("dcbabcd"), "shortest palindrome abcd");
        check(shortestPalindrome("").equals(""), "shortest palindrome empty");

        // Rabin-Karp
        check(rabinKarp("sadbutsad", "but") == 3, "rabin karp -> 3");
        check(rabinKarp("abc", "d") == -1, "rabin karp missing -> -1");
        check(rabinKarp("ab", "abc") == -1, "rabin karp pattern longer -> -1");
        check(rabinKarp("aaaab", "aab") == 2, "rabin karp overlap -> 2");
        List<String> dna = repeatedDna("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT");
        check(dna.size() == 2 && dna.contains("AAAAACCCCC") && dna.contains("CCCCCAAAAA"), "repeated DNA -> 2");
        check(repeatedDna("AAAAAAAAAAAAA").equals(List.of("AAAAAAAAAA")), "repeated DNA all A -> 1");
        check(repeatedDna("ACGT").isEmpty(), "repeated DNA short -> empty");

        // Z
        check(Arrays.equals(zArray("aabxaab"), new int[]{0, 1, 0, 0, 3, 1, 0}), "z array aabxaab");
        check(zSearch("sadbutsad", "but") == 3, "z search -> 3");
        check(zSearch("abc", "x") == -1, "z search missing -> -1");

        // stack
        check(validBrackets("()[]{}"), "valid brackets -> true");
        check(!validBrackets("(]"), "(] -> false");
        check(!validBrackets("(("), "(( -> false");
        check(validBrackets(""), "empty brackets -> true");
        check(decodeString("3[a]2[bc]").equals("aaabcbc"), "decode 3[a]2[bc]");
        check(decodeString("3[a2[c]]").equals("accaccacc"), "decode nested");
        check(decodeString("10[x]").equals("xxxxxxxxxx"), "decode multi-digit");
        check(removeAdjacentDuplicates("abbaca").equals("ca"), "remove adjacent dup -> ca");
        check(removeAdjacentDuplicates("").equals(""), "remove adjacent dup empty");

        // parsing
        check(myAtoi("   -42") == -42, "atoi -42");
        check(myAtoi("4193 with words") == 4193, "atoi 4193");
        check(myAtoi("-91283472332") == Integer.MIN_VALUE, "atoi overflow min");
        check(myAtoi("91283472332") == Integer.MAX_VALUE, "atoi overflow max");
        check(myAtoi("") == 0, "atoi empty -> 0");
        check(myAtoi("+-12") == 0, "atoi +- -> 0");
        check(reverseWords("  the sky  is blue ").equals("blue is sky the"), "reverse words");
        check(reverseWords("a").equals("a"), "reverse words single");
    }
}
