// Riassunto in testo semplice per assistenti e motori di ricerca basati su IA (llmstxt.org)
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { amenities, faqs } from '../data/info';
import { places } from '../data/territorio';

export const GET: APIRoute = ({ site: base }) => {
  const url = (path: string) => new URL(path, base).href;
  const text = `# ${site.name}

> B&B a ${site.address.city}, in provincia di ${site.address.provinceName} (${site.address.region}, ${site.address.country}). ${site.tagline}.

## Contatti
- Indirizzo: ${site.addressLine}
- Telefono e WhatsApp: ${site.contact.phoneDisplay}
- Email: ${site.contact.email}
- Sito: ${url('/')}

## Servizi
${amenities.map((a) => `- ${a}`).join('\n')}
- Noleggio biciclette elettriche (su richiesta)

## Nei dintorni
${places.map((p) => `- ${p.name}: ${p.text}`).join('\n')}

## Domande frequenti
${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pagine
- [Home](${url('/')})
- [Privacy Policy](${url('/privacy-policy')})
- [Cookie Policy](${url('/cookie-policy')})
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
