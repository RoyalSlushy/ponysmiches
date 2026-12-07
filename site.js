/* the place hero: its photograph fills what the words leave of the first screen (site.css reads --hero-words);
   measured again when the words reflow (a resize, another font pairing) */
const hero = document.querySelector('main > section.hero--place');
const words = hero && hero.querySelector(':scope > .wrap > .hero-text > .hero__text');
if (words && 'ResizeObserver' in window) {
  const wide = matchMedia('(min-width: 640px)');
  const fit = () => {
    if (wide.matches) hero.style.setProperty('--hero-words', Math.ceil(words.getBoundingClientRect().height) + 'px');
    else hero.style.removeProperty('--hero-words');
  };
  new ResizeObserver(fit).observe(words);
  wide.addEventListener('change', fit);
  fit();
}

/* the font switch: four pairings, kept between visits (the head sets html[data-font] before paint) */
const KEY = 'pm-font';
const root = document.documentElement;
const pop = document.getElementById('type-pop');
if (pop) {
  const now = root.dataset.font || 'classic';
  const radios = [...pop.querySelectorAll('input[name="font"]')];
  const btnName = document.querySelector('.type-switch__btn .ts-current');
  const show = (v) => {
    const r = radios.find((x) => x.value === v) || radios[0];
    r.checked = true;
    if (btnName) btnName.textContent = r.dataset.name;
  };
  show(now);
  pop.addEventListener('change', (e) => {
    const v = e.target.value;
    if (v === 'classic') delete root.dataset.font; else root.dataset.font = v;
    try { localStorage.setItem(KEY, v); } catch {}
    show(v);
  });
}
