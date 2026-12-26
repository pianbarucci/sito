export interface Reel {
  /** Codice del reel nell'indirizzo di Instagram. */
  id: string;
  title: string;
  poster: string;
  /** Video facoltativo in public/video, per esempio 'video/vino.mp4'. */
  video?: string;
}

export const reels: Reel[] = [
  { id: 'Db26P1Cxvyo', title: 'A different kind of canvas', poster: 'img/salopette-fieno.jpg' },
  { id: 'DdTfP_joNTI', title: 'Making the new wine, tasting the old one', poster: 'img/uva.jpg' },
  { id: 'DdcXJGQx8uD', title: 'Vino da compagnia', poster: 'img/vendemmia.jpg' },
  { id: 'Dbi-MxKour1', title: 'Wild forest', poster: 'img/funghi.jpg' },
  { id: 'DZ4rHXuouqg', title: 'Daily routine in here', poster: 'img/mucca-carezza.jpg' },
];
