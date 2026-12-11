export type Consent = 'accepted' | 'rejected';

const KEY = 'acda-consent';
const MAX_AGE = 1000 * 60 * 60 * 24 * 182; // 6 mesi

export function readConsent(): Consent | null {
  try {
    const { value, date } = JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? {};
    return value && Date.now() - date < MAX_AGE ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, date: Date.now() }));
  } catch {
    // archiviazione non disponibile: la scelta vale solo per questa pagina
  }
  document.dispatchEvent(new CustomEvent<Consent>('consent-change', { detail: value }));
}
