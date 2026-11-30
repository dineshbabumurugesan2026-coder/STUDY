/* Admin page. Every value from the server is written with textContent, never innerHTML. */
const API = "/api/v1";
const $ = (s) => document.querySelector(s);
const inr = (paise) => "₹" + Math.round(paise / 100).toLocaleString("en-IN");
const when = (iso) => (iso ? new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "");

function cookie(name) {
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : "";
}

/** fetch with the session cookie and the CSRF header on every write. */
async function call(method, path, body) {
  const headers = { "Content-Type": "application/json" };
  if (method !== "GET") {
    if (!cookie("XSRF-TOKEN")) await fetch(API + "/admin/csrf", { credentials: "same-origin" });
    headers["X-XSRF-TOKEN"] = cookie("XSRF-TOKEN");
  }
  const res = await fetch(API + path, { method, headers, credentials: "same-origin", body: body === undefined ? undefined : JSON.stringify(body) });
  if (res.status === 401) { showLogin(); throw new Error("Your session ended. Log in again."); }
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new Error((data && data.detail) || `Request failed (${res.status})`);
  return data;
}

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function row(cells) {
  const tr = document.createElement("tr");
  cells.forEach((c) => { const td = c instanceof Node ? (c.tagName === "TD" ? c : wrap(c)) : el("td", c); tr.append(td); });
  return tr;
}
function wrap(node) { const td = document.createElement("td"); td.append(node); return td; }
function setMsg(id, text, ok) { const m = $(id); m.textContent = text; m.className = "msg " + (ok ? "ok" : "bad"); }

/* ---------- login ---------- */
function showLogin() {
  $("#appView").hidden = true; $("#loginView").hidden = false; $("#logout").hidden = true; $("#who").textContent = "";
}
function showApp(me) {
  $("#loginView").hidden = true; $("#appView").hidden = false; $("#logout").hidden = false;
  $("#who").textContent = `Logged in as ${me.username}`;
  $("#tfaWarn").hidden = me.twoFactor;
  $("#tfaState").textContent = me.twoFactor ? "On. You need the code from your phone to log in." : "Off. Anyone with the password can log in.";
  $("#tfaStart").hidden = me.twoFactor;
  loadOrders();
}

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await fetch(API + "/admin/csrf", { credentials: "same-origin" });
    const me = await call("POST", "/admin/session", { username: $("#lUser").value, password: $("#lPass").value, code: $("#lCode").value });
    $("#lPass").value = ""; $("#lCode").value = ""; setMsg("#loginMsg", "", true);
    showApp(me);
  } catch (err) { setMsg("#loginMsg", err.message, false); }
});
$("#logout").addEventListener("click", async () => { try { await call("DELETE", "/admin/session"); } catch {} showLogin(); });

/* ---------- tabs ---------- */
const loaders = { orders: loadOrders, enquiries: loadEnquiries, stock: loadStock, security: () => {}, activity: loadActivity };
document.querySelector(".tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-tab]"); if (!b) return;
  document.querySelectorAll(".tabs button").forEach((x) => x.setAttribute("aria-selected", x === b));
  document.querySelectorAll(".tab").forEach((t) => (t.hidden = t.id !== "tab-" + b.dataset.tab));
  loaders[b.dataset.tab]();
});

/* ---------- orders ---------- */
const NEXT = { NEW: ["CONFIRMED", "PAID", "CANCELLED"], CONFIRMED: ["PAID", "DISPATCHED", "CANCELLED"], PAID: ["DISPATCHED", "CANCELLED"], DISPATCHED: ["DELIVERED"], DELIVERED: [], CANCELLED: [] };
let page = 0;
async function loadOrders() {
  const tb = $("#oTable tbody");
  try {
    const st = $("#oStatus").value;
    const d = await call("GET", `/admin/orders?page=${page}&size=25${st ? "&status=" + st : ""}`);
    tb.replaceChildren(...d.items.map((o) => {
      const who = el("td"); who.append(el("span", o.name), el("small", o.phone), el("small", `${o.address}, ${o.city} ${o.pincode}`));
      if (o.notes) who.append(el("small", "Note: " + o.notes));
      const items = el("td"); o.lines.forEach((l) => items.append(el("small", `${l.quantity} × ${l.product} ${l.heightIn}″` + (l.readyQuantity < l.quantity ? ` (${l.quantity - l.readyQuantity} to make)` : ""))));
      const total = el("td", inr(o.totalPaise) + (o.shippingQuoted ? "" : " + transport"), "num");
      const acts = el("td");
      NEXT[o.status].forEach((n) => {
        const b = el("button", n.toLowerCase(), n === "CANCELLED" ? "ghost" : "");
        b.type = "button";
        b.addEventListener("click", async () => {
          if (n === "CANCELLED" && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "tap again to cancel"; return; }
          b.disabled = true;
          try { await call("PATCH", `/admin/orders/${encodeURIComponent(o.code)}/status`, { status: n }); loadOrders(); }
          catch (err) { alertRow(b, err.message); }
        });
        acts.append(b);
      });
      return row([o.code, when(o.createdAt), who, items, total, el("span", o.status, "pill " + o.status), acts]);
    }));
    $("#oCount").textContent = `${d.total} order${d.total === 1 ? "" : "s"}`;
    $("#oPage").textContent = d.pages ? `Page ${page + 1} of ${d.pages}` : "";
    $("#oPrev").disabled = page === 0; $("#oNext").disabled = page + 1 >= d.pages;
  } catch (err) { tb.replaceChildren(row([err.message])); }
}
function alertRow(node, text) { const s = el("small", text); s.style.color = "var(--bad)"; node.parentElement.append(s); }
$("#oStatus").addEventListener("change", () => { page = 0; loadOrders(); });
$("#oReload").addEventListener("click", loadOrders);
$("#oPrev").addEventListener("click", () => { page = Math.max(0, page - 1); loadOrders(); });
$("#oNext").addEventListener("click", () => { page++; loadOrders(); });

/* ---------- enquiries ---------- */
async function loadEnquiries() {
  const tb = $("#eTable tbody");
  try {
    const list = await call("GET", "/admin/enquiries");
    tb.replaceChildren(...list.map((q) => {
      const who = el("td"); who.append(el("span", q.name), el("small", q.business || ""), el("small", `${q.phone} · ${q.city}`), el("small", q.buyerType));
      const sel = el("select");
      ["NEW", "CONTACTED", "QUOTED", "WON", "LOST"].forEach((s) => { const o = el("option", s); o.selected = s === q.status; sel.append(o); });
      sel.setAttribute("aria-label", "Status");
      sel.addEventListener("change", async () => {
        try { await call("PATCH", `/admin/enquiries/${q.id}/status`, { status: sel.value }); } catch (err) { alertRow(sel, err.message); }
      });
      return row([when(q.createdAt), who, `${q.quantity} pcs ${q.productSlug || ""} ${q.heightIn ? q.heightIn + "″" : ""}`, q.notes || "", sel]);
    }));
  } catch (err) { tb.replaceChildren(row([err.message])); }
}

/* ---------- stock and prices ---------- */
async function loadStock() {
  const tb = $("#sTable tbody");
  try {
    const list = await call("GET", "/admin/sizes");
    tb.replaceChildren(...list.map((s) => {
      const price = el("input"); price.type = "number"; price.min = "1"; price.step = "1"; price.value = Math.round(s.pricePaise / 100);
      price.setAttribute("aria-label", `Price for ${s.product} ${s.heightIn} inch`);
      const stock = el("input"); stock.type = "number"; stock.min = "0"; stock.value = s.stock;
      stock.setAttribute("aria-label", `Stock for ${s.product} ${s.heightIn} inch`);
      const active = el("input"); active.type = "checkbox"; active.checked = s.active; active.style.minWidth = "auto";
      active.setAttribute("aria-label", "On sale");
      let version = s.version;
      const save = el("button", "Save"); save.type = "button";
      save.addEventListener("click", async () => {
        save.disabled = true;
        try {
          const r = await call("PUT", `/admin/sizes/${s.id}`, { pricePaise: Math.round(+price.value * 100), stock: +stock.value, active: active.checked, version });
          version = r.version; save.textContent = "Saved";
          setTimeout(() => (save.textContent = "Save"), 1500);
        } catch (err) { alertRow(save, err.message); }
        save.disabled = false;
      });
      return row([s.product, `${s.heightIn}″`, el("td", `${s.weightG} g`, "num"), price, stock, active, save]);
    }));
  } catch (err) { tb.replaceChildren(row([err.message])); }
}

/* ---------- security ---------- */
$("#tfaStart").addEventListener("click", async () => {
  try {
    const r = await call("POST", "/admin/totp/setup");
    const secret = new URL(r.otpauthUri.replace("otpauth://", "https://x/")).searchParams.get("secret");
    $("#tfaKey").textContent = secret.replace(/(.{4})/g, "$1 ").trim();
    $("#tfaSetup").hidden = false; $("#tfaStart").hidden = true;
  } catch (err) { setMsg("#tfaMsg", err.message, false); }
});
$("#tfaForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const me = await call("POST", "/admin/totp/confirm", { code: $("#tfaCode").value });
    $("#tfaSetup").hidden = true; $("#tfaKey").textContent = "";
    setMsg("#tfaMsg", "Two-factor login is on.", true); showApp(me);
  } catch (err) { setMsg("#tfaMsg", err.message, false); }
});
$("#pwForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await call("POST", "/admin/password", { current: $("#pwCur").value, next: $("#pwNew").value });
    e.target.reset(); setMsg("#pwMsg", "Password changed.", true);
  } catch (err) { setMsg("#pwMsg", err.message, false); }
});

/* ---------- activity ---------- */
async function loadActivity() {
  const tb = $("#aTable tbody");
  try {
    const list = await call("GET", "/admin/audit?limit=200");
    tb.replaceChildren(...list.map((a) => row([when(a.at), a.actor, a.action, a.target || "", a.detail || ""])));
  } catch (err) { tb.replaceChildren(row([err.message])); }
}

/* ---------- start: already logged in? ---------- */
call("GET", "/admin/me").then(showApp).catch(showLogin);
