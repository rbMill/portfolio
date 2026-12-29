(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slide = (pill, el) => { pill.style.width = el.offsetWidth + 'px'; pill.style.transform = `translateX(${el.offsetLeft}px)`; };

  // Dock: the bubble follows the section on screen
  const links = $('.dock a'), blob = $('.blob')[0], secs = $('[data-sec]');
  let now = '';
  const spot = () => {
    const y = innerHeight * .42; let id = 'top';
    secs.forEach(s => { if (s.getBoundingClientRect().top < y) id = s.dataset.sec; });
    if (scrollY + innerHeight > document.documentElement.scrollHeight - 60) id = 'contact';
    if (id === now) return; now = id;
    links.forEach(a => { const on = a.hash === '#' + id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) slide(blob, a); });
  };

  // Eras comes with Microsoft Office. Lean the substitute only where Eras is missing
  const g = document.createElement('canvas').getContext('2d'), wide = f => { g.font = f; return g.measureText('Digital hardware').width; };
  if (['Eras Bold ITC', 'Eras Demi ITC', 'Eras ITC'].some(f => wide(`40px "${f}", monospace`) !== wide('40px monospace'))) document.documentElement.classList.add('eras');

  // Local time and weather
  const places = [['Batangas City', 13.7565, 121.0583], ['Legazpi, Bicol', 13.1391, 123.7438]], nowB = $('.now')[0], wx = $('.wx')[0]; let at = 0;
  const icons = { sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19"/>', moon: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500Z"/>', cloud: '<path d="M7 18.500a4.500 4.500 0 0 1-.4-9A6 6 0 0 1 18 10.600a4 4 0 0 1-.5 7.900Z"/>', rain: '<path d="M7 14.500a4 4 0 0 1-.4-8A6 6 0 0 1 18 7.600a3.500 3.500 0 0 1-.5 6.900ZM8.500 18l-1 3M12.500 18l-1 3M16.500 18l-1 3"/>' };
  const words = c => c < 2 ? 'Clear' : c < 4 ? 'Cloudy' : c < 50 ? 'Foggy' : c > 94 ? 'Storm' : 'Rain';
  const tell = () => { $('.clock')[0].textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' }); };
  const sky = async () => {
    const [name, la, lo] = places[at]; $('.city')[0].textContent = name; wx.hidden = true;
    try {
      const key = 'wx' + at; let c = null;
      try { c = JSON.parse(sessionStorage.getItem(key)); } catch (_) {}
      if (!c || Date.now() - c.t > 18e5) {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,weather_code,is_day&timezone=Asia%2FManila`);
        if (!r.ok) return; const d = (await r.json()).current; c = { t: Date.now(), d: Math.round(d.temperature_2m), w: d.weather_code, s: d.is_day };
        try { sessionStorage.setItem(key, JSON.stringify(c)); } catch (_) {}
      }
      if (name !== places[at][0] || !Number.isFinite(c.d)) return;
      const k = c.w < 2 ? (c.s ? 'sun' : 'moon') : c.w < 50 ? 'cloud' : 'rain';
      wx.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>${c.d}\u00b0C`; wx.hidden = false; $('.city')[0].textContent = name + ', ' + words(c.w).toLowerCase();
    } catch (_) {}
  };
  nowB.onclick = () => { at = 1 - at; sky(); }; tell(); setInterval(tick, 1000); sky();
  function tick() { tell(); }

  // Mayon moves slower than the page
  const mt = $('.mt')[0]; let busy = false;
  addEventListener('scroll', () => { if (busy) return; busy = true; requestAnimationFrame(() => { busy = false; spot(); if (!calm && scrollY < innerHeight * 1.2) mt.style.transform = `translateY(${scrollY * .28}px)`; }); }, { passive: true });

  // The board leans toward the pointer
  const tilt = $('.tilt')[0], dev = $('.device')[0];
  if (!calm && matchMedia('(hover: hover)').matches) {
    $('.hero')[0].addEventListener('pointermove', e => { const r = tilt.getBoundingClientRect(); dev.style.setProperty('--ry', Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 700)) * 11 + 'deg'); dev.style.setProperty('--rx', Math.max(-1, Math.min(1, (r.top + r.height / 2 - e.clientY) / 500)) * 8 + 'deg'); });
    $('.hero')[0].addEventListener('pointerleave', () => { dev.style.setProperty('--ry', '0deg'); dev.style.setProperty('--rx', '0deg'); });
  }

  // Filter and rail
  const seg = $('.seg button'), thumb = $('.thumb')[0], rail = $('.rail')[0], items = $('.rail li');
  const pick = b => {
    seg.forEach(x => x.setAttribute('aria-pressed', x === b)); slide(thumb, b);
    items.forEach(i => i.hidden = b.dataset.f !== 'all' && !i.dataset.cat.split(' ').includes(b.dataset.f));
    rail.classList.remove('swap'); void rail.offsetWidth; rail.classList.add('swap'); rail.scrollLeft = 0;
  };
  seg.forEach(b => b.onclick = () => pick(b));
  $('.arrows button').forEach(b => b.onclick = () => rail.scrollBy({ left: b.dataset.d * 580, behavior: calm ? 'auto' : 'smooth' }));

  // Project sheets
  const shut = d => { if (calm) return d.close(); d.classList.add('bye'); setTimeout(() => { d.classList.remove('bye'); d.close(); }, 210); };
  $('[data-open]').forEach(b => b.onclick = () => { const d = document.getElementById(b.dataset.open); d.showModal(); d.scrollTop = 0; });
  $('.sheet').forEach(d => { $('.x', d)[0].onclick = () => shut(d); d.addEventListener('click', e => { if (e.target === d) shut(d); }); d.addEventListener('cancel', e => { e.preventDefault(); shut(d); }); });
  const linked = document.getElementById(location.hash.slice(1)); if (linked && linked.matches('.sheet')) linked.showModal();

  // Arrive on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $('.up').forEach(e => io.observe(e));
  const fit = () => { now = ''; spot(); slide(thumb, seg.find(b => b.getAttribute('aria-pressed') === 'true')); };
  fit(); addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
})();
