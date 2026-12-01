/* Two Pointers: important interview problems, Easy -> Medium -> Hard. Every pattern covered. */
DSAKit.problems([
  {
    no: 1, title: "Valid Palindrome", source: "LeetCode 125", difficulty: "Easy", pattern: "opposite ends", scenario: "String-la rendu pakkam irundhu compare, junk characters skip pannanum", mustDo: true, companies: "Meta, Microsoft, Amazon",
    question: "<p>Oru string <code>s</code> kudupaanga. Letters and digits mattum consider panni, case ignore panni, adhu palindrome-a nu check pannanum. Spaces, comma, colon ellam ignore.</p>",
    example: "Input: s = \"A man, a plan, a canal: Panama\"\nOutput: true\nWhy: clean pannaa \"amanaplanacanalpanama\", rendu pakkam irundhum same.",
    approach: "<ol><li><b>Brute force:</b> pudhu string build pannu (letters/digits mattum, lowercase), apram reverse panni compare. O(n) time aana O(n) extra space.</li><li><b>Optimal:</b> <code>left = 0</code>, <code>right = n-1</code>. Letter/digit illa-na andha pointer-a skip pannu.</li><li>Rendum valid char-a irundha lowercase-la compare. Different-na udane <code>false</code>. Same-na <code>left++</code>, <code>right--</code>.</li><li>Dry run: 'A' vs 'a' match, ' ' skip, 'm' vs 'm' match... pointers cross aagum varai mismatch illa, adhanala <code>true</code>.</li></ol>",
    code: `boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        char a = s.charAt(left), b = s.charAt(right);
        if (!Character.isLetterOrDigit(a)) { left++; continue; }   // junk-a skip pannu
        if (!Character.isLetterOrDigit(b)) { right--; continue; }
        if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false;
        left++;
        right--;
    }
    return true;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Oru character delete panna allowed-na? Adhu dhaan Valid Palindrome II (LeetCode 680).",
  },
  {
    no: 2, title: "Merge Sorted Array", source: "LeetCode 88", difficulty: "Easy", pattern: "merge (back-la irundhu)", scenario: "Rendu sorted array-a in-place merge pannanum", mustDo: true, companies: "Meta, Microsoft, Amazon, Bloomberg",
    question: "<p><code>nums1</code> (size m+n, first m elements valid, meedhi 0) and <code>nums2</code> (size n) rendum sorted. <code>nums2</code>-a <code>nums1</code>-kulla merge pannanum, result sorted-a irukkanum. Extra array use panna koodadhu.</p>",
    example: "Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3\nOutput: [1,2,2,3,5,6]",
    approach: "<ol><li><b>Brute force:</b> nums2-a nums1 end-la copy panni sort pannu: O((m+n) log(m+n)).</li><li>Front-la irundhu merge pannaa nums1 values overwrite aagidum. Adhanala <b>back-la irundhu</b> fill pannrom: end-la empty space dhaan irukku.</li><li><code>i = m-1</code>, <code>j = n-1</code>, <code>k = m+n-1</code>. Periya value-a <code>nums1[k]</code>-la podu, andha pointer-a kuraichu, <code>k--</code>.</li><li>Dry run: 3 vs 6 → 6 at k=5; 3 vs 5 → 5 at k=4; 3 vs 2 → 3 at k=3; 2 vs 2 → nums2-oda 2 at k=2; 2 vs (j=-1)... nums2 mudinjiduchu, meedhi nums1 already correct place-la.</li><li>Loop condition <code>j &gt;= 0</code> podhum: nums1 leftover already in place.</li></ol>",
    code: `void merge(int[] nums1, int m, int[] nums2, int n) {
    int i = m - 1, j = n - 1, k = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];
        else nums1[k--] = nums2[j--];   // nums2 value periyadhu / equal
    }
}`,
    time: "O(m + n)", space: "O(1)",
    followUp: "Front-la irundhu merge pannaa enna problem? nums1 values overwrite aagum, adhanala extra copy venum.",
  },
  {
    no: 3, title: "Squares of a Sorted Array", source: "LeetCode 977", difficulty: "Easy", pattern: "opposite ends + back fill", scenario: "Negative numbers irukkum sorted array", mustDo: true, companies: "Amazon, Google, Uber",
    question: "<p>Non-decreasing order-la sorted array <code>nums</code> (negatives kooda irukkalam). Ovvoru number-oda square-a sorted order-la return pannanum.</p>",
    example: "Input: nums = [-4,-1,0,3,10]\nOutput: [0,1,9,16,100]",
    approach: "<ol><li><b>Brute force:</b> square panni sort: O(n log n).</li><li>Observation: periya square eppovume <b>rendu end-la</b> dhaan irukkum (most negative or most positive). Middle-la chinna values.</li><li><code>left = 0</code>, <code>right = n-1</code>, result-a back-la irundhu (<code>pos = n-1</code>) fill pannrom. <code>|nums[left]|</code> vs <code>|nums[right]|</code>: periyadhu oda square-a <code>res[pos]</code>-la podu, andha pointer move.</li><li>Dry run: |-4| vs 10 → 100 at pos 4, right=3; |-4| vs 3 → 16 at pos 3, left=1; |-1| vs 3 → 9, right=2; |-1| vs 0 → 1, left=2; 0 → 0. Result [0,1,9,16,100].</li></ol>",
    code: `int[] sortedSquares(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int left = 0, right = n - 1;
    for (int pos = n - 1; pos >= 0; pos--) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            res[pos] = nums[left] * nums[left];
            left++;
        } else {
            res[pos] = nums[right] * nums[right];
            right--;
        }
    }
    return res;
}`,
    time: "O(n)", space: "O(n) for output (extra O(1))",
  },
  {
    no: 4, title: "Is Subsequence", source: "LeetCode 392", difficulty: "Easy", pattern: "two arrays, same direction", scenario: "Rendu different string-la oru oru pointer", mustDo: true, companies: "Amazon, Pinterest",
    question: "<p>Strings <code>s</code> and <code>t</code>. <code>s</code>, <code>t</code>-oda subsequence-a nu check pannanum (order maaradha, characters delete mattum panni s varumaa).</p>",
    example: "Input: s = \"abc\", t = \"ahbgdc\"\nOutput: true",
    approach: "<ol><li><code>i</code> s-ku, <code>j</code> t-ku. <code>t</code>-la ovvoru char-um paarkrom (<code>j++</code> eppovum).</li><li><code>s[i] == t[j]</code> aana <code>i++</code>: s-oda adutha char-a thedrom.</li><li>End-la <code>i == s.length()</code> aana ellame kedachiduchu.</li><li>Dry run: a=a (i=1), b vs h no, b=b (i=2), c vs g no, c vs d no, c=c (i=3) → true.</li><li>Greedy yen correct? Earliest match edutha future matches-ku adhigama idam irukkum.</li></ol>",
    code: `boolean isSubsequence(String s, String t) {
    int i = 0, j = 0;
    while (i < s.length() && j < t.length()) {
        if (s.charAt(i) == t.charAt(j)) i++;   // match aana s pointer move
        j++;
    }
    return i == s.length();
}`,
    time: "O(|t|)", space: "O(1)",
    followUp: "Billion s strings oru t-ku check pannanum-na? t-oda ovvoru char-ku index list vechu, binary search (next index &gt; current) panni O(|s| log |t|) per query.",
  },
  {
    no: 5, title: "Valid Palindrome II", source: "LeetCode 680", difficulty: "Easy", pattern: "opposite ends + one skip", scenario: "Mismatch vandha rendu choice try pannanum", mustDo: true, companies: "Meta, Microsoft, Amazon",
    question: "<p>String <code>s</code>. Adhigama <b>oru</b> character delete panni palindrome aakka mudiyumaa nu sollanum.</p>",
    example: "Input: s = \"abca\"\nOutput: true\nWhy: 'c' (or 'b') delete pannaa \"aba\".",
    approach: "<ol><li><b>Brute force:</b> ovvoru index-um delete panni palindrome check: O(n²).</li><li>Optimal: normal palindrome maadhiri <code>left</code>, <code>right</code> compare. Match-na rendum ulla move.</li><li>First mismatch vandha, rendu option mattum dhaan: left char-a skip (<code>left+1..right</code>) or right char-a skip (<code>left..right-1</code>). Edhavadhu onnu palindrome-a irundha true.</li><li>Dry run \"abca\": a=a, apram b vs c mismatch. Skip b → \"c\" palindrome → true.</li></ol>",
    code: `boolean validPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            // oru delete mattum: left skip or right skip
            return isPal(s, left + 1, right) || isPal(s, left, right - 1);
        }
        left++;
        right--;
    }
    return true;
}
boolean isPal(String s, int left, int right) {
    while (left < right) {
        if (s.charAt(left++) != s.charAt(right--)) return false;
    }
    return true;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "k deletes allowed-na (Valid Palindrome III)? Longest palindromic subsequence DP: n - LPS &lt;= k.",
  },
  {
    no: 6, title: "Remove Duplicates from Sorted Array", source: "LeetCode 26", difficulty: "Easy", pattern: "read / write pointer", scenario: "In-place duplicates remove", mustDo: true, companies: "Amazon, Microsoft, Adobe",
    question: "<p>Sorted array <code>nums</code>. Duplicates-a in-place remove panni unique elements-a front-la vechu, unique count <code>k</code> return pannanum. Extra array koodadhu.</p>",
    example: "Input: nums = [0,0,1,1,1,2,2,3,3,4]\nOutput: 5, nums = [0,1,2,3,4,...]",
    approach: "<ol><li><code>write</code> = adutha unique value enga podanum. <code>read</code> = ellathaiyum scan pannum.</li><li>Sorted-a irukkradhala duplicates pakkathula pakkathula irukkum. <code>nums[read] != nums[write-1]</code> aana adhu pudhu value: <code>nums[write++] = nums[read]</code>.</li><li>Dry run: write=1. read=1 (0 same) skip; read=2 (1 new) → nums[1]=1, write=2; ... end-la write=5.</li><li>Analogy: cinema queue-la oru family-la irundhu oruthar mattum ticket vaanguraanga.</li></ol>",
    code: `int removeDuplicates(int[] nums) {
    if (nums.length == 0) return 0;
    int write = 1;
    for (int read = 1; read < nums.length; read++) {
        if (nums[read] != nums[write - 1]) {   // pudhu value
            nums[write++] = nums[read];
        }
    }
    return write;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Ovvoru value-um 2 times varai allow pannanum-na? LeetCode 80 (card 22).",
  },
  {
    no: 7, title: "Remove Element", source: "LeetCode 27", difficulty: "Easy", pattern: "read / write pointer", scenario: "Oru specific value-a in-place remove", companies: "Amazon, Google",
    question: "<p>Array <code>nums</code> and value <code>val</code>. <code>val</code>-a illaadha elements-a front-la vechu avanga count return pannanum. Order maaralaam.</p>",
    example: "Input: nums = [3,2,2,3], val = 3\nOutput: 2, nums = [2,2,_,_]",
    approach: "<ol><li><code>write = 0</code>. <code>read</code> ellathaiyum paarkum.</li><li><code>nums[read] != val</code> aana keep: <code>nums[write++] = nums[read]</code>.</li><li>Dry run: 3 skip, 2 → nums[0]=2, 2 → nums[1]=2, 3 skip. Return 2.</li><li>Variant: val rare-a irundha, val kandaa end element-a swap panni <code>n--</code>: kammi writes.</li></ol>",
    code: `int removeElement(int[] nums, int val) {
    int write = 0;
    for (int read = 0; read < nums.length; read++) {
        if (nums[read] != val) nums[write++] = nums[read];   // keep pannu
    }
    return write;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 8, title: "Move Zeroes", source: "LeetCode 283", difficulty: "Easy", pattern: "read / write pointer (swap)", scenario: "Relative order maaraama zeros-a end-ku", mustDo: true, companies: "Meta, Amazon, Microsoft, Zoho",
    question: "<p>Array <code>nums</code>-la ella 0-um end-ku move pannanum, non-zero elements-oda relative order maarakoodadhu. In-place.</p>",
    example: "Input: nums = [0,1,0,3,12]\nOutput: [1,3,12,0,0]",
    approach: "<ol><li><b>Brute force:</b> pudhu array-la non-zeros copy, meedhi 0: O(n) space.</li><li>Optimal: <code>write</code> = adutha non-zero enga varanum. Non-zero paatha <code>nums[write]</code> kooda swap, <code>write++</code>.</li><li>Swap pannradhala zeros automatic-a pinnadi pogum, order-um maaraadhu.</li><li>Dry run: read=1 (1) swap with idx0 → [1,0,0,3,12], w=1; read=3 (3) swap idx1 → [1,3,0,0,12], w=2; read=4 (12) swap idx2 → [1,3,12,0,0].</li></ol>",
    code: `void moveZeroes(int[] nums) {
    int write = 0;
    for (int read = 0; read < nums.length; read++) {
        if (nums[read] != 0) {
            int t = nums[read]; nums[read] = nums[write]; nums[write] = t;   // non-zero-a front-ku
            write++;
        }
    }
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 9, title: "Reverse Vowels of a String", source: "LeetCode 345", difficulty: "Easy", pattern: "opposite ends + filter", scenario: "Sila characters mattum swap pannanum", companies: "Google, Amazon",
    question: "<p>String <code>s</code>-la vowels (a,e,i,o,u, upper/lower) mattum reverse pannanum. Matha characters same place-la.</p>",
    example: "Input: s = \"leetcode\"\nOutput: \"leotcede\"",
    approach: "<ol><li><code>left</code> forward-a adutha vowel varai move, <code>right</code> backward-a adutha vowel varai move.</li><li>Rendum vowel-la nikkumbodhu swap, apram rendum ulla move.</li><li>Dry run \"leetcode\": left=1 (e), right=7 (e) swap (same); left=2 (e), right=5 (o) swap → \"leotcede\"; left=3, right=4 cross.</li><li>Plain reverse (LeetCode 344) idhoda simple version: filter illaama ellathaiyum swap.</li></ol>",
    code: `String reverseVowels(String s) {
    char[] c = s.toCharArray();
    String vowels = "aeiouAEIOU";
    int left = 0, right = c.length - 1;
    while (left < right) {
        while (left < right && vowels.indexOf(c[left]) < 0) left++;
        while (left < right && vowels.indexOf(c[right]) < 0) right--;
        char t = c[left]; c[left] = c[right]; c[right] = t;   // rendum vowel, swap
        left++;
        right--;
    }
    return new String(c);
}`,
    time: "O(n)", space: "O(n) for char array",
  },
  {
    no: 10, title: "Intersection of Two Arrays II", source: "LeetCode 350", difficulty: "Easy", pattern: "two arrays, sort + walk", scenario: "Rendu array-la common elements (duplicates count oda)", companies: "Meta, Amazon, Google",
    question: "<p><code>nums1</code>, <code>nums2</code>. Rendu-laiyum irukkra elements-a, rendu-laiyum evlo times varudho adhula min times return pannanum.</p>",
    example: "Input: nums1 = [1,2,2,1], nums2 = [2,2]\nOutput: [2,2]",
    approach: "<ol><li>HashMap approach: nums1 frequency count, nums2 la match aana add. O(n+m) time, O(n) space.</li><li>Two pointer approach: rendaiyum sort pannu. <code>i</code>, <code>j</code>. Chinna value irukra pointer-a move. Equal-na result-la add, rendum move.</li><li>Dry run: [1,1,2,2] vs [2,2]: 1&lt;2 i++, 1&lt;2 i++, 2=2 add, 2=2 add.</li><li>Already sorted-a kudutha idhu dhaan best: O(1) extra space.</li></ol>",
    code: `int[] intersect(int[] nums1, int[] nums2) {
    Arrays.sort(nums1);
    Arrays.sort(nums2);
    List<Integer> res = new ArrayList<>();
    int i = 0, j = 0;
    while (i < nums1.length && j < nums2.length) {
        if (nums1[i] < nums2[j]) i++;
        else if (nums1[i] > nums2[j]) j++;
        else { res.add(nums1[i]); i++; j++; }   // common, rendum move
    }
    int[] out = new int[res.size()];
    for (int k = 0; k < out.length; k++) out[k] = res.get(k);
    return out;
}`,
    time: "O(n log n + m log m)", space: "O(1) extra (output thavira)",
    followUp: "nums2 disk-la irundhu memory-la load aagaadhu-na? nums1-oda HashMap vechu nums2-a chunks-a stream pannu.",
  },
  {
    no: 11, title: "Backspace String Compare", source: "LeetCode 844", difficulty: "Easy", pattern: "two arrays, back-la irundhu", scenario: "O(1) space-la rendu string compare", companies: "Google, Amazon, Microsoft",
    question: "<p>Strings <code>s</code>, <code>t</code>-la <code>'#'</code> na backspace. Rendaiyum type panna final text same-a nu sollanum.</p>",
    example: "Input: s = \"ab#c\", t = \"ad#c\"\nOutput: true\nWhy: rendum \"ac\".",
    approach: "<ol><li><b>Brute force:</b> stack use panni final string build, compare: O(n) space.</li><li>Optimal: <b>back-la irundhu</b> walk pannrom, yen-na '#' pinnadi irukkra char-a dhaan affect pannum.</li><li><code>skip</code> counter: '#' paatha skip++, normal char paathu skip &gt; 0 na skip--, illa-na adhu dhaan valid char.</li><li>Rendu string-laiyum next valid char kandupidichu compare. Mismatch-na false.</li><li>Dry run: s from back: c valid; t: c valid, match. s: '#' skip=1, b skipped, a valid; t: '#', d skipped, a valid → match. Rendum mudinjiduchu → true.</li></ol>",
    code: `boolean backspaceCompare(String s, String t) {
    int i = s.length() - 1, j = t.length() - 1;
    while (i >= 0 || j >= 0) {
        i = nextValid(s, i);
        j = nextValid(t, j);
        if (i < 0 && j < 0) return true;
        if (i < 0 || j < 0) return false;
        if (s.charAt(i) != t.charAt(j)) return false;
        i--;
        j--;
    }
    return true;
}
int nextValid(String str, int idx) {
    int skip = 0;
    while (idx >= 0) {
        if (str.charAt(idx) == '#') { skip++; idx--; }
        else if (skip > 0) { skip--; idx--; }   // backspace-la azhinja char
        else break;
    }
    return idx;
}`,
    time: "O(n + m)", space: "O(1)",
  },
  {
    no: 12, title: "Sort Array By Parity", source: "LeetCode 905", difficulty: "Easy", pattern: "opposite ends partition", scenario: "Rendu group-a partition pannanum", companies: "Amazon",
    question: "<p>Array <code>nums</code>-la ella even numbers-um munnadi, odd numbers pinnadi varanum. Order edhuvaa irukkalaam.</p>",
    example: "Input: nums = [3,1,2,4]\nOutput: [4,2,1,3] (any valid answer)",
    approach: "<ol><li><code>left</code> start, <code>right</code> end.</li><li><code>nums[left]</code> even-na already correct, <code>left++</code>. Odd-na <code>nums[right]</code> kooda swap, <code>right--</code> (swap aana value-a innum check pannanum, adhanala left move illa).</li><li>Dry run: 3 odd swap with 4 → [4,1,2,3], r=2; 4 even l=1; 1 odd swap with 2 → [4,2,1,3], r=1; 2 even l=2 &gt; r stop.</li><li>Idhu quicksort partition-oda base idea.</li></ol>",
    code: `int[] sortArrayByParity(int[] nums) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        if (nums[left] % 2 == 0) left++;
        else {
            int t = nums[left]; nums[left] = nums[right]; nums[right] = t;   // odd-a pinnadi anuppu
            right--;
        }
    }
    return nums;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 13, title: "Count Pairs Whose Sum is Less than Target", source: "LeetCode 2824", difficulty: "Easy", pattern: "opposite ends counting", scenario: "Pairs-a ondrondaa illaama mottama count pannrom", companies: "Amazon, Google",
    question: "<p>Array <code>nums</code> and <code>target</code>. <code>i &lt; j</code> and <code>nums[i] + nums[j] &lt; target</code> aana pairs evlo nu count pannanum.</p>",
    example: "Input: nums = [-1,1,2,3,1], target = 2\nOutput: 3\nWhy: (-1,1), (-1,2), (-1,1).",
    approach: "<ol><li><b>Brute force:</b> ella pairs: O(n²).</li><li>Count mattum dhaan venum, index illa, adhanala sort pannalaam.</li><li><code>nums[left] + nums[right] &lt; target</code> aana, <code>left</code> kooda <code>left+1..right</code> ella elements-um valid (avanga chinnavanga). So <code>count += right - left</code>, <code>left++</code>. Illana <code>right--</code>.</li><li>Dry run sorted [-1,1,1,2,3]: -1+3=2 not &lt; 2, r=3; -1+2=1 &lt; 2 → count += 3, l=1; 1+2=3 r=2; 1+1=2 r=1 stop. Answer 3.</li></ol>",
    code: `int countPairs(List<Integer> nums, int target) {
    List<Integer> a = new ArrayList<>(nums);
    Collections.sort(a);
    int left = 0, right = a.size() - 1, count = 0;
    while (left < right) {
        if (a.get(left) + a.get(right) < target) {
            count += right - left;   // left kooda ella right-side pairs-um valid
            left++;
        } else right--;
    }
    return count;
}`,
    time: "O(n log n)", space: "O(1) extra (copy thavira)",
    followUp: "3Sum Smaller (LeetCode 259) idhe trick: oru element fix panni meedhi-la idhe count logic.",
  },
  {
    no: 14, title: "Merge Two Sorted Lists", source: "LeetCode 21", difficulty: "Easy", pattern: "merge (linked list)", scenario: "Rendu sorted linked lists merge", mustDo: true, companies: "Amazon, Microsoft, Apple, Zoho",
    question: "<p>Rendu sorted linked lists <code>list1</code>, <code>list2</code>. Avangala splice panni oru sorted list-a return pannanum.</p>",
    example: "Input: list1 = 1->2->4, list2 = 1->3->4\nOutput: 1->1->2->3->4->4",
    approach: "<ol><li>Dummy node vechu <code>tail</code> pointer maintain pannrom: head edge case-a avoid pannum.</li><li><code>list1.val &lt;= list2.val</code> aana list1 node-a tail-la attach, list1 move. Illa-na list2.</li><li>Oru list mudinja, innoru list-oda meedhi-a apdiye attach.</li><li>Dry run: 1 vs 1 → list1 oda 1; 2 vs 1 → 1; 2 vs 3 → 2; 4 vs 3 → 3; 4 vs 4 → 4; list1 empty, attach 4.</li></ol>",
    code: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) { tail.next = list1; list1 = list1.next; }
        else { tail.next = list2; list2 = list2.next; }
        tail = tail.next;
    }
    tail.next = (list1 != null) ? list1 : list2;   // meedhi apdiye attach
    return dummy.next;
}`,
    time: "O(n + m)", space: "O(1)",
    followUp: "k sorted lists merge pannanum-na? Min-heap (LeetCode 23), O(N log k).",
  },
  {
    no: 15, title: "Middle of the Linked List", source: "LeetCode 876", difficulty: "Easy", pattern: "slow / fast", scenario: "Length theriyaama middle kandupidi", companies: "Amazon, Microsoft, Adobe",
    question: "<p>Singly linked list <code>head</code>. Middle node return pannanum. Rendu middle irundha (even length) second middle.</p>",
    example: "Input: 1->2->3->4->5->6\nOutput: node 4",
    approach: "<ol><li><b>Brute force:</b> oru pass-la length count, second pass-la n/2 node: 2 passes.</li><li>One pass: <code>slow</code> oru step, <code>fast</code> rendu step. Fast end-ku pogumbodhu slow correct-a half-la irukkum.</li><li>Dry run: (1,1) → (2,3) → (3,5) → (4,null). Slow = 4.</li><li>Analogy: race-la oruthar double speed-la odraar, avar finish pannumbodhu neenga half-way.</li></ol>",
    code: `ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;          // 1 step
        fast = fast.next.next;     // 2 steps
    }
    return slow;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "First middle venum-na? <code>while (fast.next != null &amp;&amp; fast.next.next != null)</code>.",
  },
  {
    no: 16, title: "Linked List Cycle", source: "LeetCode 141", difficulty: "Easy", pattern: "slow / fast (Floyd)", scenario: "Cycle detection", companies: "Amazon, Microsoft, Goldman Sachs",
    question: "<p>Linked list-la cycle irukka nu sollanum (edho oru node-oda next munnaadi irukkra node-a point pannudha).</p>",
    example: "Input: 3->2->0->-4, -4 points back to 2\nOutput: true",
    approach: "<ol><li><b>Brute force:</b> HashSet-la visited nodes store: O(n) space.</li><li>Floyd: slow 1 step, fast 2 step. Cycle illana fast null-ku pogum. Cycle irundha fast slow-a cycle-kulla catch pannidum (gap ovvoru step-um 1 kurayum).</li><li>Dry run: slow=3, fast=3 → (2,0) → (0,2) → (-4,-4) meet → true.</li></ol>",
    code: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;   // meet aana cycle irukku
    }
    return false;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Cycle start node venum (LeetCode 142)? Meet aana apram oru pointer-a head-ku reset panni rendaiyum 1 step-a move pannu: meet aagra idam dhaan start.",
  },
  {
    no: 17, title: "Two Sum II - Input Array Is Sorted", source: "LeetCode 167", difficulty: "Medium", pattern: "opposite ends", scenario: "Sorted array-la target sum pair", mustDo: true, companies: "Amazon, Google, Apple, Flipkart",
    question: "<p>1-indexed sorted array <code>numbers</code> and <code>target</code>. Sum target varra rendu numbers-oda indices <code>[index1, index2]</code> (1-based) return pannanum. Exactly oru answer irukkum. O(1) extra space mattum.</p>",
    example: "Input: numbers = [2,7,11,15], target = 9\nOutput: [1,2]",
    approach: "<ol><li><b>Brute force:</b> ella pairs: O(n²). HashMap: O(n) space, adhu allowed illa.</li><li>Sorted-a irukku: <code>left = 0</code>, <code>right = n-1</code>. Sum &lt; target-na sum-a periyadhaakkanum → <code>left++</code>. Sum &gt; target-na → <code>right--</code>.</li><li><b>Yen correct?</b> sum &lt; target aana, <code>numbers[left]</code> kooda edha pair pannaalum (right varaikkum) target-a reach pannadhu, adhanala adha safe-a discard pannalaam.</li><li>Dry run [2,7,11,15], 9: 2+15=17 &gt; 9 r=2; 2+11=13 r=1; 2+7=9 → [1,2].</li></ol>",
    code: `int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;
    while (left < right) {
        int sum = numbers[left] + numbers[right];
        if (sum == target) return new int[]{left + 1, right + 1};   // 1-based
        if (sum < target) left++;    // sum periyadhaakkanum
        else right--;                // sum chinnadhaakkanum
    }
    return new int[]{-1, -1};
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Array unsorted-a irundha? Sort pannaa original index poidum, adhanala HashMap (LeetCode 1) dhaan correct.",
  },
  {
    no: 18, title: "3Sum", source: "LeetCode 15", difficulty: "Medium", pattern: "fix one + two pointers", scenario: "Triplets + duplicates skip", mustDo: true, companies: "Amazon, Meta, Google, Microsoft, Flipkart",
    question: "<p>Array <code>nums</code>-la <code>nums[i] + nums[j] + nums[k] == 0</code> aagra ella <b>unique</b> triplets return pannanum (i, j, k different). Duplicate triplets koodadhu.</p>",
    example: "Input: nums = [-1,0,1,2,-1,-4]\nOutput: [[-1,-1,2],[-1,0,1]]",
    approach: "<ol><li><b>Brute force:</b> 3 loops O(n³) + Set for duplicates.</li><li>Sort pannu. Ovvoru <code>i</code>-um fix pannu, meedhi <code>i+1..n-1</code>-la Two Sum II (target = -nums[i]).</li><li>Duplicates: <code>nums[i] == nums[i-1]</code> aana skip. Triplet kedacha apram <code>left</code>, <code>right</code> rendaiyum same values-a thaandi move pannu.</li><li>Early stop: <code>nums[i] &gt; 0</code> aana meedhi ellam positive, sum 0 aagadhu.</li><li>Dry run sorted [-4,-1,-1,0,1,2]: i=-4: no pair sum 4. i=-1 (idx1): -1+2=1 → [-1,-1,2]; apram 0+1=1 → [-1,0,1]. i=-1 (idx2) duplicate skip. i=0: 1+2=3 &gt; 0 no.</li></ol>",
    code: `List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> res = new ArrayList<>();
    int n = nums.length;
    for (int i = 0; i < n - 2; i++) {
        if (nums[i] > 0) break;                           // meedhi ellam positive
        if (i > 0 && nums[i] == nums[i - 1]) continue;    // same first value skip
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                res.add(Arrays.asList(nums[i], nums[left], nums[right]));
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;
                left++;
                right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return res;
}`,
    time: "O(n²)", space: "O(1) extra (sort + output thavira)",
    followUp: "Sort panna koodadhu-na? Ovvoru i-ku HashSet use panni, result-a sorted triplet-a Set-la podu: O(n²) time, O(n) space.",
  },
  {
    no: 19, title: "3Sum Closest", source: "LeetCode 16", difficulty: "Medium", pattern: "fix one + two pointers (closest)", scenario: "Exact illa, nearest sum venum", mustDo: true, companies: "Amazon, Meta, Bloomberg",
    question: "<p>Array <code>nums</code> and <code>target</code>. Moonu numbers-oda sum target-ku <b>closest</b>-a irukkra sum-a return pannanum. Exactly oru answer.</p>",
    example: "Input: nums = [-1,2,1,-4], target = 1\nOutput: 2\nWhy: -1 + 2 + 1 = 2.",
    approach: "<ol><li>3Sum maadhiri dhaan: sort, <code>i</code> fix, left/right move.</li><li>Ovvoru sum-ukkum <code>|sum - target|</code> best-a vida chinnadha-na best update.</li><li>sum &lt; target → left++, sum &gt; target → right--, equal → udane return (idhuku mela close aagadhu).</li><li>Dry run sorted [-4,-1,1,2], t=1: i=-4: -4-1+2=-3, -4+1+2=-1 (best -1). i=-1: -1+1+2=2, |2-1|=1 &lt; 2 → best 2. Answer 2.</li></ol>",
    code: `int threeSumClosest(int[] nums, int target) {
    Arrays.sort(nums);
    int n = nums.length;
    int best = nums[0] + nums[1] + nums[2];
    for (int i = 0; i < n - 2; i++) {
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;   // closer-a irundha update
            if (sum == target) return sum;
            if (sum < target) left++;
            else right--;
        }
    }
    return best;
}`,
    time: "O(n²)", space: "O(1)",
  },
  {
    no: 20, title: "4Sum", source: "LeetCode 18", difficulty: "Medium", pattern: "fix two + two pointers", scenario: "Quadruplets, overflow careful", mustDo: true, companies: "Amazon, Google, Adobe",
    question: "<p>Array <code>nums</code> and <code>target</code>. <code>a+b+c+d == target</code> aagra ella unique quadruplets return pannanum. Values ±10^9 varai, so sum int overflow aagalaam.</p>",
    example: "Input: nums = [1,0,-1,0,-2,2], target = 0\nOutput: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]",
    approach: "<ol><li>Brute force O(n⁴). 3Sum idea-va oru level extend pannrom: sort, <code>i</code> fix, <code>j</code> fix, meedhi two pointers → O(n³).</li><li>Duplicates skip: <code>i</code>, <code>j</code> rendukkum previous same value-na continue; match aana apram left/right duplicates skip.</li><li>Sum-a <code>long</code>-la calculate pannu: 10^9 * 4 int-la overflow.</li><li>Dry run sorted [-2,-1,0,0,1,2]: i=-2, j=-1: 0+2=2? -2-1+0+2=-1 &lt; 0 l++; -2-1+1+2=0 → add. i=-2,j=0: -2+0+0+2=0 → add. i=-1,j=0: -1+0+0+1=0 → add.</li></ol>",
    code: `List<List<Integer>> fourSum(int[] nums, int target) {
    Arrays.sort(nums);
    List<List<Integer>> res = new ArrayList<>();
    int n = nums.length;
    for (int i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        for (int j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;
            int left = j + 1, right = n - 1;
            while (left < right) {
                long sum = (long) nums[i] + nums[j] + nums[left] + nums[right];   // overflow avoid
                if (sum == target) {
                    res.add(Arrays.asList(nums[i], nums[j], nums[left], nums[right]));
                    while (left < right && nums[left] == nums[left + 1]) left++;
                    while (left < right && nums[right] == nums[right - 1]) right--;
                    left++;
                    right--;
                } else if (sum < target) left++;
                else right--;
            }
        }
    }
    return res;
}`,
    time: "O(n³)", space: "O(1) extra",
    followUp: "kSum generic-a? Recursion: k == 2 aana two pointers, illana oru element fix panni (k-1)Sum call. O(n^(k-1)).",
  },
  {
    no: 21, title: "Container With Most Water", source: "LeetCode 11", difficulty: "Medium", pattern: "opposite ends (greedy shrink)", scenario: "Width vs height trade-off", mustDo: true, companies: "Amazon, Google, Meta, Microsoft",
    question: "<p><code>height[i]</code> = i position-la vertical line height. Rendu lines + x-axis vechu container panni, adhigapatcha water area return pannanum. Area = <code>min(h[l], h[r]) * (r - l)</code>.</p>",
    example: "Input: height = [1,8,6,2,5,4,8,3,7]\nOutput: 49\nWhy: index 1 (8) and index 8 (7): min 7 * width 7 = 49.",
    approach: "<ol><li><b>Brute force:</b> ella pairs: O(n²).</li><li>Start widest: <code>left = 0</code>, <code>right = n-1</code>. Area calculate, max update.</li><li><b>Chinna height pointer-a move pannu.</b> Yen? Width kurayudhu; chinna line-a vechirundha min height adhuvaa dhaan irukkum, area kooda mudiyadhu. Periya line-a move pannaa benefit-e illa. So chinnadha mattum move pannaa dhaan improve aaga chance.</li><li>Dry run: (0,8): min(1,7)*8=8, left chinnadhu → l=1. (1,8): min(8,7)*7=49, right chinnadhu → r=7: min(8,3)*6=18 ... max 49.</li></ol>",
    code: `int maxArea(int[] height) {
    int left = 0, right = height.length - 1, best = 0;
    while (left < right) {
        int area = Math.min(height[left], height[right]) * (right - left);
        best = Math.max(best, area);
        if (height[left] < height[right]) left++;   // chinna line-a move pannu
        else right--;
    }
    return best;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Idhu Trapping Rain Water-la irundhu eppadi different? Inga rendu lines mattum, ulla irukkra bars count illa; Trapping-la ovvoru bar mela water.",
  },
  {
    no: 22, title: "Remove Duplicates from Sorted Array II", source: "LeetCode 80", difficulty: "Medium", pattern: "read / write pointer (k allowed)", scenario: "Ovvoru value-um atmost 2 times", mustDo: true, companies: "Meta, Amazon, Microsoft",
    question: "<p>Sorted <code>nums</code>. Ovvoru unique value-um adhigapatcham <b>2 times</b> varra maadhiri in-place remove panni, new length return pannanum.</p>",
    example: "Input: nums = [1,1,1,2,2,3]\nOutput: 5, nums = [1,1,2,2,3,_]",
    approach: "<ol><li><code>write</code> = adutha slot. First 2 elements eppovume keep.</li><li>Rule: <code>nums[read] != nums[write-2]</code> aana keep. Yen? write-2 la same value irundha, already 2 copies irukku (sorted-a irukkradhala write-1 kooda same).</li><li>Dry run: write=2. read=2 (1) vs nums[0]=1 same → skip. read=3 (2) vs nums[0]=1 diff → nums[2]=2, w=3. read=4 (2) vs nums[1]=1 → nums[3]=2, w=4. read=5 (3) vs nums[2]=2 → nums[4]=3, w=5.</li><li>Generic: k copies allowed-na <code>nums[write-k]</code> compare.</li></ol>",
    code: `int removeDuplicates(int[] nums) {
    int write = 0;
    for (int x : nums) {
        if (write < 2 || x != nums[write - 2]) {   // 2 copies-ku mela illa-na keep
            nums[write++] = x;
        }
    }
    return write;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 23, title: "Boats to Save People", source: "LeetCode 881", difficulty: "Medium", pattern: "sort + opposite ends greedy", scenario: "Heaviest-a lightest kooda pair pannu", mustDo: true, companies: "Google, Amazon",
    question: "<p><code>people[i]</code> = weight. Ovvoru boat-um max 2 per, total weight &lt;= <code>limit</code>. Ellaraiyum anuppa minimum boats evlo?</p>",
    example: "Input: people = [3,2,2,1], limit = 3\nOutput: 3\nWhy: (1,2), (2), (3).",
    approach: "<ol><li>Sort pannu. <code>left</code> = lightest, <code>right</code> = heaviest.</li><li>Heaviest eppovume oru boat-la pogum. Lightest avar kooda fit aana, avaraiyum serthu anuppu (<code>left++</code>). <code>right--</code>, boats++.</li><li>Greedy yen correct? Heaviest kooda yaaraavadhu fit aaganum-na lightest dhaan best chance. Lightest-um fit aagala-na yaarumey fit aaga maattaanga.</li><li>Dry run sorted [1,2,2,3]: 1+3=4 &gt; 3 → 3 alone, boats=1, r=2. 1+2=3 ok → boats=2, l=1, r=1. l==r: 2 alone → boats=3.</li></ol>",
    code: `int numRescueBoats(int[] people, int limit) {
    Arrays.sort(people);
    int left = 0, right = people.length - 1, boats = 0;
    while (left <= right) {
        if (people[left] + people[right] <= limit) left++;   // lightest-um serthu pogalaam
        right--;                                              // heaviest eppovume pogum
        boats++;
    }
    return boats;
}`,
    time: "O(n log n)", space: "O(1) extra",
  },
  {
    no: 24, title: "Sort Colors", source: "LeetCode 75", difficulty: "Medium", pattern: "three pointers (Dutch National Flag)", scenario: "Moonu values-a one pass-la partition", mustDo: true, companies: "Microsoft, Amazon, Adobe, Flipkart",
    question: "<p>Array-la 0, 1, 2 mattum (red, white, blue). Library sort illaama, one pass-la in-place sort pannanum.</p>",
    example: "Input: nums = [2,0,2,1,1,0]\nOutput: [0,0,1,1,2,2]",
    approach: "<ol><li>Brute force: counting sort, 2 passes.</li><li>One pass: <code>low</code> (0 podra idam), <code>mid</code> (current), <code>high</code> (2 podra idam). Invariant: [0..low-1] = 0, [low..mid-1] = 1, [high+1..] = 2.</li><li><code>nums[mid] == 0</code>: swap with low, low++, mid++. <code>== 1</code>: mid++. <code>== 2</code>: swap with high, high-- (mid move illa, swap aana value unknown).</li><li>Dry run: [2,0,2,1,1,0] m=0 is 2 → swap h=5 → [0,0,2,1,1,2], h=4. m=0 is 0 → l=1,m=1. m=1 is 0 → l=2,m=2. m=2 is 2 → swap h=4 → [0,0,1,1,2,2], h=3. m=2 is 1 → m=3, 1 → m=4 &gt; h stop.</li></ol>",
    code: `void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) { swap(nums, low++, mid++); }
        else if (nums[mid] == 1) { mid++; }
        else { swap(nums, mid, high--); }   // mid move pannadha, pudhu value check pannanum
    }
}
void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 25, title: "Valid Triangle Number", source: "LeetCode 611", difficulty: "Medium", pattern: "fix largest + two pointers counting", scenario: "Inequality condition-la count", companies: "Bloomberg, LinkedIn",
    question: "<p>Array <code>nums</code>-la irundhu moonu numbers eduthaa triangle form aagra triplets evlo nu count pannanum (rendu sides sum &gt; moonaavadhu side).</p>",
    example: "Input: nums = [2,2,3,4]\nOutput: 3\nWhy: (2,3,4), (2,3,4), (2,2,3).",
    approach: "<ol><li>Brute force O(n³).</li><li>Sort pannaa, <code>a &lt;= b &lt;= c</code>-ku <code>a + b &gt; c</code> mattum check podhum.</li><li>Largest <code>k</code>-a end-la irundhu fix. <code>left = 0</code>, <code>right = k-1</code>. <code>nums[left]+nums[right] &gt; nums[k]</code> aana left..right-1 ella left-um valid → <code>count += right - left</code>, <code>right--</code>. Illa-na <code>left++</code>.</li><li>Dry run [2,2,3,4]: k=4: 2+3 &gt; 4 → +2, r=1: 2+2=4 no, l=1 stop. k=3: 2+2 &gt; 3 → +1. Total 3.</li></ol>",
    code: `int triangleNumber(int[] nums) {
    Arrays.sort(nums);
    int count = 0;
    for (int k = nums.length - 1; k >= 2; k--) {
        int left = 0, right = k - 1;
        while (left < right) {
            if (nums[left] + nums[right] > nums[k]) {
                count += right - left;   // left-la irundhu right-1 varai ellam valid
                right--;
            } else left++;
        }
    }
    return count;
}`,
    time: "O(n²)", space: "O(1)",
  },
  {
    no: 26, title: "Rotate Array", source: "LeetCode 189", difficulty: "Medium", pattern: "reverse with two pointers", scenario: "In-place rotation, O(1) space", companies: "Microsoft, Amazon, Zoho",
    question: "<p>Array <code>nums</code>-a right side-la <code>k</code> steps rotate pannanum, in-place. <code>k</code> n-a vida periyadha irukkalaam.</p>",
    example: "Input: nums = [1,2,3,4,5,6,7], k = 3\nOutput: [5,6,7,1,2,3,4]",
    approach: "<ol><li>Brute force: k times oru step rotate: O(n·k). Extra array: O(n) space.</li><li>Reverse trick: <code>k %= n</code>. Full array reverse, apram first k reverse, apram meedhi reverse. Ovvoru reverse-um opposite-end two pointers.</li><li>Dry run: reverse all → [7,6,5,4,3,2,1]; first 3 → [5,6,7,4,3,2,1]; rest → [5,6,7,1,2,3,4].</li><li>Edge: k = 0 or k = n → array maaradhu; <code>k %= n</code> marakkaadheenga.</li></ol>",
    code: `void rotate(int[] nums, int k) {
    int n = nums.length;
    k %= n;                       // k > n aana adjust
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}
void reverse(int[] a, int left, int right) {
    while (left < right) {
        int t = a[left]; a[left] = a[right]; a[right] = t;
        left++;
        right--;
    }
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 27, title: "Next Permutation", source: "LeetCode 31", difficulty: "Medium", pattern: "scan from right + reverse", scenario: "Suffix-a reverse panni next order", companies: "Google, Amazon, Microsoft, Flipkart",
    question: "<p>Array <code>nums</code>-oda lexicographically adutha permutation-a in-place-a maathanum. Last permutation-na (descending) smallest-ku (ascending) poganum.</p>",
    example: "Input: nums = [1,3,2]\nOutput: [2,1,3]",
    approach: "<ol><li>Brute force: ella permutations generate O(n!).</li><li>Right-la irundhu first <code>i</code> where <code>nums[i] &lt; nums[i+1]</code> (pivot) kandupidi. Adhukku right side descending.</li><li>Right-la irundhu <code>nums[i]</code>-a vida periya first <code>j</code> kandupidichu swap.</li><li>Suffix <code>i+1..n-1</code> innum descending, adha reverse (two pointers) panni smallest aakku.</li><li>Dry run [1,3,2]: i=0 (1&lt;3). j=2 (2&gt;1) swap → [2,3,1]. Reverse [3,1] → [2,1,3].</li></ol>",
    code: `void nextPermutation(int[] nums) {
    int n = nums.length, i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;   // pivot thedu
    if (i >= 0) {
        int j = n - 1;
        while (nums[j] <= nums[i]) j--;
        int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
    }
    int left = i + 1, right = n - 1;                 // suffix-a reverse pannu
    while (left < right) {
        int t = nums[left]; nums[left] = nums[right]; nums[right] = t;
        left++;
        right--;
    }
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 28, title: "Reverse Words in a String", source: "LeetCode 151", difficulty: "Medium", pattern: "opposite ends on words", scenario: "Extra spaces oda string", companies: "Microsoft, Amazon, Zoho",
    question: "<p>String <code>s</code>-la words order-a reverse pannanum. Leading/trailing spaces remove, words naduvula oru space mattum.</p>",
    example: "Input: s = \"  the sky  is blue \"\nOutput: \"blue is sky the\"",
    approach: "<ol><li>Trim panni, multiple spaces vechu split pannu: words array.</li><li><code>left = 0</code>, <code>right = words.length-1</code> swap panni ulla move: idhu reverse.</li><li>Single space vechu join.</li><li>Dry run: [the, sky, is, blue] → swap(0,3) → [blue, sky, is, the] → swap(1,2) → [blue, is, sky, the].</li></ol>",
    code: `String reverseWords(String s) {
    String[] words = s.trim().split(" +");   // ondruku mela irukkra spaces
    int left = 0, right = words.length - 1;
    while (left < right) {
        String t = words[left]; words[left] = words[right]; words[right] = t;
        left++;
        right--;
    }
    return String.join(" ", words);
}`,
    time: "O(n)", space: "O(n)",
    followUp: "char[] mutable-a irundha O(1) extra space? Full string reverse, apram ovvoru word-aiyum reverse, apram extra spaces-a read/write pointer vechu compact pannu.",
  },
  {
    no: 29, title: "Remove Nth Node From End of List", source: "LeetCode 19", difficulty: "Medium", pattern: "gap pointers (fast n munnadi)", scenario: "One pass-la end-la irundhu n-th node", companies: "Meta, Amazon, Microsoft",
    question: "<p>Linked list-la end-la irundhu <code>n</code>-th node-a remove panni head return pannanum. One pass-la panna try pannunga.</p>",
    example: "Input: head = 1->2->3->4->5, n = 2\nOutput: 1->2->3->5",
    approach: "<ol><li>Brute force: length count, apram (len-n)-th node: 2 passes.</li><li>Dummy node vechu, <code>fast</code>-a <code>n+1</code> steps munnaadi anuppu. Apram rendaiyum serthu move, fast null aagumbodhu slow remove panna vendiya node-ku munnaadi irukkum.</li><li><code>slow.next = slow.next.next</code>.</li><li>Dry run n=2: fast 3 steps → node 3. Move together: (slow 1, fast 4), (2, 5), (3, null). slow=3, remove 4.</li><li>Dummy yen? Head-e remove panna vendiyadhu-na (n = length) edge case easy aagum.</li></ol>",
    code: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode slow = dummy, fast = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next;   // n+1 gap
    while (fast != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;   // target node-a skip
    return dummy.next;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 30, title: "Find the Duplicate Number", source: "LeetCode 287", difficulty: "Medium", pattern: "slow / fast on array (Floyd)", scenario: "Array-a linked list maadhiri paakradhu", companies: "Amazon, Microsoft, Google",
    question: "<p><code>n+1</code> integers, ovvonnum <code>[1, n]</code> range-la. Oru number repeat aagudhu (pala times kooda). Array-a modify pannaama, O(1) extra space-la adha kandupidi.</p>",
    example: "Input: nums = [1,3,4,2,2]\nOutput: 2",
    approach: "<ol><li>Brute: sort (modify pannudhu) or HashSet (O(n) space), rendum allowed illa.</li><li><code>i → nums[i]</code> nu edge podunga: idhu linked list. Duplicate value-ku rendu incoming edges, adhanala cycle; cycle start = duplicate.</li><li>Floyd phase 1: slow = nums[slow], fast = nums[nums[fast]], meet varai. Phase 2: slow = 0 reset, rendum 1 step, meet point = answer.</li><li>Dry run [1,3,4,2,2]: path 0→1→3→2→4→2→4... Phase 1 meet at 4 (or 2). Phase 2: slow 0→1→3→2, fast 4→2→4→2... meet at 2.</li></ol>",
    code: `int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[nums[0]];
    while (slow != fast) {          // phase 1: cycle-kulla meet
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    slow = 0;
    while (slow != fast) {          // phase 2: cycle start = duplicate
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
    time: "O(n)", space: "O(1)",
  },
  {
    no: 31, title: "Number of Subsequences That Satisfy the Given Sum Condition", source: "LeetCode 1498", difficulty: "Medium", pattern: "sort + opposite ends + power of 2", scenario: "Min + max condition-la subsequences count", companies: "Amazon, Google",
    question: "<p>Array <code>nums</code> and <code>target</code>. Non-empty subsequences-la <code>min + max &lt;= target</code> aagra count-a <code>10^9+7</code> mod-la return pannanum.</p>",
    example: "Input: nums = [3,5,6,7], target = 9\nOutput: 4\nWhy: [3], [3,5], [3,6], [3,5,6].",
    approach: "<ol><li>Subsequence-la min/max mattum dhaan matter, order illa → sort pannalaam.</li><li><code>nums[left] + nums[right] &lt;= target</code> aana, <code>left</code> min-a fix panni, <code>left+1..right</code> la edha venaalum edukkalaam: <code>2^(right-left)</code> subsequences. Add panni <code>left++</code>. Illa-na <code>right--</code>.</li><li>Powers of 2-a mod-oda precompute pannu (overflow avoid).</li><li>Dry run: 3+7 &gt; 9 r=2; 3+6=9 → +2^2=4, l=1; 5+6 &gt; 9 r=1; 5+5 &gt; 9 r=0 stop. Answer 4.</li></ol>",
    code: `int numSubseq(int[] nums, int target) {
    final int MOD = 1_000_000_007;
    Arrays.sort(nums);
    int n = nums.length;
    int[] pow = new int[n];
    pow[0] = 1;
    for (int i = 1; i < n; i++) pow[i] = (int) ((pow[i - 1] * 2L) % MOD);
    int left = 0, right = n - 1, ans = 0;
    while (left <= right) {
        if (nums[left] + nums[right] <= target) {
            ans = (ans + pow[right - left]) % MOD;   // left min, meedhi free choice
            left++;
        } else right--;
    }
    return ans;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 32, title: "Trapping Rain Water", source: "LeetCode 42", difficulty: "Hard", pattern: "opposite ends with running max", scenario: "O(1) space-la prefix/suffix max replace", mustDo: true, companies: "Amazon, Google, Microsoft, Goldman Sachs, Flipkart",
    question: "<p><code>height[i]</code> = elevation bars (width 1). Mazhai peidha apram evlo water thangum nu return pannanum.</p>",
    example: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6",
    approach: "<ol><li>Index i-la water = <code>min(maxLeft[i], maxRight[i]) - height[i]</code>.</li><li><b>Brute force:</b> ovvoru i-kum left max, right max scan: O(n²). <b>Better:</b> prefix max and suffix max arrays: O(n) time, O(n) space.</li><li><b>Optimal:</b> <code>left</code>, <code>right</code>, <code>leftMax</code>, <code>rightMax</code>. <code>height[left] &lt; height[right]</code> aana, left side-ku right-la kandippa periya bar irukku, so water left-ku <code>leftMax</code> mattum decide pannum: <code>water += leftMax - height[left]</code>, <code>left++</code>. Illa-na right side-ku same logic.</li><li>Dry run start: l=0 (0) &lt; r=11 (1): leftMax=0, water 0, l=1. h=1 &lt;= 1 → else branch: rightMax=1, water 0, r=10. h[1]=1 &lt; h[10]=2: leftMax=1, l=2: h=0 → water += 1 ... total 6.</li><li>Analogy: rendu pakkam suvar; chinna suvar pakkam dhaan water level-a decide pannum.</li></ol>",
    code: `int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        if (height[left] < height[right]) {
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];     // right-la periya suvar irukku, leftMax decide pannum
            left++;
        } else {
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
            right--;
        }
    }
    return water;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "2D version (Trapping Rain Water II, LeetCode 407)? Boundary cells-a min-heap-la vechu BFS. Stack approach kooda irukku (monotonic stack, O(n) space).",
  },
]);
