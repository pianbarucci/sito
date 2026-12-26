import { need } from '../lib/dom';

/**
 * Ritaglia la voce di menu sulla forma del testo: il CSS inverte i colori dello
 * sfondo dentro il ritaglio, così il menu resta leggibile su qualsiasi foto.
 */
function inkify(el: HTMLElement): void {
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = Math.min(devicePixelRatio || 1, 3);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(rect.width * ratio);
  canvas.height = Math.ceil(rect.height * ratio);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const style = getComputedStyle(el);
  ctx.scale(ratio, ratio);
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.fillStyle = '#000';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = style.letterSpacing;

  const raw = el.textContent ?? '';
  const text = style.textTransform === 'uppercase' ? raw.toUpperCase() : raw;
  const measured = ctx.measureText(text).width;
  if (!measured) return;
  const squeeze = Math.min(1, rect.width / measured);
  const width = measured * squeeze;
  const left = (rect.width - width) / 2;

  ctx.save();
  ctx.translate(left, 0);
  ctx.scale(squeeze, 1);
  ctx.fillText(text, 0, rect.height / 2 + 1);
  ctx.restore();
  if (el.hasAttribute('aria-current')) ctx.fillRect(left, rect.height - 3, width, 1.2);

  const mask = `url(${canvas.toDataURL()})`;
  el.style.setProperty('-webkit-mask-image', mask);
  el.style.setProperty('mask-image', mask);
}

export function initNav(): void {
  const nav = document.querySelector<HTMLElement>('.nav');
  const logo = document.querySelector<HTMLElement>('.flogo');
  const bar = document.querySelector<HTMLElement>('.bar');
  if (!nav || !logo || !bar) return;

  const inkAll = (): void => document.querySelectorAll<HTMLElement>('.ink').forEach(inkify);

  // Il menu sta sotto la barra scorrevole, poi si aggancia in alto.
  const place = (): void => {
    const top = `${Math.max(bar.getBoundingClientRect().bottom, 0) + 12}px`;
    logo.style.top = top;
    nav.style.top = top;
    nav.style.height = `${logo.offsetHeight}px`;
  };

  // Voce attiva: la pagina corrente oppure, nella home, la sezione al centro dello schermo.
  const links = nav.querySelectorAll<HTMLAnchorElement>('a[data-nav]');
  const setActive = (key: string, current: 'page' | 'true'): void => {
    links.forEach((link) => {
      if (link.dataset.nav === key) link.setAttribute('aria-current', current);
      else link.removeAttribute('aria-current');
    });
    inkAll();
  };

  const page = document.body.dataset.page ?? '';
  if (page === 'home') {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id, 'true')),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', 'design-lab', 'bosco', 'attivita', 'podere'].forEach((id) => observer.observe(need(id)));
  } else {
    setActive(page, 'page');
  }

  // Menu per il telefono.
  const button = need('menuBtn');
  const menu = need('mnav');
  const setMenu = (open: boolean): void => {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Chiudi' : 'Menu';
    menu.style.top = `${nav.getBoundingClientRect().bottom}px`;
    inkAll();
  };
  const isOpen = (): boolean => menu.classList.contains('open');
  button.addEventListener('click', () => setMenu(!isOpen()));
  menu.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a')) setMenu(false);
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setMenu(false);
      button.focus();
    }
  });

  const refresh = (): void => {
    place();
    inkAll();
  };
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth > 860 && isOpen()) setMenu(false);
    refresh();
  });
  refresh();
  void document.fonts.ready.then(refresh);
}
