{
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const SLIDES = [
  {img:'s1', k:'Storefront', t:'Their website, upgraded', why:'The brand’s own site gains a visual quote tool, with no new app for customers to download.', pins:[
    [86.7,7.1,'Upload your kitchen photo','One button turns a browsing visitor into a visual quote.'],
    [63.2,46.5,'Before / after slider','Visitors compare finishes on a real kitchen in a swipe.'],
    [58,88,'Your style collections','Every range the brand sells, shown as a one-tap style.']]},
  {img:'s2', k:'Input', t:'Their space, not a stock photo', why:'Customers start from their own kitchen, which is what makes the result persuasive.', pins:[
    [50,53,'Photo upload','The customer brings their own space; AI places the brand’s product in it.'],
    [50,93,'Guided capture','Simple tips keep uploads usable, so renders stay accurate.']]},
  {img:'s3', k:'AI render', t:'The moment that sells', why:'Seeing their own room transformed is where buying intent forms.', pins:[
    [49.7,59.5,'Before → after','Same room, the brand’s finish, side by side.'],
    [89.7,30.7,'Rendered in seconds','Generated from the customer’s photo, with no designer time needed.']]},
  {img:'s4', k:'Configure', t:'Every option, priced live', why:'The price follows every click, so customers arrive at a budget on their own.', pins:[
    [11.4,70,'The brand’s finishes','Laminates, colours and hardware from the real catalogue.'],
    [88.5,35,'The brand’s rate card','Priced per linear foot and square foot, with sales tax, on the brand’s numbers.'],
    [86.7,64,'Live total','Updates with every change: $19,688 including estimated tax.'],
    [54,90,'Lighting preview','Daylight, evening and night in one tap.']]},
  {img:'s5', k:'Re-price', t:'Change anything, the price follows', why:'Upgrades sell themselves when the customer sees and prices them at once.', pins:[
    [68.8,75,'Premium materials','Switching to Nero Marquina re-prices the quote instantly.'],
    [86.7,64,'New total','$14,796, with no call and no waiting.'],
    [68.8,90,'Night view','Shows how the kitchen looks after dark.']]},
  {img:'s6', k:'Styles', t:'Many styles, one engine', why:'One configurator covers the whole range, each style with its own rates.', pins:[
    [10.8,41,'Style presets','Modern, contemporary, classic, industrial and minimal.'],
    [88.5,40,'Transparent breakdown','Itemised costs build trust before the first conversation.']]},
  {img:'s7', k:'Estimate', t:'A branded estimate in seconds', why:'The customer leaves with a professional quote carrying the brand’s name.', tall:true, pins:[
    [8,4.7,'Brand identity','Logo, colours and contact details on every estimate.'],
    [47,70,'Itemised quote','Line items, rates and tax, ready to send or print.'],
    [78,86,'Estimated total','The figure the sales team follows up on.']]},
  {img:'s8', k:'Enquiry', t:'The enquiry lands with the brand', why:'A quote request is captured the moment interest peaks.', pins:[
    [50,24,'Instant confirmation','The customer knows a quote is on its way.'],
    [50,77,'WhatsApp handoff','One tap to chat with the studio.']]},
  {img:'s9', k:'Dashboard', t:'The owner’s pipeline, priced', why:'Every lead arrives with what they chose and what it costs, ready for a site visit.', pins:[
    [58,21,'Pipeline at a glance','Enquiries, quotes sent, site visits and potential revenue.'],
    [41,48,'Leads with context','Name, city, chosen style and estimated quote.'],
    [82,62,'Lead detail','Choices and budget attached; schedule a visit in one tap.']]}
];

const track = document.getElementById('track'), panel = document.getElementById('panel'),
      dots = document.getElementById('dots'), count = document.getElementById('count');
let cur = 0, pin = 0;
function show(i, p) {
  cur = i; pin = p;
  const s = SLIDES[i];
  count.textContent = `${i + 1} / ${SLIDES.length}`;
  dots.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === i));
  track.querySelectorAll('.pin').forEach(b => b.classList.toggle('on', +b.dataset.s === i && +b.dataset.p === p));
  panel.innerHTML = `<div class="k"><i data-lucide="mouse-pointer-click" class="ic"></i>Screen ${i + 1} · ${esc(s.k)}</div>
    <h4>${esc(s.t)}</h4><p class="why">${esc(s.why)}</p>
    <div class="cards">${s.pins.map((q, j) => `<button class="card${j === p ? ' on' : ''}" data-p="${j}"><span class="n">${j + 1}</span><div><b>${esc(q[2])}</b><span>${esc(q[3])}</span></div></button>`).join('')}</div>`;
  if (window.lucide) lucide.createIcons();
}
function go(i) {
  i = Math.max(0, Math.min(SLIDES.length - 1, i));
  track.children[i].scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'start'});
  show(i, 0);
}
document.getElementById('prev').addEventListener('click', () => go(cur - 1));
document.getElementById('next').addEventListener('click', () => go(cur + 1));
dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
track.addEventListener('click', e => { const b = e.target.closest('.pin'); if (b) show(+b.dataset.s, +b.dataset.p); });
panel.addEventListener('click', e => { const b = e.target.closest('.card'); if (b) show(cur, +b.dataset.p); });
document.addEventListener('keydown', e => {
  const r = track.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  if (e.key === 'ArrowRight') go(cur + 1);
  if (e.key === 'ArrowLeft') go(cur - 1);
});
let st;
track.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => {
  const i = Math.round(track.scrollLeft / (track.clientWidth + 16));
  if (i !== cur) show(i, 0);
}, 120); });
show(0, 0);
}
