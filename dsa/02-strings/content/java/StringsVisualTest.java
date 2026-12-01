public class StringsVisualTest {
    static String longestPalindrome(String s) {
        int n = s.length();
        if (n < 2) return s;               // empty / single char: adhuve answer
        int start = 0, maxLen = 1;
        for (int i = 0; i < n; i++) {
            int len1 = expand(s, i, i);     // odd: center oru char
            int len2 = expand(s, i, i + 1); // even: center rendu char
            int len = Math.max(len1, len2);
            if (len > maxLen) {
                maxLen = len;
                start = i - (len - 1) / 2;  // center-la irundhu left edge
            }
        }
        return s.substring(start, start + maxLen);
    }

    static int expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
            l--;                            // match aachu, rendu pakkamum virichu
            r++;
        }
        return r - l - 1;                   // l, r ippo oru step thaandi irukku
    }

    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    public static void main(String[] args) {
        check(longestPalindrome("babad").equals("bab"), "scenario 1: babad -> bab");
        check(longestPalindrome("cbbd").equals("bb"), "scenario 2: cbbd -> bb (even center)");
        check(longestPalindrome("aaaa").equals("aaaa"), "scenario 3: aaaa -> aaaa (worst case)");
        check(longestPalindrome("").equals(""), "empty string -> empty");
        check(longestPalindrome("x").equals("x"), "single char -> x");
        check(longestPalindrome("forgeeksskeegfor").equals("geeksskeeg"), "long even palindrome");
    }
}
