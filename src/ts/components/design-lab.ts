import { projects, type Project } from '../data/projects';
import { asset, byId, clicked, escapeHtml } from '../lib/dom';

function projectCard(project: Project, index: number): string {
  const [first] = project.photos;
  const title = escapeHtml(project.title);
  const thumbs =
    project.photos.length > 1
      ? `<div class="thumbs" role="group" aria-label="Foto di ${title}">${project.photos
          .map(
            (photo, i) =>
              `<button type="button" data-photo="${i}" aria-pressed="${i === 0}" aria-label="${escapeHtml(photo.alt)}"><img src="${asset(photo.image)}" alt="" loading="lazy"></button>`,
          )
          .join('')}</div>`
      : '';
  return `<article class="project" data-project="${index}">
    <div class="plate"><img src="${asset(first.image)}" alt="${escapeHtml(first.alt)}" loading="lazy"></div>
    ${thumbs}
    <div class="label">
      <p class="u">${escapeHtml(project.theme)}</p>
      <h3 class="serif">${title}</h3>
      <p>${escapeHtml(project.description)}</p>
    </div>
  </article>`;
}

/** Vetrina dei progetti: le miniature cambiano la foto grande. */
export function initDesignLab(): void {
  const list = byId('projects');
  if (!list) return;
  list.innerHTML = projects.map(projectCard).join('');

  list.addEventListener('click', (e) => {
    const button = clicked(e, 'button[data-photo]');
    const card = button?.closest<HTMLElement>('.project');
    const image = card?.querySelector<HTMLImageElement>('.plate img');
    if (!button || !card || !image) return;
    const photo = projects[Number(card.dataset.project)]?.photos[Number(button.dataset.photo)];
    if (!photo) return;
    image.src = asset(photo.image);
    image.alt = photo.alt;
    card
      .querySelectorAll('button[data-photo]')
      .forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
  });
}
