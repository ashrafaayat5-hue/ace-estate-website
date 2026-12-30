/* Product tours. The whole screen always stays in view; the part being explained lifts out of it as a complete, larger card. */
{
const W = 1440, H = 860, still = matchMedia('(prefers-reduced-motion: reduce)').matches, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out = t => 1 - Math.pow(1 - t, 4), cl = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.append(e); return e; };
for (const root of document.querySelectorAll('.tour')) {
  const S = JSON.parse(root.querySelector('script').textContent), stage = root.querySelector('.stage'), items = [...root.querySelectorAll('.shots li')], bars = items.map(l => l.querySelector('i')), play = root.querySelector('.play'), cur = root.querySelector('.cur'), ring = cur.querySelector('i'), lay = [];
  let at = 0, t = 0, prev = -1, trans = 1, last = 0, seen = false, on = !still, raf = 0;
  const phone = () => stage.clientWidth < 700;
  const pic = (p, src, k) => { const m = new Image(); m.decoding = 'async'; m.alt = ''; m.src = src; if (k) m.className = k; p.append(m); return m; };
  const make = i => { if (lay[i]) return lay[i]; const s = S[i], d = el('div', 'lay', stage), c = el('div', 'cam', d), o = { d, c, a: pic(c, s.a), b: s.b && pic(c, s.b, 'b') };
    if (s.v && !still) { const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', src: s.v }); v.setAttribute('playsinline', ''); c.append(v); o.v = v; v.addEventListener('ended', () => { v.style.opacity = 0; }); v.addEventListener('error', () => { v.remove(); o.v = null; }); }
    o.dim = el('div', 'dim', d); o.n = s.n.map(n => { const x = { }; x.src = el('div', 'src', d);
      x.card = el('div', 'card', d); x.clip = el('div', 'clip', x.card); x.img = pic(x.clip, s.b && n.s >= (s.q ?? .45) - .02 ? s.b : s.a); x.cap = el('p', '', x.card); x.cap.textContent = n.t;
      x.bub = el('div', 'bub', d); el('p', '', x.bub).textContent = n.t; return x; });
    return lay[i] = o; };
  /* where the card rests: as large as fits, always whole */
  function seat(r, ph, w, h, fz, capH) { const [x, y, rw, rh] = r;
    if (ph) { const top = H * fz + 14, room = h - top - 14 - capH, z = Math.min((w - 28) / rw, room / rh, 1.35); return { z, x: (w - rw * z) / 2, y: top + (room - rh * z) / 2 }; }
    const z = Math.min(w * .94 / rw, (h * .9 - capH) / rh, 1.4), cw = rw * z, ch = rh * z + capH, m = w * .024; return { z, x: cl((x + rw / 2) * fz - cw / 2, m, w - cw - m), y: cl((y + rh / 2) * fz - ch / 2, m, h - ch - m) }; }
  const around = p => { const w = 620, h = 400; return [cl(p[0] - w / 2, 0, 1040 - w), cl(p[1] - h / 2, 56, H - h - 60), w, h]; };
  function paint(i, off) { const s = S[i], o = make(i), k = i === at ? t / s.d : 1, w = stage.clientWidth, h = stage.clientHeight, ph = phone(), fz = w / W, act = i === at && trans === 1, q = s.q ?? .45;
    o.d.style.visibility = 'visible'; o.d.style.transform = `translate3d(${off * 100}%,0,0)`; o.d.style.zIndex = i === at ? 2 : 1; o.c.style.transform = `scale(${fz})`; if (o.b) o.b.style.opacity = cl((k - q) / .06, 0, 1);
    let dim = 0;
    s.n.forEach((n, j) => { const x = o.n[j], nx = s.n[j + 1], end = ph && !nx ? 9 : ph ? nx.s : n.e, beg = ph && !j ? 0 : n.s, r = ph ? n.q || n.z || around(n.p) : n.z, age = i === at ? (k - beg) * s.d : 9e3, left = i === at ? (end - k) * s.d : (j === s.n.length - 1 ? 9e3 : -1), vis = age > 0 && left > 0 && (i !== at || trans === 1 || ph);
      const card = vis && r; x.card.style.display = x.src.style.display = card ? '' : 'none'; x.bub.classList.toggle('on', !!(vis && !r && act));
      if (card) { const cap = x.cap; x.card.style.width = ''; let g = seat(r, ph, w, h, fz, 54); x.card.style.width = r[2] * g.z + 'px'; const ch = cap.offsetHeight; g = seat(r, ph, w, h, fz, ch); x.card.style.width = r[2] * g.z + 'px'; x.clip.style.height = r[3] * g.z + 'px'; Object.assign(x.img.style, { width: W * g.z + 'px', height: H * g.z + 'px', left: -r[0] * g.z + 'px', top: -r[1] * g.z + 'px' });
        const u = still || i !== at ? 1 : out(cl(age / 950, 0, 1)), z0 = fz / g.z, gone = left < 320 && nx ? cl(left / 320, 0, 1) : left < 320 && !ph && n.e < 1 ? cl(left / 320, 0, 1) : 1;
        x.card.style.transform = `translate3d(${mix(r[0] * fz, g.x, u)}px,${mix(r[1] * fz, g.y, u)}px,0) scale(${mix(z0, 1, u)})`; x.card.style.opacity = Math.min(cl(age / 160, 0, 1), gone); cap.style.opacity = still || i !== at ? 1 : cl((age - 420) / 380, 0, 1);
        Object.assign(x.src.style, { left: r[0] * fz + 'px', top: r[1] * fz + 'px', width: r[2] * fz + 'px', height: r[3] * fz + 'px', opacity: gone }); dim = Math.max(dim, (ph ? .3 : 1) * Math.min(u, gone)); }
      else if (vis && n.p) { const X = n.p[0] * fz, Y = n.p[1] * fz, sd = n.p[2], p = x.bub.firstChild; if (!x.fit && document.fonts.status === 'loaded') { const g = document.createRange(); g.selectNodeContents(p); p.style.width = Math.ceil(g.getBoundingClientRect().width) + 37 + 'px'; x.fit = 1; } const pw = p.offsetWidth, pv = p.offsetHeight; x.bub.style.transform = `translate3d(${X}px,${Y}px,0)`; p.style.left = cl(sd === 'l' ? -pw - 18 : sd === 'r' ? 18 : -pw / 2, 10 - X, w - 10 - pw - X) + 'px'; p.style.top = cl(sd === 't' ? -pv - 18 : sd === 'b' ? 18 : -pv / 2, 10 - Y, h - 10 - pv - Y) + 'px'; } });
    o.dim.style.opacity = dim; o.dim.style.height = H * fz + 'px';
    if (i === at) { const show = act && s.c && !still && k > q - .26 && k < q + .1 && dim < .15; cur.classList.toggle('on', !!show); if (s.c) { const e = ease(cl((k - q + .26) / .2, 0, 1)), X = s.c[0] * fz, Y = s.c[1] * fz; cur.style.transform = `translate3d(${mix(w * .55, X, e)}px,${mix(H * fz * .8, Y, e)}px,0)`; const r = cl((k - q + .05) / .1, 0, 1); ring.style.opacity = r > 0 && r < 1 ? 1 - r : 0; ring.style.transform = `scale(${.35 + r})`; } } }
  function draw() { if (prev >= 0 && trans < 1) { paint(prev, -.35 * ease(trans)); paint(at, 1 - ease(trans)); } else { lay.forEach((o, i) => { if (o && i !== at) o.d.style.visibility = 'hidden'; }); paint(at, 0); } bars.forEach((b, i) => b.style.setProperty('--p', i < at ? 1 : i > at ? 0 : still ? 1 : cl(t / S[at].d, 0, 1))); }
  function go(i, keep) { if (i === at && !keep) t = 0; else { prev = at; at = i; t = 0; trans = still ? 1 : 0; } items.forEach((l, j) => { l.classList.toggle('on', j === at); l.firstElementChild.setAttribute('aria-current', j === at); }); const o = make(at); if (o.v) { o.v.style.opacity = 1; o.v.currentTime = 0; if (on) o.v.play().catch(() => {}); } if (still) t = S[at].d * .999; if (seen) make((at + 1) % S.length); draw(); }
  function loop(n) { raf = requestAnimationFrame(loop); const dt = Math.min(60, n - (last || n)); last = n; const o = lay[at]; if (!o || !o.a.complete || (o.b && !o.b.complete)) return; if (o.v && o.v.readyState < 3 && (o.w = (o.w || 0) + dt) < 4000) return; if (trans < 1) trans = Math.min(1, trans + dt / 850); else t += dt; if (t >= S[at].d) go((at + 1) % S.length, true); else draw(); }
  function run() { cancelAnimationFrame(raf); raf = 0; last = 0; const v = lay[at] && lay[at].v; if (seen && on) { if (v && !v.ended) v.play().catch(() => {}); raf = requestAnimationFrame(loop); } else if (v) v.pause(); }
  items.forEach((l, i) => { l.firstElementChild.addEventListener('click', () => { go(i); if (!on && !still) { t = S[at].d * .92; trans = 1; draw(); } }); });
  const label = () => { play.toggleAttribute('data-off', !on); play.setAttribute('aria-label', on ? 'Pause the tour' : 'Play the tour'); };
  play.hidden = still; play.addEventListener('click', () => { on = !on; label(); run(); }); label();
  new ResizeObserver(() => lay[at] && draw()).observe(stage);
  let booted = false; const boot = () => { if (booted) return; booted = true; make(0).a.addEventListener('load', () => { go(0); }); };
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) boot(); }), { rootMargin: '600px' }).observe(stage);
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen && booted) make(Math.min(1, S.length - 1)); run(); }, { threshold: .25 }).observe(stage);
  if (/[?&]tourtest/.test(location.search)) root._t = { S, set(i, k) { prev = -1; on = false; run(); go(i); t = S[i].d * k; trans = 1; const v = lay[i].v; if (v) v.style.opacity = 0; draw(); } };
}
}
