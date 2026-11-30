/* Example interview + GFG (Binary Search). A real topic page needs >= 10 questions and >= 10 GFG problems.
 * NOTE: GFG links in this example were not verified (no network in the sandbox that wrote it). */
DSAKit.interview({
  intro: "<p>Interview-la code ezhudhuradhu mattum illa, <b>yen</b> binary search nu explain pannanum. Indha questions-ku answer sollittu, apram open panni check pannunga.</p>",
  questions: [
    { q: "mid = (lo + hi) / 2 yen use pannakoodadhu?", a: "<p><code>lo + hi</code> int range-a thaandi overflow aagalam (rendum ~2×10<sup>9</sup> pakkathula irundha). <code>lo + (hi - lo) / 2</code> same answer, aana overflow aagadhu.</p>", level: "Easy", askedBy: "Google" },
    { q: "Unsorted array-la binary search panna mudiyuma?", a: "<p>Direct-a mudiyadhu, yena paadhi-a thooki poda order venum. First sort pannanum, O(n log n), apram search O(log n). Oru murai mattum search na linear search O(n) dhaan better.</p>", level: "Easy" },
    { q: "Answer-oda range-la binary search eppo pannuvom?", a: "<p>\"Minimum capacity / speed / days\" maadhiri question-la, answer monotonic-a irundha (X work aana X+1-um work aagum) answer range-la binary search pannalam. Example: Koko Eating Bananas.</p>", level: "Medium", askedBy: "Amazon" },
  ],
  gfg: [
    { no: 1, title: "Binary Search", url: "https://www.geeksforgeeks.org/problems/binary-search-1587115620/1", difficulty: "Easy", concept: "Basic template" },
    { no: 2, title: "First and Last Occurrences of X", url: "https://www.geeksforgeeks.org/problems/first-and-last-occurrences-of-x3116/1", difficulty: "Medium", concept: "Duplicates, lower/upper bound" },
    { no: 3, title: "Floor in a Sorted Array", url: "https://www.geeksforgeeks.org/problems/floor-in-a-sorted-array-1587115620/1", difficulty: "Easy", concept: "Target illana pakkathula irukura value" },
  ],
});
