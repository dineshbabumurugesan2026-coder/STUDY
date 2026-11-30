/* Example interview + GFG (Binary Search). A real page needs >= 15 questions and >= 10 GFG cards. */
DSAKit.interview({
  intro: "<p>Interview-la code ezhudhuradhu mattum illa, <b>yen</b> binary search nu explain pannanum. Indha questions-ku answer sollittu, apram open panni check pannunga.</p>",
  questions: [
    { q: "mid = (lo + hi) / 2 yen use pannakoodadhu?", a: "<p><code>lo + hi</code> int range-a thaandi overflow aagalam (rendum ~2×10<sup>9</sup> pakkathula irundha). <code>lo + (hi - lo) / 2</code> same answer, aana overflow aagadhu.</p>", level: "Easy", askedBy: "Google" },
    { q: "Unsorted array-la binary search panna mudiyuma?", a: "<p>Direct-a mudiyadhu, yena paadhi-a thooki poda order venum. First sort pannanum, O(n log n), apram search O(log n). Oru murai mattum search na linear search O(n) dhaan better.</p>", level: "Easy" },
    { q: "Answer-oda range-la binary search eppo pannuvom?", a: "<p>\"Minimum capacity / speed / days\" maadhiri question-la, answer monotonic-a irundha (X work aana X+1-um work aagum) answer range-la binary search pannalam. Example: Koko Eating Bananas.</p>", level: "Medium", askedBy: "Amazon" },
  ],
  gfg: [
    {
      no: 1, title: "Floor in a Sorted Array", source: "GFG: Floor in a Sorted Array", difficulty: "Easy", pattern: "floor", scenario: "Target illana pakkathula irukura chinna value",
      question: "<p>Sorted array-la <code>x</code>-oda floor (x-a vida chinna or equal aana periya element)-oda index return pannanum. Illana -1.</p>",
      example: "Input: arr = [1,2,8,10,11,12,19], x = 5\nOutput: 1   (arr[1] = 2)",
      approach: "<p><code>arr[mid] &lt;= x</code> aana adhu oru candidate, <code>ans = mid</code> vachu innum periya candidate-ku right-la thedrom. Illana left-ku.</p>",
      code: `int findFloor(int[] arr, int x) {
    int lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] <= x) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 2, title: "Number of occurrence", source: "GFG: Number of occurrence", difficulty: "Easy", pattern: "first / last occurrence", scenario: "Count duplicates",
      question: "<p>Sorted array-la <code>x</code> ethana murai varudhu nu O(log n)-la sollanum.</p>",
      example: "Input: arr = [1,1,2,2,2,2,3], x = 2\nOutput: 4",
      approach: "<p>Last index - first index + 1. Rendaiyum lower bound trick vachu kandupidikkalam: <code>lower(x + 1) - lower(x)</code>.</p>",
      code: `int countFreq(int[] arr, int x) {
    return lower(arr, x + 1) - lower(arr, x);
}
int lower(int[] arr, int x) {
    int lo = 0, hi = arr.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 3, title: "Square Root", source: "GFG: Square root of a number", difficulty: "Easy", pattern: "binary search on answer", scenario: "Answer range-la search",
      question: "<p><code>n</code>-oda square root-oda floor value return pannanum, <code>Math.sqrt</code> use pannama.</p>",
      example: "Input: n = 11\nOutput: 3",
      approach: "<p>Answer 0 to n range-la irukkum. <code>mid * mid &lt;= n</code> aana mid oru candidate, right-la innum periya try pannrom. Overflow avoid panna <code>long</code> use pannunga.</p>",
      code: `long floorSqrt(long n) {
    long lo = 0, hi = n, ans = 0;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}`,
      time: "O(log n)", space: "O(1)",
    },
  ],
});
