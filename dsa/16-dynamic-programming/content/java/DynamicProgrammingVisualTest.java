public class DynamicProgrammingVisualTest {
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError("FAIL: " + what);
        System.out.println("PASS: " + what);
    }

    static String lcs(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1]; // row 0, col 0 = empty string = 0
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1))
                    dp[i][j] = dp[i - 1][j - 1] + 1;   // match: diagonal + 1
                else
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); // skip one
            }
        }
        // backtrack: dp[m][n]-la irundhu actual subsequence build pannrom
        StringBuilder sb = new StringBuilder();
        int i = m, j = n;
        while (i > 0 && j > 0) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                sb.append(text1.charAt(i - 1)); i--; j--;
            } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
            else j--;
        }
        return sb.reverse().toString(); // length = dp[m][n]
    }

    public static void main(String[] args) {
        check(lcs("ABCD", "BAD").equals("AD"), "normal strings ABCD vs BAD -> \"AD\" (length 2; \"BD\" is also valid, tie-break picks AD)");
        check(lcs("ABC", "XYZ").equals(""), "no common char -> \"\" (length 0)");
        check(lcs("ABC", "ABC").equals("ABC"), "identical strings -> \"ABC\" (length 3)");
        check(lcs("abcde", "ace").equals("ace"), "LeetCode 1143 example -> \"ace\"");
        check(lcs("", "abc").equals(""), "empty string -> \"\"");
    }
}
