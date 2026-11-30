/* Linked List visual: reverse a singly linked list with prev / curr / next pointers. */
DSAKit.visual({
  title: "Reverse a singly linked list (prev / curr / next)",
  code: `ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode next = curr.next; // next-a save pannu
        curr.next = prev;          // arrow-a pinnadi thiruppu
        prev = curr;               // prev oru step munnadi
        curr = next;               // curr oru step munnadi
    }
    return prev;                   // prev dhaan pudhu head
}`,
  scenarios: [
    {
      name: "5 nodes normal list",
      tag: "average case",
      story: "<p><code>1 → 2 → 3 → 4 → 5</code> list-a reverse pannrom. Mela irukura <b>reversed part</b> (prev side) ovvoru step-um oru node valarum, keezha irukura <b>remaining part</b> (curr side) oru node kuraiyum. Train coaches-a onnu onna pinnadi engine pakkam thiruppura maadhiri dhaan.</p><p><code>next</code>-a first save pannalana, arrow thiruppuna odane meedhi list kaanaama poidum. Adha kavaninga.</p>",
      input: { list: [1, 2, 3, 4, 5] },
    },
    {
      name: "Single node",
      tag: "edge case: single node",
      story: "<p>Oru node mattum: <code>7</code>. Loop oru thadava mattum odum, <code>7.next = null</code> already, adhanala list maaradhu. Aana code crash aagaama correct-a <code>7</code>-a return pannudha nu check panna indha case venum.</p>",
      input: { list: [7] },
    },
    {
      name: "Two nodes: head tail aagudhu",
      tag: "edge case: smallest real flip",
      story: "<p><code>10 → 20</code>. Idhu dhaan arrow nijamaa thirumbura smallest case. Mudivula <code>20 → 10 → null</code>: pazhaya head <code>10</code> ippo tail, adhoda next <code>null</code> aaganum. Illana cycle varum, adhu oru common bug.</p>",
      input: { list: [10, 20] },
    },
  ],
  generate(input) {
    const S = DSAKit.rec();
    const vals = Array.isArray(input && input.list) ? input.list.slice() : [];
    const n = vals.length;
    let rev = [];          // reversed part: rev[0] = prev node
    let rest = vals.slice(); // remaining part: rest[0] = curr node
    let ops = 0, iter = 0, space = 0;
    const show = (v) => (v == null ? "null" : v);
    const LOOP = (res) => ({ label: "while", iter, cond: `curr != null`, result: res });
    // build views; revPtr / restPtr = {name: index}; revHl / restHl = {index: cls}
    const views = (revPtr = {}, restPtr = {}, revHl = {}, restHl = {}) => [
      { type: "list", label: "Reversed part (prev-la irundhu)", data: rev.slice(), ptr: revPtr, hl: revHl },
      { type: "list", label: "Remaining part (curr-la irundhu, innum thiruppala)", data: rest.slice(), ptr: restPtr, hl: restHl },
    ];

    S(1, `Start: list <code>${n ? vals.join(" → ") + " → null" : "null (empty)"}</code>. ${n} nodes irukku. Ovvoru node-oda <code>next</code> arrow-a pinnadi thiruppa porom, pudhu node edhuvum create panna maattom.`,
      { views: views({}, n ? { head: 0 } : {}), vars: { head: show(vals[0]) }, ops, space });

    let prev = null; ops++; space = 1;
    S(2, `<code>prev = null</code>. Reversed part ippo empty. Mudhal node thirumbumbodhu adhoda next <code>null</code> aaganum (adhu dhaan pudhu tail), adhanala prev null-la start.`,
      { views: views({}, n ? { head: 0 } : {}), vars: { head: show(vals[0]), prev: "null" }, ops, space });

    let curr = n ? rest[0] : null; ops++; space = 2;
    S(3, `<code>curr = head</code> → <b>${show(curr)}</b>. curr dhaan ippo thiruppa pora node.`,
      { views: views({}, n ? { "head,curr": 0 } : {}, {}, n ? { 0: "cur" } : {}), vars: { prev: "null", curr: show(curr) }, ops, space });

    while (true) {
      iter++; ops++;
      const cond = rest.length > 0;
      S(4, `Loop check: <code>curr != null</code> → curr = ${show(curr)} → <b>${cond}</b>. ${cond ? "Innum thiruppa vendiya node irukku, loop ulla porom." : "curr null aayiduchu, ellaa node-um thirumbiduchu. Loop-a vittu veliya varom."}`,
        { views: views(rev.length ? { prev: 0 } : {}, cond ? { curr: 0 } : {}, rev.length ? { 0: "sel" } : {}, cond ? { 0: "cur" } : {}),
          vars: { prev: show(prev), curr: show(curr) }, loop: LOOP(cond), ops, space });
      if (!cond) break;

      const next = rest.length > 1 ? rest[1] : null; ops++; space = 3;
      S(5, `<code>next = curr.next</code> → <b>${show(next)}</b>. Arrow-a thiruppuradhukku munnadi meedhi list-oda address-a save pannrom; illana ${show(curr)}-ku apram irukura nodes ellaam kaanaama poidum.`,
        { views: views(rev.length ? { prev: 0 } : {}, rest.length > 1 ? { curr: 0, next: 1 } : { curr: 0 }, rev.length ? { 0: "sel" } : {}, rest.length > 1 ? { 0: "cur", 1: "win" } : { 0: "cur" }),
          vars: { prev: show(prev), curr: show(curr), next: show(next) }, loop: LOOP(true), ops, space });

      // curr.next = prev : move curr node from rest front to rev front
      rest.shift(); rev.unshift(curr); ops++;
      S(6, `<code>curr.next = prev</code>: ${show(curr)}.next: ${show(next)} → <b>${show(prev)}</b>. Arrow pinnadi thirumbiduchu! ${show(curr)} ippo reversed part-oda front-la join aayiduchu.`,
        { views: views(rev.length > 1 ? { curr: 0, prev: 1 } : { curr: 0 }, rest.length ? { next: 0 } : {}, { 0: "swap" }, rest.length ? { 0: "win" } : {}),
          vars: { prev: show(prev), curr: show(curr), next: show(next), [`${show(curr)}.next`]: show(prev) }, loop: LOOP(true), ops, space });

      const oldPrev = prev; prev = curr; ops++;
      S(7, `<code>prev = curr</code>: prev ${show(oldPrev)} → <b>${show(prev)}</b>. Reversed part-oda pudhu head ippo ${show(prev)}.`,
        { views: views({ "prev,curr": 0 }, rest.length ? { next: 0 } : {}, { 0: "sel" }, rest.length ? { 0: "win" } : {}),
          vars: { prev: show(prev), curr: show(curr), next: show(next) }, loop: LOOP(true), ops, space });

      const oldCurr = curr; curr = next; ops++;
      S(8, `<code>curr = next</code>: curr ${show(oldCurr)} → <b>${show(curr)}</b>. ${curr == null ? "Meedhi list empty, curr null aayiduchu." : `Adutha node ${show(curr)}-a thiruppa ready.`}`,
        { views: views({ prev: 0 }, rest.length ? { "curr,next": 0 } : {}, { 0: "sel" }, rest.length ? { 0: "cur" } : {}),
          vars: { prev: show(prev), curr: show(curr), next: show(next) }, loop: LOOP(true), ops, space: 2 });
      space = 2;
    }

    const okHl = {}; rev.forEach((_, i) => { okHl[i] = "ok"; });
    S(10, `<code>return prev</code> → pudhu head <b>${show(prev)}</b>. Answer: <code>${rev.length ? rev.join(" → ") + " → null" : "null"}</code>. ${n} nodes-ku ${n} iterations, ovvoru iteration-um 4 pointer moves mattum. Extra memory 3 pointers dhaan.`,
      { views: [{ type: "list", label: "Reversed list (answer)", data: rev.slice(), ptr: rev.length ? { "head (prev)": 0 } : {}, hl: okHl }],
        vars: { result: show(prev), answer: rev.length ? rev.join(" → ") : "null" }, ops, space, cx: `Time O(n): ovvoru node-um oru thadava mattum touch aagudhu. Space O(1): prev, curr, next mattum.` });
    return S.frames;
  },
});
