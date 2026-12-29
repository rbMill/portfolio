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
