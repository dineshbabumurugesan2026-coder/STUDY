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
  {
    no: 12, title: "Sort an Array: Merge Sort", source: "LeetCode 912", difficulty: "Medium", pattern: "divide & conquer (merge sort)", scenario: "Guaranteed O(n log n) + stable sort from scratch",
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
    no: 13, title: "Sort an Array: Quick Sort (random pivot, Lomuto + Hoare)", source: "LeetCode 912", difficulty: "Medium", pattern: "partition (quick sort)", scenario: "In-place average O(n log n), worst case avoid panna random pivot",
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
    no: 14, title: "Heap Sort", source: "Classic (LeetCode 912 variant)", difficulty: "Medium", pattern: "binary heap", scenario: "O(n log n) worst case + O(1) extra space",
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
    no: 15, title: "Counting Sort (negatives kooda, stable)", source: "Classic", difficulty: "Medium", pattern: "counting sort + prefix sums", scenario: "Value range k chinnadha irukkum podhu O(n + k)",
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
    no: 16, title: "Radix Sort (LSD, base 10)", source: "Classic", difficulty: "Medium", pattern: "digit-wise stable counting sort", scenario: "Periya range aana fixed digits: O(d·(n + b))",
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
