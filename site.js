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
    const update = () => board.classList.toggle('is-open', /^(Open now|Abierto ahora)/.test(status.textContent.trim()));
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

/* ---------------------------------------------------------------- the phone and tablet menu as a sidebar (site.css section 18).
   The kit opens and closes it (.nav.is-open, its toggle, its Escape); this adds the rest: the page behind goes inert while it
   is open, focus moves into it and back out, it slides out before closing, a tap on the dimmed page closes it, and a sideways
   swipe anywhere opens it (a swipe to the right closes it). A swipe that starts inside something that scrolls sideways
   (the dish strip, the neon wall) stays that thing's own, and so do the screen's outer 24px, where the phone's back and
   forward gestures live. */
{
  const nav = document.querySelector('header.nav');
  const toggle = nav?.querySelector('.nav__toggle');
  const narrow = matchMedia('(max-width: 1023px)');
  if (nav && toggle) {
    const links = nav.querySelector('.nav__links');
    const actions = nav.querySelector('.nav__actions');
    const isOpen = () => nav.classList.contains('is-open');
    let passing = false;   // our own toggle.click(), let through to the kit
    const kitToggle = () => { passing = true; toggle.click(); passing = false; };
    let byKeys = false;   // opened from the keyboard: focus moves to the first word (a tap or a swipe leaves it, so no ring shows)
    const open = () => { if (!isOpen()) { byKeys = false; kitToggle(); } };
    let closing = 0;
    const close = (refocus) => {
      if (!isOpen() || closing) return;
      const finish = () => { const inside = refocus || nav.contains(document.activeElement) || document.activeElement === document.body; closing = 0; nav.classList.remove('is-closing'); if (isOpen()) kitToggle(); if (inside) toggle.focus({ preventScroll: true }); };
      if (!narrow.matches) return finish();
      nav.classList.add('is-closing');
      closing = setTimeout(finish, moving() ? 240 : 120);
    };

    // the words in the drawer: when one no longer fits beside its arrow, "Food and drink" becomes "Food & Drinks" first,
    // and only then do all the words step down in size together (never below 18px)
    const words = [...links.querySelectorAll('.nav__item > .nav__link')];
    const labelNode = (a) => [...a.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    const longNames = new Map(words.map((a) => [a, labelNode(a)?.textContent]));
    // a language switch rewrites the words: take the new ones as the long names
    document.addEventListener('pony:lang', () => { if (!isOpen()) for (const a of words) longNames.set(a, labelNode(a)?.textContent); });
    const cramped = () => words.some((a) => {
      const item = a.parentElement, more = item.querySelector('.nav__expand');
      return a.scrollWidth + (more?.offsetWidth || 0) > item.clientWidth + 0.5;
    });
    const unfit = () => {
      for (const a of words) { a.style.fontSize = ''; const n = labelNode(a); if (n && longNames.get(a)) n.textContent = longNames.get(a); }
    };
    const fit = () => {
      unfit();
      if (!cramped()) return;
      for (const a of words) { const n = labelNode(a); if (n && /^\s*Food and drink/i.test(n.textContent)) n.textContent = n.textContent.replace(/Food and drink/i, 'Food & Drinks'); }
      let size = parseFloat(getComputedStyle(words[0]).fontSize);
      while (cramped() && size > 18) { size -= 1; for (const a of words) a.style.fontSize = `${size}px`; }
    };
    new ResizeObserver(() => { if (isOpen() && narrow.matches) fit(); }).observe(links);

    // the page behind the drawer: inert while it is open (the logo and skip link too), so Tab and a screen reader stay inside
    const behind = () => [...document.body.children].filter((el) => el !== nav && !/^(SCRIPT|TEMPLATE)$/.test(el.tagName))
      .concat([...nav.querySelectorAll('.skip-link, .nav__logo')]);
    const sync = () => {
      const on = isOpen() && narrow.matches;
      for (const el of behind()) el.inert = on;
      if (on) fit(); else unfit();
      if (on) {
        nav.style.setProperty('--drawer-foot', `${actions?.offsetHeight || 220}px`);
        if (byKeys) links?.querySelector('.nav__item a[href]')?.focus({ preventScroll: true });
      }
    };
    let was = isOpen();
    new MutationObserver(() => { if (isOpen() !== was) { was = isOpen(); sync(); } }).observe(nav, { attributes: true, attributeFilter: ['class'] });
    narrow.addEventListener('change', sync);
    new ResizeObserver(() => { if (isOpen()) nav.style.setProperty('--drawer-foot', `${actions.offsetHeight}px`); }).observe(actions);

    // the close button, Escape and a tap on the dimmed page (the header's own box, under the scrim) slide it out first
    document.addEventListener('click', (e) => {
      if (passing) return;
      if (!isOpen()) { if (toggle.contains(e.target)) { byKeys = e.detail === 0; nav.classList.remove('from-left'); } return; }
      if (!narrow.matches) return;
      if (toggle.contains(e.target)) { e.stopPropagation(); close(false); }
      else if (e.target.closest?.('.nav__dismiss')) { e.stopPropagation(); close(false); }
      else if (e.target === nav || e.target.classList?.contains('nav__bar')) { e.stopPropagation(); close(false); }
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !isOpen() || !narrow.matches) return;
      e.stopPropagation();
      close(true);
    }, true);

    // the swipe
    const scrollsSideways = (el) => {
      for (; el && el !== document.body; el = el.parentElement) {
        const ox = getComputedStyle(el).overflowX;
        if ((ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 1) return true;
      }
      return false;
    };
    let sx = 0, sy = 0, track = false;
    document.addEventListener('touchstart', (e) => {
      track = false;
      if (!narrow.matches || e.touches.length !== 1 || closing) return;
      const t = e.touches[0];
      sx = t.clientX; sy = t.clientY;
      if (sx < 24 || sx > innerWidth - 24) return;
      if (e.target.closest?.('input, textarea, select, iframe, video, [data-no-swipe]')) return;
      if (scrollsSideways(e.target)) return;
      track = true;
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (!track) return;
      const t = e.touches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { track = false; return; }   // a scroll: let it be
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
      track = false;
      if (!isOpen()) { nav.classList.toggle('from-left', dx > 0); open(); }   // a swipe to the right brings it in from the left
      else if ((dx > 0) !== nav.classList.contains('from-left')) close(false);
    }, { passive: true });
    const stop = () => { track = false; };
    document.addEventListener('touchend', stop, { passive: true });
    document.addEventListener('touchcancel', stop, { passive: true });
  }
}

/* ---------------------------------------------------------------- the hero's open line: "Opens today at 11 a.m." (the kit writes
   "Closed, opens ..."; under the cover's big title the "Closed" reads as a warning, so it goes) */
for (const el of document.querySelectorAll('.cover__open[data-open-now], .nav__drawer-status [data-open-now]')) {
  const trim = () => {
    const t = el.textContent;
    if (/^Closed, opens /.test(t)) el.textContent = t.replace(/^Closed, opens /, 'Opens ');
    else if (/^Cerrado, abre /.test(t)) el.textContent = t.replace(/^Cerrado, abre /, 'Abre ');
  };
  trim();
  new MutationObserver(trim).observe(el, { childList: true, characterData: true, subtree: true });
}


/* ---------------------------------------------------------------- In the news: three articles, the rest behind View more */
{
  const list = document.getElementById('press-list');
  const btn = document.querySelector('.press__toggle');
  if (list && btn && list.querySelector('.press__more')) {
    root.classList.add('js-press');
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const all = list.classList.toggle('is-all');
      btn.setAttribute('aria-expanded', String(all));
      btn.textContent = all ? 'View fewer' : 'View more';
      if (all) list.querySelector('.press__more a')?.focus();
    });
  }
}

/* ---------------------------------------------------------------- the side socials (desktop): white once the hero has gone,
   hidden (and out of the tab order) from the Visit section ("Come by") on, which has its own follow row; on a page
   without it, from the footer's Follow row */
{
  const fl = document.querySelector('.float-social');
  if (fl) {
    const hero = document.querySelector('main > .hero--cover');
    const follow = document.querySelector('main > #visit') || document.querySelector('.footer__social');
    if (hero) new IntersectionObserver(([e]) => fl.classList.toggle('is-white', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    else fl.classList.add('is-white');
    // the root reaches far above the screen, so the target counts as reached from the moment its top passes 85% of the
    // screen height until it is scrolled back below that line, however far past it the page has gone
    if (follow) new IntersectionObserver(([e]) => { fl.classList.toggle('is-off', e.isIntersecting); fl.inert = e.isIntersecting; }, { rootMargin: '100000px 0px -15% 0px' }).observe(follow);
  }
}

/* Draggable marquee: JS drives the scroll so a drag can push it either way. */
(() => {
  const m = document.querySelector('.marquee');
  if (!m || matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off') return;
  const track = m.querySelector('.marquee__track'), set = m.querySelector('.marquee__set');
  m.classList.add('is-drag-ready');
  let x = 0, last = performance.now(), drag = null, hover = false, vel = 0;
  const speed = () => set.offsetWidth / (innerWidth < 640 ? 70 : 90);
  const wrap = () => { const w = set.offsetWidth; if (w) { x %= w; if (x > 0) x -= w; } };
  const tick = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!drag) { x -= (hover ? 0 : speed()) * dt; x += vel * dt; vel *= Math.pow(0.04, dt); }
    wrap(); track.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  m.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  m.addEventListener('pointerleave', () => { hover = false; });
  m.addEventListener('focusin', () => { hover = true; });
  m.addEventListener('focusout', () => { hover = false; });
  m.addEventListener('pointerdown', e => {
    drag = { sx: e.clientX, x0: x, lx: e.clientX, lt: e.timeStamp, id: e.pointerId }; vel = 0;
  });
  m.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!m.classList.contains('is-dragging') && Math.abs(e.clientX - drag.sx) > 4) { m.classList.add('is-dragging'); m.setPointerCapture(e.pointerId); }
    const dt = Math.max(1, e.timeStamp - drag.lt);
    vel = (e.clientX - drag.lx) / dt * 1000; drag.lx = e.clientX; drag.lt = e.timeStamp;
    x = drag.x0 + (e.clientX - drag.sx);
  });
  const end = () => { if (!drag) return; drag = null; m.classList.remove('is-dragging'); vel = Math.max(-3000, Math.min(3000, vel)); };
  m.addEventListener('pointerup', end); m.addEventListener('pointercancel', end);
})();

/* ---------------------------------------------------------------- the dish and drink photographs as carousels (phones; the full menu's rows at every width, [data-carousel-all]).
   A swipe row with Previous and Next buttons under it; it moves on by itself every 4.5 s and loops on past the last photo (copies follow it) rather than rewinding,
   the end. It holds still while a finger or the pointer is on it, while it is off screen, and for reduced motion. */
{
  const phone = matchMedia('(max-width: 639px)');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off';
  const arrow = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  for (const strip of document.querySelectorAll('[data-carousel]')) {
    const items = [...strip.children].filter((el) => el.tagName === 'A');
    if (items.length < 2) continue;
    const noun = strip.dataset.carousel === 'drinks' ? 'drink' : 'dish';
    const ctl = document.createElement('div');
    ctl.className = 'carousel-ctl';
    ctl.innerHTML = `<span class="carousel-ctl__dots" aria-hidden="true">${items.map(() => '<i></i>').join('')}</span>`
      + `<span class="carousel-ctl__btns"><button type="button" class="carousel-ctl__btn" aria-label="Previous ${noun}">${arrow('M15 18l-6-6 6-6')}</button>`
      + `<button type="button" class="carousel-ctl__btn" aria-label="Next ${noun}">${arrow('M9 18l6-6-6-6')}</button></span>`;
    strip.after(ctl);
    const [prev, next] = ctl.querySelectorAll('button');
    const dots = [...ctl.querySelectorAll('i')];
    const pad = () => parseFloat(getComputedStyle(strip).scrollPaddingInlineStart) || 0;
    // "infinite": copies of every photo follow the last one, so Next from the end keeps going forward; once the strip
    // rests on a copy it jumps, unseen, to the same photo in the first set (copies are hidden from readers and keys)
    const n = items.length;
    const clones = items.map((el) => {
      const c = el.cloneNode(true);
      c.classList.add('is-clone');
      c.removeAttribute('data-reveal'); c.removeAttribute('data-parallax'); c.removeAttribute('id');
      c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1;
      c.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
      return c;
    });
    clones.forEach((c) => strip.append(c));
    const all = items.concat(clones);
    const left = (el) => el.offsetLeft - strip.offsetLeft - pad();
    const raw = () => {
      const x = strip.scrollLeft;
      let best = 0, d = Infinity;
      all.forEach((el, i) => { const dd = Math.abs(left(el) - x); if (dd < d) { d = dd; best = i; } });
      return best;
    };
    const index = () => raw() % n;
    const jump = (x) => { strip.style.scrollSnapType = 'none'; strip.scrollLeft = x; strip.offsetWidth; strip.style.scrollSnapType = ''; };
    const settle = () => { const r = raw(); if (r >= n) jump(left(items[r - n])); };
    let settleT = 0;
    strip.addEventListener('scroll', () => { clearTimeout(settleT); settleT = setTimeout(settle, 140); }, { passive: true });
    const go = (i) => {
      const r = raw();
      if (i < 0 || (i % n) < 0) { // Previous from the first: stand on the first copy, then step back onto the last photo
        if (r < n) jump(left(clones[r]));
        strip.scrollTo({ left: left(all[(r < n ? r + n : r) - 1]), behavior: still ? 'auto' : 'smooth' });
        return;
      }
      const target = r + (i - (r % n));   // the next slot to the right of where it stands
      strip.scrollTo({ left: left(all[Math.min(target, all.length - 1)]), behavior: still ? 'auto' : 'smooth' });
    };
    const mark = () => { const i = index(); dots.forEach((dot, k) => dot.classList.toggle('is-on', k === i)); };
    strip.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    mark();
    let held = false, seen = false, rest = 0, timer = 0;
    const hold = () => { held = true; clearTimeout(rest); };
    const release = () => { clearTimeout(rest); rest = setTimeout(() => { held = false; }, 6000); };
    prev.addEventListener('click', () => { go(index() - 1); hold(); release(); });
    next.addEventListener('click', () => { go(index() + 1); hold(); release(); });
    strip.addEventListener('touchstart', hold, { passive: true });
    strip.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(); });
    strip.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') release(); });
    strip.addEventListener('touchend', release, { passive: true });
    for (const el of [strip, ctl]) { el.addEventListener('focusin', hold); el.addEventListener('focusout', release); }
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.5 }).observe(strip);
    if (!still) timer = setInterval(() => {
      if ((phone.matches || strip.hasAttribute('data-carousel-all')) && seen && !held && !document.hidden && !document.body.classList.contains('nav-locked')) go(index() + 1);
    }, 4500);
  }
}

/* ---------------------------------------------------------------- the stars under the headings turn only while on screen */
{
  const io = new IntersectionObserver((es) => { for (const e of es) e.target.classList.toggle('is-on', e.isIntersecting); });
  // revealed once, when most of the line is in view: the rule draws out and pushes the star along
  const rv = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('is-revealed'); rv.unobserve(e.target); } },
    { rootMargin: '0px 0px -12% 0px' });
  for (const d of document.querySelectorAll('.divider')) { io.observe(d); rv.observe(d); }
}


/* ---------------------------------------------------------------- full menu: bottom bar with the group on screen, a link back to the one before and on to the next */
{
  const bar = document.querySelector('.menu-next');
  // phones and tablets: one group after another (they stack); desktop: the three sections (groups sit in columns there)
  const groupList = [...document.querySelectorAll('main .groups [id]')].filter(g => g.querySelector(':scope > .t-label'));
  const sectionList = [...document.querySelectorAll('main > section[id]')].filter(s => s.querySelector('h2'));
  const wide = matchMedia('(min-width: 1024px)');
  const top = document.querySelector('.menu-top');
  const foot = document.querySelector('footer.closing');
  if (bar && groupList.length && sectionList.length && top && foot) {
    const now = bar.querySelector('.menu-next__now'), go = bar.querySelector('.menu-next__go'), name = bar.querySelector('.menu-next__name');
    const back = bar.querySelector('.menu-next__prev');
    const label = g => g === foot ? 'Book a table' : (g.querySelector(':scope > .t-label') || g.querySelector('h2')).textContent.trim();
    let last = '';
    const update = () => {
      const groups = [...(wide.matches ? sectionList : groupList), foot];   // the last step is Book a table
      const line = innerHeight * 0.4;
      let i = -1;
      for (let k = 0; k < groups.length; k++) if (groups[k].getBoundingClientRect().top <= line) i = k;
      const show = top.getBoundingClientRect().bottom < innerHeight * 0.5 && foot.getBoundingClientRect().top > innerHeight * 0.5 && i < groups.length - 1;
      const next = groups[i + 1];
      const key = [show, i, wide.matches, document.documentElement.lang].join('|');
      if (key === last) return;
      last = key;
      bar.dataset.state = show ? 'on' : 'off';
      bar.inert = !show;
      if (!next) return;
      now.textContent = i >= 0 ? label(groups[i]) : '';
      name.textContent = label(next);
      go.href = '#' + next.id;
      // Previous: the part before the one on screen; from the first part, the top of the menu
      if (back) back.href = i >= 1 ? '#' + groups[i - 1].id : '#top';
    };
    let raf = 0;
    const queue = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue, { passive: true });

    // phones: the strip goes inside the Book / Order bar, so it can never sit under it or float apart from it
    const ab = document.querySelector('body > nav.actionbar');
    const phone = matchMedia('(max-width: 639px)');
    const spot = document.createComment('menu-next');
    bar.before(spot);
    const place = () => {
      if (ab && phone.matches) { if (bar.parentNode !== ab) ab.prepend(bar); }
      else if (bar.parentNode !== spot.parentNode) spot.after(bar);
    };
    place();
    phone.addEventListener('change', place);

    // Next: a quick glide to the group (about 0.45 s), not a jump; any wheel, touch or key stops it
    let glide = 0;
    const stopGlide = () => { cancelAnimationFrame(glide); glide = 0; };
    for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, stopGlide, { passive: true });
    const glideTo = (link, e) => {
      const id = link.getAttribute('href').slice(1), el = id === 'top' ? null : document.getElementById(id);
      if (id !== 'top' && !el) return;
      e.preventDefault();
      const off = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
      // the target is re-read every frame: photos loading above it can move it while the page glides
      const target = () => el ? Math.max(0, Math.min(el.getBoundingClientRect().top + scrollY - off, document.documentElement.scrollHeight - innerHeight)) : 0;
      const from = scrollY, to = target();
      history.replaceState(null, '', el ? '#' + id : location.pathname + location.search);
      stopGlide();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off') { scrollTo(0, to); return; }
      const dur = Math.min(600, 320 + Math.abs(to - from) / 12), t0 = performance.now();
      const ease = t => 1 - Math.pow(1 - t, 4);
      const step = now => {
        const t = Math.min(1, (now - t0) / dur);
        scrollTo(0, from + (target() - from) * ease(t));
        glide = t < 1 ? requestAnimationFrame(step) : 0;
        if (t === 1) setTimeout(() => { if (!glide && Math.abs(target() - scrollY) > 2) scrollTo(0, target()); }, 250);
      };
      glide = requestAnimationFrame(step);
    };
    go.addEventListener('click', e => glideTo(go, e));
    back?.addEventListener('click', e => glideTo(back, e));
    new MutationObserver(() => { last = ''; setTimeout(update, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    update();
  }
}

/* ---------------------------------------------------------------- footer year: 2027 (launch year), then the current year */
for (const el of document.querySelectorAll('[data-year]')) {
  const y = String(Math.max(2027, new Date().getFullYear()));
  if (el.textContent !== y) el.textContent = y;
}

