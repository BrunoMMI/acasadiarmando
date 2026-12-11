import type { ImageMetadata } from 'astro';

// Le foto vanno in src/assets/territorio/<id>.jpg: compaiono da sole sulla scheda con lo stesso id.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/territorio/*.jpg', { eager: true });

export const placePhoto = (id: string) => files[`../assets/territorio/${id}.jpg`]?.default;

export type Place = {
  id: string;
  name: string;
  text: string;
  alt?: string;
  /** Obbligatorio per le foto con licenza Creative Commons. */
  credit?: { author: string; license: string; url: string };
};

export const places: Place[] = [
  {
    id: 'castello',
    credit: { author: 'Adam91', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Castello-Gioia_Sannitica(2).jpg' },
    name: 'Castello medievale di Gioia Sannitica',
    text: 'I resti del castello sorgono tra i boschi, con una vista panoramica sulla valle del Volturno.',
  },
  {
    id: 'grotta-san-michele',
    name: 'Grotta di San Michele',
    alt: 'L’edicola con la statua di San Michele sotto la roccia e il sentiero lastricato con la staccionata in legno',
    text: 'Un suggestivo santuario in grotta in località Curti, alle pendici del Monte Erbano, da raggiungere a piedi.',
  },
  {
    id: 'piana-delle-pesche',
    name: 'Piana delle Pesche',
    alt: 'Picnic sul prato alla Piana delle Pesche, con il laghetto e il bosco dai colori autunnali',
    text: 'Un altopiano a circa 1.000 metri, che si raggiunge a piedi da Curti tra faggi secolari. In autunno il foliage è bellissimo.',
  },
  {
    id: 'lago-matese',
    credit: { author: 'Antonio Raspa', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Lago_del_matese_in_autunno.JPG' },
    name: 'Lago Matese',
    text: 'Il grande lago di montagna circondato dalle cime del massiccio del Matese.',
  },
  {
    id: 'lago-telese',
    credit: { author: 'Flavio Mazza', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Telese_Terme_(BN)_-_Lago_di_Telese.jpg' },
    name: 'Lago di Telese',
    text: 'Un piccolo lago nel verde, ideale per una passeggiata rilassante a Telese Terme.',
  },
  {
    id: 'parco-grassano',
    credit: { author: 'Fiore S. Barbato', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:San_Salvatore_Telesino_-_sorgenti_del_Rio_Grassano_1.jpg' },
    name: 'Parco del Grassano',
    text: 'Acque limpide e aree verdi a San Salvatore Telesino, per una giornata all’aria aperta.',
  },
];
