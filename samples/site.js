// Shared by samples with several pages: the menu, links that keep the visitor's business name, and the picture stage.
(() => {
  const keep = location.search + (location.hash === "#plain" ? "#plain" : "");
  document.querySelectorAll("a[data-p]").forEach(a => a.href = a.getAttribute("href") + keep);
  const m = document.querySelector(".menu"), l = document.querySelector(".links");
  if (!m) return;
  // The header sits inside the first scene, so an open menu lifts that scene above the rest of the page.
  const up = [];
  for (let e = m.parentElement; e && e !== document.body; e = e.parentElement) up.push(e);
  const word = m.textContent;
  const open = o => {
    l.classList.toggle("open", o); m.setAttribute("aria-expanded", o); m.textContent = o ? "Close" : word;
    up.forEach(e => e.style.zIndex = o && getComputedStyle(e).position !== "static" ? 99 : "");
  };
  m.onclick = e => { e.stopPropagation(); open(!l.classList.contains("open")); };
  document.addEventListener("click", e => { if (!e.target.closest(".links")) open(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && l.classList.contains("open")) { open(false); m.focus(); } });
})();

const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const NOISE = `float h(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 v){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(v);v=v*2.03+7.1;a*=.5;}return s;}`;

// Draws two paintings (A, B) with a shader. Returns null where WebGL is missing, so the page can use plain pictures.
async function paintStage(canvas, files, frag, uniforms) {
  const g = canvas.getContext("webgl", {alpha: false, antialias: false});
  if (!g) return null;
  const sh = (k, c) => { const s = g.createShader(k); g.shaderSource(s, c); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(s)); return s; };
  const P = g.createProgram();
  g.attachShader(P, sh(g.VERTEX_SHADER, "attribute vec2 v;varying vec2 u;void main(){u=vec2(v.x*.5+.5,.5-v.y*.5);gl_Position=vec4(v,0.,1.);}"));
  g.attachShader(P, sh(g.FRAGMENT_SHADER, "precision highp float;varying vec2 u;uniform sampler2D A,B;uniform vec2 r;" + NOISE + frag));
  g.linkProgram(P);
  if (!g.getProgramParameter(P, g.LINK_STATUS)) return null;
  g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const l = g.getAttribLocation(P, "v"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
  g.uniform1i(g.getUniformLocation(P, "B"), 1);
  const at = Object.fromEntries(["r", ...uniforms].map(k => [k, g.getUniformLocation(P, k)]));
  const tex = await Promise.all(files.map(f => new Promise((ok, no) => {
    const i = new Image(); i.onerror = no; i.src = f;
    i.onload = () => {
      const x = g.createTexture(); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, x);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i);
      for (const [k, w] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, w);
      ok(x);
    };
  })));
  const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d; g.viewport(0, 0, canvas.width, canvas.height); };
  size(); new ResizeObserver(size).observe(canvas);
  return (a, b, values) => {
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tex[a]);
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tex[b]);
    g.uniform2f(at.r, canvas.width, canvas.height);
    for (const k in values) { const v = [].concat(values[k]); g[`uniform${v.length}f`](at[k], ...v); }
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
}

// Calls draw(position, time) while the pinned stage is on screen; position runs from 0 to steps as the page scrolls.
function pinned(story, stage, steps, draw) {
  let pos = 0, on = false, raf = 0, last = 0;
  const read = () => { const r = story.getBoundingClientRect(); return clamp(-r.top / (r.height - stage.clientHeight), 0, 1) * steps; };
  const f = t => { raf = 0; const dt = Math.min(.05, (t - last) / 1000), to = read(); last = t; pos += (to - pos) * (1 - Math.exp(-dt * 9)); if (Math.abs(to - pos) < .0005) pos = to; draw(pos, t / 1000, dt); if (on) raf = requestAnimationFrame(f); };
  pos = read();
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(f); }).observe(stage);
  return at => scrollTo({top: story.getBoundingClientRect().top + scrollY + (story.offsetHeight - stage.clientHeight) * at / steps, behavior: "smooth"});
}
