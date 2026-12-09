/* PoNy's Miches: scroll motion after casacorazonrestaurant.com (parallax photographs, reveals as sections come on
   screen, a nav that turns solid, dots for the section you are in) and neon headings that flicker on. */
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const moving = () => !still.matches && root.dataset.motion !== 'off';

/* ---------------------------------------------------------------- the nav: clear over the cover, solid once scrolled */
const cover = document.querySelector('main > .hero--cover');
if (cover) root.classList.add('has-cover');
const onScrolled = () => root.classList.toggle('is-scrolled', scrollY > 24);
addEventListener('scroll', onScrolled, { passive: true });
onScrolled();

/* ---------------------------------------------------------------- reveals */
// a sub-page without its own marks: each block of each section reveals
if (!document.querySelector('[data-reveal]')) {
  for (const el of document.querySelectorAll('main > section:not(.hero, .band) > .wrap > *, main > section:not(.hero) .faq > *, main > section .groups > *')) {
    if (!el.closest('[data-reveal]') && !el.querySelector('[data-reveal]')) el.setAttribute('data-reveal', '');
  }
}
const reveals = [...document.querySelectorAll('[data-reveal]')];
if (moving() && 'IntersectionObserver' in window && reveals.length) {
  root.classList.add('sm');
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
  // whatever is already above the fold shows at once (an anchor link, a reload part-way down)
  requestAnimationFrame(() => reveals.forEach((el) => { if (el.getBoundingClientRect().bottom < 0) el.classList.add('is-in'); }));
}

/* ---------------------------------------------------------------- parallax */
const layers = [...document.querySelectorAll('[data-parallax]')];
if (layers.length) {
  let ticking = false;
  const place = () => {
    ticking = false;
    const vh = innerHeight;
    for (const el of layers) {
      if (!moving()) { el.style.translate = ''; continue; }
      const k = parseFloat(el.dataset.parallax) || 0;
      if (el.classList.contains('hero__bg')) {               // the cover: the photograph sinks at k of the scroll
        el.style.translate = `0 ${Math.round(Math.min(scrollY, vh * 1.2) * k)}px`;
        continue;
      }
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < -vh * 0.5 || box.top > vh * 1.5) continue;
      if (el.classList.contains('band__media')) {             // a band: the photograph travels within its own spare height
        const spare = (el.offsetHeight - el.parentElement.offsetHeight) / 2;
        const p = Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2)));
        el.style.translate = `0 ${Math.round(-p * spare)}px`;
      } else {                                                // a small photograph drifts against the page
        const r = el.getBoundingClientRect();
        const off = r.top - parseFloat(el.style.translate?.split(' ')[1] || 0) + r.height / 2 - vh / 2;
        el.style.translate = `0 ${Math.round(off * k)}px`;
      }
    }
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(place); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  still.addEventListener('change', ask);
  place();
}

/* ---------------------------------------------------------------- the cover's words drift up and fade as it leaves */
const words = cover && cover.querySelector('.cover');
if (words) {
  let t = false;
  const drift = () => {
    t = false;
    if (!moving()) { words.style.translate = ''; words.style.opacity = ''; return; }
    const p = Math.min(1, scrollY / (innerHeight * 0.8));
    words.style.translate = `0 ${Math.round(p * -80)}px`;
    words.style.opacity = String(1 - p * 0.9);
  };
  addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(drift); } }, { passive: true });
  drift();
}

/* ---------------------------------------------------------------- dots: the section you are in */
const dots = [...document.querySelectorAll('.dots a')];
if (dots.length) {
  const targets = dots.map((a) => { const id = a.getAttribute('href').slice(1); return id === 'top' ? cover : document.getElementById(id); });
  const mark = () => {
    const mid = innerHeight / 2; let on = 0;
    targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= mid) on = i; });
    dots.forEach((a, i) => { a.classList.toggle('is-active', i === on); if (i === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}

/* ---------------------------------------------------------------- neon: select headings flicker on like the sign over the bar.
   The cover title lights once the hero's entrance is through; the rest as they come on screen. Lit at once without the motion. */
const neons = [...document.querySelectorAll('.neon')];
if (neons.length && root.classList.contains('sm')) {
  const light = (el) => el.classList.add('is-lit');
  // the kit's hero entrance (motion.js) marks the hero .is-entered when the words have risen; 2.6 s at most
  const afterEntrance = (go) => {
    const hero = document.querySelector('.hero[data-enter]');
    if (!hero || hero.classList.contains('is-entered')) return go();
    let fired = false;
    const once = () => { if (!fired) { fired = true; mo.disconnect(); go(); } };
    const mo = new MutationObserver(() => { if (hero.classList.contains('is-entered')) once(); });
    mo.observe(hero, { attributes: true, attributeFilter: ['class'] });
    setTimeout(once, 2600);
  };
  // a band title lights as soon as it is a fifth of the way up the screen; a fast scroll that stops past it
  // still lights whatever is on screen (scrollend, with a timer where it is missing)
  const nio = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { nio.unobserve(e.target); light(e.target); }
  }, { rootMargin: '0px 0px -20% 0px', threshold: 0 });
  let settle;
  const sweep = () => neons.forEach((el) => {
    if (el.classList.contains('is-lit') || el.dataset.neon === 'load') return;
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) { nio.unobserve(el); light(el); }
  });
  addEventListener('scroll', () => { clearTimeout(settle); settle = setTimeout(sweep, 160); }, { passive: true });
  for (const el of neons) {
    if (el.dataset.neon === 'load') afterEntrance(() => setTimeout(() => light(el), 150));
    else nio.observe(el);
  }
} else neons.forEach((el) => el.classList.add('is-lit'));

/* ---------------------------------------------------------------- the food-and-drink panel: Escape closes it until the pointer
   leaves the word (the kit opens it on hover and on focus) */
{
  const menuItems = [...document.querySelectorAll('.nav__item')].filter((it) => it.querySelector('.nav__menu'));
  // capture phase: runs before the kit's own Escape handler, which would blur the focused link
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.querySelector('.nav.is-open')) return;
    const item = menuItems.find((it) => it.matches(':hover') || it.contains(document.activeElement));
    if (!item) return;
    e.stopPropagation();
    item.classList.add('is-dismissed');
    if (item.contains(document.activeElement)) item.querySelector('.nav__link')?.focus();
  }, true);
  for (const item of menuItems) {
    item.addEventListener('pointerleave', () => item.classList.remove('is-dismissed'));
    item.addEventListener('focusout', (e) => { if (e.relatedTarget && !item.contains(e.relatedTarget)) item.classList.remove('is-dismissed'); });
  }
}

/* ---------------------------------------------------------------- the OPEN sign on the hours board: lit only while the
   kit's open-now line says the bar is open ("Open now, until ..."); dark when closed or when the hours can't be read */
{
  const board = document.querySelector('.hours-board');
  const status = board?.querySelector('[data-open-now]');
  if (status) {
    const update = () => board.classList.toggle('is-open', /^Open now/.test(status.textContent.trim()));
    update();
    new MutationObserver(update).observe(status, { childList: true, characterData: true, subtree: true });
  }
}

/* ---------------------------------------------------------------- the ABC15 video in the press section: a poster that links
   to YouTube; a click swaps in the player (youtube-nocookie), so nothing from YouTube loads until the visitor asks for it */
for (const a of document.querySelectorAll('a[data-yt]')) {
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`;
    f.title = a.getAttribute('aria-label').replace(/^Play the /, '');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.className = 'press__frame';
    a.replaceWith(f);
    f.focus();
  });
}
