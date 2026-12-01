/* Strings: problem cards (Easy -> Medium -> Hard). Every scenario: two pointers, frequency array,
   hashing / mapping, stack, parsing, string arithmetic, sliding window, expand around center,
   KMP (LPS), Rabin-Karp rolling hash, Z-algorithm. */
DSAKit.problems([
  /* ===================== EASY ===================== */
  {
    no: 1, title: "Reverse String", source: "LeetCode 344", difficulty: "Easy", pattern: "two pointers (opposite ends)", scenario: "In-place reverse, extra space illama", companies: "Amazon, Microsoft, Zoho",
    question: "<p>Oru <code>char[] s</code> kudupaanga. Adha <b>in-place</b>-a reverse pannanum, O(1) extra memory mattum dhaan use pannalaam. Return edhuvum illa.</p>",
    example: "Input: s = ['h','e','l','l','o']\nOutput: ['o','l','l','e','h']",
    approach: "<ol><li>Brute force: pudhu array-la reverse order-la copy panni thirumba copy pannradhu. Idhu O(n) extra space, question allow pannala.</li><li>Optimal: <code>left = 0</code>, <code>right = n - 1</code>. Rendu position-um swap pannu, apram <code>left++</code>, <code>right--</code>. <code>left &lt; right</code> irukkra varaikkum.</li><li>Dry run 'hello': (0,4) swap → 'oellh', (1,3) swap → 'olleh', left=2 right=2 stop.</li><li>Idhu dhaan ella palindrome / reverse problems-kum base template.</li></ol>",
    code: `void reverseString(char[] s) {
    int left = 0, right = s.length - 1;
    while (left < right) {
        char tmp = s[left];      // rendu end-um swap pannu
        s[left] = s[right];
        s[right] = tmp;
        left++;
        right--;
    }
}`,
    time: "O(n)", space: "O(1)",
    followUp: "String (immutable) kudutha enna pannuvinga? toCharArray() panni reverse panni new String(...) return pannanum: adhu O(n) space aagum.",
  },
  {
    no: 2, title: "Valid Anagram", source: "LeetCode 242", difficulty: "Easy", pattern: "frequency array (26)", scenario: "Rendu string-la same characters same count-a irukka?", companies: "Amazon, Google, Microsoft, Bloomberg", mustDo: true,
    question: "<p>Rendu strings <code>s</code> and <code>t</code> kudupaanga (lowercase English letters). <code>t</code> enbadhu <code>s</code>-oda anagram-a (same letters, same count, order mattum vera) nu <code>true/false</code> return pannanum.</p>",
    example: "Input: s = \"anagram\", t = \"nagaram\"\nOutput: true\nWhy: rendulayum a=3, n=1, g=1, r=1, m=1",
    approach: "<ol><li>Brute force: rendu string-ayum sort panni compare. O(n log n), simple aana slow.</li><li>Optimal: length different-na udane false. <code>int[26] cnt</code> vechu, <code>s</code>-oda char-ku <code>++</code>, <code>t</code>-oda char-ku <code>--</code>. Kadaisila ella count-um 0 irundha anagram.</li><li>Yen array, HashMap illa? 26 fixed letters, array index access O(1) and hashing overhead illa.</li><li>Dry run s='ab', t='ba': i=0 → cnt[a]=1, cnt[b]=-1; i=1 → cnt[b]=0, cnt[a]=0. Ellam 0 → true.</li></ol>",
    code: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] cnt = new int[26];
    for (int i = 0; i < s.length(); i++) {
        cnt[s.charAt(i) - 'a']++;   // s-la vandha +1
        cnt[t.charAt(i) - 'a']--;   // t-la vandha -1
    }
    for (int c : cnt) if (c != 0) return false;
    return true;
}`,
    time: "O(n)", space: "O(1) (26 size array)",
    followUp: "Unicode characters irundha? int[26] work aagadhu, HashMap&lt;Character, Integer&gt; use pannunga.",
  },
  {
    no: 3, title: "Valid Palindrome", source: "LeetCode 125", difficulty: "Easy", pattern: "two pointers with skip", scenario: "Non-alphanumeric skip panni, case ignore panni palindrome check", companies: "Meta, Microsoft, Amazon", mustDo: true,
    question: "<p>Oru string <code>s</code>. Letters and digits mattum eduthu, uppercase-a lowercase-a maathi, adhu palindrome-a nu sollanum. Spaces, commas, colon ellam ignore.</p>",
    example: "Input: s = \"A man, a plan, a canal: Panama\"\nOutput: true\nWhy: clean panna 'amanaplanacanalpanama', idhu palindrome",
    approach: "<ol><li>Brute force: pudhu StringBuilder-la clean string build panni, reverse panni compare. O(n) extra space.</li><li>Optimal: <code>left</code>, <code>right</code> pointers. Left-la letter/digit illana <code>left++</code>, right-la illana <code>right--</code>. Rendum valid char-la nikkumbodhu <code>Character.toLowerCase</code> panni compare. Mismatch-na false.</li><li>Edge: empty string or ellame symbols (\" , . \") → true.</li><li>Dry run 'a,b a': left=0 'a', right=4 'a' match; left=1 ',' skip → 2 'b', right=3 ' ' skip → 2; left == right stop → true.</li></ol>",
    code: `boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        // letter/digit illadha char-a skip pannu
        while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
        while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
        if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) return false;
        left++;
        right--;
    }
    return true;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Oru character delete panna allow pannaa? Adhu Valid Palindrome II (card 14).",
  },
  {
    no: 4, title: "Longest Common Prefix", source: "LeetCode 14", difficulty: "Easy", pattern: "vertical scanning", scenario: "Pala strings-oda common start", companies: "Amazon, Google, Adobe", mustDo: true,
    question: "<p>Strings array <code>strs</code> kudupaanga. Ellathukkum common-a irukkra longest prefix return pannanum. Illana <code>\"\"</code>.</p>",
    example: "Input: strs = [\"flower\",\"flow\",\"flight\"]\nOutput: \"fl\"",
    approach: "<ol><li>Idea: first string-oda ovvoru column <code>i</code>-a edu. Matha ella string-layum adhe index-la adhe char irukka nu paaru (vertical scan).</li><li>Edhaavadhu string mudinjiduchu (<code>i &gt;= length</code>) or char different-na, <code>first.substring(0, i)</code> dhaan answer.</li><li>Loop full-a mudinja first string muzhusume prefix.</li><li>Dry run: i=0 'f' ellathulayum irukku, i=1 'l' irukku, i=2 'o' vs 'flight'-la 'i' → stop, answer 'fl'.</li><li>Alternative: array-a sort panni first and last string mattum compare pannalaam (O(S log n)).</li></ol>",
    code: `String longestCommonPrefix(String[] strs) {
    if (strs == null || strs.length == 0) return "";
    String first = strs[0];
    for (int i = 0; i < first.length(); i++) {
        char c = first.charAt(i);
        for (int j = 1; j < strs.length; j++) {
            // string mudinjidhu illa mismatch -> inga varaikkum dhaan prefix
            if (i >= strs[j].length() || strs[j].charAt(i) != c) return first.substring(0, i);
        }
    }
    return first;
}`,
    time: "O(S), S = ellaa chars total", space: "O(1)",
    followUp: "Queries romba vandha? Trie build panni root-la irundhu single-child path length dhaan LCP.",
  },
  {
    no: 5, title: "First Unique Character in a String", source: "LeetCode 387", difficulty: "Easy", pattern: "frequency array, two passes", scenario: "Count first, apram order-la scan", companies: "Amazon, Bloomberg, Goldman Sachs",
    question: "<p>String <code>s</code>-la oru dhadava mattum varra first character-oda index return pannanum. Illana <code>-1</code>.</p>",
    example: "Input: s = \"loveleetcode\"\nOutput: 2\nWhy: 'v' oru dhadava mattum, adhu index 2",
    approach: "<ol><li>Brute force: ovvoru char-kum full string scan panni count paakradhu O(n²).</li><li>Optimal: pass 1-la <code>int[26]</code> count. Pass 2-la left to right ponga, <code>cnt == 1</code> aana first index return.</li><li>Yen rendu pass? Count theriyaama 'unique' nu solla mudiyaadhu; order maintain panna second pass venum.</li></ol>",
    code: `int firstUniqChar(String s) {
    int[] cnt = new int[26];
    for (int i = 0; i < s.length(); i++) cnt[s.charAt(i) - 'a']++;
    for (int i = 0; i < s.length(); i++) {
        if (cnt[s.charAt(i) - 'a'] == 1) return i;   // first unique
    }
    return -1;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Stream of characters-la first non-repeating? Queue + count array (GFG classic).",
  },
  {
    no: 6, title: "Ransom Note", source: "LeetCode 383", difficulty: "Easy", pattern: "frequency array (supply vs demand)", scenario: "Oru string-la irundhu innoru string build panna mudiyuma", companies: "Microsoft, Apple",
    question: "<p><code>magazine</code>-la irukkra letters-a use panni (ovvoru letter oru dhadava dhaan) <code>ransomNote</code> ezhudha mudiyuma nu return pannanum.</p>",
    example: "Input: ransomNote = \"aab\", magazine = \"baa\"\nOutput: true",
    approach: "<ol><li>Magazine = kadai stock. Ovvoru letter-um <code>cnt[c]++</code>.</li><li>Note-oda ovvoru letter-kum <code>cnt[c]--</code>. Negative aana stock illa → false.</li><li>Dry run 'aa' vs 'ab': stock a=1,b=1; first 'a' → 0, second 'a' → -1 → false.</li></ol>",
    code: `boolean canConstruct(String ransomNote, String magazine) {
    int[] cnt = new int[26];
    for (char c : magazine.toCharArray()) cnt[c - 'a']++;
    for (char c : ransomNote.toCharArray()) {
        if (--cnt[c - 'a'] < 0) return false;   // stock theernjiduchu
    }
    return true;
}`,
    time: "O(m + n)", space: "O(1)",
  },
  {
    no: 7, title: "Isomorphic Strings", source: "LeetCode 205", difficulty: "Easy", pattern: "two-way character mapping", scenario: "Character-to-character mapping consistent-a irukka", companies: "Google, LinkedIn, Amazon",
    question: "<p><code>s</code> and <code>t</code> same length. <code>s</code>-oda ovvoru char-ayum oru char-ku replace panni <code>t</code> kidaikkuma? Rendu different chars same char-ku map aaga koodadhu, oru char eppovume same char-ku dhaan map aaganum.</p>",
    example: "Input: s = \"egg\", t = \"add\"\nOutput: true\nInput: s = \"foo\", t = \"bar\"\nOutput: false (o → a and o → r, conflict)",
    approach: "<ol><li>Naive: oru HashMap s→t vechaa 'badc' vs 'baba' maadhiri case-la b→b, d→b rendum b-ku pogum, adhu miss aagum. Adhanala rendu direction-um check pannanum.</li><li>Trick: <code>ms[c]</code> = s-la c kadaisiya paatha position+1, <code>mt[d]</code> = t-la d kadaisiya paatha position+1. Ovvoru i-layum <code>ms[s[i]] == mt[t[i]]</code> irukkanum; illana pattern break.</li><li>Dry run 'foo','bar': i=0 f,b: 0==0 ok → 1,1. i=1 o,a: 0==0 → 2,2. i=2 o,r: ms[o]=2, mt[r]=0 → false.</li></ol>",
    code: `boolean isIsomorphic(String s, String t) {
    int[] ms = new int[256], mt = new int[256];
    for (int i = 0; i < s.length(); i++) {
        char a = s.charAt(i), b = t.charAt(i);
        if (ms[a] != mt[b]) return false;   // last seen position match aagala
        ms[a] = i + 1;
        mt[b] = i + 1;
    }
    return true;
}`,
    time: "O(n)", space: "O(1) (256 size arrays)",
    followUp: "Word Pattern (LeetCode 290): adhe idea, but char → word mapping, HashMap use pannunga.",
  },
  {
    no: 8, title: "Valid Parentheses", source: "LeetCode 20", difficulty: "Easy", pattern: "stack", scenario: "Brackets correct-a open/close aagudha", companies: "Amazon, Google, Meta, Microsoft, Flipkart",
    question: "<p><code>()[]{}</code> mattum irukkra string. Ovvoru open bracket-um correct type close bracket-aala, correct order-la close aaganum. Valid-a nu return pannanum.</p>",
    example: "Input: s = \"([]{})\"\nOutput: true\nInput: s = \"(]\"\nOutput: false",
    approach: "<ol><li>Plate stack maadhiri: kadaisiya vecha plate dhaan first edukkanum. Kadaisiya open bracket dhaan first close aaganum.</li><li>Trick: open bracket vandha adhoda <b>expected close</b>-a push pannu. Close bracket vandha stack top-a pop panni compare.</li><li>Stack empty-a irukkumbodhu close vandha false; kadaisila stack empty-a irukkanum.</li><li>Dry run '([])': push ')', push ']', ']' pop match, ')' pop match, empty → true.</li></ol>",
    code: `boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');        // expected close-a push pannrom
        else if (c == '{') stack.push('}');
        else if (c == '[') stack.push(']');
        else if (stack.isEmpty() || stack.pop() != c) return false;
    }
    return stack.isEmpty();
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Oru bracket type mattum na stack venaam, oru counter podhum. Odd length-na udane false.",
  },
  {
    no: 9, title: "Remove All Adjacent Duplicates In String", source: "LeetCode 1047", difficulty: "Easy", pattern: "StringBuilder as stack", scenario: "Pakkathu pakkathula same char-a cancel pannradhu", companies: "Meta, Amazon",
    question: "<p>Rendu adjacent equal letters-a remove pannanum; remove panna apram pudhusa adjacent aana pair-um remove aaganum. Final string return.</p>",
    example: "Input: s = \"abbaca\"\nOutput: \"ca\"\nWhy: 'bb' poyidum → 'aaca', apram 'aa' poyidum → 'ca'",
    approach: "<ol><li>Brute force: pair irukkra varaikkum thirumba thirumba scan panni remove: O(n²).</li><li>Optimal: StringBuilder-a stack maadhiri use pannu. Pudhu char last char-ku equal-na <code>deleteCharAt</code> (pop), illana <code>append</code> (push).</li><li>Dry run 'abbaca': a → 'a', b → 'ab', b → 'a', a → '', c → 'c', a → 'ca'.</li></ol>",
    code: `String removeDuplicates(String s) {
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        int len = sb.length();
        if (len > 0 && sb.charAt(len - 1) == c) sb.deleteCharAt(len - 1);  // pair cancel
        else sb.append(c);
    }
    return sb.toString();
}`,
    time: "O(n)", space: "O(n)",
    followUp: "k adjacent duplicates remove (LeetCode 1209): stack-la (char, count) pair vechu count == k aana pop.",
  },
  {
    no: 10, title: "Roman to Integer", source: "LeetCode 13", difficulty: "Easy", pattern: "parsing with look-ahead", scenario: "Symbol string-a number-a convert pannradhu", companies: "Amazon, Microsoft, Zoho, Adobe",
    question: "<p>Valid Roman numeral string (I=1, V=5, X=10, L=50, C=100, D=500, M=1000) kudupaanga. Adhoda integer value return pannanum. IV=4, IX=9 maadhiri subtraction rule irukku.</p>",
    example: "Input: s = \"MCMXCIV\"\nOutput: 1994\nWhy: M=1000, CM=900, XC=90, IV=4",
    approach: "<ol><li>Rule: current symbol value next symbol-a vida chinnadha irundha subtract, illana add.</li><li>Dry run 'IX': I(1) &lt; X(10) → total = -1; X → total = 9.</li><li>'MCMXCIV': +1000, C&lt;M → -100, +1000, X&lt;C → -10, +100, I&lt;V → -1, +5 = 1994.</li></ol>",
    code: `int romanToInt(String s) {
    Map<Character, Integer> val = Map.of('I', 1, 'V', 5, 'X', 10, 'L', 50, 'C', 100, 'D', 500, 'M', 1000);
    int total = 0;
    for (int i = 0; i < s.length(); i++) {
        int cur = val.get(s.charAt(i));
        // next periyadha irundha idhu subtract case (IV, IX, XC...)
        if (i + 1 < s.length() && cur < val.get(s.charAt(i + 1))) total -= cur;
        else total += cur;
    }
    return total;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Reverse: Integer to Roman (LeetCode 12): values array periyadhu-la irundhu greedy-a subtract panni symbol append.",
  },
  {
    no: 11, title: "Add Binary", source: "LeetCode 67", difficulty: "Easy", pattern: "string arithmetic with carry", scenario: "Periya number-a string-a add pannradhu", companies: "Meta, Amazon, Microsoft",
    question: "<p>Rendu binary strings <code>a</code>, <code>b</code>. Avanga sum-a binary string-a return pannanum. Length 10^4 varaikkum, adhanala int/long-ku convert panna overflow.</p>",
    example: "Input: a = \"1010\", b = \"1011\"\nOutput: \"10101\"",
    approach: "<ol><li>School addition maadhiri: rendu string-oda end-la irundhu <code>i</code>, <code>j</code> pointers, <code>carry</code>.</li><li>Ovvoru step: <code>sum = carry + a[i] + b[j]</code>, digit = <code>sum % 2</code>, carry = <code>sum / 2</code>.</li><li>Result reverse order-la varum, adhanala StringBuilder-la append panni kadaisila <code>reverse()</code>. (<code>insert(0, ..)</code> ovvoru dhadavayum O(n), avoid.)</li><li>Loop condition-la <code>carry &gt; 0</code> serkanum, illana '1' + '1' = '10'-la leading 1 miss aagum.</li></ol>",
    code: `String addBinary(String a, String b) {
    StringBuilder sb = new StringBuilder();
    int i = a.length() - 1, j = b.length() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry > 0) {
        int sum = carry;
        if (i >= 0) sum += a.charAt(i--) - '0';
        if (j >= 0) sum += b.charAt(j--) - '0';
        sb.append(sum % 2);   // indha position digit
        carry = sum / 2;      // next position-ku carry
    }
    return sb.reverse().toString();
}`,
    time: "O(max(m, n))", space: "O(max(m, n))",
    followUp: "Decimal strings add (LeetCode 415 Add Strings): adhe code, % 10 and / 10.",
  },
  {
    no: 12, title: "Rotate String", source: "LeetCode 796", difficulty: "Easy", pattern: "s + s trick", scenario: "Rotation check", companies: "Amazon, Microsoft, Zoho",
    question: "<p><code>s</code>-a evlo dhadava venaalum left shift (first char-a end-ku) panni <code>goal</code> kidaikkuma nu sollanum.</p>",
    example: "Input: s = \"abcde\", goal = \"cdeab\"\nOutput: true",
    approach: "<ol><li>Brute force: n rotations-um build panni compare: O(n²).</li><li>Trick: <code>s + s</code> = 'abcdeabcde'. Idhula <code>s</code>-oda ella rotations-um substring-a irukkum. Length same-a irundhu <code>goal</code> adhula irundha true.</li><li>Length check marakkadheenga: s='a', goal='' → length different → false.</li><li><code>contains</code> worst case O(n²); KMP use panna O(n) guaranteed.</li></ol>",
    code: `boolean rotateString(String s, String goal) {
    // ella rotations-um s+s kulla irukkum
    return s.length() == goal.length() && (s + s).contains(goal);
}`,
    time: "O(n²) worst with contains, O(n) with KMP", space: "O(n)",
  },
  {
    no: 13, title: "Longest Palindrome (build from letters)", source: "LeetCode 409", difficulty: "Easy", pattern: "frequency array + parity", scenario: "Characters-a rearrange panni palindrome build", companies: "Google, Amazon",
    question: "<p>Upper/lowercase letters string. Indha letters-a use panni build panna mudiyira longest palindrome-oda <b>length</b> return pannanum (case-sensitive).</p>",
    example: "Input: s = \"abccccdd\"\nOutput: 7\nWhy: 'dccaccd': c×4, d×2, oru single 'a' center-la",
    approach: "<ol><li>Palindrome-la ovvoru char-um pair-a rendu side-um varum; center-la mattum oru odd char vaikkalaam.</li><li>Ovvoru count-kum <code>(c / 2) * 2</code> add pannu. Edhaavadhu count odd-a irundha last-la +1 (center).</li><li>Dry run: a=1, b=1, c=4, d=2 → 0+0+4+2 = 6, odd irukku → 7.</li></ol>",
    code: `int longestPalindrome(String s) {
    int[] cnt = new int[128];
    for (char c : s.toCharArray()) cnt[c]++;
    int len = 0;
    boolean hasOdd = false;
    for (int c : cnt) {
        len += (c / 2) * 2;          // pairs mattum
        if (c % 2 == 1) hasOdd = true;
    }
    return hasOdd ? len + 1 : len;   // center-la oru odd char
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Permutation palindrome aaguma (LeetCode 266)? Odd count chars ≤ 1 irundha yes.",
  },
  {
    no: 14, title: "Valid Palindrome II", source: "LeetCode 680", difficulty: "Easy", pattern: "two pointers + one skip", scenario: "At most oru character delete panni palindrome", companies: "Meta, Microsoft, Amazon",
    question: "<p><code>s</code>-la irundhu <b>at most oru</b> character delete panni palindrome aakka mudiyuma nu return pannanum.</p>",
    example: "Input: s = \"abca\"\nOutput: true\nWhy: 'c' (or 'b') delete panna 'aba'",
    approach: "<ol><li>Brute force: ovvoru index-ayum delete panni check: O(n²).</li><li>Optimal: normal two pointer. First mismatch varra varaikkum ok. Mismatch-la rendu choice dhaan: left char skip (<code>left+1..right</code>) or right char skip (<code>left..right-1</code>). Edhaavadhu onnu palindrome-na true.</li><li>Dry run 'abca': (a,a) ok, (b,c) mismatch → 'c' (2..2) palindrome → true.</li></ol>",
    code: `boolean validPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            // oru dhadava mattum skip chance
            return isPal(s, left + 1, right) || isPal(s, left, right - 1);
        }
        left++;
        right--;
    }
    return true;
}
boolean isPal(String s, int l, int r) {
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "k deletions allow pannaa? Adhu DP: n - LPS(longest palindromic subsequence) ≤ k.",
  },
  {
    no: 15, title: "Find the Index of the First Occurrence in a String (KMP)", source: "LeetCode 28", difficulty: "Easy", pattern: "KMP (LPS array)", scenario: "Text-la pattern-a O(n + m)-la thedradhu", companies: "Google, Microsoft, Amazon, Meta", mustDo: true,
    question: "<p><code>haystack</code>-la <code>needle</code> first-a enga start aagudhu nu index return pannanum, illana <code>-1</code>. Interviewer <code>indexOf</code> use panna koodadhu nu solluvaanga; KMP implement pannanum.</p>",
    example: "Input: haystack = \"sadbutsad\", needle = \"sad\"\nOutput: 0",
    approach: "<ol><li>Brute force: ovvoru start index-layum needle full-a compare. Mismatch aana start+1-la irundhu thirumba: O(n·m). 'aaaa...ab' maadhiri input-la romba slow.</li><li>KMP idea: mismatch aanaalum already match aana part-a waste panna koodadhu. <b>LPS[i]</b> = pattern[0..i]-la proper prefix = suffix aana longest length.</li><li>LPS build: <code>len</code> = current matched prefix length. Match-na <code>len++</code>; mismatch-na <code>len = lps[len-1]</code> (chinna border-ku fall back). 'ababaca' → [0,0,1,2,3,0,1].</li><li>Search: text pointer <code>i</code> eppovume back pogaadhu. Mismatch-na <code>j = lps[j-1]</code>; <code>j == m</code> aana answer <code>i - m + 1</code>.</li><li>Dry run 'sadbutsad' / 'sad': i=0,1,2 match → j=3 == m → return 0.</li></ol>",
    code: `int strStr(String haystack, String needle) {
    int n = haystack.length(), m = needle.length();
    if (m == 0) return 0;
    int[] lps = buildLps(needle);
    int j = 0;                                   // needle-la evlo match aachu
    for (int i = 0; i < n; i++) {
        while (j > 0 && haystack.charAt(i) != needle.charAt(j)) j = lps[j - 1];  // fall back
        if (haystack.charAt(i) == needle.charAt(j)) j++;
        if (j == m) return i - m + 1;            // full match
    }
    return -1;
}
int[] buildLps(String p) {
    int m = p.length();
    int[] lps = new int[m];
    int len = 0;
    for (int i = 1; i < m; i++) {
        while (len > 0 && p.charAt(i) != p.charAt(len)) len = lps[len - 1];
        if (p.charAt(i) == p.charAt(len)) len++;
        lps[i] = len;
    }
    return lps;
}`,
    time: "O(n + m)", space: "O(m)",
    followUp: "Ella occurrences-um venum na? j == m aana index add panni j = lps[j-1] panni continue pannunga.",
  },
  {
    no: 16, title: "Repeated Substring Pattern", source: "LeetCode 459", difficulty: "Easy", pattern: "KMP LPS (period of a string)", scenario: "String oru chinna block repeat aagi vandhadha", companies: "Amazon, Google",
    question: "<p><code>s</code>-a oru substring-a pala dhadava (≥ 2) append panni build panna mudiyuma nu check pannanum.</p>",
    example: "Input: s = \"abcabcabc\"\nOutput: true (\"abc\" × 3)\nInput: s = \"aba\"\nOutput: false",
    approach: "<ol><li>Brute force: n-oda ovvoru divisor length-kum block repeat aagudha nu check: O(n · divisors).</li><li>KMP fact: <code>L = lps[n-1]</code> (longest border). Smallest period = <code>n - L</code>. <code>L &gt; 0</code> and <code>n % (n - L) == 0</code> na string full-a repeat aagudhu.</li><li>Dry run 'abab': lps=[0,0,1,2], L=2, period=2, 4 % 2 == 0 → true. 'aba': L=1, period=2, 3 % 2 != 0 → false.</li><li>Alternative trick: <code>(s + s)</code>-la first and last char remove panni adhula <code>s</code> irundha true.</li></ol>",
    code: `boolean repeatedSubstringPattern(String s) {
    int n = s.length();
    int[] lps = new int[n];
    int len = 0;
    for (int i = 1; i < n; i++) {
        while (len > 0 && s.charAt(i) != s.charAt(len)) len = lps[len - 1];
        if (s.charAt(i) == s.charAt(len)) len++;
        lps[i] = len;
    }
    int border = lps[n - 1];
    return border > 0 && n % (n - border) == 0;   // period n-border full-a divide pannanum
}`,
    time: "O(n)", space: "O(n)",
  },

  /* ===================== MEDIUM ===================== */
  {
    no: 17, title: "Reverse Words in a String", source: "LeetCode 151", difficulty: "Medium", pattern: "parsing + reverse traversal", scenario: "Extra spaces handle panni words order reverse", companies: "Microsoft, Amazon, Zoho, Apple", mustDo: true,
    question: "<p>String <code>s</code>-la words order-a reverse pannanum. Leading/trailing spaces irukkalaam, words naduvula multiple spaces irukkalaam. Output-la words naduvula single space mattum.</p>",
    example: "Input: s = \"  the sky  is blue \"\nOutput: \"blue is sky the\"",
    approach: "<ol><li>Easy way: <code>trim()</code> + split on spaces + reverse + join. Interview-la ok, but split regex and extra array; and interviewer 'library illama' nu kepaanga.</li><li>Manual: end-la irundhu <code>i</code> pointer. Spaces skip pannu; apram word end = i, start varaikkum left-a nagaru; <code>sb.append(s, i+1, end+1)</code>. Rendaavadhu word-la irundhu munnadi oru space.</li><li>Yen StringBuilder? String immutable, <code>+=</code> loop-la ovvoru dhadavayum pudhu copy → O(n²).</li><li>Dry run '  hi  yo ': i end-la space skip → 'yo' append → spaces skip → ' hi' append → leading spaces skip, i &lt; 0 stop → 'yo hi'.</li></ol>",
    code: `String reverseWords(String s) {
    StringBuilder sb = new StringBuilder();
    int i = s.length() - 1;
    while (i >= 0) {
        while (i >= 0 && s.charAt(i) == ' ') i--;   // spaces skip
        if (i < 0) break;
        int end = i;
        while (i >= 0 && s.charAt(i) != ' ') i--;   // word start kandupidi
        if (sb.length() > 0) sb.append(' ');
        sb.append(s, i + 1, end + 1);
    }
    return sb.toString();
}`,
    time: "O(n)", space: "O(n) for output",
    followUp: "char[] in-place, O(1) extra (LeetCode 186): full array reverse, apram ovvoru word-ayum thirumba reverse.",
  },
  {
    no: 18, title: "Group Anagrams", source: "LeetCode 49", difficulty: "Medium", pattern: "hashing with canonical key", scenario: "Anagrams-a group pannradhu", companies: "Amazon, Google, Microsoft, Uber, Flipkart", mustDo: true,
    question: "<p>Strings array <code>strs</code>. Anagrams ellathayum oru group-a serthu list of lists return pannanum (order edhuvum ok).</p>",
    example: "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"eat\",\"tea\",\"ate\"],[\"tan\",\"nat\"],[\"bat\"]]",
    approach: "<ol><li>Brute force: ovvoru pair-um anagram-a nu check: O(n² · k).</li><li>Idea: anagrams-ku oru common 'signature' (key) venum. Option 1: sorted string ('eat' → 'aet'): O(k log k) per word. Option 2: 26 counts-a string-a ('1#0#0#...'): O(k) per word.</li><li><code>HashMap&lt;String, List&lt;String&gt;&gt;</code>-la key vechu <code>computeIfAbsent</code> panni add.</li><li>Separator '#' yen? Counts [1,11] and [11,1] '111' nu same aagidum; '#' vechaa '1#11#' vs '11#1#' different.</li></ol>",
    code: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> groups = new HashMap<>();
    for (String s : strs) {
        int[] cnt = new int[26];
        for (char c : s.toCharArray()) cnt[c - 'a']++;
        StringBuilder key = new StringBuilder();
        for (int c : cnt) key.append(c).append('#');   // count signature
        groups.computeIfAbsent(key.toString(), k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(groups.values());
}`,
    time: "O(n · k), k = max word length", space: "O(n · k)",
    followUp: "Sorted key vs count key: k chinnadha irundha sort key simple; k periyadha irundha count key faster.",
  },
  {
    no: 19, title: "Longest Substring Without Repeating Characters", source: "LeetCode 3", difficulty: "Medium", pattern: "variable sliding window + last index", scenario: "Longest substring with a condition", companies: "Amazon, Google, Meta, Microsoft, Bloomberg", mustDo: true,
    question: "<p>String <code>s</code>-la repeat aagaadha characters mattum irukkra longest substring-oda length return pannanum.</p>",
    example: "Input: s = \"abcabcbb\"\nOutput: 3\nWhy: 'abc'",
    approach: "<ol><li>Brute force: ella substrings-um (O(n²)) edutthu unique-a nu check (O(n)) → O(n³).</li><li>Sliding window: <code>[left, right]</code> eppovume unique. <code>last[c]</code> = c kadaisiya vandha index.</li><li>Right char c munnadiye window kulla vandhirundha (<code>last[c] &gt;= left</code>), <code>left = last[c] + 1</code>-ku jump. Apram <code>last[c] = right</code>, best update.</li><li>Dry run 'abba': r=0 a → len1; r=1 b → len2; r=2 b, last[b]=1 ≥ 0 → left=2, len1; r=3 a, last[a]=0 &lt; left=2 so ignore → len 2. Answer 2. (<code>&gt;= left</code> check illana left back pogi bug.)</li></ol>",
    code: `int lengthOfLongestSubstring(String s) {
    int[] last = new int[128];
    Arrays.fill(last, -1);
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (last[c] >= left) left = last[c] + 1;   // window kulla repeat -> jump
        last[c] = right;
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(1) (128 array)",
    followUp: "At most k distinct characters (LeetCode 340): count map vechu distinct > k aana left shrink.",
  },
  {
    no: 20, title: "Longest Repeating Character Replacement", source: "LeetCode 424", difficulty: "Medium", pattern: "sliding window + max frequency", scenario: "k changes allow panni longest same-char substring", companies: "Google, Amazon, Uber",
    question: "<p>Uppercase string <code>s</code> and <code>k</code>. At most <code>k</code> characters-a vera letter-a maathalaam. Ellam same letter-a irukkra longest substring length return pannanum.</p>",
    example: "Input: s = \"AABABBA\", k = 1\nOutput: 4\nWhy: 'AABA'-la oru B-a A-a maathina 'AAAA'",
    approach: "<ol><li>Window valid-a irukka condition: <code>windowLen - maxFreq ≤ k</code> (most frequent letter-a vechikittu matha ellathayum maathanum).</li><li>Right expand, <code>cnt</code> update, <code>maxFreq</code> update. Condition break aana left shrink.</li><li>Trick: <code>maxFreq</code>-a shrink pannumbodhu kuraikka thevai illa; answer periyadhaaga maxFreq increase aanaa dhaan mudiyum.</li><li>Dry run 'AABABBA', k=1: window 'AABA' (len 4, maxFreq 3, 1 change) valid; 'AABAB' 5-3=2 &gt; 1 → shrink. Best 4.</li></ol>",
    code: `int characterReplacement(String s, int k) {
    int[] cnt = new int[26];
    int left = 0, maxFreq = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        maxFreq = Math.max(maxFreq, ++cnt[s.charAt(right) - 'A']);
        while (right - left + 1 - maxFreq > k) {   // k-a vida adhigam change venum
            cnt[s.charAt(left) - 'A']--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 21, title: "Permutation in String", source: "LeetCode 567", difficulty: "Medium", pattern: "fixed size window + frequency compare", scenario: "Oru string-oda permutation innoru string-la substring-a irukka", companies: "Microsoft, Amazon, Meta",
    question: "<p><code>s2</code>-la <code>s1</code>-oda edhaavadhu permutation contiguous substring-a irukka nu return pannanum (lowercase).</p>",
    example: "Input: s1 = \"ab\", s2 = \"eidbaooo\"\nOutput: true\nWhy: 'ba' irukku",
    approach: "<ol><li>Brute force: s1-oda ella permutations generate: O(m!) — impossible.</li><li>Permutation = same frequency. Adhanala <code>s1</code> length <code>m</code> window <code>s2</code>-la slide pannu; window count == need count aa nu paaru.</li><li>Slide: right char <code>++</code>, <code>right - m</code> char <code>--</code>. <code>Arrays.equals</code> 26 compare, O(26) per step.</li><li>Dry run s1='ab', s2='eidba..': windows 'ei','id','db','ba' → 'ba' match → true.</li></ol>",
    code: `boolean checkInclusion(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    if (m > n) return false;
    int[] need = new int[26], win = new int[26];
    for (int i = 0; i < m; i++) {
        need[s1.charAt(i) - 'a']++;
        win[s2.charAt(i) - 'a']++;
    }
    if (Arrays.equals(need, win)) return true;
    for (int right = m; right < n; right++) {
        win[s2.charAt(right) - 'a']++;       // pudhu char ulla
        win[s2.charAt(right - m) - 'a']--;   // pazhaya char veliya
        if (Arrays.equals(need, win)) return true;
    }
    return false;
}`,
    time: "O(26 · n) = O(n)", space: "O(1)",
    followUp: "26 compare kooda avoid panna 'matches' counter maintain pannalaam: exact O(n).",
  },
  {
    no: 22, title: "Find All Anagrams in a String", source: "LeetCode 438", difficulty: "Medium", pattern: "fixed size window + frequency compare", scenario: "Ella anagram positions-um", companies: "Amazon, Meta, Microsoft",
    question: "<p><code>s</code>-la <code>p</code>-oda anagram aana ella substrings-oda start indices return pannanum.</p>",
    example: "Input: s = \"cbaebabacd\", p = \"abc\"\nOutput: [0,6]\nWhy: 'cba' at 0, 'bac' at 6",
    approach: "<ol><li>Card 21 maadhiri dhaan, true return pannaama ella match-oda start index-um list-la add.</li><li>Window <code>[right - m + 1, right]</code>; match aana start = <code>right - m + 1</code>.</li><li>Dry run: window 'cba' (0) match → add 0; slide... 'bac' (6) match → add 6.</li></ol>",
    code: `List<Integer> findAnagrams(String s, String p) {
    List<Integer> res = new ArrayList<>();
    int m = p.length(), n = s.length();
    if (m > n) return res;
    int[] need = new int[26], win = new int[26];
    for (char c : p.toCharArray()) need[c - 'a']++;
    for (int right = 0; right < n; right++) {
        win[s.charAt(right) - 'a']++;
        if (right >= m) win[s.charAt(right - m) - 'a']--;   // window size m-a vechuko
        if (right >= m - 1 && Arrays.equals(need, win)) res.add(right - m + 1);
    }
    return res;
}`,
    time: "O(26 · n)", space: "O(1) extra",
  },
  {
    no: 23, title: "Longest Palindromic Substring", source: "LeetCode 5", difficulty: "Medium", pattern: "expand around center", scenario: "Longest palindrome substring", companies: "Amazon, Microsoft, Google, Adobe, Zoho", mustDo: true,
    question: "<p>String <code>s</code>-la irukkra longest palindromic <b>substring</b> (contiguous) return pannanum.</p>",
    example: "Input: s = \"babad\"\nOutput: \"bab\" (\"aba\" kooda correct)",
    approach: "<ol><li>Brute force: ella O(n²) substrings × O(n) palindrome check = O(n³).</li><li>DP: <code>dp[i][j] = s[i]==s[j] &amp;&amp; dp[i+1][j-1]</code>: O(n²) time, O(n²) space.</li><li>Expand around center: palindrome-ku oru center irukkum. 2n-1 centers (odd: <code>(i,i)</code>, even: <code>(i,i+1)</code>). Center-la irundhu rendu side-um same char irukkra varaikkum expand. O(n²) time, O(1) space.</li><li><code>expand</code> return pannradhu length = <code>right - left - 1</code> (loop over-a oru step pogidum). Start = <code>i - (len-1)/2</code>.</li><li>Dry run 'babad', i=1: odd: (1,1) a, (0,2) b==b, (-1,3) stop → len 3 → start 0, end 2 → 'bab'.</li></ol>",
    code: `String longestPalindrome(String s) {
    if (s.isEmpty()) return "";
    int start = 0, end = 0;
    for (int i = 0; i < s.length(); i++) {
        int len = Math.max(expand(s, i, i), expand(s, i, i + 1));  // odd, even center
        if (len > end - start + 1) {
            start = i - (len - 1) / 2;
            end = i + len / 2;
        }
    }
    return s.substring(start, end + 1);
}
int expand(String s, int left, int right) {
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        left--;
        right++;
    }
    return right - left - 1;   // palindrome length
}`,
    time: "O(n²)", space: "O(1)",
    followUp: "O(n) venum na Manacher's algorithm. Subsequence (contiguous illa) kettaa adhu DP (LeetCode 516).",
  },
  {
    no: 24, title: "Palindromic Substrings", source: "LeetCode 647", difficulty: "Medium", pattern: "expand around center (count)", scenario: "Ella palindromic substrings count", companies: "Meta, Amazon, LinkedIn",
    question: "<p><code>s</code>-la evlo palindromic substrings irukku nu count pannanum (different positions different-a count).</p>",
    example: "Input: s = \"aaa\"\nOutput: 6\nWhy: a, a, a, aa, aa, aaa",
    approach: "<ol><li>Card 23 maadhiri centers, aana longest edukkaama ovvoru successful expand-um oru palindrome → <code>count++</code>.</li><li>Dry run 'aaa': center 0 odd → 'a' (1). center (0,1) → 'aa' (1). center 1 odd → 'a', 'aaa' (2). center (1,2) → 'aa' (1). center 2 → 'a' (1). Total 6.</li></ol>",
    code: `int countSubstrings(String s) {
    int count = 0;
    for (int i = 0; i < s.length(); i++) {
        count += countFrom(s, i, i);       // odd length
        count += countFrom(s, i, i + 1);   // even length
    }
    return count;
}
int countFrom(String s, int left, int right) {
    int c = 0;
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        c++;          // ovvoru expand-um oru pudhu palindrome
        left--;
        right++;
    }
    return c;
}`,
    time: "O(n²)", space: "O(1)",
  },
  {
    no: 25, title: "String to Integer (atoi)", source: "LeetCode 8", difficulty: "Medium", pattern: "parsing + overflow guard", scenario: "Spaces, sign, digits, overflow handle pannradhu", companies: "Amazon, Microsoft, Meta, Zoho, Goldman Sachs", mustDo: true,
    question: "<p>String-a 32-bit signed int-a convert pannanum: leading spaces skip, optional '+'/'-', apram digits non-digit varra varaikkum. Range thaandina <code>Integer.MAX_VALUE</code> or <code>MIN_VALUE</code>-ku clamp. Digits illana 0.</p>",
    example: "Input: s = \"   -42abc\"\nOutput: -42\nInput: s = \"91283472332\"\nOutput: 2147483647 (clamped)",
    approach: "<ol><li>Step 1: spaces skip. Step 2: sign. Step 3: digits read: <code>result = result * 10 + d</code>.</li><li>Overflow-a <b>multiply pannradhukku munnaadi</b> check pannanum: <code>result &gt; (MAX - d) / 10</code> na next step overflow → clamp return.</li><li>Negative side: '-2147483648' → result 214748364, d=8: (2147483647-8)/10 = 214748363 &lt; result → MIN_VALUE return. Correct answer dhaan.</li><li>Edge cases: '' → 0, '+-1' → 0, '   ' → 0, '00012' → 12, '-' → 0. Interviewer-kitta ivangala clarify pannunga.</li></ol>",
    code: `int myAtoi(String s) {
    int i = 0, n = s.length();
    while (i < n && s.charAt(i) == ' ') i++;          // leading spaces
    int sign = 1;
    if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
        sign = s.charAt(i) == '-' ? -1 : 1;
        i++;
    }
    int result = 0;
    while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
        int d = s.charAt(i) - '0';
        // result * 10 + d > MAX aagum na munnadiye clamp
        if (result > (Integer.MAX_VALUE - d) / 10) return sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE;
        result = result * 10 + d;
        i++;
    }
    return sign * result;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "long use panni overflow check pannalaama? Pannalaam, but interviewer 'only 32-bit' nu sonna indha division trick dhaan.",
  },
  {
    no: 26, title: "Decode String", source: "LeetCode 394", difficulty: "Medium", pattern: "two stacks (count + partial string)", scenario: "Nested k[...] expand pannradhu", companies: "Google, Amazon, Microsoft, Bloomberg", mustDo: true,
    question: "<p><code>k[encoded]</code> format string decode pannanum: ulla irukkradhu k dhadava repeat. Nesting irukkalaam, k multi-digit-a irukkalaam.</p>",
    example: "Input: s = \"3[a2[c]]\"\nOutput: \"accaccacc\"\nWhy: 2[c] = cc → acc → × 3",
    approach: "<ol><li>Nesting = stack (or recursion). Rendu stack: <code>counts</code> (k values), <code>stack</code> (bracket-ku munnadi build aana partial string).</li><li>Digit: <code>k = k*10 + d</code> (multi-digit '12[a]'). '[': k and cur push, cur reset, k=0. Letter: cur-la append. ']': times pop, prev pop, prev-la cur-a times dhadava append, cur = prev.</li><li>Dry run '3[a2[c]]': '3' k=3; '[' push(3, ''), cur=''; 'a' cur='a'; '2' k=2; '[' push(2,'a'), cur=''; 'c' cur='c'; ']' → 'a'+'cc' = 'acc'; ']' → ''+'acc'×3 = 'accaccacc'.</li></ol>",
    code: `String decodeString(String s) {
    Deque<Integer> counts = new ArrayDeque<>();
    Deque<StringBuilder> stack = new ArrayDeque<>();
    StringBuilder cur = new StringBuilder();
    int k = 0;
    for (char c : s.toCharArray()) {
        if (c >= '0' && c <= '9') {
            k = k * 10 + (c - '0');            // multi-digit number
        } else if (c == '[') {
            counts.push(k);
            stack.push(cur);                   // ippo varaikkum build aanadha save
            cur = new StringBuilder();
            k = 0;
        } else if (c == ']') {
            int times = counts.pop();
            StringBuilder prev = stack.pop();
            for (int t = 0; t < times; t++) prev.append(cur);
            cur = prev;
        } else {
            cur.append(c);
        }
    }
    return cur.toString();
}`,
    time: "O(output length)", space: "O(output length)",
  },
  {
    no: 27, title: "Encode and Decode Strings", source: "LeetCode 271 (NeetCode)", difficulty: "Medium", pattern: "length-prefix encoding", scenario: "List of strings-a oru string-a serialize", companies: "Google, Meta, Microsoft",
    question: "<p><code>List&lt;String&gt;</code>-a oru single string-a encode panni, thirumba adhe list-a decode pannanum. Strings-la endha character venaalum irukkalaam (',' '#' kooda).</p>",
    example: "Input: [\"lint\",\"co#de\",\"\"]\nEncoded: \"4#lint5#co#de0#\"\nDecoded: [\"lint\",\"co#de\",\"\"]",
    approach: "<ol><li>Naive: ',' vechu join. String-kulla ',' irundha decode break aagum. Escape characters possible aana messy.</li><li>Length prefix: ovvoru string-um <code>length + '#' + string</code>. Decode-la number read pannu '#' varra varaikkum, apram exactly <code>len</code> chars edu. String-kulla '#' irundhaalum prachanai illa, yen na length-a vechu skip pannrom.</li><li>Dry run decode '5#co#de': i=0, j=1 ('#'), len=5, substring(2,7)='co#de', i=7.</li><li>Empty string-um '0#' nu correct-a varum.</li></ol>",
    code: `String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) sb.append(s.length()).append('#').append(s);
    return sb.toString();
}
List<String> decode(String s) {
    List<String> res = new ArrayList<>();
    int i = 0;
    while (i < s.length()) {
        int j = i;
        while (s.charAt(j) != '#') j++;              // length mudiyura idam
        int len = Integer.parseInt(s.substring(i, j));
        res.add(s.substring(j + 1, j + 1 + len));    // exact len chars
        i = j + 1 + len;
    }
    return res;
}`,
    time: "O(total chars)", space: "O(total chars)",
  },
  {
    no: 28, title: "Repeated DNA Sequences", source: "LeetCode 187", difficulty: "Medium", pattern: "rolling hash (bitmask)", scenario: "Fixed length substrings repeat aagudha", companies: "LinkedIn, Amazon, Google",
    question: "<p>DNA string (A, C, G, T mattum). Oru dhadavaikku mela varra ella 10-letter substrings-ayum return pannanum.</p>",
    example: "Input: s = \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\"\nOutput: [\"AAAAACCCCC\",\"CCCCCAAAAA\"]",
    approach: "<ol><li>Simple: ovvoru 10-length substring-ayum HashSet-la podu: O(10·n) time, but O(10·n) memory strings-kaaga.</li><li>Rolling hash: 4 letters → 2 bits each (A=0, C=1, G=2, T=3). 10 letters = 20 bits, oru int-la fit aagum.</li><li>Slide: <code>hash = ((hash &lt;&lt; 2) | code[c]) &amp; mask</code>: pazhaya leftmost letter mask-la vizhundhudum, pudhu letter right-la serum. O(1) per step.</li><li><code>seen</code> set-la already irundha repeat; <code>added</code> set duplicates add aagaama paathukkum.</li></ol>",
    code: `List<String> findRepeatedDnaSequences(String s) {
    List<String> res = new ArrayList<>();
    if (s.length() < 10) return res;
    int[] code = new int[128];
    code['C'] = 1; code['G'] = 2; code['T'] = 3;   // A = 0
    Set<Integer> seen = new HashSet<>(), added = new HashSet<>();
    int hash = 0, mask = (1 << 20) - 1;            // 10 letters x 2 bits
    for (int i = 0; i < s.length(); i++) {
        hash = ((hash << 2) | code[s.charAt(i)]) & mask;   // roll pannu
        if (i >= 9 && !seen.add(hash) && added.add(hash)) {
            res.add(s.substring(i - 9, i + 1));
        }
    }
    return res;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "General alphabet / variable length-ku polynomial Rabin-Karp hash (card 34) use pannunga.",
  },
  {
    no: 29, title: "Count and Say", source: "LeetCode 38", difficulty: "Medium", pattern: "run-length encoding (simulation)", scenario: "Consecutive groups count pannradhu", companies: "Meta, Amazon, Zoho",
    question: "<p>Sequence: 1, 11, 21, 1211, 111221, ... Ovvoru term-um munnadi term-a 'padichu sollradhu' (count + digit). n-th term return pannanum.</p>",
    example: "Input: n = 4\nOutput: \"1211\"\nWhy: '21' = one 2, one 1 → '1211'",
    approach: "<ol><li>Simulation: <code>cur = \"1\"</code>-la irundhu n-1 dhadava next term build.</li><li>Next term: <code>i</code>-la irundhu same char varra varaikkum <code>j</code> nagaru; <code>(j - i)</code> count and char append; <code>i = j</code>.</li><li>StringBuilder must; <code>+=</code> use panna ovvoru append-um copy → slow.</li><li>Dry run n=4: '1' → '11' → '21' → '1211'.</li></ol>",
    code: `String countAndSay(int n) {
    String cur = "1";
    for (int step = 2; step <= n; step++) {
        StringBuilder sb = new StringBuilder();
        int i = 0;
        while (i < cur.length()) {
            int j = i;
            while (j < cur.length() && cur.charAt(j) == cur.charAt(i)) j++;  // group end
            sb.append(j - i).append(cur.charAt(i));
            i = j;
        }
        cur = sb.toString();
    }
    return cur;
}`,
    time: "O(n · L), L = term length", space: "O(L)",
  },
  {
    no: 30, title: "String Compression", source: "LeetCode 443", difficulty: "Medium", pattern: "read/write pointers in-place", scenario: "Run-length encoding in-place", companies: "Amazon, Microsoft, Zoho, Goldman Sachs",
    question: "<p><code>char[] chars</code>-a in-place compress pannanum: ovvoru group-kum char, count &gt; 1 na count digits. New length return pannanum. O(1) extra space.</p>",
    example: "Input: chars = ['a','a','b','b','c','c','c']\nOutput: 6, chars = ['a','2','b','2','c','3']",
    approach: "<ol><li><code>i</code> = read pointer (group start), <code>j</code> group end, <code>write</code> = enga ezhudhanum.</li><li>Group char ezhudhu; count &gt; 1 na adhoda digits ezhudhu ('12' → '1','2').</li><li>Yen safe? Compressed form eppovume original-a vida neelam illa, adhanala write eppovume read-ku pinnadi dhaan.</li><li>Dry run: 'aa' → write 'a','2' (write=2), 'bb' → 'b','2' (4), 'ccc' → 'c','3' (6).</li></ol>",
    code: `int compress(char[] chars) {
    int write = 0, i = 0, n = chars.length;
    while (i < n) {
        char c = chars[i];
        int j = i;
        while (j < n && chars[j] == c) j++;          // group end
        chars[write++] = c;
        int cnt = j - i;
        if (cnt > 1) {
            for (char d : String.valueOf(cnt).toCharArray()) chars[write++] = d;  // count digits
        }
        i = j;
    }
    return write;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 31, title: "Multiply Strings", source: "LeetCode 43", difficulty: "Medium", pattern: "string arithmetic (digit positions)", scenario: "Periya numbers multiply, BigInteger illama", companies: "Meta, Microsoft, Amazon, Google",
    question: "<p>Rendu non-negative numbers string-a (<code>num1</code>, <code>num2</code>, length ≤ 200). Product-a string-a return pannanum. BigInteger or direct int conversion allowed illa.</p>",
    example: "Input: num1 = \"123\", num2 = \"45\"\nOutput: \"5535\"",
    approach: "<ol><li>Key fact: <code>num1[i] × num2[j]</code> result positions <code>i + j</code> and <code>i + j + 1</code>-la vizhum. Result array size <code>m + n</code>.</li><li>Right-la irundhu loop: <code>sum = mul + pos[i+j+1]</code>; <code>pos[i+j+1] = sum % 10</code>; <code>pos[i+j] += sum / 10</code>.</li><li>Kadaisila leading zeros skip panni build. Ellam zero-na '0'.</li><li>Dry run '12' × '3': i=1,j=0: 2×3=6 → pos[2]=6. i=0,j=0: 1×3=3 → pos[1]=3. pos=[0,3,6] → '36'.</li></ol>",
    code: `String multiply(String num1, String num2) {
    int m = num1.length(), n = num2.length();
    int[] pos = new int[m + n];
    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            int mul = (num1.charAt(i) - '0') * (num2.charAt(j) - '0');
            int sum = mul + pos[i + j + 1];
            pos[i + j + 1] = sum % 10;     // indha position digit
            pos[i + j] += sum / 10;        // carry left-ku
        }
    }
    StringBuilder sb = new StringBuilder();
    for (int d : pos) if (!(sb.length() == 0 && d == 0)) sb.append(d);   // leading zeros skip
    return sb.length() == 0 ? "0" : sb.toString();
}`,
    time: "O(m · n)", space: "O(m + n)",
  },

  /* ===================== HARD ===================== */
  {
    no: 32, title: "Minimum Window Substring", source: "LeetCode 76", difficulty: "Hard", pattern: "variable sliding window + need count", scenario: "Shortest substring that contains all characters", companies: "Meta, Google, Amazon, Microsoft, Uber", mustDo: true,
    question: "<p><code>s</code>-la <code>t</code>-oda ella characters-um (duplicates count-oda) irukkra smallest substring return pannanum. Illana <code>\"\"</code>.</p>",
    example: "Input: s = \"ADOBECODEBANC\", t = \"ABC\"\nOutput: \"BANC\"",
    approach: "<ol><li>Brute force: ella substrings × contains check: O(n² · k) or worse.</li><li>Window: <code>need[c]</code> = innum evlo c venum; <code>missing</code> = t-la innum cover aagaadha chars total.</li><li>Right expand: <code>need[c]-- &gt; 0</code> irundha adhu useful char → <code>missing--</code>. (Extra chars-ku need negative-a pogum, adhu ok.)</li><li><code>missing == 0</code> aana window valid: best update, apram left char-a remove: <code>++need[c] &gt; 0</code> aana adhu thevayaana char poyiduchu → <code>missing++</code>, window invalid.</li><li>Dry run: 'ADOBEC' first valid (len 6) → shrink... finally 'BANC' (len 4) best.</li><li>Shopping list analogy: list-la ellam vaangina udane, munnadi irukkra thevai illadha items-a thirumba kuduthudu, smallest basket kandupidi.</li></ol>",
    code: `String minWindow(String s, String t) {
    if (t.length() > s.length()) return "";
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int missing = t.length(), left = 0, bestLen = Integer.MAX_VALUE, bestStart = 0;
    for (int right = 0; right < s.length(); right++) {
        if (need[s.charAt(right)]-- > 0) missing--;     // useful char vandhudhu
        while (missing == 0) {                          // valid window -> shrink
            if (right - left + 1 < bestLen) {
                bestLen = right - left + 1;
                bestStart = left;
            }
            if (++need[s.charAt(left)] > 0) missing++;  // thevayaana char poyiduchu
            left++;
        }
    }
    return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
}`,
    time: "O(m + n)", space: "O(1) (128 array)",
    followUp: "Subsequence-a venum na (Minimum Window Subsequence, LeetCode 727): adhu DP / two-pass pointer.",
  },
  {
    no: 33, title: "Shortest Palindrome", source: "LeetCode 214", difficulty: "Hard", pattern: "KMP on s + '#' + reverse(s)", scenario: "Front-la minimum chars add panni palindrome", companies: "Google, Amazon, Pocket Gems", mustDo: true,
    question: "<p><code>s</code>-oda <b>front</b>-la mattum characters add panni kidaikkra shortest palindrome return pannanum.</p>",
    example: "Input: s = \"aacecaaa\"\nOutput: \"aaacecaaa\"\nInput: s = \"abcd\"\nOutput: \"dcbabcd\"",
    approach: "<ol><li>Key idea: <code>s</code>-oda longest palindromic <b>prefix</b> kandupidikkanum. Meedhi suffix-a reverse panni front-la pottaa podhum.</li><li>Brute force: ovvoru prefix length-um (periyadhu-la irundhu) palindrome-a nu check: O(n²).</li><li>KMP trick: <code>combined = s + '#' + reverse(s)</code>. Idhoda last LPS value = s-oda prefix, rev(s)-oda suffix-a match aagura longest length = longest palindromic prefix. '#' separator overlap thaandaama paathukkum.</li><li>Dry run 'abcd': rev 'dcba', combined 'abcd#dcba', last lps = 1 ('a'). Add rev.substring(0, 3) = 'dcb' → 'dcbabcd'.</li></ol>",
    code: `String shortestPalindrome(String s) {
    String rev = new StringBuilder(s).reverse().toString();
    String combined = s + "#" + rev;
    int[] lps = new int[combined.length()];
    int len = 0;
    for (int i = 1; i < combined.length(); i++) {
        while (len > 0 && combined.charAt(i) != combined.charAt(len)) len = lps[len - 1];
        if (combined.charAt(i) == combined.charAt(len)) len++;
        lps[i] = len;
    }
    int palLen = lps[combined.length() - 1];               // longest palindromic prefix
    return rev.substring(0, s.length() - palLen) + s;      // meedhi part-a munnadi podu
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 34, title: "Longest Duplicate Substring", source: "LeetCode 1044", difficulty: "Hard", pattern: "binary search + Rabin-Karp rolling hash", scenario: "Variable length repeated substring, O(n log n)", companies: "Google, Amazon",
    question: "<p><code>s</code>-la rendu or adhukku mela dhadava varra (overlap ok) longest substring return pannanum. Illana <code>\"\"</code>. n ≤ 3·10^4.</p>",
    example: "Input: s = \"banana\"\nOutput: \"ana\"",
    approach: "<ol><li>Brute force: ella pairs of substrings compare: O(n³). Suffix array O(n log n) possible aana interview-la heavy.</li><li>Monotonic: length L-la duplicate irundha L-1-layum irukkum. Adhanala length mela <b>binary search</b>.</li><li>Fixed L-ku Rabin-Karp: polynomial hash <code>h = h*BASE + c mod MOD</code>. Slide: leftmost char-oda <code>c * BASE^(L-1)</code> subtract, apram × BASE + new char. O(1) per step.</li><li>Hash collision possible, adhanala same hash vandha <code>regionMatches</code> vechu actual compare panni confirm.</li><li>Dry run 'banana': L=3 → hashes ban, ana, nan, ana → 'ana' repeat → lo=4; L=4 none → answer 'ana'.</li></ol>",
    code: `String longestDupSubstring(String s) {
    int lo = 1, hi = s.length() - 1;
    String best = "";
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        String found = dupOfLength(s, mid);
        if (found != null) { best = found; lo = mid + 1; }   // periya length try
        else hi = mid - 1;
    }
    return best;
}
String dupOfLength(String s, int len) {
    long MOD = 1_000_000_007L, BASE = 31, hash = 0, power = 1;
    for (int i = 0; i < len; i++) {
        hash = (hash * BASE + (s.charAt(i) - 'a' + 1)) % MOD;
        if (i > 0) power = power * BASE % MOD;          // BASE^(len-1)
    }
    Map<Long, List<Integer>> seen = new HashMap<>();
    seen.computeIfAbsent(hash, k -> new ArrayList<>()).add(0);
    for (int start = 1; start + len <= s.length(); start++) {
        hash = (hash - (s.charAt(start - 1) - 'a' + 1) * power % MOD + MOD) % MOD;  // left char remove
        hash = (hash * BASE + (s.charAt(start + len - 1) - 'a' + 1)) % MOD;        // right char add
        List<Integer> list = seen.computeIfAbsent(hash, k -> new ArrayList<>());
        for (int prev : list) {
            if (s.regionMatches(prev, s, start, len)) return s.substring(start, start + len);  // collision check
        }
        list.add(start);
    }
    return null;
}`,
    time: "O(n log n) expected", space: "O(n)",
    followUp: "Rabin-Karp pattern search (single pattern): pattern hash compute panni text-la slide pannunga, hash match aana mattum char compare.",
  },
  {
    no: 35, title: "Sum of Scores of Built Strings (Z-algorithm)", source: "LeetCode 2223", difficulty: "Hard", pattern: "Z-algorithm", scenario: "Ovvoru suffix-kum full string kooda common prefix", companies: "Google, Amazon",
    question: "<p><code>s</code>-oda ovvoru suffix <code>s[i..]</code>-kum, adhu <code>s</code> kooda share pannra longest common prefix length = score. Ella scores sum return pannanum (long).</p>",
    example: "Input: s = \"babab\"\nOutput: 9\nWhy: Z = [5,0,3,0,1], sum = 9",
    approach: "<ol><li>Brute force: ovvoru i-kum char-by-char compare: O(n²).</li><li>Z-array: <code>z[i]</code> = s[i..] and s oda common prefix length. Exactly indha question!</li><li>Z-box <code>[l, r)</code>: ippo varaikkum kandupidicha rightmost match segment. <code>i &lt; r</code> na <code>z[i]</code> at least <code>min(r - i, z[i - l])</code> (already theriyum). Apram r-ku appuram mattum char compare panni extend.</li><li>r eppovume munnaadi dhaan pogum, adhanala total O(n).</li><li>Dry run 'babab': i=2: compare → 'bab' match 3, box [2,5). i=4: inside box, z[4-2]=z[2]? no: z[i-l]=z[2-..]... min(1, z[2])=1 → z[4]=1. Sum 5+0+3+0+1 = 9.</li><li>Pattern search use: <code>pattern + '$' + text</code>-oda Z-array-la value == m aana match.</li></ol>",
    code: `long sumScores(String s) {
    int n = s.length();
    int[] z = new int[n];
    z[0] = n;
    long total = n;
    int l = 0, r = 0;                                  // Z-box [l, r)
    for (int i = 1; i < n; i++) {
        if (i < r) z[i] = Math.min(r - i, z[i - l]);   // box-la irundhu reuse
        while (i + z[i] < n && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;  // extend
        if (i + z[i] > r) { l = i; r = i + z[i]; }
        total += z[i];
    }
    return total;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "KMP vs Z: rendum O(n + m). Z-array concept-a explain panna easy; KMP streaming text-ku better (pattern mattum memory-la).",
  },
]);
