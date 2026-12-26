import { airbnbUrl, email, maxGuests } from '../data/contacts';
import { byId, clicked, need } from '../lib/dom';

/** Giorno nel formato AAAA-MM-GG: si confronta come testo e va bene per Airbnb. */
type DayKey = string;

const pad = (n: number): string => String(n).padStart(2, '0');
const toKey = (d: Date): DayKey => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toDate = (key: DayKey): Date => {
  const [year = 0, month = 1, day = 1] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
};
const shortDate = (key: DayKey): string =>
  toDate(key).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
const nightsBetween = (from: DayKey, to: DayKey): number =>
  Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86_400_000);

/** Scelta di date e ospiti. Non conosce le notti occupate: quelle si verificano su Airbnb. */
export function initCalendar(): void {
  const months = byId('months');
  if (!months) return;
  const prev = need<HTMLButtonElement>('prev');
  const minus = need<HTMLButtonElement>('gMinus');
  const plus = need<HTMLButtonElement>('gPlus');

  const now = new Date();
  const today = toKey(now);
  /** Mesi di distanza da quello corrente. */
  let offset = 0;
  let checkIn: DayKey | null = null;
  let checkOut: DayKey | null = null;
  let guests = 2;

  const monthHtml = (first: Date): string => {
    const year = first.getFullYear();
    const month = first.getMonth();
    const length = new Date(year, month + 1, 0).getDate();
    const blanks = (first.getDay() + 6) % 7;
    const weekdays = ['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((d) => `<span class="dow">${d}</span>`).join('');
    let days = '';
    for (let day = 1; day <= length; day++) {
      const date = new Date(year, month, day);
      const key = toKey(date);
      const selected = key === checkIn || key === checkOut;
      const inRange = checkIn !== null && checkOut !== null && key > checkIn && key < checkOut;
      const label = date.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' });
      days += `<button type="button" class="day${selected ? ' sel' : inRange ? ' inrange' : ''}" data-day="${key}" aria-pressed="${selected}" aria-label="${label}"${key < today ? ' disabled' : ''}>${day}</button>`;
    }
    const title = first.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
    return `<div class="month"><h4>${title}</h4><div class="days">${weekdays}${'<span></span>'.repeat(blanks)}${days}</div></div>`;
  };

  const drawSummary = (): void => {
    need('inLabel').textContent = checkIn ? shortDate(checkIn) : 'Scegli';
    need('outLabel').textContent = checkOut ? shortDate(checkOut) : 'Scegli';
    need('gCount').textContent = String(guests);
    minus.disabled = guests <= 1;
    plus.disabled = guests >= maxGuests;

    const airbnb = new URL(airbnbUrl);
    let summary = checkIn ? 'Ora scegli il giorno di partenza.' : 'Scegli il giorno di arrivo sul calendario.';
    let message = 'Ciao, vorrei informazioni per un soggiorno al podere.';
    if (checkIn && checkOut) {
      const nights = nightsBetween(checkIn, checkOut);
      const range = `dal ${shortDate(checkIn)} al ${shortDate(checkOut)}`;
      summary = `${nights} ${nights === 1 ? 'notte' : 'notti'}, ${range}, ${guests} ${guests === 1 ? 'ospite' : 'ospiti'}`;
      message = `Ciao, vorremmo venire ${range}, in ${guests}. Avete posto?`;
      airbnb.searchParams.set('check_in', checkIn);
      airbnb.searchParams.set('check_out', checkOut);
    }
    airbnb.searchParams.set('adults', String(guests));
    need('summary').textContent = summary;
    need<HTMLAnchorElement>('bookLink').href = airbnb.toString();
    need<HTMLAnchorElement>('mailLink').href =
      `mailto:${email}?subject=${encodeURIComponent('Soggiorno a Pian Barucci')}&body=${encodeURIComponent(message)}`;
  };

  const draw = (): void => {
    months.innerHTML = [0, 1]
      .map((i) => monthHtml(new Date(now.getFullYear(), now.getMonth() + offset + i, 1)))
      .join('');
    prev.disabled = offset === 0;
    drawSummary();
  };

  months.addEventListener('click', (e) => {
    const key = clicked(e, 'button[data-day]')?.dataset.day;
    if (!key) return;
    if (!checkIn || checkOut || key <= checkIn) {
      checkIn = key;
      checkOut = null;
    } else {
      checkOut = key;
    }
    draw();
    months.querySelector<HTMLButtonElement>(`[data-day="${key}"]`)?.focus();
  });
  const move = (step: number): void => {
    offset = Math.max(0, offset + step);
    draw();
  };
  prev.addEventListener('click', () => move(-1));
  need('next').addEventListener('click', () => move(1));
  const setGuests = (n: number): void => {
    guests = Math.min(maxGuests, Math.max(1, n));
    drawSummary();
  };
  minus.addEventListener('click', () => setGuests(guests - 1));
  plus.addEventListener('click', () => setGuests(guests + 1));

  draw();
}
