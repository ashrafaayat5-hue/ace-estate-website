(() => {
  const C = window.ACE || {}, d = document, KEY = 'ace-consent';
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  /* icons for parts drawn by script */
  const I = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'calendar-check': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    'mouse-pointer-click': '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>'
  };
  window.lucide = {createIcons() { d.querySelectorAll('i[data-lucide]').forEach(i => { const p = I[i.dataset.lucide]; if (!p) return;
    const t = d.createElement('template'); t.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${i.className || 'ic'}">${p}</svg>`; i.replaceWith(t.content); }); }};

  /* analytics: nothing loads until the visitor accepts */
  let live = false; const queue = [];
  const track = window.aceTrack = (name, params = {}) => {
    if (!C.ga4 && !C.clarity) return;
    if (!live) { if (store(KEY) !== 'no') queue.push([name, params]); return; }
    if (C.ga4) window.gtag('event', name, params);
    if (C.clarity) window.clarity('event', name);
  };
  const add = src => { const s = d.createElement('script'); s.async = true; s.src = src; d.head.appendChild(s); };
  function start() {
    if (live) return;
    if (C.ga4) { window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); }; window.gtag('js', new Date()); window.gtag('config', C.ga4); add('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.ga4)); }
    if (C.clarity) { window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); }; window.clarity('consent'); add('https://www.clarity.ms/tag/' + encodeURIComponent(C.clarity)); }
    live = true; queue.splice(0).forEach(q => track(...q));
  }
  function ask() {
    if (d.getElementById('consent')) return;
    const b = d.createElement('div'); b.id = 'consent'; b.className = 'consent'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cookie choice');
    b.innerHTML = '<p>We would like to use analytics cookies to see which pages help visitors. <a href="/privacy">Privacy policy</a></p><div><button type="button" class="btn" data-c="no">Decline</button><button type="button" class="btn" data-c="yes">Accept</button></div>';
    d.body.appendChild(b);
    b.addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (!c) return; const was = live; store(KEY, c.dataset.c); b.remove(); if (c.dataset.c === 'yes') start(); else { queue.length = 0; if (was) location.reload(); } });
  }
  if (C.ga4 || C.clarity) { const c = store(KEY); if (c === 'yes') start(); else if (c !== 'no') ask(); }
  d.querySelectorAll('[data-cookies]').forEach(b => { if (C.ga4 || C.clarity) { b.hidden = false; b.addEventListener('click', ask); } });

  /* booking page */
  if (/^https:\/\//.test(C.bookingUrl || '')) d.querySelectorAll('[data-book-slot]').forEach(a => { a.href = C.bookingUrl; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; });

  /* clicks worth counting */
  const page = location.pathname;
  d.addEventListener('click', e => {
    const a = e.target.closest('a,button'); if (!a) return; const h = a.getAttribute('href') || '', label = a.textContent.trim().slice(0, 60);
    if (a.dataset.svc) { try { sessionStorage.setItem('ace-svc', a.dataset.svc); } catch (_) {} }
    if (a.hasAttribute('data-book-slot')) track('demo_booking_click', {page});
    else if (h.includes('wa.me')) track('whatsapp_click', {page, label});
    else if (h.startsWith('mailto:')) track('email_click', {page});
    else if (h.startsWith('tel:')) track('phone_click', {page});
    else if (a.classList.contains('btn') && !a.dataset.c) track('cta_click', {page, label});
  });
  const svc = d.body.dataset.service;
  if (svc) { let done = 0; const on = () => { const p = (scrollY + innerHeight) / d.documentElement.scrollHeight; if (p > .5 && !done) { done = 1; track('service_engaged', {service: svc}); removeEventListener('scroll', on); } }; addEventListener('scroll', on, {passive: true}); }

  /* video posters load as they come near; the film itself loads on play */
  const vids = d.querySelectorAll('video[data-poster]');
  if (innerWidth < 700) vids.forEach(v => { v.dataset.poster = v.dataset.poster.replace(/-\d+\.webp$/, '-960.webp'); });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.poster = x.target.dataset.poster; io.unobserve(x.target); } }), {rootMargin: '400px'}); vids.forEach(v => io.observe(v)); }
  else vids.forEach(v => { v.poster = v.dataset.poster; });
  d.querySelectorAll('video[controls]').forEach(v => v.addEventListener('play', () => track('video_play', {video: v.getAttribute('src').split('/').pop()}), {once: true}));

  /* before and after sliders */
  d.querySelectorAll('.ba input').forEach(i => i.addEventListener('input', () => i.parentElement.style.setProperty('--p', i.value + '%')));

  /* phone menu */
  const m = d.querySelector('.menu');
  if (m) { m.addEventListener('click', e => { if (e.target.closest('a')) m.open = false; }); d.addEventListener('click', e => { if (!m.contains(e.target)) m.open = false; }); d.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } }); }
})();
