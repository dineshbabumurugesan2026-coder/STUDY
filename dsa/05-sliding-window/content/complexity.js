/* Sliding Window complexity: longest subarray with sum <= k (variable window). */
DSAKit.complexity({
  time: "O(n)",
  space: "O(1)",
  curve: "n",
  cases: { Best: "O(n)", Average: "O(n)", Worst: "O(n)" },
  intro: "<p>Animation play aagum podhu <b>Operations</b> line-a paarunga. <code>while</code> shrink nadakkura step-la konjam jump aagum, aana overall line <b>straight</b>-aa dhaan yerum, curve maadhiri valaiyaadhu. Yen-na <b>left</b> pointer back-ku poradhe illa. <b>Space</b> line flat-aa irukkum: left, right, sum, best nu 4 variables mattum dhaan.</p>",
  why: "<ol>" +
    "<li><b>Outer for loop:</b> <code>right</code> 0-la irundhu n-1 varaikkum oru thadava mattum pogudhu → n iterations. Ovvoru iteration-la check + <code>sum += arr[right]</code> + <code>best</code> update = constant work.</li>" +
    "<li><b>Inner while loop bayam:</b> paathona O(n²) nu thonum (loop-kulla loop). Aana oru <i>single</i> right-ku while n thadava odinaalum, <b>ella right-kum serthu</b> evlo thadava odum nu count pannanum.</li>" +
    "<li><b>Amortized trick:</b> ovvoru shrink-um <code>left++</code> pannudhu. <code>left</code> 0-la start aagi max n varaikkum dhaan pogum, back-ku varave varaadhu. Adhanala <b>full run-la total shrink ≤ n</b>. Cinema queue maadhiri: ovvoru aalum oru thadava ulla varaanga (right), oru thadava veliya poraanga (left). Yaarum rendu thadava ulla vara maattaanga.</li>" +
    "<li><b>Sum pannunga:</b> expand = n times, shrink ≤ n times, while-oda false check = n times (ovvoru right-kum oru thadava). Total ≈ n + n + n = 3n → <b>O(n)</b>.</li>" +
    "<li><b>Visual numbers:</b> intha visual-la ovvoru for check = 1 op, add = 1, while check = 2, shrink (sum -= + left++) = 2, best update = 2. Worst case (ovvoru element-um add aagi remove aagum): per element ≈ 1 + 1 + 2 + 2 + 2 + 2 = 10 ops. n = 10-ku <b>105 ops</b>, n = 64-ku <b>641 ops</b>, idhu ~10n. n double aana ops-um double, adhu dhaan linear.</li>" +
    "<li><b>Best case:</b> <code>k</code> romba perusu, shrink oru thadava kooda illa: n = 10-ku 65 ops (~6n). Constant maarudhu, aana growth innum O(n) dhaan. Ella element-aiyum oru thadava aavadhu paakanum, adhanala O(n)-ku keela pogavey mudiyaadhu.</li>" +
    "<li><b>Important condition:</b> numbers <b>non-negative</b>-aa irukkanum. Negative irundha shrink pannina sum kuraiyum nu guarantee illa, appo window logic break aagum (prefix sum + HashMap / deque venum).</li>" +
    "</ol>",
  spaceWhy: "<p><code>left</code>, <code>right</code>, <code>sum</code>, <code>best</code> nu 4 int variables mattum. Array copy illa, HashMap illa, recursion illa. n = 10 aanaalum n = 10 lakh aanaalum idhe 4 dhaan, so <b>O(1)</b> extra space. Input array-a count panna maattom (adhu already kuduthadhu).</p><p>Window-kulla distinct characters / frequency track pannanum na (e.g. longest substring without repeat), appo HashMap venum: space <b>O(k)</b>, k = distinct values / alphabet size.</p>",
  table: [
    { approach: "Brute force (triple loop)", time: "O(n³)", space: "O(1)", note: "Ovvoru (i, j) pair-kum sum-a thirumba loop panni compute pannrom. Explain panna mattum, submit panna TLE." },
    { approach: "Brute force (running sum)", time: "O(n²)", space: "O(1)", note: "i fix panni j extend pannum podhe sum += arr[j]. n ≤ 10³ na OK, aana interviewer optimize kekkuvaanga." },
    { approach: "Fixed size window", time: "O(n)", space: "O(1)", note: "Window size k fixed (max sum of k elements). Right add, left remove, ovvoru step O(1)." },
    { approach: "Variable size window (two pointers)", time: "O(n)", space: "O(1)", note: "Intha page-oda solution. Non-negative numbers-ku mattum; left & right forward mattum, amortized O(n)." },
    { approach: "Window + HashMap", time: "O(n)", space: "O(k)", note: "Longest substring without repeat, at most k distinct maadhiri. Map size = distinct elements in window." },
  ],
  // Worst case: [4,3,5,2,6] k=5 -> ovvoru element-um add aagi, apram remove aagum (max shrink).
  makeInput: (n) => ({ arr: Array.from({ length: n }, (_, i) => [4, 3, 5, 2, 6][i % 5]), k: 5 }),
  sizes: [2, 4, 8, 16, 32, 64],
});
