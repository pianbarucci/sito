import { byId, need, reducedMotion } from '../lib/dom';

const play = (video: HTMLVideoElement): void => void video.play().catch(() => undefined);

type SafariVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** Video della fototrappola: parte quando è visibile, con comandi e audio. */
export function initTrapVideo(): void {
  const video = byId<HTMLVideoElement>('trap') as SafariVideo | null;
  if (!video) return;
  const playButton = need('trapPlay');
  const soundButton = need('trapSound');
  // Dopo un comando dell'utente il video non riparte più da solo.
  let userControlled = false;

  const label = (): void => {
    playButton.textContent = video.paused ? 'Riproduci' : 'Pausa';
  };
  playButton.addEventListener('click', () => {
    userControlled = true;
    if (video.paused) play(video);
    else video.pause();
  });
  video.addEventListener('play', () => {
    video.classList.remove('neg');
    label();
  });
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !video.ended) video.classList.add('neg');
    label();
  });
  soundButton.addEventListener('click', () => {
    video.muted = !video.muted;
    soundButton.textContent = video.muted ? 'Audio: off' : 'Audio: on';
    soundButton.setAttribute('aria-pressed', String(!video.muted));
    if (!video.muted) {
      userControlled = true;
      play(video);
    }
  });
  need('trapFull').addEventListener('click', () => {
    if (video.requestFullscreen) void video.requestFullscreen().catch(() => undefined);
    else video.webkitEnterFullscreen?.();
  });

  if (reducedMotion()) return;
  new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) video.pause();
        else if (!userControlled) play(video);
      }),
    { threshold: 0.4 },
  ).observe(video);
}

/** I video verticali: partono quando entrano nello schermo. */
export function initStoryVideos(): void {
  const videos = document.querySelectorAll<HTMLVideoElement>('.duo video, .lab-video video');
  if (reducedMotion()) {
    videos.forEach((video) => (video.controls = true));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) play(video);
        else video.pause();
      }),
    { threshold: 0.3 },
  );
  videos.forEach((video) => observer.observe(video));
}
