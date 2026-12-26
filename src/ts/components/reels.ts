import { instagramReelUrl } from '../data/contacts';
import { reels, type Reel } from '../data/reels';
import { asset, byId, clicked, escapeHtml } from '../lib/dom';

function reelCard(reel: Reel): string {
  const media = reel.video
    ? `<video src="${asset(reel.video)}" poster="${asset(reel.poster)}" muted loop playsinline preload="metadata"></video>
       <button type="button" class="play" aria-label="Riproduci o metti in pausa">▶</button>`
    : `<img src="${asset(reel.poster)}" alt="" loading="lazy">`;
  return `<div class="reel u${reel.video ? ' has' : ''}">${media}
    <div class="rc"><b style="text-transform:none">${escapeHtml(reel.title)}</b><a href="${instagramReelUrl}${reel.id}/">Guarda su Instagram</a></div>
  </div>`;
}

export function initReels(): void {
  const list = byId('reels');
  if (!list) return;
  list.innerHTML = reels.map(reelCard).join('');
  list.addEventListener('click', (e) => {
    const button = clicked(e, '.play');
    const video = button?.parentElement?.querySelector('video');
    if (!button || !video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
    button.textContent = video.paused ? '▶' : '❚❚';
  });
}
