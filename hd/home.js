{
const f = id => document.getElementById(id);
/* enquiry form */
const enq = f('enq'), note = f('formNote'), KEYED = !!(window.ACE && ACE.formKey), opened = Date.now();
const val = id => f(id).value.trim();
function buildMsg() {
  const parts = []; const add = (k, v) => { if (v) parts.push(`${k}: ${v}`); };
  add('Name', val('f-name')); add('Business', val('f-biz')); add('Email', val('f-email')); add('Interested in', val('f-svc')); add('Location', val('f-city')); add('Project', val('f-msg'));
  f('sendWa').href = 'https://wa.me/919288090406?text=' + encodeURIComponent(['Hi ACE Estate, here is my project enquiry.'].concat(parts).join('\n'));
  f('sendMail').href = 'mailto:info@aceestatestudio.com?subject=' + encodeURIComponent('Project enquiry: ' + val('f-svc')) + '&body=' + encodeURIComponent(parts.join('\r\n'));
}
const RULES = {
  'f-name': v => v ? '' : 'Please enter your name.',
  'f-email': v => !v ? 'Please enter your email so we can reply.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email doesn’t look complete. Try name@company.com.',
  'f-msg': v => v.length >= 10 ? '' : 'Tell us a little about your project, about one sentence.'
};
function check(id) { const m = RULES[id](val(id)); f(id).setAttribute('aria-invalid', String(!!m)); f(id + '-e').textContent = m; return !m; }
function valid(ids) { const bad = ids.filter(id => !check(id)); if (bad.length) f(bad[0]).focus(); return !bad.length; }
Object.keys(RULES).forEach(id => f(id).addEventListener('input', () => { if (f(id).getAttribute('aria-invalid') === 'true') check(id); }));
enq.addEventListener('input', buildMsg); enq.addEventListener('change', buildMsg);
f('sendForm').hidden = !KEYED;
if (KEYED) { f('sendWa').classList.remove('pri'); note.textContent = 'We use these details only to reply to you.'; }
/* WhatsApp and email already carry the sender's contact, so only name and project are needed there */
for (const id of ['sendWa', 'sendMail']) f(id).addEventListener('click', e => { if (!valid(['f-name', 'f-msg'])) { e.preventDefault(); e.stopPropagation(); } });
enq.addEventListener('submit', async e => {
  e.preventDefault();
  if (!KEYED || !valid(Object.keys(RULES))) return;
  if (f('f-web').checked || Date.now() - opened < 3000) return;
  const b = f('sendForm'), label = b.lastChild; b.disabled = true; label.textContent = 'Sending'; note.className = 'fine'; note.textContent = '';
  try {
    const r = await fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify({access_key: ACE.formKey, subject: 'Website enquiry: ' + val('f-svc'), from_name: 'ACE Estate Studio website', name: val('f-name'), business: val('f-biz'), email: val('f-email'), service: val('f-svc'), location: val('f-city'), message: val('f-msg'), botcheck: false})});
    const j = await r.json().catch(() => ({})); if (!r.ok || !j.success) throw 0;
    window.aceTrack && aceTrack('generate_lead', {service: val('f-svc')});
    enq.reset(); buildMsg(); note.className = 'fine ok'; note.textContent = 'Your enquiry has been sent. We’ll reply by email.';
  } catch (_) { note.className = 'fine bad'; note.textContent = 'Your enquiry didn’t send. Your details are still here: try again, or use WhatsApp or email.'; }
  b.disabled = false; label.textContent = 'Send enquiry';
});
try { const s = sessionStorage.getItem('ace-svc'); if (s) f('f-svc').value = s; } catch (_) {}
document.querySelectorAll('[data-svc]').forEach(a => a.addEventListener('click', () => { f('f-svc').value = a.dataset.svc; buildMsg(); }));
buildMsg();

const COPY = {
  build: {lede: 'Your floor plans, turned into photoreal homes buyers can walk through, so they book before the building rises.', sub: 'For builders, developers and architects', tag: 'Floor plan to walkthrough', svc: '3D walkthroughs'},
  sell: {lede: 'Your product, shown in the customer’s own space with a live price on your rates, so every enquiry arrives ready to buy.', sub: 'For showrooms, brands and interior studios', tag: 'Photo to priced quote', svc: 'Visual estimation'}
};
/* the hero film starts once the page has settled; its first frame is already showing as an image */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, saver = navigator.connection && navigator.connection.saveData;
const vB = f('hvBuild'), vS = f('hvSell'), panes = f('panes');
let mode = 'build';
function setMode(m, scroll) {
  mode = m;
  for (const g of [f('seg'), f('seg2')]) { g.dataset.v = m; g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === m)); }
  f('heroLede').textContent = COPY[m].lede; f('segSub').textContent = COPY[m].sub;
  f('hvTag').lastChild.textContent = COPY[m].tag;
  const on = m === 'build' ? vB : vS, off = m === 'build' ? vS : vB;
  off.classList.add('off'); if (on.dataset.poster) on.poster = on.dataset.poster; f('hvPoster').style.opacity = m === 'build' ? 1 : 0;
  if (m === 'sell') on.classList.remove('off'); else on.addEventListener('playing', () => { if (mode === 'build') on.classList.remove('off'); }, {once: true});
  if (!calm && !saver) { on.currentTime = 0; const pr = on.play(); if (pr) pr.catch(() => {}); }
  setTimeout(() => off.pause(), 450);
  f('f-svc').value = COPY[m].svc; buildMsg();
  const tgt = m === 'build' ? f('walkthroughs') : f('estimation');
  panes.scrollTo({left: tgt.offsetLeft - panes.offsetLeft, behavior: scroll === false ? 'auto' : 'smooth'});
  panes.querySelectorAll('.pane').forEach(p => p.querySelectorAll('video').forEach(v => { if (!p.contains(tgt) && p !== tgt) v.pause(); }));
}
for (const g of [f('seg'), f('seg2')]) g.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.v); });
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => setMode(a.dataset.go)));
let pt;
panes.addEventListener('scroll', () => { clearTimeout(pt); pt = setTimeout(() => {
  const m = panes.scrollLeft > panes.clientWidth / 2 ? 'sell' : 'build';
  if (m !== mode) setMode(m, false);
}, 140); });
const mb = f('mbar'); const onSc = () => mb.classList.toggle('hide', scrollY < innerHeight * 0.8 || f('contact').getBoundingClientRect().top < innerHeight * 0.9); addEventListener('scroll', onSc, {passive: true}); onSc();
const hm = location.hash.replace('#', '');
if (hm === 'estimation' || hm === 'brands') setMode('sell', false);
if (!calm && !saver) { const go = () => setTimeout(() => { if (mode === 'build') { vB.addEventListener('playing', () => vB.classList.remove('off'), {once: true}); const p = vB.play(); if (p) p.catch(() => {}); } }, 1200); document.readyState === 'complete' ? go() : addEventListener('load', go); }
}
