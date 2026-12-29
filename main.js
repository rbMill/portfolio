(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero carousel
  const stage = $('.stage')[0], slides = $('.slide'), dots = $('.dot'), pause = $('.pause')[0];
  let at = 0, held = still, over = false, timer;
  const show = n => {
    at = n % slides.length;
    slides.forEach((s, i) => s.classList.toggle('on', i === at));
    dots.forEach((d, i) => i === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
    clearTimeout(timer);
    if (!held && !over) timer = setTimeout(() => show(at + 1), at === 0 ? 9000 : 5500);
  };
  const label = () => pause.textContent = held ? 'Play' : 'Pause';
  dots.forEach((d, i) => d.onclick = () => { held = true; label(); show(i); });
  pause.onclick = () => { held = !held; label(); show(at); };
  const hover = v => () => { over = v; show(at); };
  const box = $('.slides')[0];
  box.addEventListener('mouseenter', hover(true)); box.addEventListener('mouseleave', hover(false));
  stage.addEventListener('focusin', hover(true)); stage.addEventListener('focusout', hover(false));
  label(); show(0);

  // Project filter
  const buttons = $('.filters button'), cards = $('.card');
  buttons.forEach(b => b.onclick = () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    cards.forEach(c => c.hidden = b.dataset.f !== 'all' && !c.dataset.cat.split(' ').includes(b.dataset.f));
  });
  // A link to a project must still work while a filter hides it
  $('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const t = document.getElementById(a.hash.slice(1));
    if (t && t.hidden) buttons[0].click();
  }));

  // Status badge
  const badge = $('.badge')[0];
  badge.onclick = () => { [badge.textContent, badge.dataset.alt] = [badge.dataset.alt, badge.textContent]; };

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $('.reveal').forEach(e => io.observe(e));
})();
