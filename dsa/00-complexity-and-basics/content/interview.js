/* Interview questions + GFG problems for Complexity & Basics (Java, Tanglish). */
DSAKit.interview({
  intro: "<p>Indha topic-la interviewer unga <b>complexity sense</b>-a check pannuvaanga: loop paathu O(?) solla mudiyudha, recursion stack space marandhu poreengala, overflow edge case yosikkureengala nu. Ovvoru question-kum mudhalla neenga answer sollunga, apram open panni compare pannunga. Kadaisi-la GFG basic math classics irukku: ellam O(n) to O(log n) / O(√n) optimise panra practice.</p>",
  questions: [
    {
      q: "Big-O, Big-Ω, Big-Θ: enna difference?",
      a: "<p><b>Big-O</b> = upper bound (idha vida mosama pogaadhu), <b>Big-Ω</b> = lower bound (idha vida fast-a mudiyadhu), <b>Big-Θ</b> = tight bound (rendum same).</p><p>Example: linear search worst case Θ(n), best case Θ(1). Overall-a 'O(n)' nu solrom, yen na adhu upper bound. Interview-la normal-a ellarum O() solluvaanga, aana meaning 'worst case tight bound' dhaan. Bus late aagum nu sollum podhu 'max 30 min late' = Big-O, 'kammiya 5 min late' = Big-Ω maadhiri.</p>",
      level: "Easy",
    },
    {
      q: "n ≤ 10^5 nu constraint kudutha, endha complexity pass aagum?",
      a: "<p>Rough rule: 1 second-la ~10<sup>8</sup> simple operations. n = 10<sup>5</sup> na n<sup>2</sup> = 10<sup>10</sup>, TLE aagum. O(n log n) ≈ 1.7×10<sup>6</sup>, easy-a pass.</p><ul><li>n ≤ 20 → O(2<sup>n</sup>)</li><li>n ≤ 500 → O(n<sup>3</sup>)</li><li>n ≤ 5000 → O(n<sup>2</sup>)</li><li>n ≤ 10<sup>6</sup> → O(n log n)</li><li>n ≤ 10<sup>8</sup> → O(n)</li><li>adhukku mela → O(log n) / O(1)</li></ul><p>Constraint-a paathale expected approach-a guess pannalam: idhu dhaan periya hint.</p>",
      level: "Easy", askedBy: "Amazon",
    },
    {
      q: "Indha loop-oda time complexity enna? <code>for (int i = 1; i &lt; n; i *= 2)</code>",
      a: "<p>i value 1 → 2 → 4 → 8 … → n. Ovvoru step-um double aagudhu, adhanala k steps-la 2<sup>k</sup> = n, so k = log<sub>2</sub> n. Answer: <b>O(log n)</b>.</p><p>Same logic <code>i /= 2</code> (halving)-kum. Binary search, fast power ellam idhe pattern dhaan.</p>",
      level: "Easy",
    },
    {
      q: "Nested loop: inner loop <code>j = i</code> to n start aana complexity enna? Inner loop <code>j *= 2</code> aana?",
      a: "<pre class=\"kit-code\"><code>for (int i = 0; i &lt; n; i++)\n    for (int j = i; j &lt; n; j++) count++;   // n + (n-1) + ... + 1 = n(n+1)/2 → O(n^2)\n\nfor (int i = 0; i &lt; n; i++)\n    for (int j = 1; j &lt; n; j *= 2) count++; // n × log n → O(n log n)</code></pre><p>First case-la half dhaan run aagudhu nu O(n<sup>2</sup>/2) nu sollalaam, aana constant-a drop pannuvom, so O(n<sup>2</sup>). Second case-la outer n times, inner log n times, multiply panna O(n log n).</p>",
      level: "Easy",
    },
    {
      q: "Tricky: <code>for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= n; j += i)</code>: idhu O(n²) aa?",
      a: "<p>Illa! Inner loop i-ku n/i times run aagudhu. Total = n/1 + n/2 + n/3 + … + n/n = n × (1 + 1/2 + … + 1/n) = n × H(n) ≈ <b>n log n</b>.</p><p>Idhu harmonic series. Sieve of Eratosthenes, 'sum of divisors 1 to n' ellam idhe trick. Interviewer two loops paathu O(n<sup>2</sup>) nu sonna trap-la vizhunduteenga nu artham.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Two separate loops (one after another) vs nested loops: complexity eppadi add/multiply aagum?",
      a: "<p>One after another = <b>add</b>: O(n) + O(m) = O(n + m). Nested = <b>multiply</b>: O(n × m).</p><p>Common bug: rendu different array size n, m irundha 'O(n)' nu solliduvaanga. Sariyana answer O(n + m). Interview-la variable names correct-a sollunga.</p>",
      level: "Easy",
    },
    {
      q: "Recursive Fibonacci <code>fib(n) = fib(n-1) + fib(n-2)</code>: time and space enna?",
      a: "<p>Ovvoru call-um 2 calls panudhu, tree height n, adhanala time <b>O(2<sup>n</sup>)</b> (tight-a ~O(1.618<sup>n</sup>)). Space = recursion stack depth = <b>O(n)</b>, yen na oru time-la oru path mattum stack-la irukkum.</p><p>Memoization potta ovvoru n oru dharavai mattum compute, O(n) time. Iterative 2 variables vachu O(1) space.</p><pre class=\"kit-code\"><code>int fib(int n) {\n    int a = 0, b = 1;\n    for (int i = 0; i &lt; n; i++) { int c = a + b; a = b; b = c; }\n    return a;\n}</code></pre>",
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "Recursion-oda space complexity solla yen stack-a count pannanum?",
      a: "<p>Ovvoru function call-um JVM stack-la oru frame (local variables, return address) edukkum. Depth d na O(d) extra space, neenga array ethuvum create pannalana kooda.</p><p>Example: recursive sum of array depth n → O(n) space; binary search recursive → O(log n). Java default stack ~10<sup>4</sup>–10<sup>5</sup> depth-la <code>StackOverflowError</code> varalaam, adhanala n = 10<sup>6</sup> irundha iterative-ku maaridunga.</p>",
      level: "Medium",
    },
    {
      q: "Master theorem simple-a explain pannunga. Merge sort-ku apply pannunga.",
      a: "<p>T(n) = a·T(n/b) + O(n<sup>d</sup>) form-la:</p><ul><li>d &gt; log<sub>b</sub>a → O(n<sup>d</sup>)</li><li>d = log<sub>b</sub>a → O(n<sup>d</sup> log n)</li><li>d &lt; log<sub>b</sub>a → O(n<sup>log<sub>b</sub>a</sup>)</li></ul><p>Merge sort: a = 2, b = 2, d = 1. log<sub>2</sub>2 = 1 = d, so <b>O(n log n)</b>. Binary search: a = 1, b = 2, d = 0, log<sub>2</sub>1 = 0 = d, so O(log n). Recursion tree-la ovvoru level-um n work, log n levels nu kooda solla mudiyum.</p>",
      level: "Medium",
    },
    {
      q: "Auxiliary space vs total space: enna difference?",
      a: "<p><b>Total space</b> = input + extra. <b>Auxiliary</b> = neenga extra-va eduthadhu mattum (HashMap, temp array, recursion stack).</p><p>Interview-la 'space complexity' kettaa normal-a auxiliary dhaan solluvom. Merge sort aux O(n), heap sort O(1), quick sort O(log n) average (stack). Output array return pannanum na adha usually count panna maattom, aana sollidunga: 'output space thavira O(1)'.</p>",
      level: "Easy",
    },
    {
      q: "ArrayList.add() amortized O(1) nu solraanga. Resize aagumbodhu O(n) dhaane? Eppadi O(1)?",
      a: "<p>Full aana capacity 1.5x (Java) grow aagi elements copy aagum, adhu O(n) dhaan. Aana adhu rare-a nadakkum. n adds-la total copy = n + n/1.5 + n/1.5<sup>2</sup> + … = O(n) (geometric series). Total O(n) / n operations = <b>amortized O(1)</b> per add.</p><p>Analogy: tiffin box full aana periya box vaangi ellam maathanum, aana adhu daily illa, eppovaavadhu dhaan. Average-a cheap.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "HashMap get/put O(1) aa? Worst case enna? Yen?",
      a: "<p><b>Average O(1)</b>, hash nalla spread aana. Ellaa keys-um same bucket-la collide aana worst case O(n) (linked list). Java 8+ la bucket-la 8-ku mela entries vandha red-black tree-a maarum, adhanala worst case <b>O(log n)</b>.</p><p>Resize (load factor 0.75 thaandina) amortized O(1). Interview-la 'average O(1), worst case O(n) / Java 8+ la O(log n)' nu sollunga, adhu dhaan expected answer.</p>",
      level: "Medium", askedBy: "Flipkart",
    },
    {
      q: "String concatenation loop-la <code>s += c</code> pannina complexity enna? Fix enna?",
      a: "<p>Java String immutable. Ovvoru <code>+=</code>-um pudhu String create panni old content copy pannum: 1 + 2 + … + n = <b>O(n<sup>2</sup>)</b>.</p><pre class=\"kit-code\"><code>StringBuilder sb = new StringBuilder();\nfor (char c : chars) sb.append(c);   // amortized O(1) per append\nString s = sb.toString();            // total O(n)</code></pre><p>Idhu oru common hidden-cost bug. Code O(n) maadhiri theriyum, aana O(n<sup>2</sup>).</p>",
      level: "Easy", askedBy: "Zoho",
    },
    {
      q: "Java built-in operations complexity sollunga: Arrays.sort, Collections.sort, TreeMap, PriorityQueue, substring, contains.",
      a: "<ul><li><code>Arrays.sort(int[])</code>: dual-pivot quicksort, O(n log n) average (worst O(n<sup>2</sup>) theoretically).</li><li><code>Arrays.sort(Object[])</code> / <code>Collections.sort</code>: TimSort, O(n log n) worst, stable.</li><li><code>TreeMap</code> get/put/floorKey: O(log n).</li><li><code>PriorityQueue</code> offer/poll O(log n), peek O(1), remove(Object) O(n).</li><li><code>s.substring()</code>: O(k) copy (Java 7u6+ la).</li><li><code>ArrayList.contains</code> / <code>remove(0)</code>: O(n). <code>HashSet.contains</code>: O(1) avg.</li></ul><p>Library call-a O(1) nu assume pannaadheenga, adhu dhaan trap.</p>",
      level: "Medium",
    },
    {
      q: "Integer overflow eppo varum? Eppadi avoid pannuvom?",
      a: "<p><code>int</code> max ≈ 2.1×10<sup>9</sup>. Rendu 10<sup>5</sup> multiply = 10<sup>10</sup>, overflow. Sum of 10<sup>5</sup> elements each 10<sup>9</sup> = 10<sup>14</sup>, overflow.</p><pre class=\"kit-code\"><code>long prod = (long) a * b;          // cast BEFORE multiply\nint mid = lo + (hi - lo) / 2;      // (lo + hi) overflow aagama\nint safe = Math.addExact(a, b);    // overflow aana exception</code></pre><p>Common bug: <code>long x = a * b;</code>: multiply int-la nadandhu overflow aagi apram dhaan long-ku pogum. Cast first pannanum.</p>",
      level: "Easy", askedBy: "Microsoft",
    },
    {
      q: "Reverse Integer-la overflow check eppadi pannuvom, long use pannama?",
      a: "<p>Next step <code>rev * 10 + d</code> overflow aagumaa nu munnaadiye check pannrom:</p><pre class=\"kit-code\"><code>int reverse(int x) {\n    int rev = 0;\n    while (x != 0) {\n        int d = x % 10; x /= 10;\n        if (rev &gt; Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 &amp;&amp; d &gt; 7)) return 0;\n        if (rev &lt; Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 &amp;&amp; d &lt; -8)) return 0;\n        rev = rev * 10 + d;\n    }\n    return rev;\n}</code></pre><p>Time O(log<sub>10</sub> x) = digits count, space O(1). Negative x-ku Java % negative digit kudukkum, adhanala separate handling venam.</p>",
      level: "Medium", askedBy: "Amazon",
    },
    {
      q: "Dry run: indha code-oda output enna? <code>int x = Integer.MAX_VALUE; x++; System.out.println(x);</code>",
      a: "<p>Output: <b>-2147483648</b> (Integer.MIN_VALUE). Java overflow-la exception throw pannaadhu, silent-a wrap around aagum (two's complement). Adhanala <code>Math.abs(Integer.MIN_VALUE)</code> kooda negative dhaan return pannum! Idhu oru classic trick question.</p>",
      level: "Easy",
    },
    {
      q: "O(√n) prime check yen correct? √n varaikkum check panna podhuma?",
      a: "<p>n = a × b na, a, b rendum √n-ku mela irukka mudiyaadhu (appo a×b &gt; n). Adhanala oru factor kandippa ≤ √n. √n varaikkum ethuvum divide pannala na prime.</p><pre class=\"kit-code\"><code>boolean isPrime(int n) {\n    if (n &lt; 2) return false;\n    for (long i = 2; i * i &lt;= n; i++) if (n % i == 0) return false;\n    return true;\n}</code></pre><p><code>i * i</code> overflow aagaama <code>long i</code>. Many queries irundha Sieve O(n log log n) once, apram O(1) per query.</p>",
      level: "Easy",
    },
    {
      q: "Fast exponentiation (binary exponentiation) yen O(log n)? Negative power-a eppadi handle pannuvom?",
      a: "<p>x<sup>n</sup> = (x<sup>2</sup>)<sup>n/2</sup>. Ovvoru step-la n half aagudhu, so O(log n) multiplications. n odd na extra oru x multiply.</p><pre class=\"kit-code\"><code>double myPow(double x, int n) {\n    long p = n;                 // -2^31-a negate panna int overflow, adhanala long\n    if (p &lt; 0) { x = 1 / x; p = -p; }\n    double res = 1;\n    while (p &gt; 0) {\n        if ((p &amp; 1) == 1) res *= x;\n        x *= x; p &gt;&gt;= 1;\n    }\n    return res;\n}</code></pre><p>Follow-up: modulo-la venum na ovvoru multiply-kum <code>% MOD</code>, long use pannunga.</p>",
      level: "Medium", askedBy: "Google",
    },
    {
      q: "Best, average, worst case: Quick sort example vachu sollunga. Interview-la edha solla venum?",
      a: "<p>Quick sort: best/average O(n log n) (pivot middle-la split pannum), worst O(n<sup>2</sup>) (already sorted array + first element pivot). Random pivot pottaa worst case probability romba kammi.</p><p>Interview-la default-a <b>worst case</b> sollunga; average dhaan meaningful-a irundha (HashMap, quicksort) 'average X, worst Y' rendaiyum sollunga. Adhu maturity-a kaattum.</p>",
      level: "Medium",
    },
    {
      q: "O(n) algorithm eppovum O(n log n)-a vida fast-aa?",
      a: "<p>Asymptotically aama, aana small n-la constants matter pannum. Example: O(n) with HashMap (hashing, boxing, cache miss) sometimes sort + two pointers O(n log n)-a vida slow-a run aagum, n = 10<sup>4</sup> maadhiri chinna size-la.</p><p>Big-O growth rate mattum dhaan sollum, actual time illa. Interview-la 'theoretically O(n) better, practically constants and memory kooda paakanum' nu sonna plus point.</p>",
      level: "Medium",
    },
    {
      q: "Brute force-la irundhu optimal-ku eppadi poganum? Interview-la eppadi pesanum?",
      a: "<ol><li>Question repeat panni constraints kelunga (n size, negatives, duplicates, range).</li><li>Brute force sollunga with complexity: 'ellaa pairs-um check, O(n<sup>2</sup>)'.</li><li>Bottleneck enna nu sollunga: 'inner loop search dhaan slow'.</li><li>Data structure / pattern vachu adha fix: 'HashMap-la lookup O(1)'.</li><li>Final time + space sollunga, edge cases dry run pannunga.</li></ol><p>Direct-a optimal code adichaalum brute force oru line-la sollunga; interviewer-ku unga thinking process dhaan venum.</p>",
      level: "Easy", askedBy: "Atlassian",
    },
    {
      q: "Time vs space trade-off: oru example sollunga.",
      a: "<p>Two Sum: brute O(n<sup>2</sup>) time, O(1) space. HashMap vachu O(n) time, O(n) space. Extra memory koduthu time kammi pannrom.</p><p>Memoization, prefix sum, precomputed sieve ellam idhe trade-off. Follow-up 'memory limited na?' nu kettaa sort + two pointers (O(n log n), O(1) extra) maadhiri middle option sollunga.</p>",
      level: "Medium",
    },
    {
      q: "Permutations generate panna O(n!) yen? Subsets O(2^n) yen? Edhuku n limit enna?",
      a: "<p>Permutations: first position-ku n choices, next n−1, … so n!. Ovvoru permutation copy panna n, total O(n × n!). n ≤ 10 dhaan safe (10! ≈ 3.6×10<sup>6</sup>).</p><p>Subsets: ovvoru element-um 'eduthukko / vidu' 2 choices, 2<sup>n</sup>. n ≤ 20 (2<sup>20</sup> ≈ 10<sup>6</sup>). Constraint-la n ≤ 20 paatha bitmask / backtracking hint.</p>",
      level: "Medium",
    },
    {
      q: "Euclid GCD algorithm-oda complexity enna? Yen?",
      a: "<p><code>gcd(a, b) = gcd(b, a % b)</code>. Rendu steps-ku oru dharavai periya number kammiyaa half-a aagum, adhanala <b>O(log min(a, b))</b>. Worst case consecutive Fibonacci numbers.</p><pre class=\"kit-code\"><code>int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }\nlong lcm(int a, int b) { return (long) a / gcd(a, b) * b; }  // divide first, overflow kammi</code></pre>",
      level: "Medium",
    },
  ],
  gfg: [
    {
      no: 1, title: "Count Digits", source: "GFG: Count Digits", difficulty: "Easy", pattern: "digit extraction", scenario: "Number-oda digits-a % 10, / 10 vachu edukkuradhu",
      question: "<p>Oru positive integer <code>n</code> kudupaanga. n-oda digits-la evvalavu digits n-a <b>evenly divide</b> pannudhu nu count pannanum. Digit 0 na divide check panna koodadhu.</p>",
      example: "Input: n = 12\nOutput: 2   (1 divides 12, 2 divides 12)\n\nInput: n = 2446\nOutput: 1   (2 mattum divide pannum; 4, 4, 6 illa)",
      approach: "<ol><li>Original n-a copy panni vachukko, yen na loop-la n change aagum.</li><li><code>d = x % 10</code> last digit, <code>x /= 10</code> remove. Digits count = log<sub>10</sub> n.</li><li>d != 0 and n % d == 0 na count++.</li></ol><p>Dry run n = 12: d = 2 → 12 % 2 = 0, count 0 → 1; d = 1 → count 1 → 2.</p>",
      code: `int evenlyDivides(int n) {
    int count = 0, x = n;
    while (x > 0) {
        int d = x % 10;          // last digit
        if (d != 0 && n % d == 0) count++;
        x /= 10;                 // last digit-a remove pannu
    }
    return count;
}`,
      time: "O(log10 n)", space: "O(1)",
    },
    {
      no: 2, title: "Armstrong Numbers", source: "GFG: Armstrong Numbers", difficulty: "Easy", pattern: "digit extraction", scenario: "Digits-oda power sum",
      question: "<p>3-digit number <code>n</code> kudupaanga. Adhoda digits cube sum = n na \"true\" (Armstrong), illana \"false\".</p>",
      example: "Input: n = 153\nOutput: true   (1 + 125 + 27 = 153)\n\nInput: n = 372\nOutput: false",
      approach: "<p>Count Digits maadhiri dhaan: ovvoru digit edutthu <code>d*d*d</code> sum pannrom. General version-la digits count k edutthu d<sup>k</sup> pannanum. Digits fixed (3) adhanala O(1); general-a O(log n).</p>",
      code: `boolean armstrongNumber(int n) {
    int sum = 0, x = n;
    while (x > 0) {
        int d = x % 10;
        sum += d * d * d;
        x /= 10;
    }
    return sum == n;
}`,
      time: "O(log10 n)", space: "O(1)",
    },
    {
      no: 3, title: "Print 1 To N Without Loop", source: "GFG: Print 1 To N Without Loop", difficulty: "Easy", pattern: "recursion basics", scenario: "Recursion stack space",
      question: "<p>Loop use pannaama 1 to N numbers-a order-la print pannanum (inga list-la return pannrom).</p>",
      example: "Input: N = 5\nOutput: 1 2 3 4 5",
      approach: "<ol><li>printNos(n) mudhalla printNos(n-1) call pannum, apram n add pannum. Adhanala chinna number first varum.</li><li>Base case n == 0 na return.</li><li>Time O(n), aana <b>space O(n)</b>: n frames stack-la irukkum. Idhu dhaan interviewer kekura point.</li></ol>",
      code: `List<Integer> printNos(int n) {
    List<Integer> out = new ArrayList<>();
    go(n, out);
    return out;
}
void go(int n, List<Integer> out) {
    if (n == 0) return;      // base case
    go(n - 1, out);          // mudhalla 1..n-1
    out.add(n);              // apram n
}`,
      time: "O(n)", space: "O(n) recursion stack",
      followUp: "N = 10^6 kudutha StackOverflowError varalaam: yen nu explain pannunga.",
    },
    {
      no: 4, title: "Prime Number", source: "GFG: Prime Number", difficulty: "Easy", pattern: "sqrt(n) loop", scenario: "O(n) → O(√n) optimise",
      question: "<p><code>n</code> prime-aa nu check pannanum (1 ≤ n ≤ 10<sup>9</sup>).</p>",
      example: "Input: n = 5\nOutput: true\n\nInput: n = 25\nOutput: false   (5 × 5)",
      approach: "<ol><li>Brute: 2 to n−1 ellaam divide check, O(n): 10<sup>9</sup>-ku TLE.</li><li>Factor pair-la oru factor ≤ √n, adhanala √n varaikkum podhum: O(√n) ≈ 31623 steps.</li><li>Extra: 2, 3 thavira ellaa primes 6k ± 1 form, so i += 6 step pannalam.</li><li>Edge: n &lt; 2 prime illa. <code>i * i</code> long-la.</li></ol>",
      code: `boolean isPrime(int n) {
    if (n < 2) return false;
    if (n < 4) return true;               // 2, 3
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long i = 5; i * i <= n; i += 6)  // 6k-1, 6k+1 mattum check
        if (n % i == 0 || n % (i + 2) == 0) return false;
    return true;
}`,
      time: "O(√n)", space: "O(1)",
    },
    {
      no: 5, title: "LCM And GCD", source: "GFG: LCM And GCD", difficulty: "Easy", pattern: "Euclid algorithm", scenario: "Logarithmic recursion",
      question: "<p>Rendu numbers a, b kudupaanga. [LCM, GCD] return pannanum.</p>",
      example: "Input: a = 5, b = 10\nOutput: [10, 5]\n\nInput: a = 14, b = 8\nOutput: [56, 2]",
      approach: "<ol><li>Brute GCD: min(a,b) to 1 varaikkum try, O(min).</li><li>Euclid: gcd(a, b) = gcd(b, a % b), O(log min). Dry run (14, 8) → (8, 6) → (6, 2) → (2, 0) → 2.</li><li>LCM = a / gcd × b: divide first, long-la, overflow avoid.</li></ol>",
      code: `long[] lcmAndGcd(long a, long b) {
    long g = gcd(a, b);
    return new long[]{ a / g * b, g };
}
long gcd(long a, long b) {
    while (b != 0) { long t = a % b; a = b; b = t; }
    return a;
}`,
      time: "O(log min(a, b))", space: "O(1)",
    },
    {
      no: 6, title: "Nth Fibonacci Number", source: "GFG: Nth Fibonacci Number", difficulty: "Easy", pattern: "recursion → iteration", scenario: "Exponential → linear",
      question: "<p>n-th Fibonacci number return pannanum (F(0) = 0, F(1) = 1), answer modulo 10<sup>9</sup>+7.</p>",
      example: "Input: n = 5\nOutput: 5   (0 1 1 2 3 5)\n\nInput: n = 10\nOutput: 55",
      approach: "<ol><li>Naive recursion O(2<sup>n</sup>): same subproblem pala thadava compute.</li><li>Rendu previous values mattum podhum: a = F(i), b = F(i+1). Ovvoru step-um (a, b) → (b, a + b).</li><li>Mod ovvoru add-kum, long overflow illa.</li></ol>",
      code: `int nthFibonacci(int n) {
    final int MOD = 1_000_000_007;
    long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        long c = (a + b) % MOD;
        a = b; b = c;
    }
    return (int) a;
}`,
      time: "O(n)", space: "O(1)",
      followUp: "n = 10^18 na? Matrix exponentiation O(log n): kadaisi Hard problem paarunga.",
    },
    {
      no: 7, title: "Power Of Numbers", source: "GFG: Power Of Numbers", difficulty: "Medium", pattern: "binary exponentiation", scenario: "O(n) → O(log n) power",
      question: "<p>Number N kudupaanga. R = N-oda reverse. N<sup>R</sup> mod 10<sup>9</sup>+7 return pannanum.</p>",
      example: "Input: N = 2\nOutput: 4   (R = 2, 2^2)\n\nInput: N = 12\nOutput: 864354781   (12^21 mod 1e9+7)",
      approach: "<ol><li>Reverse: digits extract panni rev = rev*10 + d.</li><li>Naive power R multiplications, R ~10<sup>9</sup> aagalam: TLE.</li><li>Binary exponentiation: exponent-oda ovvoru bit paarthu, bit 1 na res *= base; base = base², exp >>= 1. O(log R).</li><li>Ovvoru multiply-kum % MOD, long-la.</li></ol>",
      code: `long reverseExponentiation(int n) {
    long rev = 0;
    for (int x = n; x > 0; x /= 10) rev = rev * 10 + x % 10;
    return modPow(n, rev, 1_000_000_007L);
}
long modPow(long base, long exp, long mod) {
    long res = 1;
    base %= mod;
    while (exp > 0) {
        if ((exp & 1) == 1) res = res * base % mod;  // bit 1 na multiply
        base = base * base % mod;
        exp >>= 1;
    }
    return res;
}`,
      time: "O(log R)", space: "O(1)",
    },
    {
      no: 8, title: "Sum of all divisors from 1 to n", source: "GFG: Sum of all divisors from 1 to n", difficulty: "Medium", pattern: "contribution technique", scenario: "O(n√n) → O(n)",
      question: "<p>F(i) = i-oda ellaa divisors sum. F(1) + F(2) + … + F(n) return pannanum.</p>",
      example: "Input: n = 4\nOutput: 15   (1 + 3 + 4 + 7)\n\nInput: n = 5\nOutput: 21",
      approach: "<ol><li>Brute: ovvoru i-kum √i divisors loop, total O(n√n).</li><li>Reverse yosi: divisor d 1..n-la ethana numbers-ku divisor? n/d numbers-ku. Adhanala answer = Σ d × (n / d).</li><li>Dry run n = 4: 1×4 + 2×2 + 3×1 + 4×1 = 15.</li><li>Further O(√n) possible (same n/d values group pannalam), aana O(n) usually expected.</li></ol>",
      code: `long sumOfDivisors(int n) {
    long sum = 0;
    for (int d = 1; d <= n; d++)
        sum += (long) d * (n / d);   // d, n/d numbers-ku divisor
    return sum;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 9, title: "Largest prime factor", source: "GFG: Largest prime factor", difficulty: "Medium", pattern: "trial division", scenario: "√n factorisation",
      question: "<p>n (2 ≤ n ≤ 10<sup>9</sup>)-oda largest prime factor return pannanum.</p>",
      example: "Input: n = 5\nOutput: 5\n\nInput: n = 24\nOutput: 3   (24 = 2 × 2 × 2 × 3)",
      approach: "<ol><li>i = 2 la start, i divide pannura varaikkum n /= i. Appo composite i eppovum divide pannaadhu (adhoda prime factors already remove).</li><li>i * i &lt;= n varaikkum mattum. Loop mudinja appuram n &gt; 1 na, adhu √n-ku mela irukura oru prime factor.</li><li>Dry run 24: i=2 → n 24→12→6→3, ans 2; i=3: 3*3 &gt; 3 stop; n = 3 &gt; 1 so ans 3.</li></ol>",
      code: `long largestPrimeFactor(long n) {
    long ans = -1;
    for (long i = 2; i * i <= n; i++) {
        while (n % i == 0) { ans = i; n /= i; }
    }
    if (n > 1) ans = n;   // meedhi irukura periya prime
    return ans;
}`,
      time: "O(√n)", space: "O(1)",
    },
    {
      no: 10, title: "Prime Factorization using Sieve", source: "GFG: Prime Factorization using Sieve", difficulty: "Medium", pattern: "smallest prime factor sieve", scenario: "Precompute once, query in O(log n)",
      question: "<p>N (≤ 2×10<sup>5</sup>)-oda prime factors-a (repeat-oda) ascending order-la return pannanum. Many queries vandhaalum fast-a irukkanum.</p>",
      example: "Input: N = 12246\nOutput: [2, 3, 13, 157]\n\nInput: N = 12\nOutput: [2, 2, 3]",
      approach: "<ol><li>spf[x] = x-oda smallest prime factor, sieve maadhiri O(n log log n) precompute.</li><li>Query: x-a spf[x]-aal divide panni list-la add, x == 1 varaikkum. Ovvoru step-um x kammiyaa half, so O(log x).</li><li>Q queries-ku total O(n log log n + Q log n), √n trial division-a vida fast.</li></ol>",
      code: `List<Integer> findPrimeFactors(int n) {
    int[] spf = new int[n + 1];
    for (int i = 2; i <= n; i++) {
        if (spf[i] != 0) continue;                 // already marked, prime illa
        for (int j = i; j <= n; j += i) if (spf[j] == 0) spf[j] = i;
    }
    List<Integer> res = new ArrayList<>();
    while (n > 1) { res.add(spf[n]); n /= spf[n]; }
    return res;
}`,
      time: "O(n log log n) precompute, O(log n) per query", space: "O(n)",
    },
    {
      no: 11, title: "Euler Totient Function", source: "GFG: Euler Totient Function", difficulty: "Medium", pattern: "prime factor formula", scenario: "Counting via factorisation",
      question: "<p>φ(n) = 1..n-la n-oda coprime (gcd = 1) aana numbers count. Return pannanum.</p>",
      example: "Input: n = 11\nOutput: 10   (prime, so n - 1)\n\nInput: n = 16\nOutput: 8   (odd numbers mattum)",
      approach: "<ol><li>Brute: ovvoru i-kum gcd, O(n log n).</li><li>Formula: φ(n) = n × Π (1 − 1/p) ovvoru distinct prime p | n-kum.</li><li>Integer-la: result -= result / p. √n trial division-la p kandupidi, last-la n &gt; 1 na adhuvum oru prime.</li><li>Dry run 16: p = 2 → result 16 − 8 = 8.</li></ol>",
      code: `long phi(long n) {
    long result = n;
    for (long p = 2; p * p <= n; p++) {
        if (n % p == 0) {
            while (n % p == 0) n /= p;
            result -= result / p;        // × (1 - 1/p)
        }
    }
    if (n > 1) result -= result / n;     // meedhi prime
    return result;
}`,
      time: "O(√n)", space: "O(1)",
    },
    {
      no: 12, title: "Tower Of Hanoi", source: "GFG: Tower Of Hanoi", difficulty: "Medium", pattern: "recursion tree", scenario: "Exponential recursion T(n) = 2T(n-1) + 1",
      question: "<p>N disks rod 1-la irukku. Rod 3-ku move pannanum, periya disk chinna disk mela vara koodadhu. Total moves count return pannanum (moves list-um generate pannalam).</p>",
      example: "Input: N = 2\nOutput: 3   (1→2, 1→3, 2→3)\n\nInput: N = 3\nOutput: 7",
      approach: "<ol><li>Top n−1 disks-a aux-ku, biggest disk-a to-ku, apram n−1 disks-a aux-la irundhu to-ku.</li><li>T(n) = 2T(n−1) + 1, T(0) = 0 → T(n) = 2<sup>n</sup> − 1. Time O(2<sup>n</sup>).</li><li>Space = recursion depth O(n) (tree periya, aana stack-la oru path mattum).</li></ol>",
      code: `long toh(int n, int from, int to, int aux) {
    if (n == 0) return 0;
    long moves = toh(n - 1, from, aux, to);   // n-1 disks aux-ku
    moves++;                                   // biggest disk from -> to
    moves += toh(n - 1, aux, to, from);       // n-1 disks aux -> to
    return moves;
}`,
      time: "O(2^n)", space: "O(n) recursion stack",
      followUp: "Moves count mattum venum na formula (1L << n) - 1, O(1). Aana moves print pannanum na 2^n output-e irukku, adha kammi panna mudiyadhu.",
    },
    {
      no: 13, title: "Josephus problem", source: "GFG: Josephus problem", difficulty: "Medium", pattern: "recurrence", scenario: "Simulation O(n·k) → recurrence O(n)",
      question: "<p>n per circle-la (1..n). 1 la irundhu start panni ovvoru k-th aala kill pannrom. Kadaisi-la survive aagura position return pannanum.</p>",
      example: "Input: n = 3, k = 2\nOutput: 3   (2 out, apram 1 out, 3 survive)\n\nInput: n = 5, k = 3\nOutput: 4",
      approach: "<ol><li>Brute: ArrayList-la simulate, ovvoru remove O(n), total O(n<sup>2</sup>).</li><li>Recurrence (0-indexed): J(1) = 0, J(i) = (J(i−1) + k) % i. Oruthar remove aana appuram positions k shift aagudhu, adha thirumba map pannrom.</li><li>Iterative-a O(n) time, O(1) space. Answer + 1 (1-indexed).</li></ol>",
      code: `int josephus(int n, int k) {
    int pos = 0;                         // 1 person-ku survivor index 0
    for (int i = 2; i <= n; i++)
        pos = (pos + k) % i;             // i people-ku shift pannu
    return pos + 1;
}`,
      time: "O(n)", space: "O(1)",
    },
    {
      no: 14, title: "Count total set bits", source: "GFG: Count total set bits", difficulty: "Medium", pattern: "bit pattern counting", scenario: "O(n log n) → O(log n)",
      question: "<p>1 to n varaikkum ellaa numbers-oda binary representation-la total 1-bits count return pannanum (n ≤ 10<sup>8</sup>).</p>",
      example: "Input: n = 4\nOutput: 5   (1, 10, 11, 100 → 1+1+2+1)\n\nInput: n = 17\nOutput: 35",
      approach: "<ol><li>Brute: ovvoru number-kum Integer.bitCount, O(n log n) or O(n).</li><li>Bit i column paarunga: 0..n-la pattern 2<sup>i</sup> zeros, 2<sup>i</sup> ones repeat aagum (cycle 2<sup>i+1</sup>).</li><li>Full cycles = (n+1) / 2<sup>i+1</sup>, each 2<sup>i</sup> ones. Meedhi = (n+1) % 2<sup>i+1</sup>, adhula max(0, meedhi − 2<sup>i</sup>) ones.</li><li>~30 bits mattum, so O(log n).</li></ol>",
      code: `long countSetBits(int n) {
    long total = 0, m = (long) n + 1;     // 0..n = n+1 numbers
    for (long bit = 1; bit <= n; bit <<= 1) {
        long cycle = bit << 1;
        total += (m / cycle) * bit;                 // full cycles
        total += Math.max(0, m % cycle - bit);      // partial cycle
    }
    return total;
}`,
      time: "O(log n)", space: "O(1)",
    },
    {
      no: 15, title: "Smallest factorial number", source: "GFG: Smallest factorial number", difficulty: "Medium", pattern: "binary search on answer", scenario: "Monotonic function + log counting",
      question: "<p>n kudupaanga. Factorial-la kammiyaa n trailing zeros irukura smallest number x return pannanum.</p>",
      example: "Input: n = 1\nOutput: 5   (5! = 120)\n\nInput: n = 6\nOutput: 25   (25! has 6 zeros: 5 + 1)",
      approach: "<ol><li>x!-la trailing zeros = x/5 + x/25 + x/125 + … (O(log x)) — 5 factors count.</li><li>Idhu x-oda increasing function, adhanala answer range [0, 5n]-la binary search.</li><li>zeros(mid) ≥ n na ans = mid, left-ku po; illana right-ku.</li><li>Total O(log n × log n).</li></ol>",
      code: `int findNum(int n) {
    long lo = 0, hi = 5L * n, ans = hi;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        if (zeros(mid) >= n) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return (int) ans;
}
long zeros(long x) {
    long c = 0;
    for (long p = 5; p <= x; p *= 5) c += x / p;   // 5-oda factors count
    return c;
}`,
      time: "O(log² n)", space: "O(1)",
    },
    {
      no: 16, title: "Factorials of large numbers", source: "GFG: Factorials of large numbers", difficulty: "Hard", pattern: "big number as digit array", scenario: "Overflow-a thaandi compute pannuradhu",
      question: "<p>n (≤ 1000) kudupaanga. n! full digits-a list-a return pannanum. 20! ye long-la overflow aagum.</p>",
      example: "Input: n = 5\nOutput: [1, 2, 0]   (120)\n\nInput: n = 10\nOutput: [3, 6, 2, 8, 8, 0, 0]",
      approach: "<ol><li>Digits-a reverse order-la ArrayList-la vachukko (index 0 = units digit).</li><li>Ovvoru i (2..n)-kum school multiplication: digit × i + carry, digit = prod % 10, carry = prod / 10.</li><li>Carry meedhi irundha pudhu digits append.</li><li>Kadaisi-la reverse. n! digits ≈ n log n, so total O(n² log n) roughly.</li></ol>",
      code: `ArrayList<Integer> factorial(int n) {
    ArrayList<Integer> d = new ArrayList<>();
    d.add(1);                               // reverse digits, d[0] = units
    for (int i = 2; i <= n; i++) {
        int carry = 0;
        for (int j = 0; j < d.size(); j++) {
            int prod = d.get(j) * i + carry;
            d.set(j, prod % 10);
            carry = prod / 10;
        }
        while (carry > 0) { d.add(carry % 10); carry /= 10; }
    }
    Collections.reverse(d);
    return d;
}`,
      time: "O(n × digits) ≈ O(n² log n)", space: "O(digits)",
    },
    {
      no: 17, title: "Generalised Fibonacci numbers", source: "GFG: Generalised Fibonacci numbers", difficulty: "Hard", pattern: "matrix exponentiation", scenario: "n = 10^18 maadhiri huge n-ku O(log n)",
      question: "<p>F(n) = a·F(n−1) + b·F(n−2) + c, F(1) = F(2) = 1. a, b, c, n (≤ 10<sup>18</sup>), m kudupaanga. F(n) mod m return pannanum.</p>",
      example: "Input: a = 3, b = 3, c = 3, n = 3, m = 5\nOutput: 4   (F(3) = 3 + 3 + 3 = 9, 9 % 5 = 4)\n\nInput: a = 2, b = 2, c = 2, n = 4, m = 100\nOutput: 16   (F3 = 6, F4 = 12 + 2 + 2)",
      approach: "<ol><li>O(n) loop 10<sup>18</sup>-ku impossible.</li><li>State vector [F(i), F(i−1), 1]. Next = M × state, M = [[a, b, c], [1, 0, 0], [0, 0, 1]].</li><li>F(n) state = M<sup>n−2</sup> × [F(2), F(1), 1] = [1, 1, 1]. Matrix power binary exponentiation maadhiri, O(27 log n).</li><li>Multiply-la overflow: m ≤ 10<sup>9</sup> na long ok; illana Math.multiplyHigh / mulmod venum.</li></ol>",
      code: `long genFibNum(long a, long b, long c, long n, long m) {
    if (n <= 2) return 1 % m;
    long[][] M = {{a % m, b % m, c % m}, {1, 0, 0}, {0, 0, 1}};
    long[][] P = matPow(M, n - 2, m);
    return (P[0][0] + P[0][1] + P[0][2]) % m;   // × [1, 1, 1]
}
long[][] matPow(long[][] A, long p, long m) {
    long[][] R = {{1 % m, 0, 0}, {0, 1 % m, 0}, {0, 0, 1 % m}};
    while (p > 0) {
        if ((p & 1) == 1) R = mul(R, A, m);
        A = mul(A, A, m);
        p >>= 1;
    }
    return R;
}
long[][] mul(long[][] X, long[][] Y, long m) {
    long[][] Z = new long[3][3];
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) {
            long s = 0;
            for (int k = 0; k < 3; k++) s = (s + X[i][k] * Y[k][j]) % m;
            Z[i][j] = s;
        }
    return Z;
}`,
      time: "O(log n) (3×3 matrix, constant 27)", space: "O(1)",
    },
  ],
});
