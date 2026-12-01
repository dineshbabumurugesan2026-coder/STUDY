/* Example problems (Binary Search). A real topic page needs >= 20 cards (aim 25-40) covering every scenario. */
DSAKit.problems([
  {
    no: 1, title: "Binary Search", source: "LeetCode 704", difficulty: "Easy", pattern: "exact match", scenario: "Basic template", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Sorted (ascending) integer array <code>nums</code> and oru <code>target</code> kudupaanga. Target irundha adhoda index return pannanum, illana <code>-1</code>. O(log n)-la pannanum.</p>",
    example: "Input: nums = [-1,0,3,5,9,12], target = 9\nOutput: 4",
    approach: "<ol><li><code>lo = 0</code>, <code>hi = n - 1</code>.</li><li><code>mid</code> edu, <code>nums[mid]</code>-a target kooda compare pannu.</li><li>Chinnadha irundha right paadhi (<code>lo = mid + 1</code>), periyadha irundha left paadhi (<code>hi = mid - 1</code>).</li><li>Loop mudinjaa -1.</li></ol>",
    code: `int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 2, title: "Search Insert Position", source: "LeetCode 35", difficulty: "Easy", pattern: "lower bound", scenario: "Target illana enga varum",
    question: "<p>Sorted distinct array-la target irundha index, illana adha insert panna vendiya index return pannanum.</p>",
    example: "Input: nums = [1,3,5,6], target = 2\nOutput: 1",
    approach: "<p>Normal binary search dhaan. Loop mudinja apram <code>lo</code> eppovume 'target-a vida periya first element' position-la nikkum, adhu dhaan insert index.</p>",
    code: `int searchInsert(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 3, title: "Find First and Last Position of Element in Sorted Array", source: "LeetCode 34", difficulty: "Medium", pattern: "first / last occurrence", scenario: "Duplicates irukkum podhu", mustDo: true, companies: "Google, Facebook",
    question: "<p>Sorted array-la target-oda first and last index-a <code>[first, last]</code>-a return pannanum. Illana <code>[-1, -1]</code>.</p>",
    example: "Input: nums = [5,7,7,8,8,10], target = 8\nOutput: [3,4]",
    approach: "<p>Rendu binary search: first-ku match aanaalum <code>hi = mid - 1</code> panni left-la innum thedrom; last-ku <code>lo = mid + 1</code> panni right-la thedrom.</p>",
    code: `int[] searchRange(int[] nums, int target) {
    return new int[]{bound(nums, target, true), bound(nums, target, false)};
}
int bound(int[] nums, int target, boolean first) {
    int lo = 0, hi = nums.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) { ans = mid; if (first) hi = mid - 1; else lo = mid + 1; }
        else if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return ans;
}`,
    time: "O(log n)", space: "O(1)",
  },
  {
    no: 4, title: "Search in Rotated Sorted Array", source: "LeetCode 33", difficulty: "Medium", pattern: "sorted half kandupidi", scenario: "Rotated array", mustDo: true, companies: "Amazon, Microsoft",
    question: "<p>Sorted array oru unknown point-la rotate aagirukku (e.g. <code>[4,5,6,7,0,1,2]</code>). Target index return pannanum, illana -1. O(log n).</p>",
    example: "Input: nums = [4,5,6,7,0,1,2], target = 0\nOutput: 4",
    approach: "<p>Ovvoru mid-laym oru paadhi kandippa sorted-a irukkum. <code>nums[lo] &lt;= nums[mid]</code> na left sorted; target andha range-kulla irundha left-ku po, illana right-ku. Right sorted-na adhe maadhiri.</p>",
    code: `int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;
        }
    }
    return -1;
}`,
    time: "O(log n)", space: "O(1)",
    followUp: "Duplicates irundha (LeetCode 81)? <code>nums[lo] == nums[mid]</code> aana <code>lo++</code> pannanum, worst case O(n).",
  },
  {
    no: 5, title: "Median of Two Sorted Arrays", source: "LeetCode 4", difficulty: "Hard", pattern: "binary search on partition", scenario: "Rendu arrays-la partition",
    question: "<p>Rendu sorted arrays <code>a</code>, <code>b</code>. Rendaiyum merge pannama combined median-a O(log(min(m, n)))-la kandupidikkanum.</p>",
    example: "Input: a = [1,3], b = [2]\nOutput: 2.0",
    approach: "<p>Chinna array-la <code>i</code> elements left side-ku edukkrom, appo <code>b</code>-la <code>j = half - i</code>. Left max &lt;= right min aagura <code>i</code>-a binary search pannrom. Kidaichadhum median left max / right min vachu calculate pannrom.</p>",
    code: `double findMedianSortedArrays(int[] a, int[] b) {
    if (a.length > b.length) return findMedianSortedArrays(b, a);
    int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;
    while (lo <= hi) {
        int i = (lo + hi) / 2, j = half - i;
        int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];
        int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];
        if (aL <= bR && bL <= aR) {
            if ((m + n) % 2 == 1) return Math.max(aL, bL);
            return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;
        } else if (aL > bR) hi = i - 1;
        else lo = i + 1;
    }
    return 0;
}`,
    time: "O(log min(m, n))", space: "O(1)",
  },
]);
