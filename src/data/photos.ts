import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

export type Category = 'esterni' | 'giardino' | 'interni' | 'dettagli';

export const categories: { id: Category; label: string }[] = [
  { id: 'esterni', label: 'Esterni' },
  { id: 'giardino', label: 'Giardino' },
  { id: 'interni', label: 'Interni' },
  { id: 'dettagli', label: 'Dettagli' },
];

const meta: [string, Category, string][] = [
  ['A7V05365', 'esterni', 'Esterno di A Casa di Armando Relays con vialetto in pietra, giardino e portico coperto'],
  ['A7V05212', 'esterni', 'La casa immersa nel verde con le colline di Gioia Sannitica sullo sfondo'],
  ['A7V05220', 'esterni', 'Vialetto in pietra che attraversa il prato verso la struttura'],
  ['A7V05266', 'esterni', 'Portico coperto con tavolo per pranzare all’aperto'],
  ['A7V05271', 'esterni', 'Pavimentazione in pietra e portico coperto della casa'],
  ['A7V05357', 'esterni', 'Spazio esterno coperto con vista sulle colline al tramonto'],
  ['A7V05354', 'esterni', 'Terrazza lastricata con vista sulla campagna e sulle montagne'],
  ['A7V05240', 'giardino', 'Vista sulla valle e sui monti dal giardino tra vigne e alberi da frutto'],
  ['A7V05242', 'giardino', 'Prato verde e filari sotto il cielo azzurro della campagna casertana'],
  ['A7V05244', 'giardino', 'Ampio prato del giardino accanto alla casa'],
  ['A7V05223', 'giardino', 'Area ombreggiata da alberi davanti alla casa'],
  ['A7V05231', 'giardino', 'Tronchi degli alberi e luce del mattino nell’area verde'],
  ['A7V05234', 'giardino', 'Alberi e ghiaia chiara nell’area verde'],
  ['A7V05247', 'giardino', 'Aiuola con rocce e piante aromatiche nel giardino'],
  ['A7V05250', 'giardino', 'Aiuola in pietra con piante mediterranee controluce'],
  ['A7V05274', 'interni', 'Soggiorno luminoso con divano e zona pranzo'],
  ['A7V05295', 'interni', 'Soggiorno con divano angolare, camino e ampie finestre'],
  ['A7V05288', 'interni', 'Zona giorno con angolo cottura attrezzato e tavolo da pranzo'],
  ['A7V05291', 'interni', 'Open space con divano, tavolo e cucina'],
  ['A7V05340', 'interni', 'Camera da letto matrimoniale con quadro floreale'],
  ['A7V05329', 'interni', 'Camera da letto spaziosa con luce naturale'],
  ['A7V05344', 'interni', 'Camera da letto con armadio a specchio e TV'],
  ['A7V05337', 'interni', 'Camera da letto con lampadario di design e armadio'],
  ['A7V05311', 'interni', 'Bagno con finestra, lavabo d’appoggio e specchio ovale'],
  ['A7V05317', 'interni', 'Bagno con doccia walk-in e sanitari sospesi'],
  ['A7V05323', 'interni', 'Doccia con parete effetto pietra e asciugamani'],
  ['A7V05302', 'interni', 'Corridoio luminoso che conduce alle stanze'],
  ['A7V05304', 'interni', 'Corridoio con quadri colorati alle pareti'],
  ['A7V05351', 'interni', 'Disimpegno decorato con dipinti floreali'],
  ['A7V05285', 'dettagli', 'Camino a incasso con nicchie decorative'],
  ['A7V05279', 'dettagli', 'Nicchie con piante e quadro moderno nel soggiorno'],
  ['A7V05326', 'dettagli', 'Lavabo d’appoggio e specchio ovale del bagno'],
  ['A7V05253', 'dettagli', 'Pozzo in pietra con tettoia in legno nel giardino'],
  ['A7V05260', 'dettagli', 'Il pozzo in legno e pietra con il giardino roccioso'],
  ['A7V05263', 'dettagli', 'Dettaglio del secchio e della tettoia in legno del pozzo'],
];

export type Photo = { id: string; src: ImageMetadata; category: Category; alt: string };

export const photos: Photo[] = meta.map(([id, category, alt]) => {
  const mod = files[`../assets/photos/${id}.jpg`];
  if (!mod) throw new Error(`Foto mancante: ${id}`);
  return { id, src: mod.default, category, alt };
});

export const photo = (id: string): Photo => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Foto non trovata: ${id}`);
  return p;
};
