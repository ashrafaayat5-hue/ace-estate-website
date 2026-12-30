{
const f = id => document.getElementById(id);
/* enquiry form */
const enq = f('enq'), note = f('formNote'), KEYED = !!(window.ACE && ACE.formKey), opened = Date.now();
const val = id => f(id).value.trim();
function buildMsg() {
  const parts = []; const add = (k, v) => { if (v) parts.push(`${k}: ${v}`); };
  add('Name', val('f-name')); add('Business', val('f-biz')); add('Email', val('f-email')); add('Interested in', val('f-svc')); add('Location', val('f-city')); add('Project', val('f-msg'));
  f('sendWa').href = 'https://wa.me/919288090406?text=' + encodeURIComponent(['Hi ACE Estate Studio, here is my project enquiry.'].concat(parts).join('\n'));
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
  const b = f('sendForm'), label = b.querySelector("span"); b.disabled = true; label.textContent = 'Sending'; note.className = 'fine'; note.textContent = '';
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

}
