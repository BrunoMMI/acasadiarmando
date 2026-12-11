// Dati condivisi tra FAQ visibili, dati strutturati e llms.txt: scrivere solo informazioni verificate.
import { site } from '../config/site';

export const amenities = [
  'Wi-Fi gratuito', 'Aria condizionata', 'TV', 'Angolo cottura attrezzato', 'Frigorifero', 'Lavastoviglie',
  'Lavatrice', 'Ferro da stiro', 'Biancheria da letto e da bagno', 'Divano letto', 'Giardino',
  'Spazio esterno coperto', 'Zona barbecue',
];

export const faqs = [
  {
    q: `Dove si trova ${site.name}?`,
    a: `La struttura è in ${site.address.street}, a ${site.address.city}, in provincia di ${site.address.provinceName} (${site.address.region}), in una zona di campagna e colline ai piedi del Matese.`,
  },
  {
    q: 'Quali comfort sono disponibili?',
    a: 'Wi-Fi gratuito, aria condizionata, TV, angolo cottura attrezzato, frigorifero, lavastoviglie, lavatrice, ferro da stiro e biancheria da letto e da bagno.',
  },
  {
    q: 'Si può aggiungere un letto o un lettino?',
    a: 'Sì, oltre al letto matrimoniale e al divano letto è possibile aggiungere un letto supplementare oppure un lettino. Segnalalo nella richiesta di disponibilità.',
  },
  {
    q: 'Ci sono spazi all’aperto?',
    a: 'Sì: un ampio giardino, un’area verde, uno spazio coperto per pranzare all’aperto e una zona barbecue.',
  },
  {
    q: 'È possibile noleggiare biciclette elettriche?',
    a: 'Sì, è possibile noleggiare biciclette elettriche. Contattaci per dettagli e condizioni.',
  },
  {
    q: 'Cosa vedere nei dintorni?',
    a: 'Il castello medievale di Gioia Sannitica, la Grotta di San Michele, la Piana delle Pesche, il Lago Matese, il Lago di Telese e il Parco del Grassano.',
  },
  {
    q: 'Come si prenota?',
    a: `Invia una richiesta di disponibilità dal modulo del sito, su WhatsApp o per email, oppure chiama il ${site.contact.phoneDisplay}. La richiesta non è una prenotazione confermata: ti rispondiamo personalmente.`,
  },
];
