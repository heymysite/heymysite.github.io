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


// The things in each shop, the biggest one first.
const toys = {"pets":["s4","duck","brush","s2","dryer","scissors","shampoo","pug"],"bakery":["cinnamon","croissant","muffin","pie","sourdough","cinnamon-cut","muffin-cut","baguette-cut"],"barber":["chair-up","scissors","comb","brush","clipper","razor","towel"],"tacos":["cook","t-asada","lime","soda","bowl","t-pastor","chips","avocado"],"music":["piano","guitar","n6","n2","drums","trumpet","maracas","n7"],"nails":["hand","b0","b2","cherry","b3","daisy","b4","flame"],"plumber":["box","wrench","faucet","valve","shower","burst","plunger","elbow"],"party":["gifts","flamingo","balloons","disco","cake","lantern","bouquet","palm"],"auto":["tire","brake","battery","oil","plug","star","muffler","steam"],"dental":["crown","brush","apple","mirror","paste","floss","aligner"],"cleaning":["vacuum","glove","spray","duster","mop","lemon","towels"],"painting":["can","brush","roller","b0","b1","b3","tape","b4"],"gym":["bell","dumb","p10","chalk","rope","p35","wraps","belt"],"garden":["p-tree","p-mower","p-bed","p-patio","p-veg"],"handyman":["drill","hammer","tape","wrench","pliers","saw","putty","chair"],"law":["scales","key","pen","rings","house"],"cafe":["plate-bun","plate-toast","plate-bread","plate-cheese"],"spa":["stones","towel","oil","orchid","candle","salt"],"builder":["garage","stair","kitchen","bath","deck"],"tattoo":["heart","snake","moth","moon","dagger","eye","fern","candle"],"electrician":["/assets/img/toys/electrician/1bulb","/assets/img/toys/electrician/2hat","/assets/img/toys/electrician/3meter","/assets/img/toys/electrician/4strip","/assets/img/toys/electrician/5cable","/assets/img/toys/electrician/6switch","/assets/img/toys/electrician/7breaker","/assets/img/toys/electrician/8wire"],"tailor":["/assets/img/toys/tailor/1machine","/assets/img/toys/tailor/2pins","/assets/img/toys/tailor/3thread","/assets/img/toys/tailor/4shears","/assets/img/toys/tailor/5suit","/assets/img/toys/tailor/6tape","/assets/img/toys/tailor/7button","/assets/img/toys/tailor/8tie"],"detailing":["/assets/img/toys/detailing/1car","/assets/img/toys/detailing/2bucket","/assets/img/toys/detailing/3spray","/assets/img/toys/detailing/4polish","/assets/img/toys/detailing/5wheel","/assets/img/toys/detailing/6towel","/assets/img/toys/detailing/7brush","/assets/img/toys/detailing/8gun"],"salon":["/assets/img/toys/salon/1dryer","/assets/img/toys/salon/2spray","/assets/img/toys/salon/3mirror","/assets/img/toys/salon/4brush","/assets/img/toys/salon/5hair","/assets/img/toys/salon/6scissors","/assets/img/toys/salon/7iron","/assets/img/toys/salon/8rollers"]};
/* ---------- Home: what is in the shop jumps out of the window, and goes back in ---------- */
const hero = $("[data-hero]");
if (hero) {
  const shop = $(".shop", hero), win = $(".wn", shop), shot = $("img", win), shut = $(".sh", shop), board = $(".sg b", shop), input = $("#h-name"), kind = $("#h-trade"), hold = $(".hold-it", hero), box = $(".toys", hero);
  const order = Object.keys(toys);
  let trade = samples[store.get("trade")] ? store.get("trade") : "pets", f = null, n = 0, timer = 0, playing = false;
  const name = () => input.value.trim(), label = () => name() || samples[trade][2];
  const pic = t => `/assets/shots/${t}-d.webp`, toy = (t, k) => (k[0] === "/" ? k : `/samples/${t}/img/${k}`) + ".webp";
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* The things. Each one hangs on a spring at its own place around the window. */
  // x and y: place on the shop, w: size, all in hundredths of its width and height; d: how near it is.
  const far = [[73, 76, 25, 1], [21, 88, 16, 1.3], [7, 47, 13, .8], [22, 3, 13, .5], [82, 5, 15, .6], [92, 41, 12, .9], [52, 90, 11, 1.2], [51, -3, 11, .4]];
  const slim = [[50, 84, 19, 1], [17, 87, 15, 1.3], [12, 53, 10, .8], [14, 8, 11, .5], [58, 9, 12, .6], [62, 55, 10, .9], [33, 93, 9, 1.2]];
  let things = [], W = 0, H = 0, run = 0, before = 0;
  const mouse = {x: -9999, y: -9999}, tilt = {x: 0, y: 0};
  const measure = () => { W = box.clientWidth; H = box.clientHeight; };
  const at = (o, i) => { const [x, y, w, d] = o.place; o.d = d; o.w = W * w / 100; o.hx = W * x / 100; o.hy = H * y / 100; };
  const draw = o => { o.el.style.transform = `translate(${(o.x - o.w / 2).toFixed(1)}px,${(o.y - o.w / 2).toFixed(1)}px) rotate(${o.r.toFixed(2)}deg) scale(${Math.max(0, o.s).toFixed(3)})`; };
  const door = () => [W * .3645, H * .523];
  function frame(now) {
    const dt = Math.min(.032, (now - before) / 1000 || .016); before = now;
    const [cx, cy] = door();
    for (const o of things) {
      if (now < o.go) continue;
      let tx = o.hx, ty = o.hy, ts = 1, k = 46, c = 6.5;
      if (o.home) { tx = cx; ty = cy; ts = 0; k = 120; c = 15; }
      else if (!o.held) { tx += tilt.x * 26 * o.d; ty += tilt.y * 16 * o.d + Math.sin(now / 1100 + o.i * 1.7) * W * .006; }
      if (o.held) { const px = o.x, py = o.y; o.x += (mouse.x + o.gx - o.x) * .45; o.y += (mouse.y + o.gy - o.y) * .45; o.vx = (o.x - px) / dt; o.vy = (o.y - py) / dt; }
      else {
        const dx = o.x - mouse.x, dy = o.y - mouse.y, q = Math.hypot(dx, dy) || 1, near = o.w * .5 + W * .05;
        let ax = (tx - o.x) * k - o.vx * c, ay = (ty - o.y) * k - o.vy * c;
        if (!o.home && q < near && !box.classList.contains("grab")) { const p = (1 - q / near) * W * 3.4; ax += dx / q * p; ay += dy / q * p; }
        o.vx += ax * dt; o.vy += ay * dt; o.x += o.vx * dt; o.y += o.vy * dt;
      }
      o.vr += ((o.tr + o.vx * .012 - o.r) * 40 - o.vr * 5) * dt; o.r += o.vr * dt;
      o.vs += ((ts - o.s) * (o.home ? 160 : 90) - o.vs * (o.home ? 22 : 11)) * dt; o.s += o.vs * dt;
      draw(o);
    }
    run = near(hero) && !document.hidden ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!run && !calm && things.length) { before = performance.now(); run = requestAnimationFrame(frame); } };
  addEventListener("scroll", wake, {passive: true}); document.addEventListener("visibilitychange", wake);
  const load = t => Promise.all((toys[t] || []).slice(0, (wide.matches ? far : slim).length).map(k => { const el = new Image(); el.alt = ""; el.draggable = false; el.src = toy(t, k); return el.decode().then(() => el, () => null); })).then(l => l.filter(Boolean));
  const out = els => {
    measure();
    const [cx, cy] = door(), spots = wide.matches ? far : slim, now = performance.now();
    things = els.map((el, i) => {
      const k = el.naturalWidth / el.naturalHeight, o = {el, i, place: spots[i], x: cx, y: cy, r: 0, s: 0, vs: 5, tr: [-3, 8, -10, 7, -8, 9, -6, 5][i], go: now + i * 65};
      at(o);
      // Same visual weight for long and tall things; the image is centred in a square.
      el.style.width = o.w + "px"; el.style.height = o.w + "px";
      o.vx = (o.hx - cx) * 5.5; o.vy = (o.hy - cy) * 5.5 - H * .9; o.vr = (i % 2 ? 1 : -1) * 340;
      if (calm) { o.x = o.hx; o.y = o.hy; o.s = 1; o.r = o.tr; draw(o); } else draw(o);
      return o;
    });
    box.replaceChildren(...els); wake();
  };
  const back = async () => { const now = performance.now(); things.forEach((o, i) => { o.home = true; o.held = false; o.go = now + i * 35; }); if (things.length && !calm) await wait(520); };
  const spot = e => { const r = box.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  hero.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; spot(e); tilt.x = .5 - e.clientX / innerWidth; tilt.y = .5 - e.clientY / innerHeight; }, {passive: true});
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; tilt.x = tilt.y = 0; });
  box.addEventListener("pointerdown", e => {
    const o = things.find(o => o.el === e.target); if (!o || o.home || calm) return;
    // A finger gives it a push, so the page can still scroll; a mouse picks it up.
    if (e.pointerType !== "mouse") { o.vy -= H * 1.5; o.vr += 520; return; }
    e.preventDefault(); spot(e); play(false);
    o.held = true; o.gx = o.x - mouse.x; o.gy = o.y - mouse.y; box.classList.add("grab"); o.el.style.zIndex = 5;
    addEventListener("pointerup", () => { o.held = false; o.el.style.zIndex = ""; box.classList.remove("grab"); const v = Math.hypot(o.vx, o.vy), m = W * 3; if (v > m) { o.vx *= m / v; o.vy *= m / v; } }, {once: true});
  });

  /* The window: a picture of the sample, or the real page once there is a name to show. */
  const size = () => { if (f) { const k = win.clientWidth / 1280; f.style.cssText = `width:1280px;height:${Math.ceil(win.clientHeight / k)}px;transform:scale(${k})`; } measure(); things.forEach(o => { at(o); o.el.style.width = o.el.style.height = o.w + "px"; if (calm) { o.x = o.hx; o.y = o.hy; draw(o); } }); };
  const real = () => {
    f?.remove(); f = null;
    if (!name() || !wide.matches) return;
    const me = f = Object.assign(document.createElement("iframe"), {tabIndex: -1, title: "Sample website", src: url(trade, name())});
    f.addEventListener("load", () => setTimeout(() => me.classList.add("ok"), 300)); win.append(f); size();
  };
  const up = v => shut.style.setProperty("--up", v);
  const show = async t => {
    const id = ++n, els = load(t), img = new Image(); img.src = pic(t);
    await back(); if (id !== n) return;
    if (!calm) { up(0); await wait(430); if (id !== n) return; }
    const ready = await Promise.race([els, wait(4000).then(() => [])]); await Promise.race([img.decode().catch(() => {}), wait(4000)]);
    if (id !== n) return;
    trade = t; kind.value = t; shot.src = pic(t); real(); sign(shop, label());
    if (!calm && !name()) board.animate({translate: ["0 120%", "0 0"], opacity: [0, 1]}, {duration: 480, easing: "cubic-bezier(.2,.8,.2,1)"});
    await wait(calm ? 0 : 120); if (id !== n) return;
    up(1); await wait(calm ? 0 : 230); if (id !== n) return;
    out(ready);
  };
  const next = () => order[(order.indexOf(trade) + 1) % order.length];
  const tick = async () => {
    clearTimeout(timer); if (!playing) return;
    // Not while somebody is reaching for one of the things.
    if (!document.hidden && near(hero) && !things.some(o => Math.hypot(o.x - mouse.x, o.y - mouse.y) < o.w)) { await show(next()); load(next()); }
    clearTimeout(timer); if (playing) timer = setTimeout(tick, 4600);
  };
  const play = on => { playing = on; hold.classList.toggle("off", !on); hold.setAttribute("aria-label", on ? "Stop changing the shop" : "Keep changing the shop"); clearTimeout(timer); if (on) timer = setTimeout(tick, 5200); };
  input.value = store.get("name"); kind.value = trade; sign(shop, label());
  shut.firstElementChild.style.transition = "none"; if (!calm) up(0); shut.offsetWidth; shut.firstElementChild.style.transition = "";
  hold.addEventListener("click", () => { play(!playing); if (playing) tick(); });
  kind.addEventListener("pointerdown", () => play(false));
  kind.addEventListener("change", () => { play(false); store.set("trade", kind.value); show(kind.value); });
  input.addEventListener("focus", () => play(false));
  input.addEventListener("input", () => { store.set("name", name()); sign(shop, label()); if (f) f.contentWindow?.postMessage({name: name()}, location.origin); else real(); });
  const open = () => { store.set("trade", trade); location.href = url(trade, name()); };
  win.addEventListener("click", open);
  $("form", hero).addEventListener("submit", e => { e.preventDefault(); open(); });
  new ResizeObserver(size).observe(win);
  show(trade); play(!calm);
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
