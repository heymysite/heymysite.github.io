(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const store = {get: k => { try { return sessionStorage.getItem(k) || ""; } catch { return ""; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }};

/* ---------- Trades ---------- */
const hair = () => {
  const c = ["#3B1638", "#6B2A4F", "#C4506B", "#E9A13B", "#F3C27A"], n = 34;
  return `<svg viewBox="0 0 320 386" preserveAspectRatio="xMaxYMid slice" fill="none">` + Array.from({length: n}, (_, i) => {
    const t = i / (n - 1), a = 96 + t * 200;
    return `<path d="M${a + 40} -10C${a + 110 - 50 * t} 100 ${a - 110 + 30 * t} 170 ${a - 10} 245S${a + 70 - 90 * t} 350 ${a - 90 + 60 * t} 400" stroke="${c[Math.min(4, Math.floor((t * .92 + (i % 3) * .04) * 5))]}" stroke-width="${3 + i * 7 % 4}"/>`;
  }).join("") + "</svg>";
};
const pipe = `<svg viewBox="60 0 400 482" preserveAspectRatio="xMidYMid slice" fill="none"><path d="M150-20V190Q150 230 190 230H340Q380 230 380 270V600" stroke="#7F3A18" stroke-width="58"/><path d="M150-20V190Q150 230 190 230H340Q380 230 380 270V600" stroke="#B4592B" stroke-width="46"/><path d="M136-20V192M196 217H338M367 272V600" stroke="#EBA57B" stroke-width="7" stroke-linecap="round"/><g fill="#8E4520"><rect x="112" y="150" width="76" height="26" rx="5"/><rect x="186" y="192" width="26" height="76" rx="5"/><rect x="318" y="192" width="26" height="76" rx="5"/><rect x="342" y="270" width="76" height="26" rx="5"/></g><g transform="translate(265 230)"><rect x="-34" y="-37" width="68" height="74" rx="9" fill="#C9D3DA"/><rect x="-9" y="-84" width="18" height="50" fill="#93A3AF"/><rect x="-70" y="-104" width="140" height="28" rx="14" fill="#123A63"/></g></svg>`;
const car = `<svg viewBox="0 -305 760 917" preserveAspectRatio="xMidYMid meet"><path d="M40 190c0-34 14-46 52-52l92-14c42-42 82-66 150-66h84c62 0 102 26 146 68l84 14c40 8 58 24 58 56v14c0 10-8 18-18 18H58c-10 0-18-8-18-18z" fill="#C8321F"/><path d="M222 124c30-28 62-42 112-42h18v42zM374 82h42c44 0 74 14 106 42H374z" fill="#E9EAE6"/><path d="M362 130v90M414 150h34M250 150h34" stroke="#8E1F12" stroke-width="6" stroke-linecap="round"/><path d="M674 156h28v20h-22z" fill="#FFF3C4"/><g fill="#2C3033"><circle cx="186" cy="226" r="52"/><circle cx="566" cy="226" r="52"/></g><g fill="#E9EAE6"><circle cx="186" cy="226" r="25"/><circle cx="566" cy="226" r="25"/></g></svg>`;
const trades = {
  plumber: {word: "plumbing", work: "home repair", name: "Harbor Street Plumbing", demo: "Miller Plumbing", face: "700 1em BarlowSC,sans-serif", hs: "5em", bg: "#E3EEF6", bar: "#fff", ink: "#123A63", accent: "#B4592B", on: "#fff", round: ".4em", head: ["Water where it", "shouldn’t be?"], btn: "Call (401) 555-0142", hours: "Open today until 6 pm", price: [["Leaking pipe", "from $120"], ["Blocked drain", "from $140"], ["Water heater", "from $180"]], art: pipe},
  salon: {word: "hair salon", work: "hair and beauty", name: "Juniper Hair Room", demo: "Rosa’s Hair Room", face: "400 1em Yeseva,serif", hs: "5em", bg: "#E8DDF0", bar: "#E8DDF0", ink: "#3B1638", accent: "#3B1638", on: "#fff", round: "9em", head: ["Hair that still", "looks good in", "week six"], btn: "Book a visit", hours: "Open today until 7 pm", price: [["Cut and finish", "$65"], ["Root color", "$95"], ["Blow-dry", "$45"]], art: hair()},
  auto: {word: "auto repair", work: "auto repair", name: "Northside Auto Repair", demo: "Eastside Auto", face: "800 1em SairaXC,sans-serif", hs: "7.8em", bg: "#FFC61A", bar: "#FFC61A", ink: "#2C3033", accent: "#2C3033", on: "#fff", round: ".25em", head: ["What’s that", "noise?"], btn: "Call the shop", hours: "Open today until 6 pm", price: [["Brake pads", "from $150"], ["Oil and filter", "from $75"], ["Warning light", "$60"]], art: car}
};
// Every sample: group, kind of business, name. The drawn scene knows three of them; the rest borrow the nearest.
const samples = {"barber":["beauty","Barber shop","Ninth Street Barbers"],"nails":["beauty","Nail salon","Pinky Promise Nails"],"tacos":["food","Mexican restaurant","Taqueria La Esquina"],"electrician":["home","Electrician","Brightline Electric"],"gym":["beauty","Gym","Iron Avenue Gym"],"dental":["beauty","Dentist","Maple Row Dental"],"garden":["home","Landscaping","Fernhill Gardens"],"tailor":["pro","Tailor","Chalk and Needle Tailoring"],"party":["pro","Party and events","Big Yes Events"],"builder":["home","Builder","Stonebridge Builders"],"spa":["beauty","Spa and massage","Still Hour Spa"],"detailing":["auto","Car wash and detailing","Tidewater Auto Detail"],"bakery":["food","Bakery","Blue Door Bakery"],"tattoo":["beauty","Tattoo and piercing","Thorn and Swallow Tattoo"],"painting":["home","Painter","Second Coat Painting"],"pets":["pro","Pet groomer","Muddy Paws Grooming"],"cafe":["food","Coffee shop","Corner Table Coffee"],"law":["pro","Law firm","Alder and Finch Law"],"cleaning":["home","Home cleaning","Lemon Corner Cleaning"],"handyman":["home","Handyman","Saturday List Handyman"],"music":["pro","Music school","Little Octave Music School"],"auto":["auto","Auto repair","Northside Auto Repair"],"salon":["beauty","Hair salon","Juniper Hair Room"],"plumber":["home","Plumber","Harbor Street Plumbing"]};
const drawn = t => trades[t] ? t : ({beauty: "salon", auto: "auto"})[samples[t]?.[0]] || "plumber";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

/* ---------- The website that comes apart ---------- */
function Scene(host) {
  host.innerHTML = `<div class="rig">${["base", "art", "hours", "price", "btn", "head", "bar"].map((k, i) => `<div class="lay l-${k}" style="--z:${i}"></div>`).join("")}</div>`;
  const rig = $(".rig", host), lay = k => $(".l-" + k, host);
  let trade = "plumber";
  const api = {
    paint(t, name) {
      const d = trades[trade = t], s = rig.style;
      for (const [k, v] of [["--bg", d.bg], ["--bar", d.bar], ["--ink", d.ink], ["--accent", d.accent], ["--onaccent", d.on], ["--round", d.round], ["--face", d.face], ["--hs", d.hs]]) s.setProperty(k, v);
      lay("art").innerHTML = d.art;
      lay("bar").innerHTML = `<div><b></b><span>Prices &nbsp; Hours</span></div>`;
      lay("head").innerHTML = `<div>${d.head.map(l => `<span>${l}</span>`).join("")}</div>`;
      lay("btn").innerHTML = `<div>${d.btn}</div>`;
      lay("hours").innerHTML = `<div><i></i>${d.hours}</div>`;
      lay("price").innerHTML = `<div>${d.price.map(([a, b]) => `<p>${a}<b>${b}</b></p>`).join("")}</div>`;
      api.name(name);
    },
    name(n) { $("b", lay("bar")).textContent = n || trades[trade].name; },
    apart(v) { rig.style.setProperty("--e", v); },
    swap(t, name) {
      if (calm) return api.paint(t, name);
      api.apart(1); clearTimeout(api.t);
      api.t = setTimeout(() => { api.paint(t, name); api.t = setTimeout(() => api.apart(0), 160); }, 520);
    },
    pick(k) {
      host.classList.toggle("pick", !!k);
      $$(".lay", host).forEach(l => l.classList.toggle("on", l.classList.contains("l-" + k)));
    }
  };
  if (!calm && matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => {
    rig.style.setProperty("--ry", (e.clientX / innerWidth * 2 - 1).toFixed(3));
    rig.style.setProperty("--rx", (e.clientY / innerHeight * 2 - 1).toFixed(3));
  }, {passive: true});
  return api;
}

/* ---------- Real sample pages inside frames ---------- */
const url = (t, name, city) => {
  const q = new URLSearchParams();
  if (name) q.set("name", name);
  if (city) q.set("city", city);
  return `/samples/${t}/` + (q.size ? "?" + q : "");
};
function fit(box, f, w, h) {
  const k = box.clientWidth / w;
  box.style.height = h * k + "px";
  f.style.width = w + "px"; f.style.height = h + "px"; f.style.transform = `scale(${k})`;
}
const live = [];
$$("[data-frame]").forEach(box => {
  const phone = box.dataset.as === "phone", w = phone ? 390 : 1280, h = phone ? 780 : 800;
  const f = Object.assign(document.createElement("iframe"), {title: `${samples[box.dataset.frame][1]} sample`, tabIndex: -1});
  box.append(f);
  new ResizeObserver(() => box.clientWidth && fit(box, f, w, h)).observe(box);
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting && box.clientWidth) { f.src = url(box.dataset.frame, store.get("name")); live.push({box, f}); o.disconnect(); }
  }, {rootMargin: "100% 0px"}).observe(box);
});
// Scrolling our page scrolls the sample inside its frame.
function runFrames() {
  for (const {box, f} of live) {
    const r = box.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const panel = box.closest("[data-track]"), t = (panel || box).getBoundingClientRect();
    const p = panel ? clamp(-t.top / Math.max(1, t.height - innerHeight)) : clamp((innerHeight * .72 - t.top) / (innerHeight * .95));
    try { const d = f.contentDocument.scrollingElement; d.scrollTop = p * (d.scrollHeight - d.clientHeight); } catch {}
  }
}

/* ---------- Header ---------- */
const head = $(".head"), menu = $(".menu");
menu.addEventListener("click", () => {
  const on = head.classList.toggle("on");
  menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu";
  document.documentElement.style.overflow = on ? "hidden" : "";
});
addEventListener("keydown", e => e.key === "Escape" && head.classList.contains("on") && (menu.click(), menu.focus()));
let last = 0, tick = false, slide = null;
const onScroll = () => {
  tick = false;
  const y = scrollY;
  if (Math.abs(y - last) > 6) { head.classList.toggle("away", y > last && y > 160); last = y; }
  if (!calm) runFrames();
  parts && parts();
  slide && slide();
};
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, {passive: true});

/* ---------- Contact buttons ---------- */
const c = window.HEYMYSITE || {};
$$("[data-ways]").forEach(box => {
  [c.email && ["Email " + c.email, "mailto:" + c.email], c.whatsapp && ["Message us on WhatsApp", "https://wa.me/" + c.whatsapp], c.instagram && ["Find us on Instagram", "https://instagram.com/" + c.instagram]]
    .filter(Boolean).forEach(([t, href]) => box.append(Object.assign(document.createElement("a"), {className: "btn line", textContent: t, href})));
});

/* ---------- Choice buttons ---------- */
function choice(box, fn) {
  const bs = $$("button", box);
  const set = v => bs.forEach(b => b.setAttribute("aria-pressed", b.value === v));
  bs.forEach(b => b.addEventListener("click", () => { set(b.value); fn(b.value); }));
  return set;
}

/* ---------- Home: type a name, watch it land on the site ---------- */
const hero = $("[data-hero]");
if (hero) {
  const s = Scene($(".scene", hero)), input = $("input", hero), form = $("form", hero), apart = $(".apart", hero);
  let trade = drawn(store.get("trade")), used = !!store.get("name"), open = false, timers = [];
  input.value = store.get("name");
  s.paint(trade, input.value);
  const set = choice($(".pick-row", hero), t => { stop(); go(t); });
  function go(t) { if (t === trade) return; trade = t; set(t); store.set("trade", t); together(); s.swap(t, input.value); }
  function together() { open = false; apart.textContent = "Take it apart"; }
  function stop() { used = true; timers.forEach(clearTimeout); input.placeholder = "Type it here"; if (!input.value) s.name(""); }
  set(trade);
  if (!calm) { s.apart(1); setTimeout(() => s.apart(0), 450); }
  input.addEventListener("focus", stop);
  input.addEventListener("input", () => { store.set("name", input.value.trim()); s.name(input.value.trim()); });
  form.addEventListener("submit", e => { e.preventDefault(); location.href = url(trade, input.value.trim()); });
  apart.addEventListener("click", () => { stop(); open = !open; s.apart(+open); apart.textContent = open ? "Put it back together" : "Take it apart"; });
  // Shows itself once, one round through the three trades, then rests.
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  function show(i) {
    const t = ["plumber", "salon", "auto"][i], name = trades[t].demo;
    if (t !== trade) go(t);
    [...name].forEach((_, n) => later(() => { const part = name.slice(0, n + 1); input.placeholder = part; s.name(part); }, 900 + n * 75));
    if (i < 2) later(() => show(i + 1), 5200);
  }
  if (!used && !calm && trade === "plumber") later(() => show(0), 900);
}

/* ---------- Services: one part at a time ---------- */
let parts = null;
const list = $("[data-parts]");
if (list) {
  const s = Scene($(".scene", list)), items = $$("li", list);
  let now;
  s.paint(drawn(store.get("trade")), store.get("name"));
  parts = () => {
    const mid = innerHeight * (innerWidth > 820 ? .5 : .7);
    const i = items.reduce((b, el, n) => { const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); return d < b[1] ? [n, d] : b; }, [0, 1e9])[0];
    if (i === now) return;
    now = i;
    items.forEach((el, n) => el.classList.toggle("on", n === i));
    const k = items[i].dataset.part;
    s.apart(k ? 1 : 0); s.pick(k);
  };
  parts();
}

/* ---------- Work: full-size try-out ---------- */
const tool = $("[data-tool]");
if (tool) {
  const name = $("#t-name"), city = $("#t-city"), box = $(".stage .frame", tool), stage = $(".stage", tool), f = $("iframe", box), say = $(".bar span", tool), openIt = $(".bar a", tool), copy = $("[data-copy]", tool), kind = $("#t-trade"), ids = $$("option", kind).map(o => o.value);
  let trade = samples[store.get("trade")] ? store.get("trade") : "barber", phone = innerWidth < 700;
  name.value = store.get("name"); city.value = store.get("city");
  const here = () => url(trade, name.value.trim(), city.value.trim());
  const text = () => { say.textContent = name.value.trim() || samples[trade][2]; openIt.href = here(); copy.textContent = "Copy this link"; };
  const size = () => { stage.classList.toggle("phone", phone); phone ? fit(box, f, 390, 720) : fit(box, f, 1280, 760); };
  const load = () => { f.src = here(); text(); };
  const pick = t => { kind.value = trade = t; store.set("trade", t); load(); };
  kind.value = trade;
  kind.addEventListener("change", () => pick(kind.value));
  $("[data-next]", tool).addEventListener("click", () => pick(ids[(ids.indexOf(trade) + 1) % ids.length]));
  choice($("[data-device]", tool), d => { phone = d === "phone"; size(); })(phone ? "phone" : "computer");
  const send = () => { store.set("name", name.value.trim()); store.set("city", city.value.trim()); f.contentWindow.postMessage({name: name.value, city: city.value}, location.origin); text(); };
  name.addEventListener("input", send); city.addEventListener("input", send);
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(new URL(here(), location.href).href); copy.textContent = "Link copied"; }
    catch { copy.textContent = "Open it and copy the address"; }
  });
  new ResizeObserver(size).observe(box);
  size(); load();
}

/* ---------- Contact: the letter writes itself ---------- */
const form = $("[data-letter]");
if (form) {
  const f = form.elements, body = $(".letter .body"), say = $(".say");
  let trade = store.get("trade") || "";
  f.name.value = store.get("name"); f.city.value = store.get("city");
  f.trade.value = samples[trade] ? trade : "";
  trade = f.trade.value;
  const parts = () => {
    const n = f.name.value.trim(), ct = f.city.value.trim(), m = f.more.value.trim(), w = samples[trade]?.[1].toLowerCase();
    return ["Hi HeyMySite,\n\nMy business is called ", [n || "…"], ".", ...(w ? [" Kind of business: ", [w], ct ? ", in " : ".", ...(ct ? [[ct], "."] : [])] : ct ? [" We are in ", [ct], "."] : []), ...(m ? ["\n\n", [m]] : []), "\n\nPlease send me a sample website."];
  };
  const plain = () => parts().flat().join("");
  function write() {
    trade = f.trade.value;
    body.innerHTML = parts().map(p => Array.isArray(p) ? `<mark>${esc(p[0])}</mark>` : esc(p)).join("");
    say.textContent = "";
  }
  form.addEventListener("input", write);
  form.addEventListener("submit", e => e.preventDefault());
  $$("[data-send]").forEach(b => b.addEventListener("click", async () => {
    if (!f.name.value.trim()) { say.textContent = "Add your business name first."; f.name.focus(); return; }
    const sub = "Website for " + f.name.value.trim(), q = encodeURIComponent;
    if (b.dataset.send === "app") location.href = `mailto:${c.email}?subject=${q(sub)}&body=${q(plain())}`;
    if (b.dataset.send === "gmail") open(`https://mail.google.com/mail/?view=cm&fs=1&to=${q(c.email)}&su=${q(sub)}&body=${q(plain())}`, "_blank", "noopener");
    if (b.dataset.send === "copy") {
      try { await navigator.clipboard.writeText(plain()); say.textContent = `Copied. Paste it into an email to ${c.email}`; }
      catch { say.textContent = `Select the text above and send it to ${c.email}`; }
    }
  }));
  $(".letter .to").textContent = "To: " + (c.email || "");
  write();
}

/* ---------- Sample cards: filter, your name in the links, and a live page under the mouse ---------- */
const named = () => $$("a[data-id]").forEach(a => a.href = url(a.dataset.id, store.get("name"), store.get("city")));
named(); addEventListener("pageshow", named); document.addEventListener("input", () => setTimeout(named));
const cards = $(".cards");
if (cards) {
  const all = $$(".card", cards), pattern = ["wide", "slim", "half", "half", "slim", "wide"];
  choice($("[data-filter]"), g => {
    const seen = all.filter(c => !(c.hidden = !!g && c.dataset.group !== g));
    seen.forEach((c, i) => {
      c.classList.remove("wide", "slim", "half", "full");
      c.classList.add(i === seen.length - 1 && i % 2 === 0 ? "full" : pattern[i % 6]);
    });
  })("");
  if (!calm && matchMedia("(hover:hover) and (min-width:1000px)").matches) all.forEach(c => {
    const pic = $(".pic", c); let t, f;
    c.addEventListener("pointerenter", () => t = setTimeout(() => {
      if (c.classList.contains("slim")) return;
      const box = $(".d", pic), k = box.clientWidth / 1280;
      f = Object.assign(document.createElement("iframe"), {tabIndex: -1, title: samples[c.dataset.id][1] + " sample", src: url(c.dataset.id, store.get("name"), store.get("city"))});
      f.style.cssText = `width:1280px;height:${box.clientHeight / k}px;transform:scale(${k});left:${box.offsetLeft}px;top:${box.offsetTop}px`;
      f.addEventListener("load", () => f && f.classList.add("on"));
      pic.append(f);
    }, 220));
    c.addEventListener("pointerleave", () => { clearTimeout(t); f && f.remove(); f = null; });
  });
}

/* ---------- Home: the wall of samples slides as you scroll ---------- */
const wall = $("[data-wall]");
if (wall && !calm) {
  const rows = $$(".wrow", wall);
  slide = () => {
    const r = wall.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
    rows.forEach((el, i) => { const room = el.scrollWidth - innerWidth; el.style.transform = `translateX(${-(i % 2 ? 1 - p : p) * room}px)`; });
  };
}

/* ---------- The logo as loose dots ---------- */
const cv = $("[data-dots]");
if (cv) {
  const x = cv.getContext("2d"), img = new Image();
  let dots = [], W, H, D, run = false, m = {x: -1e4, y: -1e4};
  img.onload = () => { build(); new ResizeObserver(build).observe(cv); new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run) loop(); }).observe(cv); };
  img.src = "/assets/logo-light.svg";
  function build() {
    if (cv.clientWidth === W && cv.clientHeight === H) return;
    W = cv.clientWidth; H = cv.clientHeight; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D;
    const w = Math.min(W * .84, 1120), h = w * 255 / 950.5, step = w < 500 ? 5 : 9, o = document.createElement("canvas");
    o.width = w; o.height = h; const g = o.getContext("2d", {willReadFrequently: true}); g.drawImage(img, 0, 0, w, h);
    const px = g.getImageData(0, 0, o.width, o.height), old = dots; dots = [];
    for (let j = step / 2; j < h; j += step) for (let i = step / 2; i < w; i += step) {
      const k = ((j | 0) * o.width + (i | 0)) * 4;
      if (i >= o.width || j >= o.height || px.data[k + 3] < 128) continue;
      const p = old[dots.length];
      dots.push({hx: (W - w) / 2 + i, hy: (H - h) / 2 + j, x: p ? p.x : calm ? (W - w) / 2 + i : Math.random() * W, y: p ? p.y : calm ? (H - h) / 2 + j : Math.random() * H, vx: 0, vy: 0, r: step * (.34 + .2 * Math.random()), g: px.data[k] < 180, d: .02 + Math.random() * .035});
    }
    draw();
  }
  function draw() {
    x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
    for (const g of [false, true]) {
      x.fillStyle = g ? "#6FD6A9" : "#F4F7F5"; x.beginPath();
      for (const p of dots) if (p.g === g) { x.moveTo(p.x + p.r, p.y); x.arc(p.x, p.y, p.r, 0, 7); }
      x.fill();
    }
  }
  function loop() {
    if (!run || calm) return draw();
    const R = Math.min(150, W * .16);
    for (const p of dots) {
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1;
      if (d < R) { const f = (1 - d / R) * 3.4; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx = (p.vx + (p.hx - p.x) * p.d) * .84; p.vy = (p.vy + (p.hy - p.y) * p.d) * .84;
      p.x += p.vx; p.y += p.vy;
    }
    draw(); requestAnimationFrame(loop);
  }
  const at = e => { const r = cv.getBoundingClientRect(); m = {x: e.clientX - r.left, y: e.clientY - r.top}; };
  cv.addEventListener("pointermove", at); cv.addEventListener("pointerdown", at);
  cv.addEventListener("pointerleave", () => m = {x: -1e4, y: -1e4});
}
onScroll();
})();
