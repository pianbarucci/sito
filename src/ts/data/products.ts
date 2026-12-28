export type Category = 'Salopette' | 'Magliette' | 'Cappellini' | 'Foulard' | 'Taglieri';

export interface Product {
  id: string;
  category: Category;
  name: string;
  description: string;
  /** Foto in public/img. La prima è quella principale. */
  images: string[];
  /** Etichetta facoltativa sopra la foto. */
  tag?: string;
  sizes: string[];
  /** Prezzo in euro. */
  price: number;
}

/**
 * Categorie visibili nello shop. Se la lista è vuota la sezione resta nascosta.
 * Per rimettere le bandane: ['Foulard'].
 */
export const visibleCategories: Category[] = [];

/** ATTENZIONE: prezzi e taglie vengono dalla bozza, controllali prima di pubblicare. */
export const products: Product[] = [
  {
    id: 'sal-carota', category: 'Salopette', name: 'Salopette Anatra',
    description: 'Denim, ricamata a mano',
    images: ['img/salopette-carota.jpg', 'img/hero-salopette-neve.jpg'],
    tag: 'Ricamata a mano', sizes: ['S', 'M', 'L', 'XL'], price: 110,
  },
  {
    id: 'sal-fieno', category: 'Salopette', name: 'Salopette Fieno',
    description: 'Canvas paglia, pezzo unico',
    images: ['img/salopette-fieno.jpg', 'img/salopette-indossata.jpg'],
    tag: 'Pezzo unico', sizes: ['M'], price: 120,
  },
  {
    id: 'sal-finocchio', category: 'Salopette', name: 'Salopette Erba medica',
    description: 'Canvas sabbia, erba medica ricamata',
    images: ['img/giacca-ricamo.jpg'],
    tag: 'Ricamata a mano', sizes: ['S', 'M', 'L'], price: 110,
  },
  {
    id: 'tagliere', category: 'Taglieri', name: 'Tagliere inciso',
    description: 'Legno massello, mucca incisa',
    images: ['img/tagliere.jpg'], sizes: ['30 cm', '45 cm'], price: 30,
  },
  {
    id: 'tee-nera', category: 'Magliette', name: 'T-shirt Mucca nera',
    description: 'Cotone pesante, taglio oversize. Scritta sul petto, mucca grande sulla schiena',
    images: ['img/tee-nera-1.jpg', 'img/tee-nera-2.jpg', 'img/tee-nera-3.jpg', 'img/tee-nera-4.jpg'],
    sizes: ['S', 'M', 'L', 'XL'], price: 35,
  },
  {
    id: 'tee-sabbia', category: 'Magliette', name: 'T-shirt Mucca sabbia',
    description: 'Cotone pesante, taglio oversize. Scritta sul petto, mucca grande sulla schiena',
    images: ['img/tee-sabbia-1.jpg', 'img/tee-sabbia-2.jpg', 'img/tee-sabbia-3.jpg', 'img/tee-sabbia-4.jpg'],
    sizes: ['S', 'M', 'L', 'XL'], price: 35,
  },
  {
    id: 'cap-paglia', category: 'Cappellini', name: 'Cappellino Paglia',
    description: 'Canvas color paglia, visiera scamosciata, mucca ricamata',
    images: ['img/cap-tan-front.jpg', 'img/cap-tan-34.jpg', 'img/cap-tan-top.jpg'],
    sizes: ['TU'], price: 30,
  },
  {
    id: 'cap-bosco', category: 'Cappellini', name: 'Cappellino Bosco',
    description: 'Verde bosco, visiera scamosciata, mucca ricamata in crema',
    images: ['img/cap-green-front.jpg', 'img/cap-green-34.jpg', 'img/cap-green-back.jpg'],
    sizes: ['TU'], price: 30,
  },
  {
    id: 'bandana-cervi', category: 'Foulard', name: 'Bandana Cervi',
    description: 'Cotone bianco e blu, stampata con uno scatto della nostra fototrappola, data e ora comprese',
    images: ['img/band-cervi-1.jpg', 'img/band-cervi-2.jpg', 'img/band-cervi-3b.jpg'],
    sizes: ['60 × 60 cm'], price: 15,
  },
  {
    id: 'bandana-cinghiali', category: 'Foulard', name: 'Bandana Cinghiali',
    description: 'Cotone grigio antracite, stampata con i cinghiali della nostra fototrappola, data e ora comprese',
    images: ['img/band-cingh-1.jpg', 'img/band-cingh-2.jpg', 'img/band-cingh-3b.jpg'],
    sizes: ['60 × 60 cm'], price: 15,
  },
];
