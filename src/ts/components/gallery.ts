import { rooms } from '../data/rooms';
import { asset, byId, clicked, need, reducedMotion } from '../lib/dom';

/** Striscia di foto della casa, con ingrandimento a tutto schermo. */
export function initGallery(): void {
  const strip = byId('strip');
  if (!strip) return;

  strip.innerHTML = rooms
    .map(
      (room, i) =>
        `<figure><button type="button" data-index="${i}" aria-label="Apri foto: ${room.caption}"><img src="${asset(room.image)}" alt="${room.caption}" loading="lazy"></button><figcaption>${room.caption}</figcaption></figure>`,
    )
    .join('');

  const slide = (direction: 1 | -1): void =>
    strip.scrollBy({
      left: direction * strip.clientWidth * 0.8,
      behavior: reducedMotion() ? 'auto' : 'smooth',
    });
  need('sPrev').addEventListener('click', () => slide(-1));
  need('sNext').addEventListener('click', () => slide(1));

  const box = need('lb');
  const image = need<HTMLImageElement>('lbImg');
  const caption = need('lbCap');
  const closeButton = need('lbX');
  let index = 0;
  let opener: HTMLElement | null = null;

  const show = (next: number): void => {
    index = (next + rooms.length) % rooms.length;
    const room = rooms[index];
    if (!room) return;
    image.src = asset(room.image);
    image.alt = room.caption;
    caption.textContent = `${room.caption} · ${index + 1}/${rooms.length}`;
  };
  const close = (): void => {
    box.classList.remove('open');
    opener?.focus();
  };

  strip.addEventListener('click', (e) => {
    const button = clicked(e, 'button[data-index]');
    if (!button) return;
    opener = button;
    show(Number(button.dataset.index));
    box.classList.add('open');
    closeButton.focus();
  });
  closeButton.addEventListener('click', close);
  need('lbP').addEventListener('click', () => show(index - 1));
  need('lbN').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => {
    if (e.target === box) close();
  });
  addEventListener('keydown', (e) => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}
