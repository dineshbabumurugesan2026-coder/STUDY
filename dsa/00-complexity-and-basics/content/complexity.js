/* Complexity & Basics: Pow(x, n) fast exponentiation, plus how to count any code's complexity. */
DSAKit.complexity({
  time: "O(log n)",
  space: "O(1)",
  curve: "logn",
  cases: { Best: "O(1) (n = 0)", Average: "O(log n)", Worst: "O(log n) (ella bit-um 1)" },
  intro: `<p>Mela animation play pannum podhu <b>Operations</b> counter-a paarunga. Ovvoru <code>while</code> round-um
  4-5 ops mattum dhaan add aagudhu (check, bit test, maybe multiply, square, shift). <code>2^10</code>-ku 4 rounds,
  <code>3^15</code>-ku kooda 4 rounds dhaan! Naive loop-na 10, 15 multiplications aagirukkum.</p>
  <p><b>Extra space</b> line flat-a 2 → 3-la nikkudhu paarunga: <code>N</code>, <code>x</code>, <code>result</code> mattum.
  n evlo periya aanaalum adhu yeradhu, adhu dhaan O(1) space.</p>
  <p>Keezha "Measured vs Theory" chart-la n = 2 to 1024 varaikkum real-a run pannrom. n 512 madangu aanaalum ops
  oru 45 madhiri dhaan yerudhu: adhu dhaan log n curve-oda shape.</p>`,
  why: `<ol>
  <li><b>Step 1: Loop-ku munnadi irukura code.</b> <code>long N = n</code>, <code>N &lt; 0</code> check, flip,
  <code>result = 1</code>: ellam ore oru thadava nadakkum. Idhu constant work = <b>O(1)</b>. Big-O-la constants-a thooki podrom.</li>
  <li><b>Step 2: Loop ethana thadava odum?</b> Ovvoru round-um <code>N &gt;&gt;= 1</code>, adhaavadhu N paadhi aagudhu:
  <code>n → n/2 → n/4 → … → 1 → 0</code>. k rounds kazhichu <code>n / 2<sup>k</sup> &lt; 1</code> aagum →
  <code>k = ⌊log₂ n⌋ + 1</code> = n-oda binary-la ethana bits irukko adhu.
  Example: n = 10 = <code>1010</code> → 4 bits → 4 rounds (log₂10 ≈ 3.3, floor 3, +1 = 4). n = 15 = <code>1111</code> → 4 rounds.</li>
  <li><b>Step 3: Ovvoru round-la evlo work?</b> <code>N &gt; 0</code> check, <code>N &amp; 1</code>, max oru
  <code>result *= x</code>, <code>x *= x</code>, <code>N &gt;&gt;= 1</code>. Ellam O(1). So round-ku constant c ops.</li>
  <li><b>Step 4: Sum pannunga.</b> Total = O(1) + c × (log₂ n + 1) = <b>O(log n)</b>.
  Visual-oda exact count: <code>ops = 4 + 4·bits + (1-bits count)</code>. 3^15-ku 4 + 16 + 4 = 24 ops.</li>
  <li><b>Cases:</b> Best = n = 0, loop odave odadhu, <b>O(1)</b>. Worst = n-oda ella bit-um 1 (15, 63, 2³¹−1):
  ovvoru round-um <code>result *= x</code> nadakkum, aana adhu round-ku +1 op mattum, so innum <b>O(log n)</b>.
  Average-um O(log n) dhaan. n = 2³¹−1 (2 billion) kooda 31 rounds-la mudinjidum!</li>
  </ol>

  <h4>📚 Complexity eppadi count pannanum: general rules (idhu dhaan indha topic-oda core)</h4>
  <ol>
  <li><b>Single loop = O(n).</b> <code>for (int i = 0; i &lt; n; i++) sum += arr[i];</code> → body n thadava.
  Analogy: cinema queue-la ovvoru aal-um oru thadava ticket check pannrom, n aal = n checks.</li>
  <li><b>Nested loops = multiply.</b> <code>for i in 0..n { for j in 0..n { … } }</code> → n × n = <b>O(n²)</b>.
  <code>j = i+1</code>-la start aana: (n−1) + (n−2) + … + 1 = n(n−1)/2 → innum <b>O(n²)</b> (½ constant, thooki podrom).
  Analogy: class-la ovvoru student-um matha ella student-kum handshake = n²/2.</li>
  <li><b>Sequential loops = add.</b> Oru O(n) loop apram oru O(n²) loop → O(n + n²) = <b>O(n²)</b>. Periya term mattum vechukko.</li>
  <li><b>Halving / doubling loop = O(log n).</b> <code>for (int i = 1; i &lt; n; i *= 2)</code> or <code>while (n &gt; 0) n /= 2;</code>
  → i = 1, 2, 4, 8 … n varaikkum = log₂ n steps. Binary search, indha Pow(x, n) rendum idhe pattern.
  Analogy: dictionary-la word thedumbodhu ovvoru thadava-um paadhi book-a thooki podrom.</li>
  <li><b>Outer n × inner log n = O(n log n).</b> <code>for i in 0..n { for (j = 1; j &lt; n; j *= 2) … }</code>. Merge sort, heap-la n inserts ellam idhu.</li>
  <li><b>Tricky one: harmonic loop.</b> <code>for i in 1..n { for (j = i; j &lt;= n; j += i) … }</code> → n/1 + n/2 + n/3 + … = n·(1 + ½ + ⅓ …) ≈ <b>O(n log n)</b>.
  Sieve of Eratosthenes (Count Primes) inner loop prime-ku mattum odradhala <b>O(n log log n)</b> aagudhu.</li>
  <li><b>Recursion = recursion tree.</b> Tree draw pannunga: ovvoru level-la evlo work, ethana levels, multiply pannunga.
    <ul>
    <li>Recursive pow <code>pow(x, n/2)</code> once call pannina: T(n) = T(n/2) + O(1) → log n levels × O(1) = <b>O(log n)</b>.</li>
    <li>Same recursion-la <code>pow(x, n/2) * pow(x, n/2)</code> rendu thadava call pannina: T(n) = 2T(n/2) + O(1) →
    levels log n, aana nodes 1 + 2 + 4 + … + n = 2n → <b>O(n)</b>! Result-a <code>half</code> variable-la save pannalana fast algorithm waste. Interview trap idhu.</li>
    <li>Fibonacci <code>fib(n-1) + fib(n-2)</code>: ovvoru node-um 2 children, depth n → <b>O(2ⁿ)</b>. Memo pottaa O(n).</li>
    <li>Merge sort: T(n) = 2T(n/2) + O(n) → ovvoru level-um n work, log n levels → <b>O(n log n)</b>.</li>
    </ul></li>
  <li><b>Master theorem (basic):</b> T(n) = a·T(n/b) + O(n<sup>d</sup>). Compare a vs b<sup>d</sup>:
  a = b<sup>d</sup> → O(n<sup>d</sup> log n); a &lt; b<sup>d</sup> → O(n<sup>d</sup>); a &gt; b<sup>d</sup> → O(n<sup>log_b a</sup>).
  Pow: a=1, b=2, d=0 → 1 = 2⁰ → O(log n). Merge sort: a=2, b=2, d=1 → O(n log n).</li>
  <li><b>Amortized analysis.</b> <code>ArrayList.add()</code> sila neram full aagi double size array-ku copy pannum (O(n)),
  aana adhu 1, 2, 4, 8 … size-la mattum dhaan nadakkum. n adds-ku total copy = 1 + 2 + 4 + … + n ≈ 2n → per add <b>O(1) amortized</b>.
  Analogy: tiffin box full aana periya box vaangi ellathayum maathuvom, aana adhu romba rare, average-a ovvoru item-um O(1).
  <code>HashMap.get/put</code> = O(1) average (rehash amortized), worst O(n) (ella key-um same bucket) nu interview-la sollunga.</li>
  <li><b>Built-ins-um count aagum!</b> <code>Arrays.sort</code> = O(n log n), <code>String s += c</code> loop-la = O(n²) (ovvoru thadava new string copy),
  <code>StringBuilder.append</code> = O(1) amortized, <code>list.contains</code> = O(n), <code>set.contains</code> = O(1) avg,
  <code>TreeMap.put</code> = O(log n), <code>list.remove(0)</code> = O(n).</li>
  <li><b>Input size → allowed complexity (~10⁸ ops/sec):</b> n ≤ 10 → O(n!), n ≤ 20 → O(2ⁿ), n ≤ 500 → O(n³),
  n ≤ 5000 → O(n²), n ≤ 10⁶ → O(n log n), n ≤ 10⁸ → O(n), adhukku mela → O(log n) / O(1).
  Pow(x, n)-la n 2³¹ varaikkum pogum, adhanala naive O(n) TLE aagum, O(log n) dhaan venum.</li>
  </ol>`,
  spaceWhy: `<p><b>Iterative version:</b> <code>N</code> (long), <code>x</code>, <code>result</code> nu 3 variables mattum.
  n = 10 aanaalum n = 2 billion aanaalum indha 3 dhaan, so extra space <b>O(1)</b>. Live chart-la space line 3-la flat-a irukkum.</p>
  <p><b>Recursive version</b> <code>double half = pow(x, n / 2);</code>: ovvoru call-um stack-la oru frame push pannum, depth = log₂ n,
  so space <b>O(log n)</b>. n = 2³¹-ku 31 frames, safe dhaan, aana iterative better.
  Naive recursive <code>x * pow(x, n - 1)</code>-na depth n → <b>O(n)</b> stack → n periya aana StackOverflowError.</p>
  <p><b>Rules to remember:</b> (1) Input array space count pannradhu illa, <i>auxiliary</i> (extra) space dhaan kekuvaanga.
  (2) Recursion stack ALWAYS space-la count aagum: max depth × frame size. (3) New array / HashMap of size n = O(n).
  (4) Output-ku venum space (return pannra list) usually separate-a sollunga.</p>`,
  table: [
    { approach: "Naive loop: <code>for i in 1..n: result *= x</code>", time: "O(n)", space: "O(1)",
      note: "Simple, n chinna-va irundha (≤ 10⁷) ok. n = 2³¹−1-ku 2 billion multiplications → TLE." },
    { approach: "Naive recursion: <code>x * pow(x, n-1)</code>", time: "O(n)", space: "O(n)",
      note: "Use pannaadheenga: same O(n) time, plus n-depth stack → StackOverflowError." },
    { approach: "Wrong divide &amp; conquer: <code>pow(x,n/2) * pow(x,n/2)</code>", time: "O(n)", space: "O(log n)",
      note: "Trap! Rendu thadava same call → 2T(n/2) → O(n). Half-a variable-la save pannanum." },
    { approach: "Recursive fast power: <code>half = pow(x, n/2); half*half (*x if odd)</code>", time: "O(log n)", space: "O(log n)",
      note: "Interview-la explain panna easy. Stack depth log n, practically safe." },
    { approach: "Iterative binary exponentiation (indha visual)", time: "O(log n)", space: "O(1)",
      note: "Best choice. <code>long N</code> vechu Integer.MIN_VALUE overflow handle pannunga. Modular power (a^b % m)-kum idhe template." },
    { approach: "<code>Math.pow(x, n)</code> built-in", time: "O(1) (hardware/log)", space: "O(1)",
      note: "Real code-la ok, aana interview-la 'implement pannunga' nu dhaan kekuvaanga." },
  ],
  // Worst case: exponent = n - 1 (sizes powers of 2) → binary-la ella bit-um 1, so every round multiplies.
  // x slightly above 1 so x^1023 overflow aagadhu.
  makeInput: (n) => ({ x: 1.001, n: Math.max(1, n - 1) }),
  sizes: [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024],
});
