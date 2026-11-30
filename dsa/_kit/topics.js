/* All DSA topics. Every page builds its "other topics" links from this list.
 * ready: true  -> dsa/<slug>/index.html exists (the /dsaagent pipeline sets this)
 * ready: false -> link falls back to the topic README on GitHub
 */
window.DSA_TOPICS = [
  { slug: "00-complexity-and-basics", title: "Complexity & Basics", icon: "⏱️", week: 1, ready: false },
  { slug: "01-arrays", title: "Arrays", icon: "🧱", week: 1, ready: false },
  { slug: "02-strings", title: "Strings", icon: "🔤", week: 2, ready: false },
  { slug: "03-hashing", title: "Hashing", icon: "#️⃣", week: 2, ready: false },
  { slug: "04-two-pointers", title: "Two Pointers", icon: "👉", week: 3, ready: false },
  { slug: "05-sliding-window", title: "Sliding Window", icon: "🪟", week: 3, ready: false },
  { slug: "06-prefix-sum", title: "Prefix Sum", icon: "➕", week: 4, ready: false },
  { slug: "07-binary-search", title: "Binary Search", icon: "🔍", week: 4, ready: false },
  { slug: "08-sorting", title: "Sorting", icon: "📊", week: 5, ready: false },
  { slug: "09-linked-list", title: "Linked List", icon: "🔗", week: 5, ready: false },
  { slug: "10-stack-and-queue", title: "Stack & Queue", icon: "📚", week: 6, ready: false },
  { slug: "11-recursion-and-backtracking", title: "Recursion & Backtracking", icon: "🔁", week: 7, ready: false },
  { slug: "12-binary-trees", title: "Binary Trees", icon: "🌳", week: 8, ready: false },
  { slug: "13-binary-search-tree", title: "Binary Search Tree", icon: "🌲", week: 9, ready: false },
  { slug: "14-heap", title: "Heap / Priority Queue", icon: "⛰️", week: 10, ready: false },
  { slug: "15-graphs", title: "Graphs", icon: "🕸️", week: 11, ready: false },
  { slug: "16-dynamic-programming", title: "Dynamic Programming", icon: "🧮", week: 13, ready: false },
  { slug: "17-greedy-and-intervals", title: "Greedy & Intervals", icon: "💰", week: 10, ready: false },
  { slug: "18-trie", title: "Trie", icon: "🌿", week: 15, ready: false },
  { slug: "19-bit-manipulation", title: "Bit Manipulation", icon: "💡", week: 15, ready: false },
  { slug: "20-advanced", title: "Advanced DS & Design", icon: "🚀", week: 15, ready: false },
];
window.DSA_REPO_URL = "https://github.com/dineshbabumurugesan2026-coder/STUDY/blob/main/dsa/";
