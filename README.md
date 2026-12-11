# A Casa di Armando Relays – sito web

Sito statico realizzato con **Astro 7 + Tailwind CSS 4** (nessun backend, nessun tracciamento).
Font in `src/assets/fonts`, consenso cookie in `src/components/CookieBanner.astro` (governa Google Maps).

## Avvio in locale

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera il sito in dist/
npm run preview    # anteprima della build
```

## Dove modificare i contenuti

| Cosa | File |
|---|---|
| Nome, contatti, indirizzo, link Maps, messaggi WhatsApp, social, dati legali (CIN, CIR, P.IVA) | `src/config/site.ts` |
| Elenco foto, categorie della gallery e testi alternativi | `src/data/photos.ts` |
| Sezioni della homepage | `src/components/*.astro` |
| FAQ e servizi (usati anche in dati strutturati e `llms.txt`) | `src/data/info.ts` |
| Privacy e Cookie Policy | `src/pages/privacy-policy.astro`, `src/pages/cookie-policy.astro` |
| Colori e tipografia | `src/styles/global.css` (`@theme`) |

I campi vuoti in `site.legal` e `site.social` non vengono pubblicati finché non sono compilati.

## Immagini

Gli originali restano in `Foto/` e `Logo/` (non modificati, esclusi da git per il peso).
`npm run images` (richiede Python + Pillow) rigenera le copie ottimizzate in `src/assets/` e favicon / immagine Open Graph in `public/`.
Per aggiungere una foto: copiarla in `Foto/`, eseguire `npm run images`, aggiungerla in `src/data/photos.ts`.
In fase di build Astro produce automaticamente versioni WebP responsive.

## Pubblicazione

Il sito è statico: qualsiasi hosting va bene (Vercel, Netlify, Cloudflare Pages…).

**Vercel**
```bash
npm i -g vercel
vercel deploy --prod
```
Impostare la variabile d'ambiente `SITE_URL` con il dominio definitivo (es. `https://www.dominio.it`):
è usata per canonical, Open Graph, sitemap e robots.txt. In alternativa modificarla in `astro.config.mjs`.

Dopo la pubblicazione: registrare il sito su Google Search Console e inviare `/sitemap-index.xml`.
