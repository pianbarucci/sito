import { products, visibleCategories, type Category, type Product } from '../data/products';
import { asset, byId, clicked, escapeHtml, need } from '../lib/dom';

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });

function card(product: Product): string {
  const name = escapeHtml(product.name);
  const [first = ''] = product.images;
  const dots =
    product.images.length > 1
      ? `<div class="dots">${product.images
          .map(
            (src, i) =>
              `<button type="button" data-src="${asset(src)}" aria-pressed="${i === 0}" aria-label="${name}, foto ${i + 1}"></button>`,
          )
          .join('')}</div>`
      : '';
  const tag = product.tag ? `<span class="tag u">${escapeHtml(product.tag)}</span>` : '';
  return `<article class="card">
    <div class="pic"><img class="main" src="${asset(first)}" alt="${name}" loading="lazy">${dots}${tag}</div>
    <div class="meta u">
      <h3>${name}</h3>
      <p>${euro.format(product.price)}</p>
      <p>${product.sizes.map(escapeHtml).join(' · ')}</p>
      <p class="desc" style="text-transform:none">${escapeHtml(product.description)}</p>
    </div>
  </article>`;
}

export function initShop(): void {
  const grid = byId('grid');
  if (!grid || visibleCategories.length === 0) return;
  need('shop').hidden = false;
  const chips = need('chips');
  let selected: Category | 'Tutto' = 'Tutto';

  const draw = (): void => {
    // I filtri servono solo quando le categorie visibili sono più di una.
    chips.hidden = visibleCategories.length < 2;
    chips.innerHTML = (['Tutto', ...visibleCategories] as const)
      .map((c) => `<button type="button" data-category="${c}" aria-pressed="${c === selected}">${c}</button>`)
      .join('');
    grid.innerHTML = products
      .filter((p) => visibleCategories.includes(p.category))
      .filter((p) => selected === 'Tutto' || p.category === selected)
      .map(card)
      .join('');
  };

  chips.addEventListener('click', (e) => {
    const button = clicked(e, 'button[data-category]');
    if (!button) return;
    selected = button.dataset.category as Category | 'Tutto';
    draw();
    chips.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus();
  });

  grid.addEventListener('click', (e) => {
    const dot = clicked(e, '.dots button');
    const picture = dot?.closest('.pic');
    const image = picture?.querySelector<HTMLImageElement>('img.main');
    if (!dot || !picture || !image) return;
    image.src = dot.dataset.src ?? image.src;
    picture
      .querySelectorAll('.dots button')
      .forEach((other) => other.setAttribute('aria-pressed', String(other === dot)));
  });

  draw();
}
