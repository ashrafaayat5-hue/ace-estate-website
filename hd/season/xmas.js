/* ACE Estate seasonal layer: Christmas 2026.
   Runs only from 21 Dec 2026 until the end of 31 Dec 2026 (visitor's local time).
   To remove early, delete the one <script src="hd/season/xmas.js"> line in index.html. */
(() => {
  const now = new Date();
  const START = new Date(2026, 11, 21), END = new Date(2027, 0, 1);
  if (!(now >= START && now < END) && !/xmas-preview/.test(location.hash)) return;

  const NS = 'http://www.w3.org/2000/svg';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = {                                   // gilded look, with red berries, a red gift box and a classic Santa
    leaves: ['#1b3a26', '#24492f', '#143020', '#2c5638'], berry: '#c8282e', bow: '#c9a25c', bowHi: '#ecd29a',
    bulbs: ['#ffe2a6', '#f4c56a', '#fff3d6'], flake: '236,210,154', box: '#c8282e', ribbon: '#ecd29a', trail: '#ffe2a6'
  };
  const CODE = 'ACEXMAS20';
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); Object.assign(e, attrs); if (html) e.innerHTML = html; return e; };

  /* ---------- styles ---------- */
  document.head.appendChild(el('style', {}, `
html{background:var(--bg,#0b0c0b)} body{background:transparent!important}
#xSnow{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.xbulb{filter:drop-shadow(0 0 6px var(--c)) drop-shadow(0 0 14px var(--c));animation:xblink 2.4s ease-in-out infinite}
@keyframes xblink{0%,100%{opacity:1}45%,55%{opacity:.35;filter:none}}
#xGarland{position:absolute;left:0;right:0;width:100%;top:100%;height:40px;pointer-events:none;overflow:visible}
.hero .media{position:relative}
.xwreath{position:absolute;width:clamp(84px,11vw,140px);aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 10px 14px rgba(0,0,0,.5));z-index:2}
.xwreath.w1{top:-42px;left:-34px;transform:rotate(-8deg)}
.xwreath.w2{top:calc(var(--hvh,300px) - 70px);right:-26px;transform:rotate(10deg);width:clamp(72px,8.5vw,108px)}
@media(max-width:900px){.xwreath.w1{left:-10px;top:-30px}.xwreath.w2{right:-6px}}
#xSleigh{position:fixed;left:0;top:0;z-index:35;width:clamp(240px,30vw,440px);pointer-events:none;will-change:transform;display:none}
#xGift{position:fixed;left:0;top:0;z-index:41;width:60px;height:72px;border:0;background:none;padding:0;cursor:pointer;display:none}
#xGift svg{width:100%;height:100%;overflow:visible}
#xGift.on{animation:xwig 2.6s ease-in-out infinite}
#xGift .tip{position:absolute;right:68px;top:20px;white-space:nowrap;background:var(--panel2,#1a1c1b);border:1px solid var(--line2,#3a3e3b);color:var(--ink,#eceeea);font:500 13px Inter,sans-serif;padding:6px 10px;border-radius:999px;opacity:0;transition:opacity .3s}
#xGift.on .tip{opacity:1}
@keyframes xwig{0%,70%,100%{transform:var(--pos) rotate(0)}76%{transform:var(--pos) rotate(-9deg)}82%{transform:var(--pos) rotate(8deg)}88%{transform:var(--pos) rotate(-5deg)}94%{transform:var(--pos) rotate(3deg)}}
.xmodal{position:fixed;inset:0;z-index:70;display:none;place-items:center;padding:16px;background:rgba(5,6,5,.62);backdrop-filter:blur(4px)}
.xmodal.on{display:grid}
.xcard{position:relative;width:min(440px,100%);background:var(--panel,#141615);border:1px solid var(--line2,#3a3e3b);border-radius:22px;padding:30px 26px 24px;text-align:center;box-shadow:0 40px 100px rgba(0,0,0,.6)}
.xcard .xx{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;border:0;background:var(--panel2,#1a1c1b);color:inherit;display:grid;place-items:center;cursor:pointer;transition:all .2s ease-in-out}
.xcard .xx:hover{background:var(--line2,#3a3e3b)}
.xcard .k{font:600 12px Cinzel,serif;letter-spacing:.2em;color:#d8b46e}
.xcard .big{font:600 62px/1 Lora,serif;margin:8px 0 2px;color:var(--ink,#eceeea)}
.xcard h2{font:500 28px/1.1 Lora,serif;margin:0 0 8px}
.xcard p{color:var(--mute,#9a9f9b);margin:0}
.xcode{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:20px 0 12px;padding:10px 10px 10px 18px;border:1px dashed #d8b46e;border-radius:14px;background:rgba(216,180,110,.08)}
.xcode b{font:600 22px Cinzel,serif;letter-spacing:.12em;color:#d8b46e}
.xcard .xb{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line2,#3a3e3b);background:transparent;color:inherit;font:500 14px Inter,sans-serif;cursor:pointer;transition:all .2s ease-in-out;text-decoration:none}
.xcard .xb.pri{width:100%;background:var(--acc,#9dbb8a);border-color:var(--acc,#9dbb8a);color:var(--accInk,#0e130c);margin-top:6px}
.xcard .fine{font-size:12.5px;color:var(--dim,#6f7570);margin-top:12px}
@media(max-width:600px){#xGift{width:52px;height:62px}#xGift .tip{display:none}}`));

  /* ---------- lights on the logo ---------- */
  function lights(g, n, bulb) {
    const wire = document.createElementNS(NS, 'path');
    wire.setAttribute('d', 'M33 560 V285 A262 262 0 0 1 557 285 V560');
    wire.setAttribute('fill', 'none'); wire.setAttribute('stroke', '#3d4a3c'); wire.setAttribute('stroke-width', '8');
    g.appendChild(wire);
    const L = wire.getTotalLength();
    for (let i = 0; i < n; i++) {
      const p = wire.getPointAtLength((i + .5) / n * L), q = wire.getPointAtLength(Math.min(L, (i + .5) / n * L + 1));
      const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 90, col = P.bulbs[i % P.bulbs.length];
      const b = document.createElementNS(NS, 'g');
      b.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang + (i % 2 ? 14 : -14)})`);
      b.innerHTML = `<rect x="-11" y="-4" width="22" height="16" rx="3" fill="#4a5046"/><ellipse class="xbulb" cx="0" cy="${10 + bulb}" rx="${bulb * .62}" ry="${bulb}" fill="${col}" style="--c:${col};animation-delay:${(i * .37) % 2.4}s"/>`;
      g.appendChild(b);
    }
  }
  const markG = document.querySelector('nav .logo svg > g');
  if (markG) { const g = document.createElementNS(NS, 'g'); markG.appendChild(g); lights(g, 11, 40); }

  /* ---------- browser tab and home-screen icons ---------- */
  try {
    const fav = document.querySelector('link[rel="icon"]'); if (fav) fav.href = 'hd/season/favicon-xmas.svg';
    const ati = document.querySelector('link[rel="apple-touch-icon"]'); if (ati) ati.href = 'hd/season/apple-touch-icon-xmas.png';
  } catch (e) {}

  /* ---------- wreaths and garland ---------- */
  const leaf = (cx, cy, a, len, col) => `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${len.toFixed(1)}" ry="${(len * .36).toFixed(1)}" transform="rotate(${a.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${col}"/>`;
  const berries = (x, y, r, R) => { let s = ''; for (let k = 0; k < 3; k++) { const a = k * 2.1 + R() * .6, bx = x + Math.cos(a) * r * 1.1, by = y + Math.sin(a) * r * 1.1; s += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="${P.berry}"/><circle cx="${(bx - r * .35).toFixed(1)}" cy="${(by - r * .35).toFixed(1)}" r="${(r * .32).toFixed(1)}" fill="#fff" opacity=".55"/>`; } return s; };
  function wreath(seed) {
    const R = rng(seed); let s = '';
    for (let ring = 0; ring < 3; ring++) { const rr = 62 + ring * 9; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2 + R() * .12; s += leaf(100 + Math.cos(a) * (rr + R() * 4), 100 + Math.sin(a) * (rr + R() * 4), a * 180 / Math.PI + 90 + (R() - .5) * 60, 13 + R() * 6, P.leaves[Math.floor(R() * 4)]); } }
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3; s += berries(100 + Math.cos(a) * 72, 100 + Math.sin(a) * 72, 5, R); }
    s += `<g transform="translate(100 168)"><path d="M0 0 C-30 -26 -52 -6 -40 10 C-30 22 -12 8 0 0Z" fill="${P.bow}"/><path d="M0 0 C30 -26 52 -6 40 10 C30 22 12 8 0 0Z" fill="${P.bow}"/><path d="M-3 2 L-22 44 L-12 40 L-6 48 L2 6Z M3 2 L22 44 L12 40 L6 48 L-2 6Z" fill="${P.bow}"/><path d="M-26 -8 C-18 -12 -10 -6 -6 -2" stroke="${P.bowHi}" stroke-width="3" fill="none" opacity=".7"/><circle r="8" fill="${P.bowHi}"/></g><path d="M100 0 V30" stroke="${P.bow}" stroke-width="4"/>`;
    return s;
  }
  const nav = document.querySelector('nav');
  let garland = null;
  if (nav) { garland = document.createElementNS(NS, 'svg'); garland.id = 'xGarland'; garland.setAttribute('aria-hidden', 'true'); nav.appendChild(garland); }
  function drawGarland() {
    if (!garland) return;
    const w = garland.getBoundingClientRect().width || innerWidth; garland.setAttribute('viewBox', `0 0 ${w} 40`);
    const R = rng(9); let s = ''; const n = Math.max(3, Math.round(w / 320)), seg = w / n;
    for (let k = 0; k < n; k++) { const x0 = k * seg;
      for (let i = 0; i <= 40; i++) { const t = i / 40; s += leaf(x0 + t * seg + (R() - .5) * 6, 4 + Math.sin(t * Math.PI) * 22 + (R() - .5) * 6, (R() - .5) * 120, 8 + R() * 4, P.leaves[Math.floor(R() * 4)]); }
      s += berries(x0 + seg / 2, 26, 3.4, R) + `<circle cx="${x0 + seg}" cy="5" r="5" fill="${P.bow}"/>`; }
    garland.innerHTML = s;
  }
  const media = document.querySelector('.hero .media'), hv = media && media.querySelector('.hv');
  if (media) for (const [c, seed] of [['w1', 7], ['w2', 20]]) { const w = document.createElementNS(NS, 'svg'); w.setAttribute('class', 'xwreath ' + c); w.setAttribute('viewBox', '0 -6 200 230'); w.setAttribute('aria-hidden', 'true'); w.innerHTML = wreath(seed); media.appendChild(w); }
  const sizeHv = () => { if (hv && media) media.style.setProperty('--hvh', hv.offsetHeight + 'px'); };

  /* ---------- snow: white flakes with gold sparkles ---------- */
  const cv = el('canvas', {id: 'xSnow'}); cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
  const cx = cv.getContext('2d'); let W = 0, H = 0, flakes = [], trail = [];
  function size() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    flakes = Array.from({length: Math.round(160 * Math.min(1.3, W / 1200 + .35))}, (_, i) => ({x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, vy: .25 + Math.random() * .9, ph: Math.random() * 6.3, a: .35 + Math.random() * .55, snow: i % 5 < 3})); }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.7); last = now; cx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      if (!RM) { f.y += f.vy * dt * (1 + f.r * .25); f.ph += .012 * dt; f.x += Math.sin(f.ph) * .35 * dt; if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; } }
      if (f.snow) { cx.globalAlpha = Math.min(1, f.a + .25); cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(f.x, f.y, f.r * 1.3, 0, 7); cx.fill(); continue; }
      const s = f.r * 1.6; cx.globalAlpha = f.a * (.6 + .4 * Math.sin(f.ph * 3)); cx.fillStyle = `rgb(${P.flake})`;
      cx.beginPath(); cx.moveTo(f.x, f.y - s); cx.lineTo(f.x + s * .28, f.y); cx.lineTo(f.x, f.y + s); cx.lineTo(f.x - s * .28, f.y); cx.closePath(); cx.fill();
      cx.beginPath(); cx.moveTo(f.x - s, f.y); cx.lineTo(f.x, f.y + s * .28); cx.lineTo(f.x + s, f.y); cx.lineTo(f.x, f.y - s * .28); cx.closePath(); cx.fill();
    }
    trail = trail.filter(t => (t.life -= .016 * dt) > 0);
    for (const t of trail) { t.x += t.vx * dt; t.y += t.vy * dt; cx.globalAlpha = t.life * .9; cx.fillStyle = P.trail; cx.beginPath(); cx.arc(t.x, t.y, 1.6 * t.life + .4, 0, 7); cx.fill(); }
    cx.globalAlpha = 1;
    if (!document.hidden) requestAnimationFrame(frame); else setTimeout(() => requestAnimationFrame(frame), 500);
  }

  /* ---------- Santa (classic colours) ---------- */
  const deer = (x, y, lead) => `<g transform="translate(${x} ${y})"><path class="dr" d="M-30 0 C-30 -14 -6 -16 18 -12 C28 -10 32 -2 30 6 C26 14 -22 16 -30 6Z"/><path class="dr" d="M20 -10 C24 -22 30 -30 36 -36 L44 -32 C40 -24 34 -14 30 -4Z"/><ellipse class="dr" cx="46" cy="-36" rx="12" ry="7" transform="rotate(14 46 -36)"/><path class="dk" d="M40 -42 L34 -58 M37 -51 L29 -54 M35 -56 L38 -64 M46 -42 L46 -60 M46 -52 L53 -57 M46 -58 L42 -65" stroke-width="2.6" fill="none" stroke-linecap="round"/><path class="dk" d="M18 6 L34 18 L44 20 M12 8 L24 22 L32 26 M-22 6 L-38 16 L-46 14 M-16 8 L-30 22 L-38 22" stroke-width="3.4" fill="none" stroke-linecap="round"/><path class="wt" d="M-30 -6 L-38 -12 L-34 -2Z"/>${lead ? '<circle class="nose" cx="58" cy="-33" r="4"/>' : '<circle class="dk" cx="57" cy="-34" r="2"/>'}<path class="gd" d="M-8 -12 C0 -6 10 -6 20 -10" stroke-width="3" fill="none"/></g>`;
  const sleigh = document.createElementNS(NS, 'svg'); sleigh.id = 'xSleigh'; sleigh.setAttribute('viewBox', '0 0 560 170'); sleigh.setAttribute('aria-hidden', 'true');
  sleigh.innerHTML = `<style>.rd{fill:#c8282e}.wt{fill:#f4f1ea}.sk{fill:#f0c9a3}.dr{fill:#8a5a3a}.dk{fill:#3b2a20;stroke:#3b2a20}.gd{fill:#d8b46e;stroke:#d8b46e}.sack{fill:#7a5a3b}.nose{fill:#ff3b3b;filter:drop-shadow(0 0 6px #ff3b3b)}.bx1{fill:#2f7a45}.bx2{fill:#3fa9ff}</style>
<path class="gd" d="M262 96 C330 80 380 76 420 80 M262 100 C320 92 360 92 360 92 M262 96 C300 86 300 84 300 84" stroke-width="2" fill="none"/>${deer(470, 80, true)}${deer(390, 84, false)}${deer(310, 88, false)}
<ellipse class="sack" cx="132" cy="70" rx="32" ry="30"/><rect class="bx1" x="112" y="36" width="20" height="18" rx="2"/><rect class="bx2" x="134" y="42" width="16" height="14" rx="2"/><path class="gd" d="M122 36 V54 M112 45 H132" stroke-width="2"/>
<path class="rd" d="M110 66 Q106 114 150 118 L246 118 Q270 116 268 92 L252 90 Q244 104 222 104 L150 104 Q132 98 134 66Z"/><path class="gd" d="M114 74 Q114 110 150 112 L246 112 Q262 110 262 96" stroke-width="3" fill="none"/>
<path class="gd" d="M98 136 L252 136 Q280 136 282 116 Q282 106 272 106" stroke-width="4.5" fill="none" stroke-linecap="round"/><path class="gd" d="M140 118 V136 M200 118 V136 M240 118 V136" stroke-width="3.5"/>
<g transform="translate(198 0)"><path class="rd" d="M-22 100 C-28 70 -20 54 2 50 C24 54 30 70 26 100Z"/><rect class="dk" x="-24" y="78" width="50" height="7" rx="2"/><rect class="gd" x="-4" y="77" width="10" height="9" rx="1.5"/><path class="rd" d="M18 62 C34 66 42 74 46 84 L38 88 C34 80 26 74 16 72Z"/><circle class="wt" cx="44" cy="87" r="5"/><circle class="sk" cx="4" cy="38" r="13"/><path class="wt" d="M-10 38 C-12 56 0 66 6 66 C14 66 22 56 18 40 C14 46 -4 46 -10 38Z"/><circle class="dk" cx="9" cy="34" r="1.6"/><path class="rd" d="M-12 30 C-8 10 14 4 30 12 C36 16 40 24 42 30 C34 24 26 22 18 24 L16 30Z"/><rect class="wt" x="-14" y="26" width="34" height="8" rx="4"/><circle class="wt" cx="43" cy="31" r="6"/></g>`;
  document.body.appendChild(sleigh);

  /* ---------- gift with the promo code ---------- */
  const gift = el('button', {id: 'xGift', type: 'button'}); gift.setAttribute('aria-label', 'Open your Christmas gift');
  gift.innerHTML = `<span class="tip">A gift for you</span><svg viewBox="0 0 64 76"><ellipse cx="32" cy="50" rx="34" ry="30" fill="${P.ribbon}" opacity=".16"/><rect x="6" y="30" width="52" height="40" rx="4" fill="${P.box}"/><rect x="3" y="22" width="58" height="12" rx="3" fill="${P.box}" stroke="rgba(0,0,0,.15)"/><rect x="28" y="22" width="8" height="48" fill="${P.ribbon}"/><path d="M32 22 C20 6 6 12 14 20 C18 24 28 22 32 22 C36 22 46 24 50 20 C58 12 44 6 32 22Z" fill="${P.ribbon}"/><rect x="10" y="46" width="18" height="12" rx="2" fill="#f4f1ea" transform="rotate(-8 19 52)"/><text x="19" y="55" font-size="6.5" font-family="Inter" font-weight="600" fill="#0b0c0b" text-anchor="middle" transform="rotate(-8 19 52)">20%</text></svg>`;
  document.body.appendChild(gift);
  let landed = false;
  function spot() { let y = innerHeight - gift.offsetHeight - 24; const mb = document.querySelector('.mbar');
    if (mb && getComputedStyle(mb).display !== 'none' && getComputedStyle(mb).opacity !== '0') y = Math.min(y, mb.getBoundingClientRect().top - gift.offsetHeight - 12);
    return [innerWidth - gift.offsetWidth - 20, y]; }
  const setPos = (x, y, r = 0) => { gift.style.setProperty('--pos', `translate(${x}px,${y}px)`); gift.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`; };
  function land() { landed = true; const [x, y] = spot(); setPos(x, y); gift.classList.add('on'); }
  function drop(sx, sy) {
    gift.style.display = 'block'; const [ex, ey] = spot(), T = 2300, t0 = performance.now();
    const step = n => { const p = Math.min(1, (n - t0) / T); setPos(sx + (ex - sx) * (1 - Math.pow(1 - p, 2)), sy + (ey - sy) * p * p, Math.sin(p * 14) * 14 * (1 - p)); if (p < 1) requestAnimationFrame(step); else land(); };
    requestAnimationFrame(step);
  }
  const reposition = () => { if (landed) { const [x, y] = spot(); setPos(x, y); } };
  addEventListener('scroll', reposition, {passive: true});

  function fly() {
    sleigh.style.display = 'block';
    const w = sleigh.getBoundingClientRect().width, h = w * 170 / 560, vw = innerWidth, base = Math.max(80, Math.min(150, innerHeight * .14));
    const T = 9500, t0 = performance.now(); let dropped = false;
    const step = n => { const p = Math.min(1, (n - t0) / T), x = -w + (vw + w * 1.1) * p, y = base - 46 * Math.sin(Math.PI * p) + 4 * Math.sin(n / 180);
      sleigh.style.transform = `translate(${x}px,${y}px) rotate(${-6 * Math.cos(Math.PI * p)}deg)`;
      for (let i = 0; i < 2; i++) trail.push({x: x + w * .2 + Math.random() * 10, y: y + h * .62 + Math.random() * 10, vx: -.4 - Math.random(), vy: .2 + Math.random() * .6, life: 1});
      if (!dropped && p > .5) { dropped = true; drop(x + w * .23, y + h * .36); }
      if (p < 1) requestAnimationFrame(step); else sleigh.style.display = 'none'; };
    requestAnimationFrame(step);
  }

  /* ---------- promo card ---------- */
  const modal = el('div', {className: 'xmodal'}); modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'xTitle');
  modal.innerHTML = `<div class="xcard"><button class="xx" type="button" aria-label="Close"><i data-lucide="x"></i></button><div class="k">MERRY CHRISTMAS</div><div class="big">20% off</div><h2 id="xTitle">your first booking</h2><p>A small gift from ACE Estate. Mention this code when you book your demo.</p><div class="xcode"><b>${CODE}</b><button class="xb" type="button" data-copy><i data-lucide="copy"></i><span>Copy</span></button></div><a class="xb pri" href="#contact" data-book><i data-lucide="calendar-check"></i>Book with 20% off</a><p class="fine">Valid on bookings made until 31 December 2026</p></div>`;
  document.body.appendChild(modal);
  const close = () => modal.classList.remove('on');
  gift.addEventListener('click', () => { modal.classList.add('on'); modal.querySelector('.xx').focus(); });
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.xx')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  modal.querySelector('[data-copy]').addEventListener('click', async e => { const s = e.currentTarget.querySelector('span'); try { await navigator.clipboard.writeText(CODE); s.textContent = 'Copied'; } catch (_) { s.textContent = 'Select to copy'; } setTimeout(() => s.textContent = 'Copy', 1800); });
  modal.querySelector('[data-book]').addEventListener('click', () => {
    close();
    const m = document.getElementById('f-msg');
    if (m && !m.value.includes(CODE)) { m.value = (m.value ? m.value + '\n' : '') + `Promo code: ${CODE}`; m.dispatchEvent(new Event('input', {bubbles: true})); }
  });
  try { window.lucide && lucide.createIcons({attrs: {'stroke-width': 1.5}}); } catch (e) {}

  /* ---------- start ---------- */
  function boot() {
    size(); drawGarland(); sizeHv(); requestAnimationFrame(frame);
    addEventListener('resize', () => { size(); drawGarland(); sizeHv(); reposition(); });
    if (hv && 'ResizeObserver' in window) new ResizeObserver(sizeHv).observe(hv);
    let flown = false; try { flown = sessionStorage.getItem('ace-xmas-flown') === '1'; sessionStorage.setItem('ace-xmas-flown', '1'); } catch (e) {}
    if (RM || flown) { gift.style.display = 'block'; land(); } else setTimeout(fly, 2200);
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', boot) : boot();
  window.ACE_XMAS_ICON = () => document.querySelector('nav .logo svg');
})();
