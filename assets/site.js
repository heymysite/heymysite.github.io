(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, wide = matchMedia("(min-width:901px)");
if (calm) document.documentElement.classList.add("calm");
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const store = {get: k => { try { return sessionStorage.getItem(k) || ""; } catch { return ""; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }};
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

// Every sample: group, kind of business, name.
const samples = {"barber":["beauty","Barber shop","Ninth Street Barbers"],"nails":["beauty","Nail salon","Pinky Promise Nails"],"tacos":["food","Mexican restaurant","Taqueria La Esquina"],"electrician":["home","Electrician","Brightline Electric"],"gym":["beauty","Gym","Iron Avenue Gym"],"dental":["beauty","Dentist","Maple Row Dental"],"garden":["home","Landscaping","Fernhill Gardens"],"tailor":["pro","Tailor","Chalk and Needle Tailoring"],"party":["pro","Party and events","Big Yes Events"],"builder":["home","Builder","Stonebridge Builders"],"spa":["beauty","Spa and massage","Still Hour Spa"],"detailing":["auto","Car wash and detailing","Tidewater Auto Detail"],"bakery":["food","Bakery","Blue Door Bakery"],"tattoo":["beauty","Tattoo and piercing","Thorn and Swallow Tattoo"],"painting":["home","Painter","Second Coat Painting"],"pets":["pro","Pet groomer","Muddy Paws Grooming"],"cafe":["food","Coffee shop","Corner Table Coffee"],"law":["pro","Law firm","Alder and Finch Law"],"cleaning":["home","Home cleaning","Lemon Corner Cleaning"],"handyman":["home","Handyman","Saturday List Handyman"],"music":["pro","Music school","Little Octave Music School"],"auto":["auto","Auto repair","Northside Auto Repair"],"salon":["beauty","Hair salon","Juniper Hair Room"],"plumber":["home","Plumber","Harbor Street Plumbing"]};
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

const sign = (host, text) => { const b = $(".sg b", host); b.textContent = text; b.parentNode.style.setProperty("--len", Math.max(9, text.length)); };

/* ---------- Header ---------- */
const head = $(".head"), menu = $(".menu");
menu.addEventListener("click", () => {
  const on = head.classList.toggle("on");
  menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu";
  document.documentElement.style.overflow = on ? "hidden" : "";
});
const shutMenu = () => head.classList.contains("on") && menu.click();
addEventListener("keydown", e => e.key === "Escape" && head.classList.contains("on") && (menu.click(), menu.focus()));
wide.addEventListener("change", shutMenu); addEventListener("pagehide", shutMenu);

/* ---------- Scroll: one loop for every scene ---------- */
const scenes = [];
// How far a tall section has been scrolled through, 0 to 1.
const along = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
const near = el => { const r = el.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50; };
let last = 0, tick = false;
const onScroll = () => {
  tick = false;
  const y = scrollY;
  if (Math.abs(y - last) > 6) { head.classList.toggle("away", y > last && y > 90); last = y; }
  scenes.forEach(f => f());
};
const ask = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
addEventListener("scroll", ask, {passive: true}); addEventListener("resize", ask);

/* ---------- Contact buttons ---------- */
const c = window.HEYMYSITE || {};
$$("[data-ways]").forEach(box => {
  [c.email && ["Email " + c.email, "mailto:" + c.email], c.whatsapp && ["Message us on WhatsApp", "https://wa.me/" + c.whatsapp], c.instagram && ["Find us on Instagram", "https://instagram.com/" + c.instagram]]
    .filter(Boolean).forEach(([t, href]) => box.append(Object.assign(document.createElement("a"), {className: "link", textContent: t, href})));
});

/* ---------- Choice buttons ---------- */
function choice(box, fn) {
  const bs = $$("button", box);
  const set = v => bs.forEach(b => b.setAttribute("aria-pressed", b.value === v));
  bs.forEach(b => b.addEventListener("click", () => { set(b.value); fn(b.value); }));
  return set;
}


/* ---------- Home: your name on the sign, your site in the window ---------- */
const hero = $("[data-hero]");
if (hero) {
  const shop = $(".shop", hero), win = $(".wn", shop), shot = $("img", win), shut = $(".sh", shop), copy = $(".copy", hero), input = $("#h-name"), kind = $("#h-trade"), inside = $(".inside", hero), go = $("a", inside);
  let trade = samples[store.get("trade")] ? store.get("trade") : "bakery", f = null, timers = [], n = 0;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const name = () => input.value.trim();
  const paint = t => { sign(shop, t || name() || samples[trade][2]); go.href = url(trade, name()); };
  // The page in the window is as wide as the visitor's screen, so nothing is cut off once they are inside. s: zoom of the shop, x and y: its shift.
  let zoom = [1, 0, 0];
  const size = () => {
    if (!f) return;
    const [s, x, y] = zoom, W = document.documentElement.clientWidth, w = win.clientWidth, h = win.clientHeight, H = Math.ceil(Math.max(innerHeight, W * h / w));
    const l = shop.offsetLeft + shop.offsetWidth * .3645 + x - w * s / 2, t = shop.offsetTop + shop.offsetHeight * .523 + y - h * s / 2;
    const a = Math.max(0, l), k = (Math.min(W, l + w * s) - a) / W;
    f.style.width = W + "px"; f.style.height = H + "px";
    f.style.transform = `translate(${(a - l) / s}px,${(Math.max(0, t) - t) / s}px) scale(${k / s})`;
  };
  // The page in the window is the real sample. On a phone a picture of it is enough.
  const live = () => {
    f?.remove(); f = null;
    if (!wide.matches) return;
    f = Object.assign(document.createElement("iframe"), {tabIndex: -1, title: "Sample website", src: url(trade, name())});
    const me = f; f.addEventListener("load", () => setTimeout(() => me.classList.add("ok"), 300));
    win.append(f); size();
  };
  const up = v => shut.style.setProperty("--up", v);
  const swap = t => {
    const id = ++n; trade = t; store.set("trade", t); kind.value = t; paint();
    const put = () => { if (id !== n) return; shot.src = `/assets/shots/${t}-d.webp`; live(); (shot.decode ? shot.decode().catch(() => {}) : Promise.resolve()).then(() => setTimeout(() => id === n && up(1), 260)); };
    if (calm) return put();
    up(0); setTimeout(put, 580);
  };
  const stop = () => { timers.forEach(clearTimeout); timers = []; if (!name()) paint(); };
  input.value = store.get("name");
  shut.firstElementChild.style.transition = "none"; if (!calm) up(0); shut.offsetWidth; shut.firstElementChild.style.transition = "";
  kind.value = trade; paint();
  kind.addEventListener("change", () => { stop(); swap(kind.value); });
  input.addEventListener("focus", stop);
  input.addEventListener("input", () => { store.set("name", name()); paint(); f?.contentWindow?.postMessage({name: name()}, location.origin); });
  $("form", hero).addEventListener("submit", e => { e.preventDefault(); location.href = url(trade, name()); });
  $$("a,button", copy).forEach(b => b.addEventListener("pointerdown", stop));
  setTimeout(() => swap(trade), calm ? 0 : 60);
  // Left alone, it writes one name on the sign and opens two more shops.
  if (!calm && !name() && !store.get("trade")) {
    const type = (text, at) => [...text].forEach((_, i) => later(() => paint(text.slice(0, i + 1)), at + i * 70));
    type("Rosa’s Bakery", 2300);
    later(() => { swap("pets"); store.set("trade", ""); }, 6500); type("Happy Tails", 8000);
    later(() => { swap("barber"); store.set("trade", ""); }, 11800); type("Miller & Sons", 13300);
  }
  new ResizeObserver(size).observe(win);
  if (!calm) scenes.push(() => {
    if (!wide.matches) { shop.style.transform = copy.style.cssText = ""; return; }
    if (!near(hero)) return;
    const p = along(hero), z = ease(clamp((p - .06) / .66)), W = document.documentElement.clientWidth, H = innerHeight, sw = shop.offsetWidth, sh = shop.offsetHeight;
    const cx = shop.offsetLeft + sw * .3645, cy = shop.offsetTop + sh * .523, S = Math.max(W / (sw * .488), H / (sh * .396)), s = Math.pow(S, z), m = (s - 1) / (S - 1);
    zoom = [s, (W / 2 - cx) * m, (H / 2 - cy) * m]; size();
    shop.style.transform = `translate(${zoom[1]}px,${zoom[2]}px) scale(${s})`;
    copy.style.opacity = 1 - clamp(p / .16); copy.style.translate = `${-p * 90}vw 0`; copy.style.visibility = p > .17 ? "hidden" : "";
    $(".pave", hero).style.opacity = 1 - clamp(p / .3);
    inside.classList.toggle("on", p > .74);
    if (p > .02) stop();
  });
}

/* ---------- Home: walk down the street while it gets dark ---------- */
const street = $("[data-street]");
if (street) {
  const line = $(".line", street), mine = $(".mine", street);
  const me = () => sign(mine, store.get("name") || "Your name here");
  me(); addEventListener("pageshow", me); document.addEventListener("input", () => setTimeout(me));
  if (!calm) {
    scenes.push(() => {
      if (!near(street)) return;
      const p = along(street);
      line.style.transform = `translateX(${-p * (line.scrollWidth - innerWidth)}px)`;
      street.style.setProperty("--n", ease(clamp((p - .3) / .3)).toFixed(3)); street.classList.toggle("dusk", p > .44);
    });
    // Keyboard: bring a focused shop into view.
    line.addEventListener("focusin", e => { const b = e.target.closest(".b"), room = line.scrollWidth - innerWidth; if (e.target.matches(":focus-visible")) scrollTo({top: street.offsetTop + clamp((b.offsetLeft - innerWidth / 4) / room) * (street.offsetHeight - innerHeight)}); });
  }
}

/* ---------- Home: closed, half open, open ---------- */
const steps = $("[data-steps]");
if (steps) {
  const shop = $(".shop", steps), shut = $(".sh", shop), items = $$("li", steps), b = $(".sg b", shop);
  const set = p => {
    const i = Math.min(2, Math.floor(p * 3)), nm = store.get("name") || "Your name here", t = samples[store.get("trade")] ? store.get("trade") : "bakery", im = $(".wn img", shop), src = `/assets/shots/${t}-d.webp`;
    if (im.getAttribute("src") !== src) im.src = src;
    items.forEach((el, k) => el.classList.toggle("on", k === i));
    const typed = Math.round(clamp((p - .2) / .16) * nm.length);
    sign(shop, nm.slice(0, typed)); b.parentNode.style.setProperty("--len", Math.max(9, nm.length));
    steps.style.setProperty("--l", ease(clamp((p - .3) / .1) * .45 + clamp((p - .64) / .12) * .55).toFixed(3));
    shut.style.setProperty("--up", (clamp((p - .36) / .16) * .5 + clamp((p - .62) / .14) * .5).toFixed(3));
    shut.style.opacity = p < .3 ? 0 : 1; $(".wn", shop).style.opacity = p < .33 ? 0 : 1; b.style.opacity = .3 + .7 * clamp((p - .3) / .1);
  };
  calm ? set(1) : scenes.push(() => near(steps) && set(along(steps)));
}

/* ---------- Services: one object at a time ---------- */
const parts = $("[data-parts]");
if (parts) {
  const items = $$("li", parts), obs = $$(".ob", parts), you = $("[data-you]", parts);
  if (store.get("name")) { you.textContent = store.get("name"); you.parentNode.style.setProperty("--len", Math.max(9, you.textContent.length)); }
  let now;
  const set = () => {
    const mid = innerHeight * (wide.matches ? .5 : .74);
    const i = items.reduce((b, el, n) => { const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); return d < b[1] ? [n, d] : b; }, [0, 1e9])[0];
    if (i === now) return;
    now = i;
    items.forEach((el, n) => el.classList.toggle("on", n === i));
    obs.forEach((el, n) => { el.classList.toggle("on", n === i); el.classList.toggle("was", n < i); });
  };
  scenes.push(set);
}

/* ---------- About: scrolling switches the shops on, one by one ---------- */
const lights = $("[data-lights]");
if (lights) {
  const lit = $(".lit", lights), [a, b] = $$("h1 span", lights), edge = [0, 14.4, 28.7, 43, 57.6, 72.3, 86.5, 100];
  let was = -1;
  const set = p => {
    const k = Math.round(clamp((p - .1) / .68) * 7);
    if (k === was) return;
    if (!calm && k > was && was >= 0) lit.animate([{opacity: .55}, {opacity: 1}, {opacity: .75}, {opacity: 1}], {duration: 260});
    was = k; lit.style.clipPath = `inset(0 ${100 - edge[k]}% 0 0)`;
    a.classList.toggle("on", k < 4); b.classList.toggle("on", k > 3);
  };
  calm ? (set(1), a.classList.add("on"), b.classList.remove("on")) : scenes.push(() => near(lights) && set(along(lights)));
}

/* ---------- Work: full-size try-out ---------- */
const tool = $("[data-tool]");
if (tool) {
  const name = $("#t-name"), city = $("#t-city"), front = $(".front", tool), box = $(".frame", front), f = $("iframe", box), openIt = $(".bar a", tool), copy = $("[data-copy]", tool), kind = $("#t-trade"), ids = $$("option", kind).map(o => o.value), face = $(".f", front);
  let trade = samples[store.get("trade")] ? store.get("trade") : "barber", phone = innerWidth < 700;
  name.value = store.get("name"); city.value = store.get("city");
  const here = () => url(trade, name.value.trim(), city.value.trim());
  const text = () => { sign(front, name.value.trim() || samples[trade][2]); openIt.href = here(); copy.textContent = "Copy this link"; };
  const size = () => { front.classList.toggle("phone", phone); const w = phone ? 390 : 1280, k = box.clientWidth / w; if (!k) return; if (phone && !wide.matches) box.style.height = 700 * k + "px"; else box.style.height = ""; f.style.width = w + "px"; f.style.height = Math.ceil(box.clientHeight / k) + "px"; f.style.transform = `scale(${k})`; };
  const load = () => {
    const n = $$(".cards .b").findIndex(b => b.dataset.id === trade) % 6 + 1;
    front.className = `front b${n}` + (phone ? " phone" : "") + (front.classList.contains("live") ? " live" : ""); face.src = `/assets/img/b${n}.webp`;
    f.src = here(); text();
  };
  const pick = t => { kind.value = trade = t; store.set("trade", t); load(); size(); };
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
  load(); size();
  // The page keeps scrolling until you ask to use the sample; leaving the window gives the scroll back.
  const use = $(".use", front), live = on => { front.classList.toggle("live", on); use.firstElementChild.textContent = on ? "Done" : "Try it here"; };
  use.addEventListener("click", () => live(!front.classList.contains("live")));
  front.addEventListener("pointerleave", e => e.pointerType === "mouse" && live(false));
  addEventListener("keydown", e => e.key === "Escape" && live(false));
}

/* ---------- Contact: the letter writes itself ---------- */
const form = $("[data-letter]");
if (form) {
  const f = form.elements, body = $(".letter .body"), say = $(".told"), paper = $(".letter");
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
  // The letter comes out of the slot, and goes back in when it is sent.
  const post = () => { if (calm) return; paper.classList.add("in"); setTimeout(() => paper.classList.remove("in"), 2600); };
  if (!calm) { paper.classList.add("in"); setTimeout(() => paper.classList.remove("in"), 500); }
  form.addEventListener("input", write);
  form.addEventListener("submit", e => e.preventDefault());
  $$("[data-send]").forEach(b => b.addEventListener("click", async () => {
    if (!f.name.value.trim()) { say.textContent = "Add your business name first."; f.name.focus(); return; }
    post();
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


/* ---------- Sample links carry your name; the street can be filtered ---------- */
const named = () => $$("a[data-id]").forEach(a => a.href = url(a.dataset.id, store.get("name"), store.get("city")));
named(); addEventListener("pageshow", named); document.addEventListener("input", () => setTimeout(named));
if ($("[data-filter]")) choice($("[data-filter]"), g => { $$(".card").forEach(c => c.hidden = !!g && c.dataset.group !== g); })("");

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
    const w = Math.min(W * .9, 1500), h = w * 255 / 950.5, step = w < 500 ? 5 : w < 1100 ? 9 : 11, o = document.createElement("canvas");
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
