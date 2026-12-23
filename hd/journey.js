(() => {
{
  const $j = id => document.getElementById(id);
  const jv = $j('jv'), plan = $j('jPlan'), hi = $j('jHi'), hl = $j('jHl'), mod = $j('jModel'), real = $j('jReal'), line = $j('jLine'), knob = $j('jKnob'), stage = $j('jStage'), scrub = $j('jScrub'), play = $j('jPlay');
  const PW = 1536, PH = 2752, ROOM = [796, 1068, 331, 358], FOCUS = [961, 1247];
  // timeline in ms: hold plan, zoom, hold, wipe to model, hold, wipe to render, hold, fade back
  const T = {zoom: [900, 3300], w1: [4100, 5700], w2: [7200, 8800], end: 11300, loop: 12100};
  const STOPS = [3700, 6500, 10000];
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const seg = (t, [a, b]) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  let t = 0, playing = true, inView = false, last = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render(tt) {
    const cw = jv.clientWidth, ch = jv.clientHeight; if (!cw) return;
    const back = tt > T.end ? Math.min(1, (tt - T.end) / (T.loop - T.end)) : 0;
    const z = back > 0 ? 0 : ease(seg(tt, T.zoom));
    const s0 = Math.min(ch / PH, cw / PW), hc = Math.min(PH, 540), s1 = Math.max(ch / hc, cw / (hc * cw / ch));
    const s = Math.exp(Math.log(s0) + (Math.log(s1) - Math.log(s0)) * z);
    const cx = PW / 2 + (FOCUS[0] - PW / 2) * z, cy = PH / 2 + (FOCUS[1] - PH / 2) * z;
    plan.style.transform = `translate(${cw / 2 - cx * s}px,${ch / 2 - cy * s}px) scale(${s})`;
    hi.style.opacity = Math.max(0, (z - .45) / .55);
    const w1 = ease(seg(tt, T.w1)), w2 = ease(seg(tt, T.w2));
    hl.style.opacity = back > 0 ? 0 : Math.min(1, seg(tt, [300, 900])) * (1 - w1);
    mod.style.clipPath = `inset(0 ${100 - w1 * 100}% 0 0)`; real.style.clipPath = `inset(0 ${100 - w2 * 100}% 0 0)`;
    mod.style.opacity = real.style.opacity = 1 - back;
    const wipe = (w1 > 0 && w1 < 1) ? w1 : (w2 > 0 && w2 < 1) ? w2 : -1;
    line.style.opacity = knob.style.opacity = wipe < 0 ? 0 : 1;
    if (wipe >= 0) { line.style.left = knob.style.left = (wipe * 100) + '%'; }
    const st = back > .5 ? 0 : w2 >= .5 ? 2 : w1 >= .5 ? 1 : 0;
    stage.textContent = ['Floor plan', '3D model', 'Photoreal'][st];
    document.querySelectorAll('.jsteps button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.s === st)));
    scrub.value = Math.round(Math.min(tt, T.end) / T.end * 1000);
  }
  function setPlaying(p) { playing = p; play.classList.toggle('paused', !p); play.setAttribute('aria-label', p ? 'Pause' : 'Play'); }
  function tick(now) {
    const dt = Math.min(64, now - last); last = now;
    if (playing && inView) { t += dt; if (t >= T.loop) t = 0; render(t); }
    requestAnimationFrame(tick);
  }
  new IntersectionObserver(es => { inView = es[0].isIntersecting; }, {threshold: .35}).observe(jv);
  scrub.addEventListener('input', () => { setPlaying(false); t = scrub.value / 1000 * T.end; render(t); });
  document.querySelectorAll('.jsteps button').forEach(b => b.addEventListener('click', () => { setPlaying(false); t = STOPS[+b.dataset.s]; render(t); }));
  play.addEventListener('click', () => { if (!playing && t >= T.end - 10) t = 0; setPlaying(!playing); });
  addEventListener('resize', () => render(t));
  if (reduce) { setPlaying(false); t = STOPS[0]; }
  render(t); requestAnimationFrame(n => { last = n; tick(n); });
}
})();
