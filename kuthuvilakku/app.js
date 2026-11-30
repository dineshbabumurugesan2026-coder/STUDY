/* Sri Deepam Brass Works: storefront logic. No build step, no backend.
   Change WA_NUMBER and PRODUCTS to make it yours. */

const WA_NUMBER = "910000000000"; // WhatsApp number with country code, no +
// The backend (see backend/). Served on the same domain by Caddy. If it cannot be reached,
// the page still works from the built-in catalogue below and orders go by WhatsApp only.
const API_BASE = window.SD_API_BASE ?? "/api/v1";
let apiOnline = false;
const FREE_SHIP_ABOVE = 1999;
const SHIP_FEE = 99;
const SLABS = [ // counted on total pieces in the order
  { min: 200, off: 0.25, bar: "200+", tag: "per kg", note: "Past 200 pieces we quote per kilo. This is the most you would pay." },
  { min: 50, off: 0.25, bar: "50–199", tag: "25% off", note: "25% slab applied." },
  { min: 10, off: 0.15, bar: "10–49", tag: "15% off", note: "15% slab applied." },
  { min: 0, off: 0, bar: "1–9", tag: "retail", note: "" },
];
const slabFor = (pcs) => SLABS.find((s) => pcs >= s.min);

/** Escape anything that came from the server before it goes into innerHTML. */
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ---------- lamp drawings ---------- */
let gid = 0;
function grads(tone) {
  const id = ++gid;
  const s = tone === "antique"
    ? ["#3a2508", "#7e5a20", "#c9a35a", "#8a6828", "#3a2508"]
    : ["#6e4a10", "#cf9c36", "#fff0b4", "#dcaa45", "#7c5216"];
  return { id, defs: `<defs>
    <linearGradient id="b${id}" x1="0" x2="1">${s.map((c, i) => `<stop offset="${i / 4}" stop-color="${c}"/>`).join("")}</linearGradient>
    <radialGradient id="f${id}" cx=".5" cy=".75" r=".65"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffe27a"/><stop offset=".7" stop-color="#ff9a2a"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
    <radialGradient id="h${id}"><stop offset="0" stop-color="#ffd36a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb030" stop-opacity="0"/></radialGradient>
  </defs>` };
}
// one wick + flame, drawn at (x, y). `face` makes it a tappable button.
function wick(x, y, id, s = 1, face = null) {
  const fl = `<g class="fl"><ellipse cx="0" cy="-12" rx="16" ry="22" fill="url(#h${id})"/><path d="M0 -26 C7 -15 9 -7 6.5 0 C4 5 -4 5 -6.5 0 C-9 -7 -7 -15 0 -26Z" fill="url(#f${id})"/><path d="M0 -12 C2 -8 2 -4 0 -1 C-2 -4 -2 -8 0 -12Z" fill="#fff"/></g>`;
  const w = `<rect x="-1.2" y="-4" width="2.4" height="5" rx="1" fill="#2a1a08"/>`;
  if (face === null) return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${w}${fl}</g>`;
  return `<g class="face" data-face="${face}" tabindex="0" role="button" aria-label="Light face ${face + 1}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><circle class="hit" cy="-10" r="20"/>${w}${fl}</g>`;
}
function base(B, top, wide = 70) {
  return `<ellipse cx="100" cy="388" rx="${wide}" ry="9" fill="${B}"/>
  <path d="M${100 - wide} 386 Q${100 - wide} 360 ${100 - wide * .45} 350 Q92 345 92 326 L108 326 Q108 345 ${100 + wide * .45} 350 Q${100 + wide} 360 ${100 + wide} 386Z" fill="${B}"/>
  <path d="M${100 - wide * .7} 372 Q100 380 ${100 + wide * .7} 372" stroke="#5a3a08" stroke-opacity=".35" fill="none"/>
  <rect x="80" y="318" width="40" height="10" rx="5" fill="${B}"/>
  <rect x="94" y="${top}" width="12" height="${326 - top}" fill="${B}"/>
  <ellipse cx="100" cy="292" rx="16" ry="7" fill="${B}"/>
  <ellipse cx="100" cy="252" rx="11" ry="9" fill="${B}"/>
  <ellipse cx="100" cy="${top + 14}" rx="18" ry="6" fill="${B}"/>`;
}
// bowl with n spouts across the front half; returns shape and the flame layer separately
function bowl(B, id, y, w, n, interactive) {
  let shape = `<path d="M${100 - w} ${y} Q100 ${y + 42} ${100 + w} ${y} Q${100 + w * .8} ${y + 26} 100 ${y + 28} Q${100 - w * .8} ${y + 26} ${100 - w} ${y}Z" fill="${B}"/>
    <ellipse cx="100" cy="${y}" rx="${w}" ry="9" fill="${B}"/><ellipse cx="100" cy="${y}" rx="${w - 7}" ry="5.5" fill="#3a2406" opacity=".45"/>`;
  let flames = "";
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (i / (n - 1));
    const x = 100 - Math.cos(a) * (w + 1);
    const yy = y + Math.sin(a) * 8;
    shape += `<path d="M${x - 6} ${yy + 3} Q${x} ${yy + 1} ${x} ${yy - 4} Q${x} ${yy + 1} ${x + 6} ${yy + 3}Z" fill="${B}"/>`;
    flames += wick(x, yy - 3, id, .9, interactive ? i : null);
  }
  return { shape, flames };
}
const TOPS = {
  plain: (B) => `<rect x="95" y="100" width="10" height="80" fill="${B}"/><ellipse cx="100" cy="132" rx="12" ry="5" fill="${B}"/>
    <path d="M100 52 C112 70 116 86 100 104 C84 86 88 70 100 52Z" fill="${B}"/><circle cx="100" cy="46" r="6" fill="${B}"/>`,
  annam: (B) => `<rect x="95" y="122" width="10" height="58" fill="${B}"/><ellipse cx="100" cy="124" rx="28" ry="6" fill="${B}"/>
    <path d="M70 118 C70 96 92 92 108 100 C118 105 130 104 136 96 C134 112 124 120 104 120Z" fill="${B}"/>
    <path d="M78 104 C72 84 80 60 96 56 C106 54 110 62 106 66 C98 60 88 68 90 82 C92 94 94 100 92 106Z" fill="${B}"/>
    <path d="M104 62 L116 64 L104 68Z" fill="#9a6a14"/><circle cx="100" cy="61" r="1.8" fill="#2a1806"/>`,
  mayil: (B) => `<rect x="95" y="124" width="10" height="56" fill="${B}"/><ellipse cx="100" cy="126" rx="26" ry="6" fill="${B}"/>
    <path d="M100 122 C60 120 44 80 56 46 C70 70 82 92 100 100 C118 92 130 70 144 46 C156 80 140 120 100 122Z" fill="${B}" opacity=".92"/>
    ${[58, 72, 86, 100, 114, 128, 142].map((x, i) => `<circle cx="${x}" cy="${i === 3 ? 34 : 44 + Math.abs(3 - i) * 4}" r="6" fill="${B}" stroke="#6a4410" stroke-width="1.5"/>`).join("")}
    <path d="M96 118 C92 100 96 80 104 72 C112 70 112 78 108 80 C104 86 104 104 106 118Z" fill="${B}"/><circle cx="106" cy="76" r="1.6" fill="#2a1806"/>`,
  kamatchi: (B) => `<rect x="95" y="128" width="10" height="52" fill="${B}"/><ellipse cx="100" cy="130" rx="24" ry="6" fill="${B}"/>
    <path d="M64 128 C60 80 80 50 100 46 C120 50 140 80 136 128 L124 128 C126 90 114 64 100 62 C86 64 74 90 76 128Z" fill="${B}"/>
    ${[66, 72, 84, 100, 116, 128, 134].map((x, i) => `<circle cx="${x}" cy="${[108, 82, 60, 44, 60, 82, 108][i]}" r="4" fill="${B}"/>`).join("")}
    <circle cx="100" cy="84" r="9" fill="${B}"/><path d="M86 126 C86 104 92 94 100 94 C108 94 114 104 114 126Z" fill="${B}"/>`,
  kerala: (B) => `<rect x="96" y="70" width="8" height="90" fill="${B}"/>
    <ellipse cx="100" cy="120" rx="14" ry="5" fill="${B}"/><ellipse cx="100" cy="96" rx="10" ry="4" fill="${B}"/>
    <path d="M100 18 C106 34 108 50 104 72 L96 72 C92 50 94 34 100 18Z" fill="${B}"/><circle cx="100" cy="74" r="7" fill="${B}"/>`,
};

function lampSVG(p, { interactive = false } = {}) {
  const { id, defs } = grads(p.tone);
  const B = `url(#b${id})`;
  let body = "", vb = "0 0 200 400";
  switch (p.art) {
    case "thooku": {
      const b = bowl(B, id, 210, 64, 5);
      body = `<path d="M100 4 C88 4 88 18 100 18" fill="none" stroke="${B}" stroke-width="4"/>
        ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="100" cy="${26 + i * 13}" rx="${i % 2 ? 2.5 : 5}" ry="7" fill="none" stroke="${B}" stroke-width="3"/>`).join("")}
        <path d="M60 150 L100 180 L140 150" fill="none" stroke="${B}" stroke-width="3"/><circle cx="100" cy="150" r="10" fill="${B}"/>
        <rect x="94" y="170" width="12" height="40" fill="${B}"/>${b.shape}
        <path d="M84 238 C84 260 116 260 116 238Z" fill="${B}"/><path d="M100 258 L100 300" stroke="${B}" stroke-width="3"/>
        <path d="M88 300 C88 330 112 330 112 300Z" fill="${B}"/>
        ${[70, 130].map((x) => `<path d="M${x} 236 L${x} 268" stroke="${B}" stroke-width="2"/><path d="M${x - 8} 268 C${x - 8} 284 ${x + 8} 284 ${x + 8} 268Z" fill="${B}"/>`).join("")}
        ${b.flames}`;
      vb = "0 -10 200 350";
      break;
    }
    case "agal":
      vb = "0 30 200 140";
      body = `<path d="M40 98 Q100 170 160 98 Q170 92 182 80 Q160 84 150 92 Q100 108 50 98Z" fill="${B}"/>
        <ellipse cx="96" cy="98" rx="56" ry="10" fill="${B}"/><ellipse cx="96" cy="98" rx="48" ry="6" fill="#3a2406" opacity=".45"/>
        <path d="M70 138 Q100 150 130 138 L134 154 Q100 164 66 154Z" fill="${B}"/>${wick(176, 82, id, 1.5)}`;
      break;
    case "bell":
      vb = "0 20 200 320";
      body = `<path d="M100 40 C80 40 76 70 100 74 C124 70 120 40 100 40Z" fill="${B}"/>
        <path d="M100 30 C112 46 112 60 100 70 C88 60 88 46 100 30Z" fill="${B}"/><rect x="92" y="72" width="16" height="70" fill="${B}"/>
        <ellipse cx="100" cy="108" rx="14" ry="6" fill="${B}"/><path d="M100 150 C58 150 56 210 50 300 L150 300 C144 210 142 150 100 150Z" fill="${B}"/>
        <ellipse cx="100" cy="300" rx="54" ry="10" fill="${B}"/><path d="M58 250 Q100 262 142 250" fill="none" stroke="#5a3a08" stroke-width="2"/>
        <circle cx="100" cy="318" r="9" fill="${B}"/>`;
      break;
    case "thali":
      vb = "0 40 240 150";
      body = `<ellipse cx="120" cy="150" rx="112" ry="30" fill="${B}"/><ellipse cx="120" cy="146" rx="98" ry="22" fill="#3a2406" opacity=".3"/>
        <path d="M60 140 Q60 110 76 108 L84 108 Q100 110 100 140Z" fill="${B}"/>
        <path d="M140 146 Q130 120 150 118 Q166 116 172 100 Q176 130 160 146Z" fill="${B}"/>
        <path d="M100 150 Q120 118 140 150Z" fill="${B}"/><circle cx="120" cy="114" r="8" fill="${B}"/>
        <path d="M120 60 C128 72 128 88 120 104 C112 88 112 72 120 60Z" fill="${B}"/>
        <ellipse cx="80" cy="108" rx="10" ry="3" fill="#c8323b"/>${wick(172, 100, id, 1)}`;
      break;
    case "kalasam":
      vb = "0 10 200 300";
      body = `<path d="M100 20 C120 30 150 60 150 90 C130 70 116 70 100 72 C84 70 70 70 50 90 C50 60 80 30 100 20Z" fill="#3f7a2a"/>
        <path d="M100 30 C108 44 112 60 100 80 C88 60 92 44 100 30Z" fill="#6aa040"/><circle cx="100" cy="74" r="22" fill="#9a6a2a"/>
        <ellipse cx="100" cy="104" rx="40" ry="8" fill="${B}"/><path d="M66 106 C40 150 40 230 70 270 L130 270 C160 230 160 150 134 106Z" fill="${B}"/>
        <path d="M54 170 Q100 186 146 170" fill="none" stroke="#5a3a08" stroke-width="3"/>
        <path d="M70 272 L60 300 L140 300 L130 272Z" fill="${B}"/><ellipse cx="100" cy="300" rx="42" ry="7" fill="${B}"/>`;
      break;
    case "kerala": {
      const b = bowl(B, id, 160, 56, 7);
      body = base(B, 160, 64) + TOPS.kerala(B) + b.shape + b.flames;
      vb = "0 0 200 400";
      break;
    }
    default: {
      const b = bowl(B, id, 178, 62, 5, interactive);
      body = base(B, 190) + TOPS[p.top || "plain"](B) + b.shape + b.flames;
      vb = "0 30 200 370";
    }
  }
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="${interactive ? "" : "lit"}" role="img" aria-label="${esc(p.name)}">${defs}${body}</svg>`;
}

/* ---------- catalogue ---------- */
const sz = (h, price, g) => ({ label: `${h}″`, h, price, g });
const PRODUCTS = [
  { id: "nk", name: "Nachiyar Kovil Kuthuvilakku", ta: "நாச்சியார்கோவில் குத்துவிளக்கு", cat: "kuthu", art: "kuthu", top: "plain", pop: 1, flag: "Most ordered",
    desc: "The five-faced lamp with a lotus-bud top. Every part unscrews for cleaning.", sizes: [sz(12, 1450, 780), sz(15, 2290, 1250), sz(18, 3490, 1900), sz(24, 6290, 3400)] },
  { id: "an", name: "Annam Kuthuvilakku", ta: "அன்னம் குத்துவிளக்கு", cat: "bird", art: "kuthu", top: "annam", pop: 2,
    desc: "A swan sits on top. The usual choice for a housewarming.", sizes: [sz(10, 1190, 620), sz(14, 1990, 1080), sz(18, 3690, 2000)] },
  { id: "ag", name: "Agal Vilakku, set of 6", ta: "அகல் விளக்கு", cat: "agal", art: "agal", pop: 3, flag: "Karthigai",
    desc: "Small brass agal for Karthigai Deepam and Deepavali. Six to a set.", sizes: [sz(2, 399, 180), sz(3, 649, 300), sz(4, 990, 480)] },
  { id: "km", name: "Kamatchi Vilakku", ta: "காமாட்சி விளக்கு", cat: "kuthu", art: "kuthu", top: "kamatchi", pop: 4,
    desc: "Kamatchi Amman inside an arch. Small enough for a daily pooja shelf.", sizes: [sz(6, 690, 280), sz(9, 1190, 520), sz(12, 1890, 900)] },
  { id: "pr", name: "Annam Vilakku, wedding pair", ta: "திருமண ஜோடி விளக்கு", cat: "bird", art: "kuthu", top: "annam", pop: 5, flag: "Pair",
    desc: "A matched pair for the wedding seer, packed together in one box.", sizes: [sz(12, 2990, 1500), sz(18, 7190, 4000)] },
  { id: "my", name: "Mayil Kuthuvilakku", ta: "மயில் குத்துவிளக்கு", cat: "bird", art: "kuthu", top: "mayil", pop: 6, flag: "New",
    desc: "A peacock with its tail open. Feathers are chased by hand after casting.", sizes: [sz(12, 1790, 900), sz(16, 2990, 1600), sz(20, 4890, 2650)] },
  { id: "kn", name: "Kerala Nilavilakku", ta: "கேரள நிலவிளக்கு", cat: "tall", art: "kerala", pop: 7,
    desc: "A tall lamp with a wide seven-wick bowl. Used to open functions and in temples.", sizes: [sz(18, 3190, 1700), sz(24, 5490, 2900), sz(36, 10990, 5800)] },
  { id: "th", name: "Thooku Vilakku", ta: "தூக்கு விளக்கு", cat: "tall", art: "thooku", pop: 8,
    desc: "Hangs from a chain, with five wicks and small bells below.", sizes: [sz(18, 1890, 900), sz(24, 2790, 1400), sz(36, 4990, 2500)] },
  { id: "ak", name: "Kuthuvilakku, antique finish", ta: "பழமை நிற குத்துவிளக்கு", cat: "kuthu", art: "kuthu", top: "plain", tone: "antique", pop: 9,
    desc: "The Nachiyar Kovil design left dark. Fingerprints do not show.", sizes: [sz(12, 1590, 780), sz(18, 3790, 1900)] },
  { id: "tl", name: "Pooja Thattu set", ta: "பூஜை தட்டு", cat: "pooja", art: "thali", pop: 10,
    desc: "Plate with agal, kumkum cup and a small stand. Ready to give.", sizes: [sz(8, 1190, 600), sz(10, 1690, 850), sz(12, 2390, 1200)] },
  { id: "bl", name: "Pooja Mani", ta: "பூஜை மணி", cat: "pooja", art: "bell", pop: 11,
    desc: "Hand bell with a long, clear ring.", sizes: [sz(6, 590, 260), sz(8, 890, 420)] },
  { id: "ks", name: "Kalasam", ta: "கலசம்", cat: "pooja", art: "kalasam", pop: 12,
    desc: "For Varalakshmi pooja, homam and housewarming.", sizes: [sz(6, 790, 380), sz(8, 1290, 640), sz(10, 1990, 1000)] },
];
const CATS = [
  { id: "all", ta: "எல்லாம்", en: "All" },
  { id: "kuthu", ta: "குத்துவிளக்கு", en: "Kuthuvilakku" },
  { id: "bird", ta: "அன்னம் · மயில்", en: "Swan & peacock" },
  { id: "tall", ta: "நிலை · தூக்கு", en: "Standing & hanging" },
  { id: "agal", ta: "அகல்", en: "Agal" },
  { id: "pooja", ta: "பூஜை", en: "Pooja items" },
];
const OCCASIONS = [
  { id: "griha", ta: "புதுமனை புகுவிழா", en: "Housewarming", why: "A pair of kuthuvilakku and a kalasam for the first lighting.", ids: ["nk", "an", "pr", "ks"] },
  { id: "kalyanam", ta: "திருமணம்", en: "Wedding seer", why: "Matched pairs, and a thattu for the bride's side.", ids: ["pr", "an", "my", "tl"] },
  { id: "karthigai", ta: "கார்த்திகை தீபம்", en: "Karthigai Deepam", why: "Rows of agal for the doorstep, and a hanging lamp.", ids: ["ag", "th", "nk"] },
  { id: "daily", ta: "தினசரி பூஜை", en: "Daily pooja", why: "Small lamps that fit a shelf and clean quickly.", ids: ["km", "ag", "bl", "tl"] },
  { id: "temple", ta: "கோயில் உபயம்", en: "Temple donation", why: "Tall lamps and bells, engraved with the donor's name.", ids: ["kn", "th", "nk", "bl"] },
  { id: "gift", ta: "பரிசு", en: "A gift", why: "Pieces that look finished on a showcase.", ids: ["my", "km", "ak", "tl"] },
];
const FACES = [
  ["நிலம்", "Earth"], ["நீர்", "Water"], ["நெருப்பு", "Fire"], ["காற்று", "Air"], ["ஆகாயம்", "Sky"],
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const kg = (g) => (g / 1000).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " kg";
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const mrp = (p) => Math.round((p * 1.25) / 10) * 10 - 1;
const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } },
};
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}

const state = { mode: store.get("sd_mode", "retail"), cat: "all", occ: null, q: "", sort: "pop", cart: store.get("sd_cart", []) };
state.cart = Array.isArray(state.cart) ? state.cart.filter((l) => byId(l.id) && byId(l.id).sizes[l.si]) : [];

/* ---------- hero: light the five faces ---------- */
$("#heroLamp").innerHTML = lampSVG(byId("nk"), { interactive: true });
$("#faceList").innerHTML = FACES.map(([ta, en], i) => `<li><button type="button" data-light="${i}" aria-pressed="false"><span class="ta">${ta}</span><small>${en}</small></button></li>`).join("");
const lit = new Set();
function toggleFace(i) {
  lit.has(i) ? lit.delete(i) : lit.add(i);
  $$(".face").forEach((f) => f.classList.toggle("on", lit.has(+f.dataset.face)));
  $$("[data-light]").forEach((b) => { const on = lit.has(+b.dataset.light); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $("#glow").style.setProperty("--lit", lit.size / 5);
  $("#litNote").innerHTML = lit.size === 5
    ? `<b>All five lit.</b> Now find one for your home, below.`
    : `<b>${lit.size}</b> of 5 lit`;
}
$("#heroLamp").addEventListener("click", (e) => { const f = e.target.closest(".face"); if (f) toggleFace(+f.dataset.face); });
$("#heroLamp").addEventListener("keydown", (e) => {
  const f = e.target.closest(".face");
  if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleFace(+f.dataset.face); }
});
// start with one wick lit so the page is never fully dark
toggleFace(2);

/* ---------- kolam dividers: dots with a line weaving round them ---------- */
(function kolam() {
  const W = 1180, H = 46, gap = 40, n = Math.floor(W / gap);
  let dots = "", d1 = `M0 ${H / 2}`, d2 = `M0 ${H / 2}`;
  for (let i = 0; i < n; i++) {
    const x = gap / 2 + i * gap, up = i % 2 ? 1 : -1;
    dots += `<circle cx="${x}" cy="${H / 2}" r="2.2"/>`;
    d1 += ` Q${x} ${H / 2 + up * 34} ${x + gap / 2} ${H / 2}`;
    d2 += ` Q${x} ${H / 2 - up * 34} ${x + gap / 2} ${H / 2}`;
  }
  const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#d6a44a" stroke-width="1.3" stroke-linecap="round"><path d="${d1}"/><path d="${d2}" stroke-opacity=".55"/></g><g fill="#f1e7d3">${dots}</g></svg>`;
  $$("[data-kolam]").forEach((el) => (el.innerHTML = svg));
})();

/* ---------- occasions ---------- */
$("#occasions").innerHTML = OCCASIONS.map((o) => `<button type="button" class="occ" data-occ="${o.id}" aria-pressed="false">
  <span class="ta">${o.ta}</span><b>${o.en}</b><p>${o.why}</p><span class="n">${o.ids.length} lamps</span></button>`).join("");

/* ---------- shelf ---------- */
$("#cats").innerHTML = CATS.map((c) => `<button type="button" class="cat" data-cat="${c.id}" aria-pressed="false"><span class="ta">${c.ta}</span>${c.en}</button>`).join("");

function priceHTML(p) {
  const base = p.sizes[0].price, from = p.sizes.length > 1 ? "from " : "";
  if (state.mode === "wholesale") {
    return `<div class="pr"><b>${inr(base * .75)}</b><s>${inr(base)}</s><em>50+ pcs</em></div><p class="ws">${inr(base * .85)} at 10+ · min 10 pcs</p>`;
  }
  return `<div class="pr"><b><small style="font-size:.6em">${from}</small>${inr(base)}</b><s>${inr(mrp(base))}</s></div>`;
}
function renderShelf() {
  const q = state.q.trim().toLowerCase();
  const occ = OCCASIONS.find((o) => o.id === state.occ);
  let list = PRODUCTS.filter((p) =>
    (state.cat === "all" || p.cat === state.cat) &&
    (!occ || occ.ids.includes(p.id)) &&
    (!q || `${p.name} ${p.ta} ${p.desc} ${p.cat}`.toLowerCase().includes(q)));
  const maxH = (p) => p.sizes[p.sizes.length - 1].h;
  const sorts = { pop: (a, b) => a.pop - b.pop, low: (a, b) => a.sizes[0].price - b.sizes[0].price, high: (a, b) => b.sizes[0].price - a.sizes[0].price, tall: (a, b) => maxH(b) - maxH(a) };
  list.sort(sorts[state.sort]);
  $("#grid").innerHTML = list.map((p) => {
    const s = p.sizes[0], hp = Math.round(42 + Math.min(s.h, 24) / 24 * 50);
    return `<article class="item">
      <button type="button" class="niche" data-open="${esc(p.id)}" style="--h:${hp}%" aria-label="Open ${esc(p.name)}">
        ${p.flag ? `<span class="flag">${esc(p.flag)}</span>` : ""}
        <span class="scale" aria-hidden="true"><i class="m" style="bottom:${hp}%"></i><span style="bottom:${hp}%">${s.h}″</span></span>
        ${lampSVG(p)}
      </button>
      <div class="string" aria-hidden="true"></div>
      <div class="tag">
        <span class="ta">${esc(p.ta)}</span>
        <h3>${esc(p.name)}</h3>
        <div class="meta"><span>${p.sizes.map((x) => x.h).join(" · ")} inch</span><span>${s.g} g+</span></div>
        ${priceHTML(p)}
        <div class="act"><button type="button" class="see" data-open="${esc(p.id)}">Sizes</button><button type="button" class="add" data-quick="${esc(p.id)}">Add ${state.mode === "wholesale" ? "10" : ""}</button></div>
      </div>
    </article>`;
  }).join("");
  $("#empty").hidden = list.length > 0;
  $$(".cat").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === state.cat));
  $$(".occ").forEach((b) => b.setAttribute("aria-pressed", b.dataset.occ === state.occ));
  $("#shelfTitle").textContent = occ ? `For ${occ.en.toLowerCase()}` : "Every lamp we cast";
  const chip = $("#filterChip");
  chip.hidden = !occ;
  if (occ) chip.innerHTML = `Showing lamps for ${occ.ta} · ${occ.en}<button type="button" data-clearocc>show all</button>`;
}

function setMode(m) {
  state.mode = m; store.set("sd_mode", m);
  $("#doorHome").setAttribute("aria-pressed", m === "retail");
  $("#doorShop").setAttribute("aria-pressed", m === "wholesale");
  $("#modeNote").textContent = m === "wholesale"
    ? "Shop rates: 15% off from 10 pieces, 25% off from 50. Designs can be mixed."
    : "Home prices. Buying 10 or more for a shop? Switch to “For shops” at the top.";
  renderShelf();
}

/* ---------- product sheet ---------- */
let cur = null;
function openSheet(id) {
  const p = byId(id);
  cur = { p, si: 0 };
  $("#mArt").innerHTML = lampSVG(p);
  $("#mTa").textContent = p.ta;
  $("#mTitle").textContent = p.name;
  $("#mDesc").textContent = p.desc;
  $("#mSizes").innerHTML = p.sizes.map((s, i) => `<button type="button" class="size" data-si="${i}" aria-pressed="false">${s.label}</button>`).join("");
  $("#mQty").value = state.mode === "wholesale" ? 10 : 1;
  open("#modal");
  updateSheet();
}
function updateSheet() {
  const { p, si } = cur, s = p.sizes[si];
  const q = Math.max(1, Math.floor(+$("#mQty").value) || 1);
  const off = slabFor(q).off, unit = s.price * (1 - off);
  $$(".size").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.si === si));
  // true-to-scale ruler: the lamp is drawn at its real height against inches
  const top = Math.max(12, Math.ceil(p.sizes[p.sizes.length - 1].h / 6) * 6);
  const art = $(".sheet-art"), usable = art.clientHeight - 24;
  const step = top <= 12 ? 1 : top <= 24 ? 2 : 3;
  let ticks = "";
  for (let i = 0; i <= top; i += step) {
    const y = usable - (i / top) * usable, l = i % (top <= 12 ? 3 : 6) === 0;
    ticks += `<i class="${l ? "l" : ""}" style="top:${y}px"></i>${l ? `<span style="top:${y}px">${i}″</span>` : ""}`;
  }
  ticks += `<b class="now" style="top:${usable - (s.h / top) * usable}px"></b>`;
  $("#mRuler").innerHTML = ticks;
  // draw the object at its real height against the inch marks
  $("#mArt svg").style.height = `${(s.h / top) * usable}px`;
  $("#mSpec").innerHTML = `<dt>Height</dt><dd>${s.h} inch</dd><dt>Weight</dt><dd>${s.g} g, written on its tag</dd><dt>Metal</dt><dd>Solid brass, ${p.tone === "antique" ? "antique" : "mirror"} finish</dd><dt>Ships</dt><dd>in 2 days</dd>`;
  $("#mTiers").innerHTML = [[1, 0, "1–9"], [10, .15, "10–49"], [50, .25, "50+"]].map(([n, o, lbl], i, a) => {
    const on = q >= n && (!a[i + 1] || q < a[i + 1][0]);
    return `<div class="tier ${on ? "on" : ""}">${lbl} pcs<b>${inr(s.price * (1 - o))}</b>${o ? `${o * 100}% off` : "home price"}</div>`;
  }).join("");
  $("#mAdd").textContent = `Add ${q} · ${inr(unit * q)}`;
  $("#mWa").href = wa(`Hello, I'd like ${q} × ${p.name} (${s.label}, ${s.g} g). Is it in stock?`);
}

/* ---------- order list ---------- */
function addToCart(id, si, qty) {
  const ex = state.cart.find((l) => l.id === id && l.si === si);
  ex ? (ex.qty += qty) : state.cart.push({ id, si, qty });
  saveCart();
  toast(`Added ${qty} × ${byId(id).name}`);
}
function saveCart() { store.set("sd_cart", state.cart); renderCart(); }
function totals() {
  let pcs = 0, sub = 0, grams = 0;
  state.cart.forEach((l) => { const s = byId(l.id).sizes[l.si]; pcs += l.qty; sub += s.price * l.qty; grams += s.g * l.qty; });
  const slab = slabFor(pcs), disc = sub * slab.off, after = sub - disc;
  const ship = pcs >= 10 ? null : !pcs || after >= FREE_SHIP_ABOVE ? 0 : SHIP_FEE;
  return { pcs, sub, grams, slab, disc, ship, total: after + (ship || 0) };
}
function renderCart() {
  const t = totals();
  $("#cartCount").textContent = t.pcs;
  $("#cartItems").innerHTML = state.cart.length ? state.cart.map((l, i) => {
    const p = byId(l.id), s = p.sizes[l.si];
    return `<div class="line"><div class="mini">${lampSVG(p)}</div>
      <div><b>${esc(p.name)}</b><small>${s.label} · ${s.g} g · ${inr(s.price)}</small>
        <div class="qty"><button type="button" data-cq="${i}" data-d="-1" aria-label="One less">−</button><input value="${l.qty}" data-ci="${i}" type="number" min="1" aria-label="Pieces"><button type="button" data-cq="${i}" data-d="1" aria-label="One more">+</button></div></div>
      <div class="r">${inr(s.price * l.qty)}<button type="button" class="rm" data-rm="${i}">Remove</button></div></div>`;
  }).join("") : `<p class="none">Nothing here yet.<br>Pick a lamp from the shelf.</p>`;
  const next = [...SLABS].reverse().find((s) => s.min > t.pcs && s.off > t.slab.off);
  $("#slabHint").textContent = !t.pcs ? "" : next ? `${next.min - t.pcs} more pieces and the whole order moves to ${next.tag}.` : t.slab.note;
  $("#cPcs").textContent = `${t.pcs} · ${kg(t.grams)}`;
  $("#cSub").textContent = inr(t.sub);
  $("#cDiscLabel").textContent = t.slab.off ? `Slab discount, ${t.slab.off * 100}%` : "Slab discount";
  $("#cDisc").textContent = t.disc ? "− " + inr(t.disc) : "—";
  $("#cShip").textContent = t.ship === null ? "quoted with transport" : t.ship ? inr(t.ship) : t.pcs ? "free" : "—";
  $("#cTotal").textContent = inr(t.total);
  const lines = state.cart.map((l) => { const p = byId(l.id), s = p.sizes[l.si]; return `• ${p.name} ${s.label} × ${l.qty}`; }).join("\n");
  $("#checkoutWa").href = wa(`Hello, my order:\n${lines}\n\n${t.pcs} pieces, about ${kg(t.grams)}\nSubtotal ${inr(t.sub)}\nDiscount ${inr(t.disc)}\nTotal ${inr(t.total)}${t.ship === null ? " + transport" : ""}\n\nName:\nAddress and pincode:`);
}

/* ---------- wholesale calculator ---------- */
$("#slabs").innerHTML = [...SLABS].reverse().map((s, i) => `<div class="slab" data-min="${s.min}" style="height:${56 + i * 22}px"><b>${s.tag}</b><span>${s.bar} pcs</span></div>`).join("");
function fillProducts() {
  $("#cProduct").innerHTML = PRODUCTS.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
}
fillProducts();
function fillSizes() {
  const p = byId($("#cProduct").value);
  $("#cSize").innerHTML = p.sizes.map((s, i) => `<option value="${i}">${s.label} · ${s.g} g</option>`).join("");
}
function calc() {
  const p = byId($("#cProduct").value), s = p.sizes[+$("#cSize").value || 0];
  const q = Math.max(1, Math.floor(+$("#cQty").value) || 1);
  const slab = slabFor(q), unit = s.price * (1 - slab.off), grams = s.g * q, total = unit * q;
  $$(".slab").forEach((el) => el.classList.toggle("on", +el.dataset.min === slab.min));
  $("#readout").innerHTML = `<dt>Slab</dt><dd>${slab.bar} pcs · ${slab.tag}</dd>
    <dt>Per piece</dt><dd>${inr(unit)}</dd>
    <dt>Total weight</dt><dd>${kg(grams)}</dd>
    <dt>Works out to</dt><dd>${inr(total / (grams / 1000))} / kg</dd>
    <dt>Estimate</dt><dd class="big">${inr(total)}</dd>`;
  return { p, s, q, slab, unit, grams, total };
}
fillSizes(); calc();
$("#cProduct").addEventListener("change", () => { fillSizes(); calc(); });
$("#cSize").addEventListener("change", calc);
$("#cQty").addEventListener("input", calc);
$("#calc").addEventListener("submit", async (e) => {
  e.preventDefault();
  const r = calc();
  if (apiOnline) {
    const res = await api("/enquiries", { name: $("#cName").value, phone: $("#cPhone").value, city: $("#cCity").value,
      buyerType: "Retail shop", productSlug: r.p.id, heightIn: r.s.h, quantity: r.q, notes: $("#cNote").value || null,
      website: $("#cWebsite").value || null });
    if (!res.ok) { $("#calcMsg").textContent = res.message; return; }
  }
  const msg = `Wholesale enquiry\nName: ${$("#cName").value}\nMobile: ${$("#cPhone").value}\nCity: ${$("#cCity").value}\nDesign: ${r.p.name} ${r.s.label}\nPieces: ${r.q} (about ${kg(r.grams)})\nEstimate on site: ${inr(r.total)} (${inr(r.unit)} per piece)\nNotes: ${$("#cNote").value || "-"}`;
  const link = wa(msg);
  $("#calcMsg").innerHTML = `${apiOnline ? "Enquiry saved. We will call you within a day." : "Your enquiry is ready."} <a href="${esc(link)}" target="_blank" rel="noopener">Also send it on WhatsApp</a>.`;
  window.open(link, "_blank", "noopener");
});

/* ---------- backend ---------- */
const uuid = () => (crypto.randomUUID ? crypto.randomUUID()
  : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)));

/** POST JSON. Returns {ok, status, data, message} and never throws. */
async function api(path, body, headers = {}) {
  try {
    const res = await fetch(API_BASE + path, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, status: res.status, data };
    const fieldMsg = Array.isArray(data.errors) && data.errors.length ? `: ${data.errors.map((x) => `${x.field} – ${x.message}`).join(", ")}` : "";
    return { ok: false, status: res.status, data, message: (data.detail || "That did not go through. Try again.") + fieldMsg };
  } catch {
    return { ok: false, status: 0, message: "Could not reach the shop. Check your connection, or send the list on WhatsApp." };
  }
}

/** Replace the built-in catalogue with live prices and stock from the server. */
async function loadCatalog() {
  try {
    const ctl = new AbortController();
    setTimeout(() => ctl.abort(), 4000);
    const res = await fetch(API_BASE + "/products", { signal: ctl.signal });
    if (!res.ok) return;
    const { products } = await res.json();
    if (!Array.isArray(products) || !products.length) return;
    const live = products.map((p) => ({
      id: p.slug, name: p.name, ta: p.nameTa, cat: p.category, art: p.art, top: p.top, tone: p.tone, flag: p.flag,
      desc: p.description, pop: p.popularity,
      sizes: p.sizes.map((s) => ({ sizeId: s.id, label: `${s.heightIn}″`, h: s.heightIn, price: s.pricePaise / 100, g: s.weightG, inStock: s.inStock })),
    }));
    PRODUCTS.splice(0, PRODUCTS.length, ...live);
    apiOnline = true;
    state.cart = state.cart.filter((l) => byId(l.id) && byId(l.id).sizes[l.si]);
    fillProducts(); fillSizes(); calc(); renderShelf(); renderCart();
  } catch { /* offline or no backend: keep the built-in catalogue */ }
}

let orderKey = null, orderKeyFor = "";
$("#checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!state.cart.length) { toast("Your order list is empty"); return; }
  const f = e.target;
  if (!apiOnline) { window.open($("#checkoutWa").href, "_blank", "noopener"); return; }
  const body = {
    name: f.name.value, phone: f.phone.value, city: f.city.value, address: f.address.value, pincode: f.pincode.value,
    website: f.website.value || null,
    lines: state.cart.map((l) => ({ sizeId: byId(l.id).sizes[l.si].sizeId, quantity: l.qty })),
  };
  // the same key for a retry of the same order, so a double tap never creates two orders
  const sig = JSON.stringify(body);
  if (sig !== orderKeyFor) { orderKey = uuid(); orderKeyFor = sig; }
  $("#placeBtn").disabled = true;
  $("#orderMsg").textContent = "Placing your order…";
  const res = await api("/orders", body, { "Idempotency-Key": orderKey });
  $("#placeBtn").disabled = false;
  if (!res.ok) { $("#orderMsg").textContent = res.message; return; }
  const o = res.data;
  const text = `Hello, I placed order ${o.code} on your website: ${o.pieces} pieces, ${inr(o.totalPaise / 100)}${o.shippingQuoted ? "" : " + transport"}. Please confirm.`;
  state.cart = []; saveCart(); f.reset(); $("#orderMsg").textContent = ""; orderKeyFor = "";
  $("#cartItems").innerHTML = `<div class="placed">Order <b>${esc(o.code)}</b> is placed.<br>Total ${inr(o.totalPaise / 100)}${o.shippingQuoted ? "" : " plus transport, which we will quote"}.
    We will call you to confirm. Keep the code to track it.<br><a href="${esc(wa(text))}" target="_blank" rel="noopener">Tell us on WhatsApp</a></div>`;
});

$("#trackForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const code = $("#tCode").value.trim().toUpperCase(), last4 = $("#tLast4").value.trim();
  try {
    const res = await fetch(`${API_BASE}/orders/track?code=${encodeURIComponent(code)}&phoneLast4=${encodeURIComponent(last4)}`);
    if (res.status === 404) { $("#trackMsg").textContent = "No order matches that code and number."; return; }
    if (!res.ok) { $("#trackMsg").textContent = "Could not check right now. Try again in a minute."; return; }
    const o = await res.json();
    const words = { NEW: "received", CONFIRMED: "confirmed", PAID: "paid", DISPATCHED: "on its way", DELIVERED: "delivered", CANCELLED: "cancelled" };
    $("#trackMsg").textContent = `${o.code}: ${words[o.status] || o.status}. ${o.pieces} pieces, ${inr(o.totalPaise / 100)}.`;
  } catch {
    $("#trackMsg").textContent = "Could not reach the shop. Ask us on WhatsApp.";
  }
});

/* ---------- open / close ---------- */
function open(sel) { $(sel).hidden = false; $("#overlay").hidden = false; document.body.style.overflow = "hidden"; }
function closeAll() { ["#modal", "#drawer", "#overlay"].forEach((s) => ($(s).hidden = true)); document.body.style.overflow = ""; }

/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open],[data-quick],[data-cat],[data-occ],[data-clearocc],[data-close],[data-si],[data-q],[data-cq],[data-rm],[data-mode],[data-light]");
  if (!t) return;
  const d = t.dataset;
  if (d.open) openSheet(d.open);
  else if (d.quick) addToCart(d.quick, 0, state.mode === "wholesale" ? 10 : 1);
  else if (d.cat) { state.cat = d.cat; renderShelf(); }
  else if (d.occ) { state.occ = state.occ === d.occ ? null : d.occ; state.cat = "all"; renderShelf(); $("#shelf").scrollIntoView({ behavior: "smooth" }); }
  else if ("clearocc" in d) { state.occ = null; renderShelf(); }
  else if ("close" in d) closeAll();
  else if (d.si) { cur.si = +d.si; updateSheet(); }
  else if (d.q) { $("#mQty").value = Math.max(1, (+$("#mQty").value || 1) + +d.q); updateSheet(); }
  else if (d.cq) { const l = state.cart[+d.cq]; l.qty = Math.max(1, l.qty + +d.d); saveCart(); }
  else if (d.rm) { state.cart.splice(+d.rm, 1); saveCart(); }
  else if (d.mode) { setMode(d.mode); toast(d.mode === "wholesale" ? "Showing shop rates" : "Showing home prices"); }
  else if (d.light) toggleFace(+d.light);
});
$("#cartItems").addEventListener("change", (e) => {
  if (e.target.dataset.ci == null) return;
  state.cart[+e.target.dataset.ci].qty = Math.max(1, Math.floor(+e.target.value) || 1); saveCart();
});
$("#overlay").addEventListener("click", closeAll);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
$("#mQty").addEventListener("input", updateSheet);
$("#mAdd").addEventListener("click", () => { addToCart(cur.p.id, cur.si, Math.max(1, Math.floor(+$("#mQty").value) || 1)); closeAll(); });
$("#cartBtn").addEventListener("click", () => open("#drawer"));
$("#checkoutWa").addEventListener("click", (e) => { if (!state.cart.length) { e.preventDefault(); toast("Your order list is empty"); } });
$("#searchInput").addEventListener("input", (e) => { state.q = e.target.value; renderShelf(); });
$("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; renderShelf(); });
$("#waFloat").href = wa("Hello, I have a question about your brass lamps.");
$("#waNumberText").textContent = "+" + WA_NUMBER.replace(/^(\d{2})(\d{5})(\d{5})$/, "$1 $2 $3");
window.addEventListener("resize", () => { if (!$("#modal").hidden) updateSheet(); });

setMode(state.mode === "wholesale" ? "wholesale" : "retail");
renderCart();
loadCatalog();
