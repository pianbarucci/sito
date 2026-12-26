export interface ProjectPhoto {
  image: string;
  /** Descrizione della foto, letta anche dagli screen reader. */
  alt: string;
}

export interface Project {
  title: string;
  /** Parte del podere da cui nasce il progetto. */
  theme: string;
  description: string;
  /** La prima foto è quella mostrata in grande all'apertura. */
  photos: [ProjectPhoto, ...ProjectPhoto[]];
}

/** Progetti esposti nel Design Lab, nell'ordine in cui appaiono. */
export const projects: Project[] = [
  {
    title: 'Bandane della fototrappola',
    theme: 'Bosco',
    description:
      'Gli animali che passano di notte sotto le querce, stampati su cotone con la data e l’ora dello scatto.',
    photos: [
      { image: 'img/band-cervi-3b.jpg', alt: 'Bandana bianca e blu stesa, con un daino e i dati dello scatto' },
      { image: 'img/band-cervi-1.jpg', alt: 'Bandana bianca e blu annodata al collo di una camicia' },
      { image: 'img/band-cingh-3b.jpg', alt: 'Bandana grigia stesa, con i cinghiali e i dati dello scatto' },
      { image: 'img/band-cingh-1.jpg', alt: 'Bandana grigia annodata al collo di una camicia' },
    ],
  },
  {
    title: 'Ricami di campo',
    theme: 'Orto e campi',
    description:
      'Denim e canvas da lavoro ricamati a mano con quello che si incontra al podere: un’anatra, l’erba medica.',
    photos: [
      { image: 'img/giacca-ricamo.jpg', alt: 'Erba medica bianca e verde ricamata su canvas color sabbia' },
      { image: 'img/salopette-carota.jpg', alt: 'Salopette in denim con un’anatra ricamata sulla pettorina' },
      { image: 'img/salopette-fieno.jpg', alt: 'Salopette in canvas stese sull’erba' },
    ],
  },
  {
    title: 'La mucca',
    theme: 'Stalla',
    description:
      'Il segno del podere: una sagoma sola, che diventa toppa, stampa e ricamo.',
    photos: [
      { image: 'img/toppa-mucca.jpg', alt: 'Toppa a forma di mucca in tessuto mimetico' },
      { image: 'img/tee-sabbia-2.jpg', alt: 'Maglietta color sabbia con la mucca grande sulla schiena' },
      { image: 'img/cap-green-front.jpg', alt: 'Cappellino verde bosco con la mucca ricamata in crema' },
      { image: 'img/cap-tan-front.jpg', alt: 'Cappellino color paglia con la mucca ricamata' },
    ],
  },
  {
    title: 'Taglieri incisi',
    theme: 'Legno',
    description: 'Legno massello inciso con la nostra mucca, dalla cucina alla tavola.',
    photos: [{ image: 'img/tagliere.jpg', alt: 'Tagliere di legno con la mucca incisa, un coltello e del pane' }],
  },
];
