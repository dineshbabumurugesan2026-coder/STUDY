/* 08 · Sorting: problem cards, Easy -> Medium -> Hard. Every card: Tanglish question + walkthrough + Java solution. */
DSAKit.problems([
  {
    no: 1, title: "Bubble Sort (early exit optimisation)", source: "Classic", difficulty: "Easy", pattern: "adjacent swap", scenario: "Basic O(n²) sort, already sorted input-ku O(n)",
    companies: "Zoho, TCS, Infosys",
    question: "<p>Oru <code>int[] arr</code> kudupaanga. Adha ascending order-la <b>bubble sort</b> use panni in-place sort pannanum. Interviewer kandippa kekkara follow-up: already sorted array-ku O(n)-la mudiyanum.</p>",
    example: "Input: arr = [5,1,4,2,8]\nOutput: [1,2,4,5,8]\nWhy: ovvoru pass-um periya element-a kadaisi-ku 'bubble' pannudhu.",
    approach: "<ol><li>Ovvoru pass-la adjacent pair <code>arr[j]</code>, <code>arr[j+1]</code> compare pannrom; left periyadha irundha swap.</li><li>Pass <code>i</code> mudinja apram, kadaisi <code>i+1</code> elements already correct place-la irukkum (soda bottle-la bubble mela pora maadhiri periya value right-ku poyidum). Adhanala inner loop <code>n-1-i</code> varaikkum mattum.</li><li><b>Early exit:</b> oru pass-la oru swap kooda nadakkala na array already sorted. <code>swapped = false</code> aana break.</li><li>Dry run [5,1,4,2,8]: pass 1 → [1,4,2,5,8] (swapped=true), pass 2 → [1,2,4,5,8], pass 3 → swap illa → break.</li><li>Stable: equal elements swap aagaadhu (<code>&gt;</code> mattum use pannrom, <code>&gt;=</code> illa).</li></ol>",
    code: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {          // strict > : stable-a irukkum
                int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
                swapped = true;
            }
        }
        if (!swapped) break;                     // swap illa na already sorted
    }
}`,
    time: "O(n²) worst/avg, O(n) best (sorted)", space: "O(1)",
    followUp: "Stable-a? Aamaa, strict <code>&gt;</code> use pannina. Number of swaps = number of inversions.",
  },
  {
    no: 2, title: "Selection Sort", source: "Classic", difficulty: "Easy", pattern: "min select + swap", scenario: "Minimum swaps venum podhu (max n-1 swaps)",
    question: "<p><code>int[] arr</code>-a selection sort use panni ascending order-la sort pannanum. Yen idhu <b>stable illa</b>, yen swaps count kammi nu explain pannanum.</p>",
    example: "Input: arr = [64,25,12,22,11]\nOutput: [11,12,22,25,64]",
    approach: "<ol><li>Position <code>i</code>-ku, <code>i..n-1</code>-la minimum index <code>minIdx</code> kandupidi.</li><li><code>arr[i]</code>, <code>arr[minIdx]</code> swap. Ippo <code>0..i</code> sorted.</li><li>Class-la height order-la nikka vekkra maadhiri: ovvoru round-um kuttaiyaana aala munnaadi kooptu varrom.</li><li>Dry run: i=0 → min 11 (idx 4), swap → [11,25,12,22,64]; i=1 → min 12 → [11,12,25,22,64]; i=2 → 22 → [11,12,22,25,64].</li><li>Comparisons eppovume n(n-1)/2, sorted input-ku kooda O(n²). Aana swaps max n-1 dhaan, write costly aana memory-la useful.</li><li>Stable illa: [2a, 2b, 1] → first swap 2a-va kadaisi-ku anuppum → [1, 2b, 2a].</li></ol>",
    code: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;   // chinna value index update
        }
        int t = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = t;
    }
}`,
    time: "O(n²) all cases", space: "O(1)",
  },
  {
    no: 3, title: "Insertion Sort", source: "Classic", difficulty: "Easy", pattern: "shift + insert", scenario: "Nearly sorted / chinna array (Java Arrays.sort-um chinna size-ku idhu dhaan)",
    companies: "Amazon, Zoho",
    question: "<p><code>int[] arr</code>-a insertion sort use panni sort pannanum. Nearly sorted input-ku yen idhu best nu sollanum.</p>",
    example: "Input: arr = [12,11,13,5,6]\nOutput: [5,6,11,12,13]",
    approach: "<ol><li>Cards kaila vechu sort panra maadhiri: left side <code>0..i-1</code> eppovume sorted. Pudhu card <code>key = arr[i]</code>-a correct place-la insert pannrom.</li><li><code>j = i-1</code> irundhu, <code>arr[j] &gt; key</code> irukkra varaikkum <code>arr[j+1] = arr[j]</code> (right-ku shift), <code>j--</code>.</li><li>Apram <code>arr[j+1] = key</code>.</li><li>Dry run i=3 (key=5) on [11,12,13,5,6]: 13 → shift, 12 → shift, 11 → shift, j=-1 → arr[0]=5 → [5,11,12,13,6].</li><li>Work = number of inversions. Nearly sorted na inversions kammi → almost O(n). Stable + in-place + online (data stream-a varum podhe sort pannalaam).</li></ol>",
    code: `void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {   // periya elements-a right-ku shift
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;                  // key correct place-la
    }
}`,
    time: "O(n²) worst, O(n + inversions), O(n) best", space: "O(1)",
    followUp: "Every element correct position-la irundhu max k distance thalli irundha? Insertion sort O(n·k), illana size k+1 min-heap vechu O(n log k).",
  },
  {
    no: 4, title: "Merge Sorted Array", source: "LeetCode 88", difficulty: "Easy", pattern: "merge step (from the back)", scenario: "Rendu sorted arrays merge, extra space illama",
    companies: "Meta, Microsoft, Amazon", mustDo: true,
    question: "<p><code>nums1</code> (size m+n, kadaisi n slots 0) and <code>nums2</code> (size n), rendum sorted. <code>nums2</code>-a <code>nums1</code>-kulla merge pannanum, result sorted-a <code>nums1</code>-laye irukkanum.</p>",
    example: "Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3\nOutput: [1,2,2,3,5,6]",
    approach: "<ol><li>Brute: nums2-a copy panni Arrays.sort → O((m+n) log(m+n)). Merge sort-oda merge step use panna O(m+n).</li><li>Front-la irundhu merge panna nums1 values overwrite aagum. Adhanala <b>back-la irundhu</b> fill pannrom: kadaisi slot-la periya value.</li><li><code>i = m-1</code>, <code>j = n-1</code>, <code>k = m+n-1</code>. <code>nums1[i] &gt; nums2[j]</code> na <code>nums1[k--] = nums1[i--]</code>, illana nums2-oda value.</li><li><code>j &lt; 0</code> aana mudinjidum; nums1 left-overs already correct place-la.</li><li>Dry run: 3 vs 6 → k=5:6; 3 vs 5 → k=4:5; 3 vs 2 → k=3:3; 2 vs 2 → nums2-oda 2 → k=2:2; j=-1 stop → [1,2,2,3,5,6].</li></ol>",
    code: `void merge(int[] nums1, int m, int[] nums2, int n) {
    int i = m - 1, j = n - 1, k = m + n - 1;
    while (j >= 0) {                          // nums2 kaali aana podhum
        if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];
        else nums1[k--] = nums2[j--];
    }
}`,
    time: "O(m + n)", space: "O(1)",
  },
  {
    no: 5, title: "Valid Anagram", source: "LeetCode 242", difficulty: "Easy", pattern: "sort vs counting sort", scenario: "Sorting-a canonical form-a use pannradhu",
    companies: "Amazon, Google, Bloomberg",
    question: "<p>Rendu strings <code>s</code>, <code>t</code> (lowercase letters). <code>t</code> <code>s</code>-oda anagram-a (same letters, same count) nu return pannanum.</p>",
    example: "Input: s = \"anagram\", t = \"nagaram\"\nOutput: true",
    approach: "<ol><li>Approach 1: rendaiyum sort panni compare → O(n log n). Sort pannina anagrams same string aagidum (canonical form).</li><li>Approach 2 (counting sort idea): alphabet 26 dhaan, adhanala <code>int[26] cnt</code>. s-la <code>++</code>, t-la <code>--</code>. Ellaame 0 na anagram → O(n).</li><li>Length different na udane false.</li><li>Dry run \"rat\" vs \"car\": r:+1-1=0, a:0, t:+1, c:-1 → non-zero → false.</li></ol>",
    code: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] cnt = new int[26];
    for (int i = 0; i < s.length(); i++) {
        cnt[s.charAt(i) - 'a']++;
        cnt[t.charAt(i) - 'a']--;
    }
    for (int c : cnt) if (c != 0) return false;
    return true;
}`,
    time: "O(n)", space: "O(1) (26 size)",
    followUp: "Unicode characters irundha? <code>HashMap&lt;Character,Integer&gt;</code> use pannu, illana sort approach.",
  },
  {
    no: 6, title: "Squares of a Sorted Array", source: "LeetCode 977", difficulty: "Easy", pattern: "two pointer merge", scenario: "Negatives irukkra sorted array, sort pannama O(n)",
    companies: "Google, Uber, Facebook",
    question: "<p>Non-decreasing sorted <code>nums</code> (negatives irukkalaam). Ovvoru number-oda square-a sorted order-la return pannanum.</p>",
    example: "Input: nums = [-4,-1,0,3,10]\nOutput: [0,1,9,16,100]",
    approach: "<ol><li>Brute: square panni Arrays.sort → O(n log n).</li><li>Observation: periya square rendu ends-la onnula dhaan irukkum (-4 or 10). Adhanala <code>left=0</code>, <code>right=n-1</code>, result-a back-la irundhu fill.</li><li><code>|nums[left]| &gt; |nums[right]|</code> na left square-a podu, <code>left++</code>; illana right, <code>right--</code>.</li><li>Dry run: |-4| vs 10 → 100 at idx 4; -4 vs 3 → 16 at idx 3; -1 vs 3 → 9; -1 vs 0 → 1; 0 → 0.</li></ol>",
    code: `int[] sortedSquares(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int left = 0, right = n - 1;
    for (int k = n - 1; k >= 0; k--) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            res[k] = nums[left] * nums[left]; left++;
        } else {
            res[k] = nums[right] * nums[right]; right--;
        }
    }
    return res;
}`,
    time: "O(n)", space: "O(1) extra (output thavira)",
  },
  {
    no: 7, title: "Relative Sort Array", source: "LeetCode 1122", difficulty: "Easy", pattern: "counting sort", scenario: "Small value range (0..1000), custom order",
    companies: "Amazon, DE Shaw",
    question: "<p><code>arr1</code>, <code>arr2</code> kudupaanga; arr2 distinct, adhoda ellaa elements-um arr1-la irukku. arr1-a arr2-oda order-la sort pannanum; arr2-la illadha elements kadaisi-la ascending-a varanum. Values 0..1000.</p>",
    example: "Input: arr1 = [2,3,1,3,2,4,6,7,9,2,19], arr2 = [2,1,4,3,9,6]\nOutput: [2,2,2,1,4,3,3,9,6,7,19]",
    approach: "<ol><li>Comparator approach: arr2 index-a rank-a vechu sort → O(n log n).</li><li>Range chinnadhu (0..1000), adhanala <b>counting sort</b>: <code>cnt[v]++</code> for arr1.</li><li>arr2 order-la ovvoru <code>v</code>-kum <code>cnt[v]</code> thadava output-la podu, <code>cnt[v] = 0</code>.</li><li>Apram 0..1000 scan panni meedhi irukkradha ascending-a podu.</li><li>Dry run: cnt[2]=3 → 2,2,2; cnt[1]=1 → 1; ... remaining 7, 19.</li></ol>",
    code: `int[] relativeSortArray(int[] arr1, int[] arr2) {
    int[] cnt = new int[1001];
    for (int v : arr1) cnt[v]++;
    int[] res = new int[arr1.length];
    int k = 0;
    for (int v : arr2) {
        while (cnt[v]-- > 0) res[k++] = v;   // arr2 order-la podu
    }
    for (int v = 0; v <= 1000; v++) {
        while (cnt[v] > 0) { res[k++] = v; cnt[v]--; }   // meedhi ascending
    }
    return res;
}`,
    time: "O(n + R), R = 1001", space: "O(R)",
  },
  {
    no: 8, title: "Height Checker", source: "LeetCode 1051", difficulty: "Easy", pattern: "counting sort", scenario: "Sorted version kooda compare pannanum",
    question: "<p>Students heights <code>heights</code> (1..100). Sorted order-la nikkanum. Evlo indices-la current height expected (sorted) height-oda match aagala nu count pannanum.</p>",
    example: "Input: heights = [1,1,4,2,1,3]\nOutput: 3\nWhy: expected = [1,1,1,2,3,4], index 2,4,5 mismatch.",
    approach: "<ol><li>Simple: copy edu, Arrays.sort, compare → O(n log n).</li><li>Heights 1..100 mattum, adhanala counting sort: <code>cnt[h]++</code>.</li><li>Pointer <code>h</code> chinna height-la irundhu; ovvoru index-kum next available expected height edu (cnt 0 na h++), match illana ans++.</li><li>Ippo O(n + 100).</li></ol>",
    code: `int heightChecker(int[] heights) {
    int[] cnt = new int[101];
    for (int h : heights) cnt[h]++;
    int ans = 0, h = 0;
    for (int x : heights) {
        while (cnt[h] == 0) h++;          // next expected height
        if (x != h) ans++;
        cnt[h]--;
    }
    return ans;
}`,
    time: "O(n + 100)", space: "O(100)",
  },
  {
    no: 9, title: "Minimum Absolute Difference", source: "LeetCode 1200", difficulty: "Easy", pattern: "sort then adjacent scan", scenario: "Sort pannina closest pair adjacent-a varum",
    companies: "Amazon, Microsoft",
    question: "<p>Distinct integers <code>arr</code>. Minimum absolute difference irukkra ellaa pairs <code>[a, b]</code> (a &lt; b) ascending-a return pannanum.</p>",
    example: "Input: arr = [4,2,1,3]\nOutput: [[1,2],[2,3],[3,4]]",
    approach: "<ol><li>Brute: ellaa pairs O(n²).</li><li>Key insight: sort pannina, minimum difference eppovume <b>adjacent</b> elements-ku naduvula dhaan. (a &lt; b &lt; c na c-a &gt;= b-a.)</li><li>Sort, oru pass-la min diff, second pass-la (or same pass) adha match aagra pairs collect.</li><li>Pudhu chinna diff vandha list-a clear pannu.</li></ol>",
    code: `List<List<Integer>> minimumAbsDifference(int[] arr) {
    Arrays.sort(arr);
    List<List<Integer>> res = new ArrayList<>();
    int best = Integer.MAX_VALUE;
    for (int i = 1; i < arr.length; i++) {
        int d = arr[i] - arr[i - 1];
        if (d < best) { best = d; res.clear(); }   // pudhu minimum, pazhaya pairs venaam
        if (d == best) res.add(Arrays.asList(arr[i - 1], arr[i]));
    }
    return res;
}`,
    time: "O(n log n)", space: "O(log n) sort stack (output thavira)",
  },
  {
    no: 10, title: "Sort Array by Increasing Frequency", source: "LeetCode 1636", difficulty: "Easy", pattern: "multi-key custom comparator", scenario: "Tie-break rule irukkra comparator (freq asc, value desc)",
    companies: "Amazon, eBay",
    question: "<p><code>nums</code>-a frequency <b>increasing</b> order-la sort pannanum. Same frequency-na value <b>decreasing</b> order-la. Values -100..100.</p>",
    example: "Input: nums = [2,3,1,3,2]\nOutput: [1,3,3,2,2]\nWhy: 1 freq 1; 2, 3 rendum freq 2, so periya 3 first.",
    approach: "<ol><li>HashMap-la frequency count.</li><li><code>int[]</code>-ku lambda comparator podaa mudiyaadhu (primitive). Adhanala <code>Integer[]</code>-a box pannrom.</li><li>Comparator: first key freq ascending; equal na second key value descending: <code>fa != fb ? fa - fb : b - a</code>.</li><li>Comparator rules: consistent-a irukkanum (a&lt;b and b&lt;c na a&lt;c). Random / inconsistent return panna Java TimSort 'Comparison method violates its general contract' exception podum.</li><li>Dry run: freq {2:2, 3:2, 1:1} → 1 (freq1), then 3, 3 (freq 2, bigger), then 2, 2.</li></ol>",
    code: `int[] frequencySort(int[] nums) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums) freq.merge(x, 1, Integer::sum);
    Integer[] boxed = new Integer[nums.length];
    for (int i = 0; i < nums.length; i++) boxed[i] = nums[i];
    Arrays.sort(boxed, (a, b) -> {
        int fa = freq.get(a), fb = freq.get(b);
        if (fa != fb) return Integer.compare(fa, fb);   // freq ascending
        return Integer.compare(b, a);                   // tie: value descending
    });
    for (int i = 0; i < nums.length; i++) nums[i] = boxed[i];
    return nums;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Java-la <code>Arrays.sort(Integer[])</code> TimSort (stable); <code>Arrays.sort(int[])</code> dual-pivot quicksort (stable illa, aana primitives-ku stability matter aagaadhu).",
  },
  {
    no: 11, title: "Missing Number", source: "LeetCode 268", difficulty: "Easy", pattern: "cyclic sort", scenario: "Values 0..n range-la: ovvoru value-um adhoda index-ku",
    companies: "Amazon, Microsoft, Apple",
    question: "<p><code>nums</code>-la n distinct numbers, range [0, n]. Missing aana ore oru number-a return pannanum. O(n) time, O(1) space.</p>",
    example: "Input: nums = [3,0,1]\nOutput: 2",
    approach: "<ol><li>Sort panni <code>nums[i] != i</code> first index → O(n log n).</li><li><b>Cyclic sort:</b> value <code>v</code> correct-a index <code>v</code>-la irukkanum. <code>nums[i] &lt; n</code> and <code>nums[i] != nums[nums[i]]</code> na swap; illana i++. Ovvoru swap oru value-a permanent-a correct place-la vekkum, adhanala total swaps ≤ n.</li><li>Apram first <code>nums[i] != i</code> dhaan answer; ellaam correct na answer n.</li><li>Dry run [3,0,1]: i=0, 3==n skip; i=1 → 0 to idx0 → [0,3,1]; idx1 3 skip; i=2 → 1 to idx1 → [0,1,3]. Scan: idx2 has 3 → answer 2.</li><li>Alternative: sum formula n(n+1)/2 - sum, or XOR. Interview-la cyclic sort pattern kaatta idhu nalla example.</li></ol>",
    code: `int missingNumber(int[] nums) {
    int n = nums.length, i = 0;
    while (i < n) {
        int v = nums[i];
        if (v < n && nums[v] != v) {         // v-a adhoda index-ku anuppu
            nums[i] = nums[v]; nums[v] = v;
        } else i++;
    }
    for (i = 0; i < n; i++) if (nums[i] != i) return i;
    return n;
}`,
    time: "O(n)", space: "O(1)",
    followUp: "Input modify panna koodaadhu na? XOR of 0..n and all nums.",
  },
  {
    no: 12, title: "Sort Colors (Dutch National Flag)", source: "LeetCode 75", difficulty: "Medium", pattern: "3-way partition", scenario: "Only 3 distinct values, one pass in-place",
    companies: "Microsoft, Amazon, Adobe, Flipkart", mustDo: true,
    question: "<p><code>nums</code>-la 0 (red), 1 (white), 2 (blue) mattum. Library sort use pannama, in-place, one pass-la 0s, 1s, 2s order-la arrange pannanum.</p>",
    example: "Input: nums = [2,0,2,1,1,0]\nOutput: [0,0,1,1,2,2]",
    approach: "<ol><li>Two-pass: counting sort (count 0,1,2, refill). Correct, aana one-pass kekkuvaanga.</li><li>Three pointers: <code>low</code> (0s boundary), <code>mid</code> (current), <code>high</code> (2s boundary). Invariant: [0..low-1]=0, [low..mid-1]=1, [high+1..n-1]=2.</li><li><code>nums[mid]==0</code> → swap(low, mid), low++, mid++.<br><code>==1</code> → mid++.<br><code>==2</code> → swap(mid, high), high-- (mid move pannadha! swap aagi vandha value innum check pannala).</li><li>Dry run [2,0,2,1,1,0]: mid=0 is 2 → swap with high(5) → [0,0,2,1,1,2], high=4; 0 → low=1,mid=1; 0 → low=2,mid=2; 2 → swap with 4 → [0,0,1,1,2,2], high=3; 1 → mid=3; 1 → mid=4 &gt; high stop.</li><li>Idhu dhaan quicksort-oda 3-way partition: duplicates neraya irundha quicksort-a fast aakkum.</li></ol>",
    code: `void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t;
            low++; mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            int t = nums[high]; nums[high] = nums[mid]; nums[mid] = t;
            high--;                          // mid-a move pannadha
        }
    }
}`,
    time: "O(n) one pass", space: "O(1)",
    followUp: "k colors irundha (Sort Colors II)? Counting sort O(n + k), illana color range-a divide & conquer O(n log k).",
  },
  {
    no: 13, title: "Sort an Array: Merge Sort", source: "LeetCode 912", difficulty: "Medium", pattern: "divide & conquer (merge sort)", scenario: "Guaranteed O(n log n) + stable sort from scratch",
    companies: "Amazon, Microsoft, Google, Zoho", mustDo: true,
    question: "<p><code>nums</code>-a ascending order-la sort pannanum, <b>built-in sort use pannakoodaadhu</b>. O(n log n) time venum. Interviewer merge sort-um quick sort-um rendaiyum ezhudha solluvaanga.</p>",
    example: "Input: nums = [5,2,3,1]\nOutput: [1,2,3,5]",
    approach: "<ol><li>Bubble/insertion O(n²), n = 5·10⁴-ku TLE. Divide & conquer venum.</li><li><b>Divide:</b> array-a paadhi paadhiya split, size 1 aagra varaikkum (size 1 = already sorted).</li><li><b>Conquer/merge:</b> rendu sorted halves-a two pointers vechu merge. Rendu sorted answer-sheet bundles-a ore bundle-a merge panra teacher maadhiri: rendu top sheet-la chinnadha eduthu podu.</li><li><code>&lt;=</code> use panni left-a first edukkrom: adhanala <b>stable</b>.</li><li>Dry run [5,2,3,1]: split [5,2] [3,1] → [2,5] [1,3] → merge: 1 (right), 2, 3, 5 → [1,2,3,5].</li><li>Levels = log n, ovvoru level-um merge total O(n) → O(n log n) every case. Temp array oru thadava allocate panni reuse pannrom (ovvoru call-la new array venaam).</li></ol>",
    code: `int[] sortArray(int[] nums) {
    int[] tmp = new int[nums.length];
    mergeSort(nums, 0, nums.length - 1, tmp);
    return nums;
}
void mergeSort(int[] a, int lo, int hi, int[] tmp) {
    if (lo >= hi) return;                         // size 0/1 already sorted
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid, tmp);
    mergeSort(a, mid + 1, hi, tmp);
    if (a[mid] <= a[mid + 1]) return;             // already order-la irundha merge venaam
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];  // <= : stable
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
}`,
    time: "O(n log n) best/avg/worst", space: "O(n) temp + O(log n) recursion",
    followUp: "Linked list sort pannanum na merge sort dhaan best (random access venaam, O(1) extra). External sorting (RAM-la fit aagadha huge file) kooda merge sort dhaan.",
  },
  {
    no: 14, title: "Sort an Array: Quick Sort (random pivot, Lomuto + Hoare)", source: "LeetCode 912", difficulty: "Medium", pattern: "partition (quick sort)", scenario: "In-place average O(n log n), worst case avoid panna random pivot",
    companies: "Amazon, Microsoft, Google, Adobe", mustDo: true,
    question: "<p>Adhe LeetCode 912: built-in illama sort pannanum, aana ippo <b>quick sort</b>. Lomuto and Hoare partition rendaiyum theriyanum, worst case O(n²) eppo varum nu sollanum.</p>",
    example: "Input: nums = [5,1,1,2,0,0]\nOutput: [0,0,1,1,2,5]",
    approach: "<ol><li>Idea: oru <b>pivot</b> edu, chinnadhu ellaam left, periyadhu ellaam right (partition). Pivot ippo final position-la. Apram left part, right part-a recursively sort.</li><li><b>Lomuto:</b> pivot = <code>a[hi]</code>. <code>i</code> = 'pivot-a vida chinna elements' boundary. <code>j</code> lo..hi-1 scan; <code>a[j] &lt; pivot</code> na <code>i++</code>, swap(i, j). Kadaisi-la swap(i+1, hi), return i+1.</li><li>Dry run [3,6,2,5,4] pivot 4: j=0 3&lt;4 → i=0; 6 skip; 2 → i=1 swap → [3,2,6,5,4]; 5 skip; final swap(2,4) → [3,2,4,5,6], pivot idx 2.</li><li><b>Worst case:</b> sorted array + kadaisi element pivot → ovvoru partition n-1 / 0 split → O(n²). Fix: <b>random pivot</b> (random index-a hi-oda swap).</li><li><b>Hoare:</b> rendu pointers ends-la irundhu ulla varudhu, wrong side elements-a swap. Lomuto-va vida ~3x kammi swaps, and all-equal array-la kooda balanced split → duplicates heavy input-ku idhu safe.</li><li>Stable illa, but in-place, cache-friendly: practice-la merge sort-a vida fast.</li></ol>",
    code: `Random rnd = new Random();
int[] sortArray(int[] nums) {
    quickSortHoare(nums, 0, nums.length - 1);
    return nums;
}
// ---- Lomuto version ----
void quickSortLomuto(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int p = lomuto(a, lo, hi);
    quickSortLomuto(a, lo, p - 1);
    quickSortLomuto(a, p + 1, hi);
}
int lomuto(int[] a, int lo, int hi) {
    swap(a, lo + rnd.nextInt(hi - lo + 1), hi);   // random pivot kadaisi-ku
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) swap(a, ++i, j);        // chinnadha left zone-ku
    }
    swap(a, i + 1, hi);                           // pivot final place
    return i + 1;
}
// ---- Hoare version (duplicates-ku safe) ----
void quickSortHoare(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    swap(a, lo, lo + rnd.nextInt(hi - lo + 1));      // random pivot-a lo-ku (pivot a[hi] na infinite loop risk)
    int pivot = a[lo];
    int i = lo - 1, j = hi + 1;
    while (true) {
        do i++; while (a[i] < pivot);
        do j--; while (a[j] > pivot);
        if (i >= j) break;
        swap(a, i, j);
    }
    quickSortHoare(a, lo, j);                     // Hoare-la j included
    quickSortHoare(a, j + 1, hi);
}
void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }`,
    time: "O(n log n) average, O(n²) worst (random pivot-oda very unlikely)", space: "O(log n) avg recursion",
    followUp: "Recursion depth O(log n) guarantee panna: chinna part-ku recurse, periya part-ku loop. Java Arrays.sort(int[]) = dual-pivot quicksort; Object[] = TimSort (stable).",
  },
  {
    no: 15, title: "Heap Sort", source: "Classic (LeetCode 912 variant)", difficulty: "Medium", pattern: "binary heap", scenario: "O(n log n) worst case + O(1) extra space",
    companies: "Microsoft, Amazon, Samsung",
    question: "<p>Array-a <b>heap sort</b> use panni in-place ascending sort pannanum. Build-heap yen O(n) nu explain pannanum.</p>",
    example: "Input: arr = [4,10,3,5,1]\nOutput: [1,3,4,5,10]",
    approach: "<ol><li>Array-ve oru complete binary tree: index i-oda children <code>2i+1</code>, <code>2i+2</code>.</li><li><b>Build max-heap:</b> last non-leaf <code>n/2-1</code> irundhu 0 varaikkum <code>siftDown</code>. Leaves-ku work illa, keezha irukkra neraya nodes-ku chinna height → total O(n).</li><li><b>Extract:</b> root = max. Adha <code>a[end]</code>-oda swap, heap size kurai, root-a siftDown. Office-la periya boss retire aana, kadaisi aala top-la vechu, avan correct level-ku keezha irangra maadhiri.</li><li>Dry run [4,10,3,5,1]: build → [10,5,3,4,1]; swap 10 to end → [1,5,3,4 | 10] → sift → [5,4,3,1 | 10] → ... → [1,3,4,5,10].</li><li>Worst case kooda O(n log n), O(1) space. Aana stable illa, cache-unfriendly (jump access) adhanala practice-la quicksort fast.</li></ol>",
    code: `void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(arr, i, n);   // build max-heap O(n)
    for (int end = n - 1; end > 0; end--) {
        int t = arr[0]; arr[0] = arr[end]; arr[end] = t;      // max-a kadaisi-ku
        siftDown(arr, 0, end);                                // heap size = end
    }
}
void siftDown(int[] a, int i, int size) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < size && a[l] > a[largest]) largest = l;
        if (r < size && a[r] > a[largest]) largest = r;
        if (largest == i) return;                             // heap property ok
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        i = largest;
    }
}`,
    time: "O(n log n) all cases", space: "O(1)",
    followUp: "Introsort (C++ std::sort): quicksort start pannum, recursion depth adhigam aana heap sort-ku switch, chinna parts-ku insertion sort.",
  },
  {
    no: 16, title: "Counting Sort (negatives kooda, stable)", source: "Classic", difficulty: "Medium", pattern: "counting sort + prefix sums", scenario: "Value range k chinnadha irukkum podhu O(n + k)",
    companies: "Amazon, Zoho",
    question: "<p>Integers array (negatives irukkalaam) kudupaanga, range <code>max - min</code> chinnadhu. Comparison illama <b>stable counting sort</b> ezhudhanum.</p>",
    example: "Input: arr = [-5,-10,0,-3,8,5,-1,10]\nOutput: [-10,-5,-3,-1,0,5,8,10]",
    approach: "<ol><li>Comparison sorts-ku lower bound Ω(n log n). Values-a index-a use pannina adha thaandalaam.</li><li><code>min</code>, <code>max</code> kandupidi; <code>cnt</code> size <code>max-min+1</code>. Negative-a handle panna <code>v - min</code> offset.</li><li>Prefix sum: <code>cnt[i] += cnt[i-1]</code> → ippo <code>cnt[i]</code> = andha value-oda last position + 1.</li><li><b>Right-la irundhu left</b> scan panni <code>out[--cnt[v-min]] = v</code>. Back-la irundhu podradhu dhaan stability-a kaappaathudhu (equal keys original order-la).</li><li>Exam hall seat allocation maadhiri: ovvoru roll-number range-kum evlo seat venum nu count, prefix-la starting seat, apram assign.</li><li>Range k = 10⁹ maadhiri periyadha irundha use panna koodaadhu (memory explode).</li></ol>",
    code: `int[] countingSort(int[] arr) {
    if (arr.length == 0) return arr;
    int min = arr[0], max = arr[0];
    for (int v : arr) { min = Math.min(min, v); max = Math.max(max, v); }
    int[] cnt = new int[max - min + 1];
    for (int v : arr) cnt[v - min]++;                       // offset for negatives
    for (int i = 1; i < cnt.length; i++) cnt[i] += cnt[i - 1];   // prefix = end position
    int[] out = new int[arr.length];
    for (int i = arr.length - 1; i >= 0; i--) {             // right to left: stable
        out[--cnt[arr[i] - min]] = arr[i];
    }
    return out;
}`,
    time: "O(n + k), k = max - min + 1", space: "O(n + k)",
  },
  {
    no: 17, title: "Radix Sort (LSD, base 10)", source: "Classic", difficulty: "Medium", pattern: "digit-wise stable counting sort", scenario: "Periya range aana fixed digits: O(d·(n + b))",
    companies: "Google, Microsoft",
    question: "<p>Non-negative integers array-a <b>radix sort</b> panni sort pannanum. Yen ovvoru digit pass-um stable-a irukkanum nu sollanum.</p>",
    example: "Input: arr = [170,45,75,90,802,24,2,66]\nOutput: [2,24,45,66,75,90,170,802]",
    approach: "<ol><li>Counting sort range periyadha irundha (10⁹) mudiyaadhu. Radix: digit-by-digit sort, <b>least significant digit first</b>.</li><li>Ovvoru digit-kum (exp = 1, 10, 100...) base-10 counting sort; digit = <code>(v / exp) % 10</code>.</li><li>Stable must: units-la sort aanadhu, tens pass-la tie vandha units order maaradhu. Post office letters-a first area, apram street, apram door number maadhiri sort.</li><li>Dry run units pass: [170,90,802,2,24,45,75,66]; tens: [802,2,24,45,66,170,75,90]; hundreds: [2,24,45,66,75,90,170,802].</li><li>d = digits count (int-ku max 10) → O(d·(n+10)) ≈ O(n).</li></ol>",
    code: `void radixSort(int[] arr) {
    int max = 0;
    for (int v : arr) max = Math.max(max, v);
    int[] out = new int[arr.length];
    for (long exp = 1; max / exp > 0; exp *= 10) {          // long: overflow avoid
        int[] cnt = new int[10];
        for (int v : arr) cnt[(int) (v / exp % 10)]++;
        for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
        for (int i = arr.length - 1; i >= 0; i--) {         // stable placement
            out[--cnt[(int) (arr[i] / exp % 10)]] = arr[i];
        }
        System.arraycopy(out, 0, arr, 0, arr.length);
    }
}`,
    time: "O(d · (n + b)), b = 10", space: "O(n + b)",
    followUp: "Negatives irundha? Negatives-a separate-a abs value-la sort panni reverse panni munnaadi podu, illana ellaathukum -min add pannu.",
  },
  {
    no: 18, title: "Insertion Sort List", source: "LeetCode 147", difficulty: "Medium", pattern: "insertion sort on linked list", scenario: "Linked list-la O(n²) sort, dummy node trick",
    companies: "Microsoft, Amazon",
    question: "<p>Singly linked list <code>head</code> kudupaanga. Insertion sort use panni sort panni pudhu head return pannanum.</p>",
    example: "Input: head = 4 -> 2 -> 1 -> 3\nOutput: 1 -> 2 -> 3 -> 4",
    approach: "<ol><li>Array-la right-la irundhu left-ku shift pannrom; list-la back pointer illa, adhanala sorted list-a <b>front-la irundhu</b> scan panni insert spot kandupidikkrom.</li><li><code>dummy</code> = sorted list-oda fake head. Original list-la irundhu ovvoru node <code>cur</code> edu.</li><li><code>prev = dummy</code>; <code>prev.next.val &lt; cur.val</code> irukkra varaikkum prev move. <code>cur</code>-a prev and prev.next naduvula link pannu.</li><li>Optimisation: cur value last inserted-a vida periyadha irundha prev-a reset panna venaam (sorted input-ku O(n)).</li><li>Dry run 4,2,1,3: sorted [4] → [2,4] → [1,2,4] → [1,2,3,4].</li></ol>",
    code: `ListNode insertionSortList(ListNode head) {
    ListNode dummy = new ListNode(0);
    ListNode prev = dummy, cur = head;
    while (cur != null) {
        ListNode next = cur.next;
        if (prev.val > cur.val) prev = dummy;           // last spot-ku munnaadi varanum na restart
        while (prev.next != null && prev.next.val < cur.val) prev = prev.next;
        cur.next = prev.next;                           // prev -> cur -> prev.next
        prev.next = cur;
        cur = next;
    }
    return dummy.next;
}`,
    time: "O(n²) worst, O(n) already sorted", space: "O(1)",
  },
  {
    no: 19, title: "Sort List", source: "LeetCode 148", difficulty: "Medium", pattern: "merge sort on linked list", scenario: "Linked list O(n log n): merge sort dhaan correct choice",
    companies: "Amazon, Microsoft, Meta, Apple", mustDo: true,
    question: "<p>Linked list <code>head</code>-a ascending order-la O(n log n) time-la sort pannanum. Follow-up: O(1) extra space.</p>",
    example: "Input: head = -1 -> 5 -> 3 -> 4 -> 0\nOutput: -1 -> 0 -> 3 -> 4 -> 5",
    approach: "<ol><li>Values-a array-ku copy panni sort panni thirumba podalaam: O(n) space, interviewer accept panna maattaanga.</li><li>Quick sort list-la kashtam (random access illa, bad pivot). Merge sort-ku random access venaam, merge step list-la O(1) extra space-la nadakkum.</li><li><b>Split:</b> slow/fast pointer. <code>fast = head.next</code>-la start pannina, 2 nodes list-la kooda slow first node-la nikkum, split correct-a aagum (infinite recursion varaadhu).</li><li><code>mid = slow.next; slow.next = null</code> → rendu lists. Recursively sort, apram merge two sorted lists (dummy node).</li><li>Dry run [-1,5,3,4,0]: split [-1,5,3] [4,0] → [-1,3,5] [0,4] → merge → [-1,0,3,4,5].</li></ol>",
    code: `ListNode sortList(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode slow = head, fast = head.next;
    while (fast != null && fast.next != null) {     // slow = first half-oda kadaisi
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode mid = slow.next;
    slow.next = null;                               // rendu list-a cut
    return mergeLists(sortList(head), sortList(mid));
}
ListNode mergeLists(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = (a != null) ? a : b;
    return dummy.next;
}`,
    time: "O(n log n)", space: "O(log n) recursion (bottom-up merge sort-na O(1))",
    followUp: "True O(1) space: bottom-up merge sort: size 1, 2, 4... blocks-a iterative-a merge pannu.",
  },
  {
    no: 20, title: "Count Inversions in an Array", source: "Classic (merge sort counting)", difficulty: "Medium", pattern: "merge sort + count during merge", scenario: "i &lt; j and a[i] &gt; a[j] pairs count pannanum",
    companies: "Amazon, Microsoft, Flipkart, Adobe", mustDo: true,
    question: "<p>Array <code>arr</code>-la evlo <b>inversions</b> irukku nu count pannanum: <code>i &lt; j</code> and <code>arr[i] &gt; arr[j]</code>. Idhu array evlo 'unsorted' nu sollum. n up to 10⁵, answer <code>long</code>.</p>",
    example: "Input: arr = [2,4,1,3,5]\nOutput: 3\nWhy: (2,1), (4,1), (4,3)",
    approach: "<ol><li>Brute: rendu loops, O(n²). n=10⁵-ku 10¹⁰ ops, TLE.</li><li>Merge sort use pannrom. Merge time-la left half <code>[lo..mid]</code>, right half <code>[mid+1..hi]</code> rendum sorted.</li><li><code>a[i] &gt; a[j]</code> (right element chinnadhu) na, left-la <code>a[i..mid]</code> ellaame a[j]-a vida periyadhu (left sorted!). Adhanala <code>count += mid - i + 1</code> ore step-la.</li><li>Dry run merge [2,4] with [1,3]: 2 &gt; 1 → +2 (2 and 4 rendum); 2 &lt;= 3 take 2; 4 &gt; 3 → +1. Total 3. [5] separate merge-la 0.</li><li>Overflow: n=10⁵ na max inversions ~5·10⁹ &gt; int, adhanala <code>long</code>.</li></ol>",
    code: `long countInversions(int[] arr) {
    int[] a = arr.clone();                       // input-a disturb pannala
    return sortCount(a, 0, a.length - 1, new int[a.length]);
}
long sortCount(int[] a, int lo, int hi, int[] tmp) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long cnt = sortCount(a, lo, mid, tmp) + sortCount(a, mid + 1, hi, tmp);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else {
            cnt += mid - i + 1;                  // left-la meedhi ellaame a[j]-a vida periyadhu
            tmp[k++] = a[j++];
        }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return cnt;
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Fenwick tree (BIT) with coordinate compression kooda O(n log n). Bubble sort swaps count = inversions count.",
  },
  {
    no: 21, title: "Kth Largest Element in an Array", source: "LeetCode 215", difficulty: "Medium", pattern: "quickselect (3-way partition)", scenario: "Full sort venaam, ore oru rank mattum: average O(n)",
    companies: "Amazon, Meta, Google, Microsoft, LinkedIn", mustDo: true,
    question: "<p><code>nums</code> and <code>k</code>. Sorted order-la k-th largest element return pannanum (distinct illa, duplicates count aagum). Sort pannama solve panna mudiyumaa?</p>",
    example: "Input: nums = [3,2,1,5,6,4], k = 2\nOutput: 5",
    approach: "<ol><li>Sort panni <code>nums[n-k]</code> → O(n log n).</li><li>Min-heap size k: ellaa element-um podu, size &gt; k na poll. Kadaisi-la top = answer → O(n log k). Streaming-ku idhu best.</li><li><b>Quickselect:</b> quicksort maadhiri partition, aana target index (<code>n-k</code>) irukkra <b>ore side-ku mattum</b> pogrom. n + n/2 + n/4 ... = 2n → average O(n).</li><li>Duplicates heavy input (ellaam 1) Lomuto-va O(n²) aakkum. Adhanala <b>3-way partition</b>: &lt; pivot | == pivot | &gt; pivot. Target == zone-la vizhundha udane pivot dhaan answer.</li><li>Dry run [3,2,1,5,6,4], target idx 4: pivot 4 → [3,2,1 | 4 | 5,6] (lt=3, gt=3); 4 &gt; 3 → right side [5,6]; pivot 5 → lt=gt=4 → answer 5.</li></ol>",
    code: `int findKthLargest(int[] nums, int k) {
    Random rnd = new Random();
    int target = nums.length - k;                 // ascending-la indha index
    int lo = 0, hi = nums.length - 1;
    while (true) {
        int pivot = nums[lo + rnd.nextInt(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;              // [lo..lt-1] < p, [lt..gt] == p, [gt+1..hi] > p
        while (i <= gt) {
            if (nums[i] < pivot) { int t = nums[lt]; nums[lt] = nums[i]; nums[i] = t; lt++; i++; }
            else if (nums[i] > pivot) { int t = nums[gt]; nums[gt] = nums[i]; nums[i] = t; gt--; }
            else i++;
        }
        if (target < lt) hi = lt - 1;             // left side-la irukku
        else if (target > gt) lo = gt + 1;        // right side-la irukku
        else return pivot;                        // equal zone: idhu dhaan answer
    }
}`,
    time: "O(n) average, O(n²) worst (random pivot-oda rare)", space: "O(1)",
    followUp: "Worst case O(n) guarantee venum na Median of Medians. Data stream-a vandha min-heap size k.",
  },
  {
    no: 22, title: "K Closest Points to Origin", source: "LeetCode 973", difficulty: "Medium", pattern: "max-heap of size k / quickselect", scenario: "Custom key (distance) vechu top-k",
    companies: "Amazon, Meta, Google, Uber",
    question: "<p>2D points <code>points[i] = [x, y]</code> and <code>k</code>. Origin (0,0)-ku closest k points return pannanum (any order).</p>",
    example: "Input: points = [[3,3],[5,-1],[-2,4]], k = 2\nOutput: [[3,3],[-2,4]]\nWhy: dist² = 18, 26, 20",
    approach: "<ol><li>Distance compare panna <code>sqrt</code> venaam: <code>x*x + y*y</code> podhum (monotonic).</li><li>Sort by dist → O(n log n).</li><li><b>Max-heap size k:</b> heap top = ippo varaikkum k closest-la farthest. Pudhu point push, size &gt; k na farthest-a poll. → O(n log k).</li><li>Alternative quickselect on distance → average O(n) (Kth Largest maadhiri).</li><li>Comparator-la <code>b - a</code> subtraction overflow aagalaam (x,y ≤ 10⁴ na safe), aana <code>Integer.compare</code> eppovume safe.</li></ol>",
    code: `int[][] kClosest(int[][] points, int k) {
    PriorityQueue<int[]> pq = new PriorityQueue<>(
        (a, b) -> Integer.compare(dist(b), dist(a)));   // max-heap by distance
    for (int[] p : points) {
        pq.offer(p);
        if (pq.size() > k) pq.poll();                    // farthest-a thookku
    }
    int[][] res = new int[k][];
    for (int i = 0; i < k; i++) res[i] = pq.poll();
    return res;
}
int dist(int[] p) { return p[0] * p[0] + p[1] * p[1]; }`,
    time: "O(n log k)", space: "O(k)",
  },
  {
    no: 23, title: "Top K Frequent Elements", source: "LeetCode 347", difficulty: "Medium", pattern: "bucket sort by frequency", scenario: "Frequency max n: bucket index = frequency → O(n)",
    companies: "Amazon, Meta, Google, Microsoft", mustDo: true,
    question: "<p><code>nums</code> and <code>k</code>. Most frequent k elements return pannanum (any order). O(n log n)-a vida better venum.</p>",
    example: "Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]",
    approach: "<ol><li>HashMap-la frequency count. Apram entries-a freq-wise sort → O(n log n); heap size k → O(n log k).</li><li><b>Bucket sort:</b> frequency 1..n range-la dhaan. <code>buckets[f]</code> = f thadava vandha elements list.</li><li>Highest bucket <code>n</code>-la irundhu keezha iterate panni k elements collect.</li><li>Dry run: freq {1:3, 2:2, 3:1} → bucket[3]=[1], bucket[2]=[2], bucket[1]=[3]. Mela irundhu: 1, 2 → k=2 done.</li></ol>",
    code: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums) freq.merge(x, 1, Integer::sum);
    List<Integer>[] buckets = new List[nums.length + 1];
    for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
        int f = e.getValue();
        if (buckets[f] == null) buckets[f] = new ArrayList<>();
        buckets[f].add(e.getKey());                       // index = frequency
    }
    int[] res = new int[k];
    int idx = 0;
    for (int f = nums.length; f >= 1 && idx < k; f--) {
        if (buckets[f] == null) continue;
        for (int x : buckets[f]) { if (idx == k) break; res[idx++] = x; }
    }
    return res;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 24, title: "Sort Characters By Frequency", source: "LeetCode 451", difficulty: "Medium", pattern: "bucket sort", scenario: "Frequency-wise descending order string build",
    companies: "Amazon, Google, Bloomberg", mustDo: true,
    question: "<p>String <code>s</code>-a characters-oda frequency decreasing order-la arrange panni return pannanum. Same frequency-na any order. Same char ellaam together irukkanum.</p>",
    example: "Input: s = \"tree\"\nOutput: \"eert\" (\"eetr\" um correct)\nWhy: 'e' 2 thadava, 'r', 't' 1 thadava.",
    approach: "<ol><li>Count: <code>int[128] cnt</code> (ASCII).</li><li>Sort chars by count → O(n + 128 log 128). Aana generic-a bucket sort: <code>buckets[f]</code> = f count irukkra chars.</li><li>f = n irundhu 1 varaikkum, ovvoru char-um f thadava append.</li><li>Dry run \"tree\": cnt e=2, t=1, r=1 → bucket[2]=[e], bucket[1]=[r,t] → \"ee\" + \"r\" + \"t\" = \"eert\".</li></ol>",
    code: `String frequencySort(String s) {
    int[] cnt = new int[128];
    for (char c : s.toCharArray()) cnt[c]++;
    List<Character>[] buckets = new List[s.length() + 1];
    for (int c = 0; c < 128; c++) {
        if (cnt[c] == 0) continue;
        if (buckets[cnt[c]] == null) buckets[cnt[c]] = new ArrayList<>();
        buckets[cnt[c]].add((char) c);
    }
    StringBuilder sb = new StringBuilder();
    for (int f = s.length(); f >= 1; f--) {
        if (buckets[f] == null) continue;
        for (char c : buckets[f]) {
            for (int t = 0; t < f; t++) sb.append(c);     // f thadava append
        }
    }
    return sb.toString();
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 25, title: "Largest Number", source: "LeetCode 179", difficulty: "Medium", pattern: "custom comparator", scenario: "Normal numeric order illa, concatenation order",
    companies: "Amazon, Microsoft, Goldman Sachs, Zoho", mustDo: true,
    question: "<p>Non-negative integers <code>nums</code>. Avangala ethaavadhu order-la concatenate panni <b>largest number</b> form pannanum, String-a return. (Answer periyadhu, int-la fit aagadhu.)</p>",
    example: "Input: nums = [3,30,34,5,9]\nOutput: \"9534330\"",
    approach: "<ol><li>Numeric descending sort tappu: [3,30] → \"303\" but \"330\" periyadhu. Lexicographic descending kooda tappu: \"30\" &gt; \"3\" aana \"3\" munnaadi varanum.</li><li>Correct rule: <code>a</code>, <code>b</code> rendaiyum compare panna <code>a+b</code> vs <code>b+a</code>. <code>b+a</code> periyadhu na b munnaadi. Comparator: <code>(a, b) -&gt; (b + a).compareTo(a + b)</code>.</li><li>Idhu transitive (proof: concatenation = a·10^len(b)+b form), adhanala sort valid. Inconsistent comparator na Java 'Comparison method violates its general contract' throw pannum.</li><li>Edge: ellaame 0 na \"000\" illa \"0\" return. Sorted first element \"0\" na answer \"0\".</li><li>Dry run: 9, 5, then 34 vs 3: \"343\" &gt; \"334\" → 34 first; 3 vs 30: \"330\" &gt; \"303\" → 3 first → \"9534330\".</li></ol>",
    code: `String largestNumber(int[] nums) {
    String[] arr = new String[nums.length];
    for (int i = 0; i < nums.length; i++) arr[i] = String.valueOf(nums[i]);
    Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b));   // b+a periyadha b munnaadi
    if (arr[0].equals("0")) return "0";                    // all zeros edge case
    StringBuilder sb = new StringBuilder();
    for (String s : arr) sb.append(s);
    return sb.toString();
}`,
    time: "O(n log n · L), L = digits", space: "O(n · L)",
    followUp: "Smallest number venum na comparator reverse: <code>(a + b).compareTo(b + a)</code>, leading zeros strip pannanum.",
  },
  {
    no: 26, title: "Custom Sort String", source: "LeetCode 791", difficulty: "Medium", pattern: "counting sort with custom order", scenario: "Order string kudutha custom rank",
    companies: "Meta, Amazon",
    question: "<p><code>order</code> (distinct chars) and <code>s</code>. <code>s</code>-a permute pannanum: order-la x, y-ku munnaadi irundha result-la kooda x, y-ku munnaadi. Order-la illadha chars enga venaalum.</p>",
    example: "Input: order = \"cba\", s = \"abcd\"\nOutput: \"cbad\"",
    approach: "<ol><li>Comparator: rank[c] = order-la index, Character[] sort → O(n log n).</li><li>Counting: <code>cnt[26]</code> of s. Order-la ovvoru char-um cnt thadava append, cnt = 0. Apram meedhi chars append.</li><li>Dry run: cnt a1 b1 c1 d1 → order c,b,a → \"cba\" → meedhi d → \"cbad\".</li></ol>",
    code: `String customSortString(String order, String s) {
    int[] cnt = new int[26];
    for (char c : s.toCharArray()) cnt[c - 'a']++;
    StringBuilder sb = new StringBuilder();
    for (char c : order.toCharArray()) {
        while (cnt[c - 'a']-- > 0) sb.append(c);      // order prakaaram
    }
    for (int c = 0; c < 26; c++) {
        while (cnt[c]-- > 0) sb.append((char) ('a' + c));   // meedhi chars
    }
    return sb.toString();
}`,
    time: "O(n + 26)", space: "O(26)",
  },
  {
    no: 27, title: "H-Index", source: "LeetCode 274", difficulty: "Medium", pattern: "sort / counting sort (cap at n)", scenario: "Answer range 0..n: counting sort-ku perfect",
    companies: "Google, Amazon, Bloomberg", mustDo: true,
    question: "<p><code>citations[i]</code> = i-th paper-oda citations. H-index = maximum <code>h</code> such that kammiyaa <code>h</code> papers-ku ovvonnukum ≥ h citations irukku. h return pannanum.</p>",
    example: "Input: citations = [3,0,6,1,5]\nOutput: 3\nWhy: 3, 6, 5 → 3 papers with ≥ 3 citations.",
    approach: "<ol><li><b>Sort approach:</b> descending sort, <code>i</code>-th paper (0-based) citations ≥ i+1 irukkra varaikkum h = i+1. [6,5,3,1,0] → 6≥1, 5≥2, 3≥3, 1≥4 illa → h=3. O(n log n).</li><li><b>Counting sort O(n):</b> h max n dhaan. Adhanala citations &gt; n-a n-a cap panni <code>cnt[min(c, n)]++</code>.</li><li><code>h = n</code> irundhu keezha varrom; <code>papers += cnt[h]</code> (≥ h citations irukkra papers). <code>papers &gt;= h</code> aana first h dhaan answer.</li><li>Dry run n=5: cnt[0]=1,cnt[1]=1,cnt[3]=1,cnt[5]=2 (6 capped). h=5: papers 2; h=4: 2; h=3: 3 ≥ 3 → return 3.</li></ol>",
    code: `int hIndex(int[] citations) {
    int n = citations.length;
    int[] cnt = new int[n + 1];
    for (int c : citations) cnt[Math.min(c, n)]++;   // n-a mela cap
    int papers = 0;
    for (int h = n; h >= 0; h--) {
        papers += cnt[h];                            // >= h citations papers
        if (papers >= h) return h;
    }
    return 0;
}`,
    time: "O(n)", space: "O(n)",
    followUp: "Citations already ascending sorted (H-Index II, LeetCode 275)? Binary search: <code>citations[mid] &gt;= n - mid</code> → O(log n).",
  },
  {
    no: 28, title: "Group Anagrams", source: "LeetCode 49", difficulty: "Medium", pattern: "sort as canonical key", scenario: "Sorted form-a HashMap key-a use pannradhu",
    companies: "Amazon, Meta, Microsoft, Uber",
    question: "<p>Strings array <code>strs</code>. Anagrams-a group panni list of groups return pannanum (any order).</p>",
    example: "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"eat\",\"tea\",\"ate\"],[\"tan\",\"nat\"],[\"bat\"]]",
    approach: "<ol><li>Brute: ovvoru pair-um anagram-a nu check → O(n² · L).</li><li>Anagrams sort pannina same string: \"eat\", \"tea\", \"ate\" → \"aet\". Adha HashMap key-a vechu group.</li><li>Key = sorted chars → O(L log L). Counting key (26 counts string) na O(L).</li><li>Dry run: aet→[eat,tea,ate], ant→[tan,nat], abt→[bat].</li></ol>",
    code: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> groups = new HashMap<>();
    for (String s : strs) {
        char[] ch = s.toCharArray();
        Arrays.sort(ch);                              // canonical form
        String key = new String(ch);
        groups.computeIfAbsent(key, x -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(groups.values());
}`,
    time: "O(n · L log L)", space: "O(n · L)",
  },
  {
    no: 29, title: "Merge Intervals", source: "LeetCode 56", difficulty: "Medium", pattern: "sort by start, then sweep", scenario: "Sorting as pre-processing for greedy",
    companies: "Google, Meta, Amazon, Microsoft, Flipkart", mustDo: true,
    question: "<p><code>intervals[i] = [start, end]</code>. Overlap aagra ellaa intervals-um merge panni non-overlapping list return pannanum.</p>",
    example: "Input: intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]",
    approach: "<ol><li>Unsorted-a irundha ovvoru interval-um ellaa others kooda compare → O(n²).</li><li><b>Start-wise sort</b> pannina, overlap aagra intervals adjacent-a varum. Calendar meetings-a time order-la paakra maadhiri.</li><li>Result-la last interval <code>last</code>. Current start ≤ <code>last[1]</code> na overlap → <code>last[1] = max(last[1], cur end)</code>. Illana pudhu interval add.</li><li>Dry run: [1,3] → [2,6]: 2 ≤ 3 → [1,6]; [8,10]: 8 &gt; 6 → new; [15,18] → new.</li><li>Edge: [1,4],[2,3] → max use pannala na end 3 aagidum, tappu. [1,4],[4,5] touching → merge (≤).</li></ol>",
    code: `int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));   // start-wise
    List<int[]> res = new ArrayList<>();
    for (int[] cur : intervals) {
        if (res.isEmpty() || res.get(res.size() - 1)[1] < cur[0]) {
            res.add(new int[]{cur[0], cur[1]});                       // overlap illa
        } else {
            int[] last = res.get(res.size() - 1);
            last[1] = Math.max(last[1], cur[1]);                      // extend
        }
    }
    return res.toArray(new int[0][]);
}`,
    time: "O(n log n)", space: "O(n) output + sort stack",
    followUp: "Comparator-la <code>a[0] - b[0]</code> use pannadha: values -2³¹ maadhiri irundha overflow. <code>Integer.compare</code> safe.",
  },
  {
    no: 30, title: "Meeting Rooms II", source: "LeetCode 253", difficulty: "Medium", pattern: "sort starts & ends separately (sweep)", scenario: "Maximum overlap count",
    companies: "Google, Meta, Amazon, Microsoft, Uber",
    question: "<p>Meeting intervals <code>[start, end)</code>. Ellaa meetings-um nadakka minimum evlo conference rooms venum?</p>",
    example: "Input: intervals = [[0,30],[5,10],[15,20]]\nOutput: 2",
    approach: "<ol><li>Answer = ore time-la maximum evlo meetings nadakkudhu.</li><li>Starts array, ends array rendaiyum <b>separate-a sort</b>. Start-um end-um yaaru yaaroda nu mukkiyam illa, count mattum dhaan.</li><li>Two pointers: <code>starts[i] &lt; ends[j]</code> na pudhu room venum (rooms++); illana oru meeting mudinjidhu, adha reuse (j++). Room count max-a track.</li><li>Dry run starts [0,5,15], ends [10,20,30]: 0 &lt; 10 → 1; 5 &lt; 10 → 2; 15 ≥ 10 → j++ (reuse) → still 2. Answer 2.</li><li>Alternative: start-wise sort + min-heap of end times.</li></ol>",
    code: `int minMeetingRooms(int[][] intervals) {
    int n = intervals.length;
    int[] starts = new int[n], ends = new int[n];
    for (int i = 0; i < n; i++) { starts[i] = intervals[i][0]; ends[i] = intervals[i][1]; }
    Arrays.sort(starts);
    Arrays.sort(ends);
    int rooms = 0, j = 0;
    for (int i = 0; i < n; i++) {
        if (starts[i] < ends[j]) rooms++;   // free room illa, pudhusu
        else j++;                           // oru meeting mudinjidhu, reuse
    }
    return rooms;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 31, title: "Find All Duplicates in an Array", source: "LeetCode 442", difficulty: "Medium", pattern: "cyclic sort", scenario: "Values 1..n: index-a hash-a use pannradhu, O(1) space",
    companies: "Amazon, Microsoft",
    question: "<p>Size n array, values [1, n], ovvoru value-um once or twice varum. Twice vandha ellaa values-um return pannanum. O(n) time, O(1) extra space.</p>",
    example: "Input: nums = [4,3,2,7,8,2,3,1]\nOutput: [2,3] (any order)",
    approach: "<ol><li>HashSet → O(n) space. Sort → O(n log n).</li><li><b>Cyclic sort:</b> value v-a index v-1-la vekkanum. <code>nums[i] != nums[nums[i]-1]</code> na swap; illana i++.</li><li>Ellaa swaps mudinjadhum, <code>nums[i] != i+1</code> na andha slot-la ukkaandhirukkra <code>nums[i]</code> oru duplicate (adhoda correct seat already vera copy pidichiduchu).</li><li>Hostel room allocation maadhiri: ovvoru student-um avanoda room number-ku poraan; room already full na avan extra.</li><li>Dry run end state: [1,2,3,4,3,2,7,8] → idx 4 has 3, idx 5 has 2 → [3,2].</li></ol>",
    code: `List<Integer> findDuplicates(int[] nums) {
    int i = 0, n = nums.length;
    while (i < n) {
        int v = nums[i];
        if (nums[v - 1] != v) { nums[i] = nums[v - 1]; nums[v - 1] = v; }   // correct seat-ku
        else i++;
    }
    List<Integer> res = new ArrayList<>();
    for (i = 0; i < n; i++) if (nums[i] != i + 1) res.add(nums[i]);
    return res;
}`,
    time: "O(n)", space: "O(1) extra",
  },
  {
    no: 32, title: "Pancake Sorting", source: "LeetCode 969", difficulty: "Medium", pattern: "selection-sort idea with prefix reversal", scenario: "Allowed operation restrict aagirukkum podhu",
    companies: "Microsoft, Uber",
    question: "<p>Permutation <code>arr</code> (1..n). Oru operation = <code>flip(k)</code>: first k elements reverse. Array-a sort panna flip k values sequence return pannanum (max 10·n flips).</p>",
    example: "Input: arr = [3,2,4,1]\nOutput: [3,4,2,3,2] (oru valid answer)\nWhy: ovvoru flip-um array-a sort-a kitta kondu varudhu.",
    approach: "<ol><li>Selection sort maadhiri: ovvoru round-um largest-a kadaisi-ku anuppu.</li><li>Size <code>sz</code>-ku (n to 2): value <code>sz</code>-oda index <code>idx</code> kandupidi. <code>flip(idx+1)</code> → adhu front-ku varum. <code>flip(sz)</code> → adhu position sz-1-ku pogum.</li><li>Already correct place-la irundha skip.</li><li>Dosa kal-la dosa adukka maadhiri: periya dosa-va spatula vechu mela kondu vandhu, apram full stack-a flip panni keezha.</li><li>Max 2n flips.</li></ol>",
    code: `List<Integer> pancakeSort(int[] arr) {
    List<Integer> res = new ArrayList<>();
    for (int sz = arr.length; sz > 1; sz--) {
        int idx = 0;
        while (arr[idx] != sz) idx++;          // largest value sz enga
        if (idx == sz - 1) continue;           // already correct
        if (idx > 0) { flip(arr, idx + 1); res.add(idx + 1); }   // front-ku
        flip(arr, sz); res.add(sz);                               // correct place-ku
    }
    return res;
}
void flip(int[] arr, int k) {
    for (int i = 0, j = k - 1; i < j; i++, j--) { int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
}`,
    time: "O(n²)", space: "O(1) extra (output thavira)",
  },
  {
    no: 33, title: "Wiggle Sort II", source: "LeetCode 324", difficulty: "Medium", pattern: "sort + interleave halves (reverse)", scenario: "nums[0] &lt; nums[1] &gt; nums[2] &lt; ... strict, duplicates kooda",
    companies: "Google, Microsoft", mustDo: true,
    question: "<p><code>nums</code>-a reorder pannanum: <code>nums[0] &lt; nums[1] &gt; nums[2] &lt; nums[3]...</code> (strict). Valid answer eppovume irukkum nu guarantee.</p>",
    example: "Input: nums = [1,5,1,1,6,4]\nOutput: [1,6,1,5,1,4] (oru valid answer)",
    approach: "<ol><li>Sort pannu. Small half = <code>s[0..mid-1]</code>, large half = <code>s[mid..n-1]</code>, <code>mid = (n+1)/2</code>.</li><li>Even indices-la small half, odd indices-la large half. Aana straight order-la pottaa duplicates naduvula adjacent aagi <code>=</code> varum: [1,2,2,3] → [1,2,2,3] fail.</li><li>Fix: rendu halves-aiyum <b>reverse order-la</b> (periyadhu first) podu. Appo median-equal values small half-la kadaisi/large half-la first, rendum array-oda opposite ends-la poyidum, adjacent aagaadhu. [1,2,2,3] → even: 2,1; odd: 3,2 → [2,3,1,2] ✓.</li><li>Dry run [1,5,1,1,6,4] → sorted [1,1,1,4,5,6], mid 3: even ← 1,1,1; odd ← 6,5,4 → [1,6,1,5,1,4].</li><li>Optimal: quickselect median + 3-way partition with virtual indexing → O(n) time O(1) space (follow-up).</li></ol>",
    code: `void wiggleSort(int[] nums) {
    int n = nums.length;
    int[] s = nums.clone();
    Arrays.sort(s);
    int j = (n + 1) / 2 - 1;   // small half-oda kadaisi
    int k = n - 1;             // large half-oda kadaisi
    for (int i = 0; i < n; i++) {
        nums[i] = (i % 2 == 0) ? s[j--] : s[k--];   // reverse order-la interleave
    }
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "O(n) time, O(1) space: quickselect median, apram virtual index <code>(1 + 2*i) % (n | 1)</code> vechu 3-way partition.",
  },
  {
    no: 34, title: "Maximum Gap", source: "LeetCode 164", difficulty: "Hard", pattern: "bucket sort (pigeonhole)", scenario: "Linear time sorted-gap, comparison sort allowed illa",
    companies: "Amazon, Google",
    question: "<p>Unsorted <code>nums</code>. Sorted form-la successive elements-oda maximum difference return pannanum, linear time + linear space-la. n &lt; 2 na 0.</p>",
    example: "Input: nums = [3,6,9,1]\nOutput: 3\nWhy: sorted [1,3,6,9], gaps 2,3,3.",
    approach: "<ol><li>Sort panni adjacent diff → O(n log n), aana O(n) kekkuraanga.</li><li><b>Pigeonhole:</b> n numbers, min-max range. Max gap kandippa ≥ <code>ceil((max-min)/(n-1))</code>. Bucket size = adhu, so oru bucket-kulla irukkra gap answer aagaadhu.</li><li>Adhanala ovvoru bucket-kum min, max mattum store. Answer = next non-empty bucket-oda min − previous non-empty bucket-oda max.</li><li>Dry run [3,6,9,1]: min 1, max 9, size = max(1, 8/3)=2, buckets (9-1)/2+1 = 5: 1→b0, 3→b1, 6→b2, 9→b4. Gaps: 3-1=2, 6-3=3, 9-6=3 → 3.</li><li>Radix sort panni scan pannalaam kooda (O(d·n)).</li></ol>",
    code: `int maximumGap(int[] nums) {
    int n = nums.length;
    if (n < 2) return 0;
    int min = Integer.MAX_VALUE, max = Integer.MIN_VALUE;
    for (int x : nums) { min = Math.min(min, x); max = Math.max(max, x); }
    if (min == max) return 0;
    int size = Math.max(1, (max - min) / (n - 1));           // bucket width
    int cnt = (max - min) / size + 1;
    int[] bMin = new int[cnt], bMax = new int[cnt];
    boolean[] used = new boolean[cnt];
    Arrays.fill(bMin, Integer.MAX_VALUE);
    Arrays.fill(bMax, Integer.MIN_VALUE);
    for (int x : nums) {
        int b = (x - min) / size;
        used[b] = true;
        bMin[b] = Math.min(bMin[b], x);
        bMax[b] = Math.max(bMax[b], x);
    }
    int ans = 0, prevMax = min;
    for (int b = 0; b < cnt; b++) {
        if (!used[b]) continue;
        ans = Math.max(ans, bMin[b] - prevMax);              // buckets naduvula gap
        prevMax = bMax[b];
    }
    return ans;
}`,
    time: "O(n)", space: "O(n)",
  },
  {
    no: 35, title: "First Missing Positive", source: "LeetCode 41", difficulty: "Hard", pattern: "cyclic sort", scenario: "Range 1..n-ku veliya irukkradha ignore panni index-la place pannu",
    companies: "Amazon, Microsoft, Google, Meta", mustDo: true,
    question: "<p>Unsorted <code>nums</code> (negatives, zero, duplicates irukkalaam). Missing aana <b>smallest positive integer</b> return pannanum. O(n) time, O(1) extra space.</p>",
    example: "Input: nums = [3,4,-1,1]\nOutput: 2",
    approach: "<ol><li>Sort panni scan → O(n log n). HashSet → O(n) space. Rendum constraint-a meeral.</li><li>Key: answer kandippa <code>1..n+1</code>-kulla. Adhanala 1..n range values mattum mukkiyam.</li><li>Cyclic sort: <code>1 ≤ v ≤ n</code> and <code>nums[v-1] != v</code> na v-a index v-1-ku swap. Negative / &gt; n / duplicate na skip.</li><li>Apram first <code>nums[i] != i+1</code> → answer <code>i+1</code>. Ellaam ok na <code>n+1</code>.</li><li>Dry run [3,4,-1,1]: i=0: 3 → idx2 → [-1,4,3,1]; -1 skip, i=1: 4 → idx3 → [-1,1,3,4]; 1 → idx0 → [1,-1,3,4]; -1 skip ... Scan: idx1 has -1 → answer 2.</li><li><code>nums[v-1] != v</code> check (not <code>i != v-1</code>) dhaan duplicates-la infinite loop-a thadukkudhu.</li></ol>",
    code: `int firstMissingPositive(int[] nums) {
    int n = nums.length, i = 0;
    while (i < n) {
        int v = nums[i];
        if (v >= 1 && v <= n && nums[v - 1] != v) {   // valid + seat empty
            nums[i] = nums[v - 1]; nums[v - 1] = v;
        } else i++;
    }
    for (i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;
    return n + 1;
}`,
    time: "O(n) (ovvoru swap oru value-a final seat-la vekkum)", space: "O(1)",
  },
  {
    no: 36, title: "Count of Smaller Numbers After Self", source: "LeetCode 315", difficulty: "Hard", pattern: "merge sort on indices", scenario: "Per-element inversion count (ovvoru index-kum thani answer)",
    companies: "Google, Amazon, Microsoft", mustDo: true,
    question: "<p><code>nums</code> kudupaanga. <code>counts[i]</code> = <code>nums[i]</code>-oda right side-la evlo elements adha vida <b>strictly chinnadhu</b>. counts list return pannanum. n up to 10⁵.</p>",
    example: "Input: nums = [5,2,6,1]\nOutput: [2,1,1,0]\nWhy: 5-ku right-la 2,1; 2-ku 1; 6-ku 1; 1-ku yaarum illa.",
    approach: "<ol><li>Brute: ovvoru i-kum right scan → O(n²), TLE.</li><li>Count inversions maadhiri, aana total illa, <b>ovvoru element-kum</b> count venum. Values move aagum, adhanala values-a sort pannama <b>indices</b> array-a sort pannrom (original index track aagum).</li><li>Merge time: left element <code>idx[i]</code>-a output-ku edukkum podhu, right half-la already eduthu vechadhu ellaame adha vida chinnadhu, avanga ellaarum original-la right side-la irundhaanga. Andha count = <code>j - (mid+1)</code>. <code>counts[idx[i]] += j - (mid+1)</code>.</li><li>Equal values: <code>&lt;=</code> vandha left-a first edukkrom, so equal right element 'chinnadhu' nu count aagaadhu (strict).</li><li>Dry run [5,2,6,1]: [5,2] merge: 2 taken (right), then 5 → j-(mid+1)=1 → counts[0]=1. [6,1]: 1 taken, 6 → counts[2]=1. Merge [2,5] with [1,6]: 1 taken (j=1); 2 → +1 → counts[1]=1; 5 → +1 → counts[0]=2; 6 rest. → [2,1,1,0].</li></ol>",
    code: `int[] cnt;
List<Integer> countSmaller(int[] nums) {
    int n = nums.length;
    cnt = new int[n];
    int[] idx = new int[n], tmp = new int[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    sortIdx(nums, idx, tmp, 0, n - 1);
    List<Integer> res = new ArrayList<>();
    for (int c : cnt) res.add(c);
    return res;
}
void sortIdx(int[] nums, int[] idx, int[] tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    sortIdx(nums, idx, tmp, lo, mid);
    sortIdx(nums, idx, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (nums[idx[i]] <= nums[idx[j]]) {
            cnt[idx[i]] += j - (mid + 1);        // right-la already ponavanga = chinnavanga
            tmp[k++] = idx[i++];
        } else {
            tmp[k++] = idx[j++];
        }
    }
    while (i <= mid) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
    while (j <= hi) tmp[k++] = idx[j++];
    for (k = lo; k <= hi; k++) idx[k] = tmp[k];
}`,
    time: "O(n log n)", space: "O(n)",
    followUp: "Alternative: right-la irundhu scan panni Fenwick tree (BIT) with coordinate compression, O(n log n).",
  },
  {
    no: 37, title: "Reverse Pairs", source: "LeetCode 493", difficulty: "Hard", pattern: "merge sort: count first, merge next", scenario: "Inversion variant with condition a[i] &gt; 2·a[j]",
    companies: "Google, Amazon, Microsoft", mustDo: true,
    question: "<p>Pairs <code>(i, j)</code> count pannanum: <code>i &lt; j</code> and <code>nums[i] &gt; 2 * nums[j]</code>. Values ±2³¹ varaikkum, so overflow kavanam.</p>",
    example: "Input: nums = [1,3,2,3,1]\nOutput: 2\nWhy: (3,1) at (1,4) and (3,1) at (3,4).",
    approach: "<ol><li>Brute O(n²) TLE.</li><li>Count inversions maadhiri, aana condition merge condition-um count condition-um <b>different</b> (<code>&gt; 2x</code> vs <code>&gt; x</code>). Adhanala merge-kulla count panna mudiyaadhu: <b>separate count loop</b> first, apram normal merge.</li><li>Count loop: left half, right half rendum sorted. Ovvoru left <code>i</code>-kum, <code>j</code> pointer-a <code>nums[i] &gt; 2L*nums[j]</code> irukkra varaikkum munnaadi nagarthu. Left sorted, so next i-ku j pinnaadi varaadhu → two pointers O(n) per level.</li><li><code>count += j - (mid+1)</code>.</li><li><code>2L * nums[j]</code>: long cast illana 2·2³¹ overflow aagi tappaana answer.</li><li>Dry run [1,3,2,3,1] final merge [1,2,3] with [1,3]: i=1: 1 &gt; 2? no. i=2: 2 &gt; 2? no. i=3: 3 &gt; 2 yes j→1; 3 &gt; 6 no → +1. Before that, [3,2]|... sub-merges gave 1 ([3] vs [1] in right half [3,1]). Total 2.</li></ol>",
    code: `int reversePairs(int[] nums) {
    return sortCount(nums, 0, nums.length - 1, new int[nums.length]);
}
int sortCount(int[] a, int lo, int hi, int[] tmp) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    int count = sortCount(a, lo, mid, tmp) + sortCount(a, mid + 1, hi, tmp);
    int j = mid + 1;
    for (int i = lo; i <= mid; i++) {                       // step 1: count only
        while (j <= hi && a[i] > 2L * a[j]) j++;            // 2L: overflow thadukka
        count += j - (mid + 1);
    }
    int i = lo, k = lo; j = mid + 1;                        // step 2: normal merge
    while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return count;
}`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    no: 38, title: "Count of Range Sum", source: "LeetCode 327", difficulty: "Hard", pattern: "merge sort on prefix sums", scenario: "Prefix sums-la pair difference range-kulla count",
    companies: "Google, Amazon",
    question: "<p><code>nums</code>, <code>lower</code>, <code>upper</code>. Sum <code>[lower, upper]</code> range-kulla irukkra subarrays count pannanum.</p>",
    example: "Input: nums = [-2,5,-1], lower = -2, upper = 2\nOutput: 3\nWhy: [0,0] sum -2, [2,2] sum -1, [0,2] sum 2.",
    approach: "<ol><li>Prefix sums <code>P[0]=0, P[i+1]=P[i]+nums[i]</code> (long, overflow). Subarray (i..j-1) sum = <code>P[j] - P[i]</code>.</li><li>So count pairs <code>i &lt; j</code> with <code>lower ≤ P[j] - P[i] ≤ upper</code>. Brute O(n²).</li><li>Merge sort on P: left half (i side) and right half (j side) rendum sorted. Ovvoru left <code>P[i]</code>-kum, right-la <code>P[i]+lower ≤ P[j] ≤ P[i]+upper</code> irukkra window <code>[lo2, hi2)</code>. Left increasing, so rendu pointers-um forward mattum → O(n) per level.</li><li><code>count += hi2 - lo2</code>, apram normal merge.</li><li>Dry run P = [0,-2,3,2]: valid pairs (0,-2)→-2, (3,2)→-1, (0,2)→2 → 3.</li></ol>",
    code: `int countRangeSum(int[] nums, int lower, int upper) {
    int n = nums.length;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];   // long: overflow safe
    return sortCount(pre, 0, n, new long[n + 1], lower, upper);
}
int sortCount(long[] p, int lo, int hi, long[] tmp, int lower, int upper) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    int count = sortCount(p, lo, mid, tmp, lower, upper) + sortCount(p, mid + 1, hi, tmp, lower, upper);
    int a = mid + 1, b = mid + 1;
    for (int i = lo; i <= mid; i++) {
        while (a <= hi && p[a] - p[i] < lower) a++;       // window start
        while (b <= hi && p[b] - p[i] <= upper) b++;      // window end (exclusive)
        count += b - a;
    }
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) tmp[k++] = (p[i] <= p[j]) ? p[i++] : p[j++];
    while (i <= mid) tmp[k++] = p[i++];
    while (j <= hi) tmp[k++] = p[j++];
    for (k = lo; k <= hi; k++) p[k] = tmp[k];
    return count;
}`,
    time: "O(n log n)", space: "O(n)",
  },
]);
