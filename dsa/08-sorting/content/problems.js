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
    no: 10, title: "Missing Number", source: "LeetCode 268", difficulty: "Easy", pattern: "cyclic sort", scenario: "Values 0..n range-la: ovvoru value-um adhoda index-ku",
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
    no: 11, title: "Sort Colors (Dutch National Flag)", source: "LeetCode 75", difficulty: "Medium", pattern: "3-way partition", scenario: "Only 3 distinct values, one pass in-place",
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
