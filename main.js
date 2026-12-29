(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, hero = $('.hero')[0], scene = $('.scene')[0];
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sky: follows the time in the Philippines until a visitor picks one
  const skies = $('.sky button[data-sky]'), clock = $('.clock')[0];
  let picked = false;
  const setSky = s => { hero.dataset.sky = s; skies.forEach(b => b.setAttribute('aria-pressed', b.dataset.sky === s)); };
  const tick = () => {
    const now = new Date(), z = { timeZone: 'Asia/Manila' };
    const h = +now.toLocaleString('en-US', { ...z, hour: 'numeric', hourCycle: 'h23' });
    clock.textContent = now.toLocaleTimeString('en-US', { ...z, hour: 'numeric', minute: '2-digit' }) + ' in Bicol';
    if (!picked) setSky(h >= 5 && h < 16 ? 'morning' : h >= 16 && h < 19 ? 'dusk' : 'night');
  };
  skies.forEach(b => b.onclick = () => { picked = true; setSky(b.dataset.sky); });
  tick(); setInterval(tick, 20000);

  // Petals by day, fireflies at night. The pointer makes wind.
  const cv = $('.petals')[0], g = cv.getContext('2d');
  let W, H, wind = 0, seen = true, run = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const R = (a, b) => a + Math.random() * (b - a);
  const petals = Array.from({ length: innerWidth < 700 ? 14 : 30 }, () => ({ x: R(0, 1), y: R(0, 1), s: R(5, 11), a: R(0, 6), v: R(.25, .7), w: R(0, 6), c: Math.random() < .72 ? '#FFF9F0' : '#E2B6A5' }));
  const flies = Array.from({ length: 26 }, () => ({ x: R(0, 1), y: R(.62, .96), a: R(0, 6), v: R(.4, 1) }));
  const draw = t => {
    run = 0; g.clearRect(0, 0, W, H); t /= 1000; wind *= .97;
    const night = hero.dataset.sky === 'night';
    petals.forEach((p, i) => {
      if (night && i % 3) return;
      p.y += p.v * .0011; p.x -= (.0007 + Math.sin(t * .6 + p.w) * .0005) - wind * .00006; p.a += .012 * p.v + wind * .0008;
      if (p.y > 1.03) { p.y = -.04; p.x = R(.05, 1.15); } if (p.x < -.05) p.x = 1.05; if (p.x > 1.2) p.x = 0;
      g.save(); g.translate(p.x * W, p.y * H); g.rotate(p.a); g.scale(1, .45 + .5 * Math.abs(Math.sin(t * p.v + p.w)));
      g.globalAlpha = p.y < .62 && (W < 980 || p.x < .5) ? .3 : .92; g.fillStyle = p.c; g.beginPath(); g.moveTo(0, p.s); g.bezierCurveTo(-p.s, p.s * .3, -p.s * .8, -p.s, 0, -p.s * .8); g.bezierCurveTo(p.s * .8, -p.s, p.s, p.s * .3, 0, p.s); g.fill(); g.restore();
    });
    if (night) flies.forEach(f => {
      const x = (f.x + Math.sin(t * .22 * f.v + f.a) * .04) * W, y = (f.y + Math.sin(t * .4 * f.v + f.a * 2) * .03) * H, k = Math.max(0, Math.sin(t * 1.3 * f.v + f.a * 3));
      g.globalAlpha = k * .28; g.fillStyle = '#DCE39A'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.globalAlpha = k; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill();
    });
    go();
  };
  const go = () => { if (!run && !still && seen && !document.hidden) run = requestAnimationFrame(draw); };
  size(); addEventListener('resize', size); document.addEventListener('visibilitychange', go);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }).observe(hero);
  hero.addEventListener('pointermove', e => { wind = Math.max(-60, Math.min(60, wind + e.movementX * .5)); });

  // Click the field to plant a sampaguita
  const NS = 'http://www.w3.org/2000/svg'; let planted = 0;
  scene.addEventListener('click', e => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(scene.getScreenCTM().inverse());
    if (p.y < 660 || planted > 40) return;
    planted++;
    const q = document.createElementNS(NS, 'g'); q.setAttribute('transform', `translate(${p.x} ${p.y})`);
    q.innerHTML = `<g class="grow"><path class="stem" d="M0 70Q6 36 0 0"/><use href="#lf" class="lfb" transform="translate(3 40) scale(.6) rotate(-20)"/><use href="#fl" transform="scale(${R(.6, 1)}) rotate(${R(0, 45)})"/></g>`;
    scene.append(q);
  });

  // Highlights
  const slides = $('.slide'), dots = $('.dot'), pause = $('.pause')[0], stage = $('.stage')[0];
  let at = 0, over = false, timer;
  const show = n => {
    at = n % slides.length;
    slides.forEach((s, i) => s.classList.toggle('on', i === at));
    dots.forEach((d, i) => i === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
    clearTimeout(timer); if (!still && !over) timer = setTimeout(() => show(at + 1), 6000);
  };
  dots.forEach((d, i) => d.onclick = () => show(i));
  const hold = v => () => { over = v; show(at); };
  stage.addEventListener('mouseenter', hold(true)); stage.addEventListener('mouseleave', hold(false));
  stage.addEventListener('focusin', hold(true)); stage.addEventListener('focusout', hold(false));

  // One button stops everything that moves
  const motion = () => { root.classList.toggle('still', still); pause.textContent = still ? 'Play' : 'Pause'; show(at); go(); };
  pause.onclick = () => { still = !still; motion(); };
  motion();

  // Project filter
  const buttons = $('.filters button'), cards = $('.card');
  buttons.forEach(b => b.onclick = () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    cards.forEach(c => c.hidden = b.dataset.f !== 'all' && !c.dataset.cat.split(' ').includes(b.dataset.f));
  });
  $('a[href^="#"]').forEach(a => a.addEventListener('click', () => { const t = document.getElementById(a.hash.slice(1)); if (t && t.hidden) buttons[0].click(); }));

  // Status badge
  const badge = $('.badge')[0];
  badge.onclick = () => { [badge.textContent, badge.dataset.alt] = [badge.dataset.alt, badge.textContent]; };

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $('.reveal').forEach(e => io.observe(e));
})();
