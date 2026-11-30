/* Sri Deepam Brass Works — storefront logic (no build step, no backend).
   Edit WA_NUMBER and PRODUCTS below to make it yours. */

const WA_NUMBER = "910000000000"; // your WhatsApp number with country code, no +
const FREE_SHIP_ABOVE = 1999;
const SHIP_FEE = 99;
const SLABS = [ // on total pieces in cart
  { min: 200, off: 0.25, label: "200+ pcs: 25% applied, ask for custom quote" },
  { min: 50, off: 0.25, label: "50+ pcs: 25% off" },
  { min: 10, off: 0.15, label: "10+ pcs: 15% off" },
  { min: 0, off: 0, label: "" },
];

/* ---------- SVG lamp illustrations ---------- */
let gid = 0;
function defs(tone) {
  const id = ++gid;
  const s = tone === "antique"
    ? ["#3e2808", "#8a6424", "#d4ad62", "#94702c", "#3e2808"]
    : ["#7a5212", "#d9a93a", "#fff1b8", "#e2b24c", "#86591a"];
  return {
    id,
    svg: `<defs>
      <linearGradient id="b${id}" x1="0" x2="1">${s.map((c, i) => `<stop offset="${i / 4}" stop-color="${c}"/>`).join("")}</linearGradient>
      <radialGradient id="f${id}" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd34d"/><stop offset=".75" stop-color="#ff8a1f"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
    </defs>`,
  };
}
const flame = (x, y, id, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-6" rx="14" ry="18" fill="#ffcf5a" opacity=".18"/><path d="M0 -22 C6 -12 8 -6 6 0 C4 5 -4 5 -6 0 C-8 -6 -6 -12 0 -22Z" fill="url(#f${id})"/></g>`;

function baseAndStem(B, top = 190, wide = 70) {
  return `
  <ellipse cx="100" cy="388" rx="${wide}" ry="9" fill="${B}"/>
  <path d="M${100 - wide} 386 Q${100 - wide} 360 ${100 - wide * 0.45} 350 Q92 345 92 326 L108 326 Q108 345 ${100 + wide * 0.45} 350 Q${100 + wide} 360 ${100 + wide} 386Z" fill="${B}"/>
  <ellipse cx="100" cy="352" rx="${wide * 0.55}" ry="5" fill="#000" opacity=".12"/>
  <rect x="80" y="318" width="40" height="10" rx="5" fill="${B}"/>
  <rect x="94" y="${top}" width="12" height="${326 - top}" fill="${B}"/>
  <ellipse cx="100" cy="292" rx="16" ry="7" fill="${B}"/>
  <ellipse cx="100" cy="252" rx="11" ry="9" fill="${B}"/>
  <ellipse cx="100" cy="${top + 14}" rx="18" ry="6" fill="${B}"/>`;
}
function bowl(B, id, y = 178, w = 62, n = 5) {
  let s = `<path d="M${100 - w} ${y} Q100 ${y + 40} ${100 + w} ${y} Q${100 + w * 0.8} ${y + 26} 100 ${y + 28} Q${100 - w * 0.8} ${y + 26} ${100 - w} ${y}Z" fill="${B}"/>
  <ellipse cx="100" cy="${y}" rx="${w}" ry="8" fill="${B}"/><ellipse cx="100" cy="${y}" rx="${w - 6}" ry="5" fill="#5a3a08" opacity=".35"/>`;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (i / (n - 1));
    const x = 100 - Math.cos(a) * (w + 4);
    const yy = y - Math.sin(a) * 3;
    if (n === 5 && i === 2) continue; // centre hidden behind top stem
    s += `<path d="M${x - 5} ${yy + 2} L${x} ${yy - 6} L${x + 5} ${yy + 2}Z" fill="${B}"/>` + flame(x, yy - 6, id, 0.9);
  }
  return s;
}
const tops = {
  plain: (B) => `<rect x="95" y="100" width="10" height="80" fill="${B}"/>
    <ellipse cx="100" cy="132" rx="12" ry="5" fill="${B}"/>
    <path d="M100 52 C112 70 116 86 100 104 C84 86 88 70 100 52Z" fill="${B}"/>
    <circle cx="100" cy="46" r="6" fill="${B}"/>`,
  annam: (B) => `<rect x="95" y="122" width="10" height="58" fill="${B}"/>
    <ellipse cx="100" cy="124" rx="28" ry="6" fill="${B}"/>
    <path d="M70 118 C70 96 92 92 108 100 C118 105 130 104 136 96 C134 112 124 120 104 120Z" fill="${B}"/>
    <path d="M78 104 C72 84 80 60 96 56 C106 54 110 62 106 66 C98 60 88 68 90 82 C92 94 94 100 92 106Z" fill="${B}"/>
    <path d="M104 62 L116 64 L104 68Z" fill="#9a6a14"/><circle cx="100" cy="61" r="1.8" fill="#3a2206"/>`,
  mayil: (B) => `<rect x="95" y="124" width="10" height="56" fill="${B}"/>
    <ellipse cx="100" cy="126" rx="26" ry="6" fill="${B}"/>
    <path d="M100 122 C60 120 44 80 56 46 C70 70 82 92 100 100 C118 92 130 70 144 46 C156 80 140 120 100 122Z" fill="${B}" opacity=".9"/>
    ${[58, 72, 86, 100, 114, 128, 142].map((x, i) => `<circle cx="${x}" cy="${i === 3 ? 34 : 44 + Math.abs(3 - i) * 4}" r="6" fill="${B}" stroke="#7a4e10" stroke-width="1.5"/>`).join("")}
    <path d="M96 118 C92 100 96 80 104 72 C112 70 112 78 108 80 C104 86 104 104 106 118Z" fill="${B}"/><circle cx="106" cy="76" r="1.6" fill="#3a2206"/>`,
  kamatchi: (B) => `<rect x="95" y="128" width="10" height="52" fill="${B}"/>
    <ellipse cx="100" cy="130" rx="24" ry="6" fill="${B}"/>
    <path d="M64 128 C60 80 80 50 100 46 C120 50 140 80 136 128 L124 128 C126 90 114 64 100 62 C86 64 74 90 76 128Z" fill="${B}"/>
    ${[66, 72, 84, 100, 116, 128, 134].map((x, i) => `<circle cx="${x}" cy="${[108, 82, 60, 44, 60, 82, 108][i]}" r="4" fill="${B}"/>`).join("")}
    <circle cx="100" cy="84" r="9" fill="${B}"/><path d="M86 126 C86 104 92 94 100 94 C108 94 114 104 114 126Z" fill="${B}"/>`,
  kerala: (B) => `<rect x="96" y="70" width="8" height="110" fill="${B}"/>
    <ellipse cx="100" cy="120" rx="14" ry="5" fill="${B}"/><ellipse cx="100" cy="96" rx="10" ry="4" fill="${B}"/>
    <path d="M100 18 C106 34 108 50 104 72 L96 72 C92 50 94 34 100 18Z" fill="${B}"/><circle cx="100" cy="74" r="7" fill="${B}"/>`,
};

function lampSVG(p) {
  const { id, svg } = defs(p.tone);
  const B = `url(#b${id})`;
  let body = "";
  let vb = "0 0 200 400";
  switch (p.art) {
    case "thooku":
      body = `<path d="M100 4 C88 4 88 18 100 18" fill="none" stroke="${B}" stroke-width="4"/>
        ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="100" cy="${26 + i * 13}" rx="${i % 2 ? 2.5 : 5}" ry="7" fill="none" stroke="${B}" stroke-width="3"/>`).join("")}
        <path d="M60 150 L100 180 L140 150" fill="none" stroke="${B}" stroke-width="3"/>
        <circle cx="100" cy="150" r="10" fill="${B}"/>
        ${bowl(B, id, 210, 64)}<rect x="94" y="170" width="12" height="40" fill="${B}"/>
        <path d="M84 238 C84 260 116 260 116 238Z" fill="${B}"/>
        <path d="M100 258 L100 300" stroke="${B}" stroke-width="3"/>
        <path d="M88 300 C88 330 112 330 112 300Z" fill="${B}"/>
        ${[70, 130].map((x) => `<path d="M${x} 232 L${x} 268" stroke="${B}" stroke-width="2"/><path d="M${x - 8} 268 C${x - 8} 284 ${x + 8} 284 ${x + 8} 268Z" fill="${B}"/>`).join("")}`;
      vb = "0 0 200 340";
      break;
    case "agal":
      vb = "0 0 200 170";
      body = `<ellipse cx="100" cy="160" rx="52" ry="7" fill="#000" opacity=".12"/>
        <path d="M40 98 Q100 170 160 98 Q170 92 182 80 Q160 84 150 92 Q100 108 50 98Z" fill="${B}"/>
        <ellipse cx="96" cy="98" rx="56" ry="10" fill="${B}"/><ellipse cx="96" cy="98" rx="48" ry="6" fill="#5a3a08" opacity=".35"/>
        <path d="M70 138 Q100 150 130 138 L134 154 Q100 164 66 154Z" fill="${B}"/>
        ${flame(176, 80, id, 1.6)}`;
      break;
    case "bell":
      body = `<path d="M100 40 C80 40 76 70 100 74 C124 70 120 40 100 40Z" fill="${B}"/>
        <path d="M100 30 C112 46 112 60 100 70 C88 60 88 46 100 30Z" fill="${B}"/>
        <rect x="92" y="72" width="16" height="70" fill="${B}"/>
        <ellipse cx="100" cy="108" rx="14" ry="6" fill="${B}"/>
        <path d="M100 150 C58 150 56 210 50 300 L150 300 C144 210 142 150 100 150Z" fill="${B}"/>
        <ellipse cx="100" cy="300" rx="54" ry="10" fill="${B}"/>
        <path d="M58 250 Q100 262 142 250" fill="none" stroke="#6a4610" stroke-width="2"/>
        <circle cx="100" cy="318" r="9" fill="${B}"/>`;
      vb = "0 0 200 340";
      break;
    case "thali":
      vb = "0 0 240 190";
      body = `<ellipse cx="120" cy="150" rx="112" ry="30" fill="${B}"/><ellipse cx="120" cy="146" rx="98" ry="22" fill="#5a3a08" opacity=".25"/>
        <path d="M60 140 Q60 110 76 108 L84 108 Q100 110 100 140Z" fill="${B}"/>
        <path d="M140 146 Q130 120 150 118 Q166 116 172 100 Q176 130 160 146Z" fill="${B}"/>
        ${flame(172, 98, id, 1)}
        <path d="M100 150 Q120 118 140 150Z" fill="${B}"/><circle cx="120" cy="114" r="8" fill="${B}"/>
        <path d="M120 60 C128 72 128 88 120 104 C112 88 112 72 120 60Z" fill="${B}"/>
        <ellipse cx="80" cy="108" rx="10" ry="3" fill="#f3e9d0"/>`;
      break;
    case "kalasam":
      vb = "0 0 200 320";
      body = `<path d="M100 20 C120 30 150 60 150 90 C130 70 116 70 100 72 C84 70 70 70 50 90 C50 60 80 30 100 20Z" fill="#3f7a2a"/>
        <path d="M100 30 C108 44 112 60 100 80 C88 60 92 44 100 30Z" fill="#6aa040"/>
        <circle cx="100" cy="74" r="22" fill="#a7742a"/>
        <ellipse cx="100" cy="104" rx="40" ry="8" fill="${B}"/>
        <path d="M66 106 C40 150 40 230 70 270 L130 270 C160 230 160 150 134 106Z" fill="${B}"/>
        <path d="M54 170 Q100 186 146 170" fill="none" stroke="#6a4610" stroke-width="3"/>
        <path d="M70 272 L60 300 L140 300 L130 272Z" fill="${B}"/><ellipse cx="100" cy="300" rx="42" ry="7" fill="${B}"/>`;
      break;
    case "kerala":
      body = baseAndStem(B, 160, 64) + bowl(B, id, 160, 56, 7) + tops.kerala(B);
      break;
    default: // kuthuvilakku with a top ornament
      body = baseAndStem(B, 190) + bowl(B, id, 178, 62) + tops[p.top || "plain"](B);
  }
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}">${svg}${body}</svg>`;
}

/* ---------- Catalogue ---------- */
const sz = (h, price, g) => ({ label: `${h}"`, h, price, g });
const PRODUCTS = [
  { id: "nk", name: "Nachiyar Kovil Kuthuvilakku", ta: "நாச்சியார்கோவில் குத்துவிளக்கு", cat: "kuthuvilakku", art: "kuthu", top: "plain", tag: "Bestseller", rating: 4.9, reviews: 612, pop: 1, isNew: 0,
    desc: "The classic five-face kuthuvilakku with a lotus-bud top. Screw-fit parts, solid cast base.", sizes: [sz(12, 1450, 780), sz(15, 2290, 1250), sz(18, 3490, 1900), sz(24, 6290, 3400)] },
  { id: "an", name: "Annam Kuthuvilakku", ta: "அன்னம் குத்துவிளக்கு", cat: "annam", art: "kuthu", top: "annam", tag: "Bestseller", rating: 4.8, reviews: 438, pop: 2, isNew: 0,
    desc: "Swan (annam) crowned lamp, a favourite for gruhapravesam and wedding gifts.", sizes: [sz(10, 1190, 620), sz(14, 1990, 1080), sz(18, 3690, 2000)] },
  { id: "my", name: "Mayil Kuthuvilakku", ta: "மயில் குத்துவிளக்கு", cat: "annam", art: "kuthu", top: "mayil", tag: "New", rating: 4.8, reviews: 154, pop: 5, isNew: 1,
    desc: "Peacock with an open fan tail on top. Detailed hand-chased feathers.", sizes: [sz(12, 1790, 900), sz(16, 2990, 1600), sz(20, 4890, 2650)] },
  { id: "km", name: "Kamatchi Vilakku", ta: "காமாட்சி விளக்கு", cat: "kuthuvilakku", art: "kuthu", top: "kamatchi", rating: 4.9, reviews: 287, pop: 3, isNew: 0,
    desc: "Goddess Kamatchi framed in a prabhavali arch. Ideal for daily pooja room lighting.", sizes: [sz(6, 690, 280), sz(9, 1190, 520), sz(12, 1890, 900)] },
  { id: "kn", name: "Kerala Nilavilakku", ta: "கேரள நிலவிளக்கு", cat: "nilavilakku", art: "kerala", rating: 4.7, reviews: 201, pop: 6, isNew: 0,
    desc: "Tall Kerala-style lamp with a wide seven-wick bowl. Used for inaugurations and temples.", sizes: [sz(18, 3190, 1700), sz(24, 5490, 2900), sz(36, 10990, 5800)] },
  { id: "ak", name: "Antique Finish Kuthuvilakku", ta: "பழமை தோற்ற குத்துவிளக்கு", cat: "kuthuvilakku", art: "kuthu", top: "plain", tone: "antique", rating: 4.6, reviews: 92, pop: 8, isNew: 1,
    desc: "Same Nachiyar Kovil design with a dark antique patina that hides finger marks.", sizes: [sz(12, 1590, 780), sz(18, 3790, 1900)] },
  { id: "pr", name: "Wedding Pair Annam Vilakku", ta: "திருமண ஜோடி விளக்கு", cat: "annam", art: "kuthu", top: "annam", tag: "Pair", rating: 4.9, reviews: 176, pop: 4, isNew: 0,
    desc: "Matched pair for wedding seer and house warming, packed in a velvet gift box.", sizes: [sz(12, 2990, 1500), sz(18, 7190, 4000)] },
  { id: "th", name: "Thooku Vilakku (Hanging)", ta: "தூக்கு விளக்கு", cat: "thooku", art: "thooku", rating: 4.7, reviews: 133, pop: 7, isNew: 0,
    desc: "Five-wick hanging lamp with chain and bell drops, for pooja rooms and temple mandapams.", sizes: [sz(18, 1890, 900), sz(24, 2790, 1400), sz(36, 4990, 2500)] },
  { id: "ag", name: "Agal Vilakku (Set of 6)", ta: "அகல் விளக்கு", cat: "agal", art: "agal", tag: "Karthigai", rating: 4.8, reviews: 920, pop: 2.5, isNew: 0,
    desc: "Small brass agal diyas for Karthigai Deepam and Diwali. Sold as a set of six.", sizes: [sz(2, 399, 180), sz(3, 649, 300), sz(4, 990, 480)] },
  { id: "bl", name: "Pooja Mani (Bell)", ta: "பூஜை மணி", cat: "pooja", art: "bell", rating: 4.7, reviews: 310, pop: 9, isNew: 0,
    desc: "Hand bell with a clear, long ring. Bronze-rich alloy.", sizes: [sz(6, 590, 260), sz(8, 890, 420)] },
  { id: "tl", name: "Pooja Thali Set", ta: "பூஜை தட்டு செட்", cat: "pooja", art: "thali", rating: 4.6, reviews: 188, pop: 10, isNew: 1,
    desc: "Plate with agal, kumkum cup, bell-top stand and kalasa holder. Ready to gift.", sizes: [sz(8, 1190, 600), sz(10, 1690, 850), sz(12, 2390, 1200)] },
  { id: "ks", name: "Brass Kalasam (Kumbam)", ta: "கலசம்", cat: "pooja", art: "kalasam", rating: 4.8, reviews: 95, pop: 11, isNew: 0,
    desc: "Kalasam for varalakshmi pooja, homam and griha pravesam.", sizes: [sz(6, 790, 380), sz(8, 1290, 640), sz(10, 1990, 1000)] },
];
const CATS = [
  { id: "kuthuvilakku", name: "Kuthuvilakku", ta: "குத்துவிளக்கு", p: "nk" },
  { id: "annam", name: "Annam / Mayil", ta: "அன்னம் / மயில்", p: "an" },
  { id: "nilavilakku", name: "Nilavilakku", ta: "நிலவிளக்கு", p: "kn" },
  { id: "thooku", name: "Thooku Vilakku", ta: "தூக்கு விளக்கு", p: "th" },
  { id: "agal", name: "Agal & Diyas", ta: "அகல் விளக்கு", p: "ag" },
  { id: "pooja", name: "Pooja Items", ta: "பூஜை பொருட்கள்", p: "tl" },
];

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const mrp = (p) => Math.round((p * 1.3) / 10) * 10 - 1;
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- State ---------- */
const state = { mode: store.get("sd_mode", "retail"), cat: "all", q: "", h: "all", sort: "pop", cart: store.get("sd_cart", []) };

/* ---------- Render: hero & categories ---------- */
$("#heroArt").innerHTML = lampSVG(byId("my")) + lampSVG(byId("nk")) + lampSVG(byId("an"));
$("#catGrid").innerHTML = CATS.map((c) => `<a class="cat" href="#shop" data-cat="${c.id}"><div class="art">${lampSVG(byId(c.p))}</div><b>${c.name}</b><small>${c.ta}</small></a>`).join("");
$("#chips").innerHTML = [{ id: "all", name: "All" }, ...CATS].map((c) => `<button class="chip" data-cat="${c.id}">${c.name}</button>`).join("");
$("#enqProduct").innerHTML = PRODUCTS.map((p) => `<option>${p.name}</option>`).join("") + "<option>Mixed / multiple designs</option>";
$("#year").textContent = new Date().getFullYear();

/* ---------- Render: product grid ---------- */
function priceBlock(p) {
  const base = p.sizes[0].price;
  if (state.mode === "wholesale") {
    return `<div class="price-row"><span class="price">${inr(base * 0.75)}</span><span class="mrp">${inr(base)}</span><span class="off">25% off</span></div>
      <span class="ws-note">per pc at 50+ · ${inr(base * 0.85)} at 10+ · MOQ 10</span>`;
  }
  const m = mrp(base);
  return `<div class="price-row"><span class="price">${p.sizes.length > 1 ? "from " : ""}${inr(base)}</span><span class="mrp">${inr(m)}</span><span class="off">${Math.round((1 - base / m) * 100)}% off</span></div>`;
}
function renderGrid() {
  const q = state.q.trim().toLowerCase();
  const inH = (s) => state.h === "all" || (state.h === "s" ? s.h <= 8 : state.h === "m" ? s.h >= 9 && s.h <= 15 : s.h >= 16);
  let list = PRODUCTS.filter((p) =>
    (state.cat === "all" || p.cat === state.cat) &&
    p.sizes.some(inH) &&
    (!q || (p.name + " " + p.ta + " " + p.cat + " " + p.desc).toLowerCase().includes(q)));
  const sorters = { pop: (a, b) => a.pop - b.pop, low: (a, b) => a.sizes[0].price - b.sizes[0].price, high: (a, b) => b.sizes[0].price - a.sizes[0].price, new: (a, b) => b.isNew - a.isNew || a.pop - b.pop };
  list.sort(sorters[state.sort]);
  $("#grid").innerHTML = list.map((p) => `
    <article class="card">
      <button class="thumb" data-open="${p.id}" aria-label="View ${p.name}">${p.tag ? `<span class="tag ${p.tag === "New" ? "gold" : ""}">${p.tag}</span>` : ""}${lampSVG(p)}</button>
      <div class="body">
        <h4>${p.name}</h4><p class="ta">${p.ta}</p>
        <div class="rating">★ ${p.rating} <span>(${p.reviews})</span></div>
        ${priceBlock(p)}
        <div class="actions">
          <button class="btn btn-ghost" data-open="${p.id}">${state.mode === "wholesale" ? "Bulk price" : "View"}</button>
          <button class="btn btn-primary" data-quick="${p.id}">Add</button>
        </div>
      </div>
    </article>`).join("");
  $("#empty").hidden = list.length > 0;
  const cat = CATS.find((c) => c.id === state.cat);
  $("#shopTitle").textContent = cat ? cat.name : "All lamps";
  $$(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === state.cat));
  $$(".nav a[data-cat]").forEach((a) => a.classList.toggle("active", a.dataset.cat === state.cat));
}

function setMode(m) {
  state.mode = m; store.set("sd_mode", m);
  $$(".mode").forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
  $("#modeNote").innerHTML = m === "wholesale"
    ? "Wholesale slab rates shown (MOQ 10 pcs, mix designs). Need 200+? <a href='#wholesale'>Ask for a quote</a>."
    : "Retail prices shown. Switch to <b>Wholesale</b> to see bulk slab rates.";
  renderGrid();
}

/* ---------- Modal ---------- */
let cur = null;
function openModal(id) {
  const p = byId(id); cur = { p, si: 0 };
  $("#mArt").innerHTML = lampSVG(p);
  $("#mCat").textContent = CATS.find((c) => c.id === p.cat).name;
  $("#mTitle").textContent = p.name;
  $("#mTa").textContent = p.ta;
  $("#mRating").innerHTML = `★ ${p.rating} <span>(${p.reviews} reviews)</span>`;
  $("#mDesc").textContent = p.desc;
  $("#mSizes").innerHTML = p.sizes.map((s, i) => `<button class="size" data-si="${i}">${s.label}</button>`).join("");
  $("#mQty").value = state.mode === "wholesale" ? 10 : 1;
  updateModal();
  show("#modal");
}
function updateModal() {
  const { p, si } = cur, s = p.sizes[si], q = Math.max(1, +$("#mQty").value || 1);
  const off = SLABS.find((x) => q >= x.min).off, unit = s.price * (1 - off), m = mrp(s.price);
  $$(".size").forEach((b) => b.classList.toggle("active", +b.dataset.si === si));
  $("#mPrice").innerHTML = off
    ? `<span class="price">${inr(unit)}</span><span class="mrp">${inr(s.price)}</span><span class="off">${off * 100}% bulk off</span>`
    : `<span class="price">${inr(s.price)}</span><span class="mrp">${inr(m)}</span><span class="off">${Math.round((1 - s.price / m) * 100)}% off</span>`;
  $("#mSpec").innerHTML = `<span>Height</span><b>${s.h} inch</b><span>Weight</span><b>~${s.g} g</b><span>Material</span><b>Pure brass, ${p.tone === "antique" ? "antique" : "mirror polish"} finish</b><span>Ships in</span><b>2 days (ready stock)</b>`;
  $("#mTiers").innerHTML = [[1, 0], [10, 0.15], [50, 0.25]].map(([n, o], i, a) => {
    const on = q >= n && (!a[i + 1] || q < a[i + 1][0]);
    return `<div class="tier ${on ? "on" : ""}">${n}${a[i + 1] ? "–" + (a[i + 1][0] - 1) : "+"} pcs<b>${inr(s.price * (1 - o))}</b>${o ? o * 100 + "% off" : "retail"}</div>`;
  }).join("");
  $("#mAdd").textContent = `Add to cart · ${inr(unit * q)}`;
  $("#mWa").href = wa(`Hi, I want to order:\n${p.name} (${s.label}) x ${q} pcs\nPrice shown: ${inr(unit)}/pc\nPlease confirm availability.`);
}

/* ---------- Cart ---------- */
function addToCart(id, si, qty) {
  const ex = state.cart.find((l) => l.id === id && l.si === si);
  ex ? (ex.qty += qty) : state.cart.push({ id, si, qty });
  saveCart(); toast(`Added ${qty} × ${byId(id).name}`);
}
function saveCart() { store.set("sd_cart", state.cart); renderCart(); }
function totals() {
  const pcs = state.cart.reduce((a, l) => a + l.qty, 0);
  const sub = state.cart.reduce((a, l) => a + byId(l.id).sizes[l.si].price * l.qty, 0);
  const slab = SLABS.find((x) => pcs >= x.min);
  const disc = sub * slab.off, after = sub - disc;
  const ship = pcs >= 10 ? null : after >= FREE_SHIP_ABOVE || !pcs ? 0 : SHIP_FEE;
  return { pcs, sub, disc, slab, ship, total: after + (ship || 0) };
}
function renderCart() {
  const t = totals();
  $("#cartCount").textContent = t.pcs;
  $("#cartItems").innerHTML = state.cart.length ? state.cart.map((l, i) => {
    const p = byId(l.id), s = p.sizes[l.si];
    return `<div class="line"><div class="mini">${lampSVG(p)}</div>
      <div><b>${p.name}</b><small>${s.label} · ${inr(s.price)}/pc</small>
        <div class="qty"><button data-cq="${i}" data-d="-1">−</button><input value="${l.qty}" data-ci="${i}" type="number" min="1" aria-label="Quantity"><button data-cq="${i}" data-d="1">+</button></div></div>
      <div style="text-align:right"><b>${inr(s.price * l.qty)}</b><button class="rm" data-rm="${i}">Remove</button></div></div>`;
  }).join("") : `<p class="cart-empty">Cart is empty.<br>Add a lamp to get started.</p>`;
  const next = [...SLABS].reverse().find((x) => x.min > t.pcs && x.off > t.slab.off);
  $("#slabHint").innerHTML = !t.pcs ? "" : next
    ? `Add <b>${next.min - t.pcs} more pcs</b> to unlock <b>${next.off * 100}% bulk discount</b>.`
    : t.slab.label;
  $("#cSub").textContent = inr(t.sub);
  $("#cDisc").textContent = t.disc ? "− " + inr(t.disc) : "—";
  $("#cDiscLabel").textContent = t.slab.off ? `Bulk discount (${t.slab.off * 100}%)` : "Bulk discount";
  $("#cShip").textContent = t.ship === null ? "Quoted on transport" : t.ship ? inr(t.ship) : t.pcs ? "Free" : "—";
  $("#cTotal").textContent = inr(t.total);
  const lines = state.cart.map((l) => { const p = byId(l.id), s = p.sizes[l.si]; return `• ${p.name} (${s.label}) x ${l.qty}`; }).join("\n");
  $("#checkoutWa").href = wa(`Hi, I'd like to place this order:\n${lines}\n\nPieces: ${t.pcs}\nSubtotal: ${inr(t.sub)}\nDiscount: ${inr(t.disc)}\nTotal: ${inr(t.total)}${t.ship === null ? " + transport" : ""}\n\nName:\nAddress & pincode:`);
  $("#checkoutWa").toggleAttribute("aria-disabled", !t.pcs);
}

/* ---------- Overlay helpers ---------- */
function show(sel) { $(sel).hidden = false; $("#overlay").hidden = false; document.body.style.overflow = "hidden"; }
function hideAll() { ["#modal", "#drawer", "#overlay"].forEach((s) => ($(s).hidden = true)); document.body.style.overflow = ""; }

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open],[data-quick],[data-cat],[data-close],[data-si],[data-q],[data-cq],[data-rm],[data-mode],[data-setmode]");
  if (!t) return;
  const d = t.dataset;
  if (d.open) openModal(d.open);
  else if (d.quick) addToCart(d.quick, 0, state.mode === "wholesale" ? 10 : 1);
  else if (d.cat) { state.cat = d.cat; renderGrid(); $("#nav").classList.remove("open"); }
  else if ("close" in d) hideAll();
  else if (d.si) { cur.si = +d.si; updateModal(); }
  else if (d.q) { $("#mQty").value = Math.max(1, (+$("#mQty").value || 1) + +d.q); updateModal(); }
  else if (d.cq) { const l = state.cart[+d.cq]; l.qty = Math.max(1, l.qty + +d.d); saveCart(); }
  else if (d.rm) { state.cart.splice(+d.rm, 1); saveCart(); }
  else if (d.mode) setMode(d.mode);
  else if (d.setmode) setMode(d.setmode);
});
$("#cartItems").addEventListener("change", (e) => {
  if (e.target.dataset.ci == null) return;
  state.cart[+e.target.dataset.ci].qty = Math.max(1, +e.target.value || 1); saveCart();
});
$("#overlay").addEventListener("click", hideAll);
document.addEventListener("keydown", (e) => e.key === "Escape" && hideAll());
$("#mQty").addEventListener("input", updateModal);
$("#mAdd").addEventListener("click", () => { addToCart(cur.p.id, cur.si, Math.max(1, +$("#mQty").value || 1)); hideAll(); });
$("#cartBtn").addEventListener("click", () => show("#drawer"));
$("#checkoutWa").addEventListener("click", (e) => { if (!state.cart.length) { e.preventDefault(); toast("Cart is empty"); } });
$("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
$("#searchInput").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
$("#searchInput").addEventListener("keydown", (e) => e.key === "Enter" && $("#shop").scrollIntoView());
$("#heightFilter").addEventListener("change", (e) => { state.h = e.target.value; renderGrid(); });
$("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
$("#waFloat").href = wa("Hi, I have a question about your brass lamps.");

$("#enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const msg = `*Wholesale enquiry*\nName: ${f.name}\nBusiness: ${f.biz || "-"}\nPhone: ${f.phone}\nCity: ${f.city}\nBuyer type: ${f.type}\nProduct: ${f.product}\nQuantity: ${f.qty} pcs\nNotes: ${f.notes || "-"}`;
  const link = wa(msg);
  const w = window.open(link, "_blank", "noopener");
  $("#formMsg").innerHTML = `${w ? "Opening WhatsApp…" : "Enquiry ready."} <a href="${link}" target="_blank" rel="noopener">Tap here to send it on WhatsApp</a>.`;
});

// rotating announcement
const notes = ["Free shipping on retail orders above ₹1,999", "Wholesale: 15% off on 10+ pcs, 25% off on 50+ pcs", "Karthigai Deepam agal vilakku now in stock", "Custom name engraving for temples and gifting"];
let ni = 0; setInterval(() => ($("#announceText").textContent = notes[++ni % notes.length]), 4000);

setMode(state.mode);
renderCart();
