/**
 * Configurazione centrale del sito: modificare qui nome, contatti, indirizzo e testi principali.
 */
const phoneE164 = '+393793266008';
const whatsappNumber = '393793266008';

const address = {
  street: 'Via Cerquito, 10',
  city: 'Gioia Sannitica',
  province: 'CE',
  provinceName: 'Caserta',
  region: 'Campania',
  country: 'Italia',
  countryCode: 'IT',
};

const mapsQuery = encodeURIComponent(`${address.street}, ${address.city} ${address.province}, ${address.country}`);

export const wa = (text: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

export const site = {
  name: 'A Casa di Armando Relays',
  shortName: 'A Casa di Armando',
  tagline: 'Il tuo angolo di relax nel cuore della natura',
  location: 'Gioia Sannitica · Caserta · Campania',
  description:
    'A Casa di Armando Relays: B&B a Gioia Sannitica, in provincia di Caserta. Ampio giardino, spazio coperto per pranzare all’aperto, zona barbecue e ambienti curati per un soggiorno di relax nella natura.',

  contact: {
    email: 'acasadiarmando@gmail.com',
    phoneDisplay: '+39 379 326 6008',
    phoneE164,
    phoneHref: `tel:${phoneE164}`,
    whatsappNumber,
    whatsappHref: `https://wa.me/${whatsappNumber}`,
  },

  messages: {
    whatsappDefault:
      'Buongiorno, vorrei ricevere informazioni sulla disponibilità per un soggiorno presso A Casa di Armando Relays.',
    bikes:
      'Buongiorno, vorrei ricevere informazioni sul noleggio di biciclette elettriche presso A Casa di Armando Relays.',
  },

  address,
  addressLine: `${address.street}, ${address.city} (${address.province}), ${address.country}`,

  maps: {
    open: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
    embed: `https://www.google.com/maps?q=${mapsQuery}&z=14&output=embed`,
  },

  /** Inserire gli URL quando disponibili: compariranno automaticamente nel footer. */
  social: {
    instagram: '',
    facebook: '',
  },

  /**
   * Dati legali/amministrativi da completare (CIN, CIR, titolare, P.IVA...).
   * Finché sono vuoti NON vengono pubblicati.
   */
  legal: {
    owner: 'Armando Romano',
    vat: '04810290611',
    cin: '',
    cir: '',
  },

  nav: [
    { label: 'Home', href: '/#home' },
    { label: 'La Struttura', href: '/#struttura' },
    { label: 'Servizi', href: '/#servizi' },
    { label: 'Gallery', href: '/#gallery' },
    { label: 'Territorio', href: '/#territorio' },
    { label: 'Dove Siamo', href: '/#dove-siamo' },
    { label: 'Contatti', href: '/#contatti' },
  ],
};

export const whatsappDefaultHref = wa(site.messages.whatsappDefault);
