export interface RoomPhoto {
  image: string;
  caption: string;
}

export const rooms: RoomPhoto[] = [
  { image: 'img/b-cucina-pranzo.jpg', caption: 'Cucina e zona pranzo' },
  { image: 'img/b-cucina.jpg', caption: 'Cucina' },
  { image: 'img/b-tavolo.jpg', caption: 'Tavolo da pranzo' },
  { image: 'img/b-soggiorno.jpg', caption: 'Soggiorno e scala' },
  { image: 'img/b-matrimoniale.jpg', caption: 'Camera matrimoniale' },
  { image: 'img/b-matrimoniale-letto.jpg', caption: 'Letto singolo in matrimoniale' },
  { image: 'img/b-armadio.jpg', caption: 'Armadio dipinto' },
  { image: 'img/b-camera-sopra.jpg', caption: 'Camera al piano di sopra' },
  { image: 'img/b-doppia.jpg', caption: 'Camera con due singoli' },
  { image: 'img/b-doppia-comodino.jpg', caption: 'Camera con due singoli' },
  { image: 'img/b-balcone.jpg', caption: 'Balcone' },
  { image: 'img/b-vista.jpg', caption: 'Vista dal balcone' },
];
