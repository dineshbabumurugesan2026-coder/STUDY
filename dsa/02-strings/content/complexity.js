/* Strings complexity: Longest Palindromic Substring (expand around center) + String immutability cost */
DSAKit.complexity({
  time: "O(n²)",
  space: "O(1)",
  curve: "n2",
  cases: { Best: "O(n)", Average: "O(n²)", Worst: "O(n²)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> counter-a paarunga. <code>\"babad\"</code>, <code>\"cbbd\"</code> maadhiri string-la ovvoru center-um 1-2 step-la mismatch aagi nikkum, so ops metha-va yerum. Aana <code>\"aaaa\"</code> (worst case) scenario-la ovvoru center-um edge varaikkum virinjikitte pogum, counter vegama yerum: adhu dhaan n². <b>Space</b> chart flat-a irukkum: <code>l</code>, <code>r</code>, <code>start</code>, <code>maxLen</code> maadhiri few variables mattum dhaan, n valarndhaalum maaradhu.</p>",
  why: "<ol>"
    + "<li><b>Outer loop:</b> <code>for (int i = 0; i &lt; n; i++)</code> n times odudhu. Ovvoru i-kum rendu expand call: odd center <code>(i, i)</code>, even center <code>(i, i + 1)</code>. Total <b>2n - 1 centers</b> (n odd + n-1 even). n = 4-ku 7 centers.</li>"
    + "<li><b>Oru expand evlo step?</b> Center-la irundhu left edge or right edge varaikkum dhaan virikka mudiyum. So oru center-ku max <code>min(i, n-1-i) + 1</code> steps, adhu atmost n/2. Mismatch vandha udane stop aagidum.</li>"
    + "<li><b>Worst case (all same, <code>\"aaaa…\"</code>):</b> mismatch eppovum varaadhu, ovvoru center-um edge varaikkum pogum. Odd centers sum = 1 + 2 + … + n/2 + … + 2 + 1 ≈ <code>n²/4</code>, even centers-um ≈ <code>n²/4</code>. Total ≈ <code>n²/2</code> comparisons → <b>O(n²)</b>.</li>"
    + "<li><b>Visual-oda numbers:</b> all-same string-ku measured ops: n = 8 → 230, n = 16 → 710, n = 32 → 2438, n = 64 → 8966. n double aana ops kitta thatta <b>4 madangu</b> (2438 → 8966 ≈ 3.7x) aagudhu, adhu dhaan n² signature. Ovvoru match-kum ~4 ops count aagudhu (condition check 2 + <code>l--</code>, <code>r++</code>), adhanala ops ≈ 2n².</li>"
    + "<li><b>Best case:</b> ella char-um distinct (<code>\"abcd\"</code>): ovvoru expand-um first compare-laye mismatch, so ovvoru center-um O(1) → total <b>O(n)</b>. Average random string-la palindromes chinna-dhaa irukkum, aana guarantee illa, interview-la worst case <b>O(n²)</b> nu dhaan sollanum.</li>"
    + "<li><b>Last line:</b> <code>s.substring(start, start + maxLen)</code> oru copy edukkum, O(maxLen) ≤ O(n). Loop-ku veliya oru murai mattum, so total maaradhu.</li>"
    + "<li><b>Java String immutability cost (interview favourite):</b> Java-la <code>String</code> immutable. <code>res = res + c</code> panna old string maaradhu; pudhu char array allocate panni ella old chars-um copy aagum. Loop-la n times panna copies = 1 + 2 + … + n = <code>n(n+1)/2</code> → <b>O(n²)</b> time and garbage. Cinema ticket counter-la ovvoru pudhu aal vandhaalum full queue-a pudhu hall-ku shift pannra maadhiri!<pre class=\"kit-code\"><code>// O(n²): ovvoru + -um full copy\nString slow(String s) {\n    String res = \"\";\n    for (int i = 0; i &lt; s.length(); i++) res = res + s.charAt(i);\n    return res;\n}\n\n// O(n): StringBuilder oru resizable char buffer, amortized O(1) append\nString fast(String s) {\n    StringBuilder sb = new StringBuilder();\n    for (int i = 0; i &lt; s.length(); i++) sb.append(s.charAt(i));\n    return sb.toString();\n}</code></pre><code>StringBuilder</code> capacity theernja dhaan double aagum (ArrayList maadhiri), so n appends-ku total copy O(n). Rule: loop-kulla string build pannanum-na eppovum <code>StringBuilder</code>. Oru line-la <code>a + b + c</code> mattum-na compiler-e optimize pannidum, problem illa.</li>"
    + "</ol>",
  spaceWhy: "<p>Expand around center-la extra memory: <code>n</code>, <code>start</code>, <code>maxLen</code>, <code>i</code>, <code>len1/len2/len</code>, expand-kulla <code>l</code>, <code>r</code>. Ivlo dhaan, n = 4 aanaalum n = 10⁶ aanaalum same count, so <b>O(1) extra space</b> (visual-la space ~6-8 units flat). <code>expand</code> recursive illa, loop dhaan, so call stack depth 1 mattum. Final <code>substring</code> return pannra answer string O(n) edukkum, aana adhu output; extra working space-la count panna maattom.</p>"
    + "<p>Compare: DP approach <code>boolean[][] dp = new boolean[n][n]</code> vechu O(n²) space edukkum. n = 1000-ku 10 lakh cells! Same O(n²) time-ku expand O(1) space-la mudikkudhu, adhanala interview-la expand dhaan preferred.</p>",
  table: [
    { approach: "Brute force (ella substring + palindrome check)", time: "O(n³)", space: "O(1)", note: "n² substrings × O(n) check. Interview-la starting point-a sollunga, aana n = 1000-ku 10⁹ ops, TLE." },
    { approach: "DP table dp[i][j]", time: "O(n²)", space: "O(n²)", note: "dp[i][j] = s[i]==s[j] && dp[i+1][j-1]. Logic clear, aana n×n table memory waste." },
    { approach: "Expand around center", time: "O(n²)", space: "O(1)", note: "2n-1 centers, ovvonnum virikkum. Interview-la best choice: simple + O(1) space." },
    { approach: "Manacher's algorithm", time: "O(n)", space: "O(n)", note: "Mirror info reuse panni re-expand avoid pannum. Follow-up-la peru sonna podhum, code rare-a kekpaanga." },
    { approach: "String build: s = s + c in loop", time: "O(n²)", space: "O(n²) garbage", note: "Immutable String, ovvoru + -um full copy. Avoid pannunga." },
    { approach: "String build: StringBuilder.append", time: "O(n)", space: "O(n)", note: "Amortized O(1) append. Loop-la string build-ku idhu dhaan." },
  ],
  makeInput: (n) => ({ s: "a".repeat(n) }),
  sizes: [2, 4, 8, 16, 32, 64],
});
