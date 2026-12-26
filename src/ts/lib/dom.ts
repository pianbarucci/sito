/** Percorso di un file in public/, valido sia in sviluppo sia nel sito pubblicato. */
export const asset = (path: string): string => import.meta.env.BASE_URL + path;

/** Elemento con quell'id, oppure null se la pagina corrente non lo contiene. */
export const byId = <T extends HTMLElement = HTMLElement>(id: string): T | null =>
  document.getElementById(id) as T | null;

/** Come byId, ma segnala subito un errore chiaro se l'elemento manca. */
export const need = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = byId<T>(id);
  if (!el) throw new Error(`Elemento #${id} non trovato nella pagina`);
  return el;
};

export const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const reducedMotion = (): boolean =>
  matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Bottone più vicino al punto cliccato che corrisponde al selettore. */
export const clicked = (event: Event, selector: string): HTMLButtonElement | null =>
  event.target instanceof Element ? event.target.closest<HTMLButtonElement>(selector) : null;
