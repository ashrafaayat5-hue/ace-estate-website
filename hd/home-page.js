{
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, smooth = still ? 'auto' : 'smooth';

/* product window: one clip per trade, with the change and the price written underneath */
$$('.win').forEach(win => {
  const CLIPS = [
    {f: 'kitchen', n: 'Calvenne', s: [[0, 'A finished kitchen with an island', 48166], [3, 'They try a green look', 40472], [8.2, 'Then mahogany cabinets', 46982]]},
    {f: 'interior', n: 'Orlenne', s: [[0, 'A furnished living room', 78520], [3.4, 'They choose a carved settee', 85120], [6.7, 'Then change its fabric to teal', 85120]]},
    {f: 'furniture', n: 'Averne', s: [[0, 'A sofa in oxblood leather', 18640], [3.2, 'They switch to velvet', 17390], [6.6, 'Then pick cobalt blue', 17390]]},
    {f: 'pool', n: 'Vessane', s: [[0, 'A pool, terrace and garden', 236930], [3, 'They make the pool larger', 272060], [8.8, 'Then change the paving pattern', 275280]]}
  ].filter(c => !win.dataset.only || c.f === win.dataset.only);
  const v = $('video', win), tabs = $$('.pick button', win), say = $('.say1 b', win), note = $('.say1 small', win), price = $('output', win), play = $('.ib', win), base = v.dataset.base, small = matchMedia('(max-width:700px)');
  let at = -1, step = -1, on = !still, timer = 0, shown = 0, seen = true;
  const src = i => base + 'clip-' + CLIPS[i].f + (small.matches ? '-m' : '');
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const icon = () => { play.innerHTML = on ? '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>' : '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 4 13 8-13 8Z"/></svg>'; play.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
  const count = to => { const a = shown || to, t0 = performance.now(); shown = to; if (still || a === to) { price.textContent = money(to); return; } const go = t => { if (shown !== to) return; const k = Math.min(1, (t - t0) / 450); price.textContent = money(a + (to - a) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); };
  const tell = k => { if (k === step) return; step = k; const s = CLIPS[at].s[k]; say.textContent = s[1]; count(s[2]); };
  const show = i => { clearTimeout(timer); at = i; step = -1; shown = 0; tabs.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); $('i', b).style.transform = 'scaleX(0)'; }); note.textContent = CLIPS[i].n + ' is a concept brand we built. Prices are samples.'; v.poster = src(i) + '.webp'; v.src = src(i) + '.mp4'; tell(0); if (on && seen) v.play().catch(() => {}); };
  const tick = () => { const s = CLIPS[at].s; let k = 0; while (k + 1 < s.length && v.currentTime >= s[k + 1][0]) k++; tell(k); if (v.duration && tabs[at]) $('i', tabs[at]).style.transform = `scaleX(${v.currentTime / v.duration})`; };
  v.addEventListener('timeupdate', tick);
  v.addEventListener('ended', () => { timer = setTimeout(() => on && seen && show((at + 1) % CLIPS.length), 900); });
  tabs.forEach((b, i) => b.addEventListener('click', () => { on = true; icon(); show(i); }));
  play.addEventListener('click', () => { on = !on; icon(); if (on) { if (v.ended) show((at + 1) % CLIPS.length); else v.play().catch(() => {}); } else { clearTimeout(timer); v.pause(); } });
  small.addEventListener('change', () => show(at));
  icon(); show(0);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) v.pause(); else if (on) { if (v.ended) show((at + 1) % CLIPS.length); else v.play().catch(() => {}); } }, {threshold: .2}).observe(win);
});

/* what customers can do: a list beside one screen; on a phone, cards to swipe */
$$('.doit').forEach(d => $$('li', d).forEach(li => $('button', li).addEventListener('click', () => $$('li', d).forEach(x => { x.classList.toggle('on', x === li); $('button', x).setAttribute('aria-expanded', x === li); }))));

/* what the back and forth costs: the visitor's own numbers, multiplied */
if ($('.calc')) {
  const f = id => document.getElementById(id), ids = ['q-n', 'q-h', 'q-y', 'q-o'], num = n => Math.round(n).toLocaleString('en-US');
  const sum = () => {
    const [n, h, y, o] = ids.map(i => +f(i).value), c = f('q-c').value, lost = Math.round(n * h * (10 - y) / 10), days = Math.round(lost / 8);
    ids.forEach(i => { const e = f(i); e.style.setProperty('--f', (e.value - e.min) / (e.max - e.min) * 100 + '%'); });
    f('q-n-o').textContent = n; f('q-h-o').textContent = h; f('q-y-o').textContent = y; f('q-o-o').textContent = c + num(o);
    f('c-h').textContent = num(lost) + (lost === 1 ? ' hour' : ' hours'); f('c-d').textContent = days > 1 ? `That is about ${num(days)} working days.` : ''; f('c-v').textContent = c + num(o * 12);
  };
  ids.concat('q-c').forEach(i => f(i).addEventListener('input', sum)); sum();
}

/* dashboard: slides that swipe, with tabs, arrows and arrow keys */
$$('.dash').forEach(d => {
  const deck = $('.deck', d), slides = $$('.deck > li', d), bar = $('.tabs', d), tabs = $$('.tabs button', d), [prev, next] = $$('.dfoot .ib', d), n = $('.dfoot span', d);
  let at = 0;
  const mark = i => { at = i; tabs.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); const b = tabs[i]; bar.scrollTo({left: b.offsetLeft - bar.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: smooth}); n.textContent = `${i + 1} of ${slides.length}`; prev.disabled = !i; next.disabled = i === slides.length - 1; slides.forEach((s, k) => s.inert = k !== i); };
  const go = i => deck.scrollTo({left: deck.clientWidth * Math.max(0, Math.min(slides.length - 1, i)), behavior: smooth});
  deck.addEventListener('scroll', () => { const i = Math.round(deck.scrollLeft / deck.clientWidth); if (i !== at) mark(i); }, {passive: true});
  tabs.forEach((b, i) => b.addEventListener('click', () => go(i)));
  prev.addEventListener('click', () => go(at - 1)); next.addEventListener('click', () => go(at + 1));
  d.addEventListener('keydown', e => { const k = {ArrowLeft: -1, ArrowRight: 1}[e.key]; if (k) { e.preventDefault(); go(at + k); } });
  addEventListener('resize', () => deck.scrollTo({left: deck.clientWidth * at}));
  mark(0);
});
}
