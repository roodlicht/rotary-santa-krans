import { timingSafeEqual } from 'node:crypto';
import { bedrijvenLink } from '../config/site';

/** Cookie dat de geheime link zet; daarmee werkt het bestelformulier voor bedrijven weer. */
export const BEDRIJVEN_COOKIE = 'bedrijven_link';

/** Of de geheime bedrijvenlink nu geldig is (juiste code en nog niet verlopen). */
export function bedrijvenLinkGeldig(code: string | null | undefined, nu = Date.now()): boolean {
  const echt = process.env.BEDRIJVEN_LINK_CODE || '';
  // Te korte codes zijn te raden: dan staat de link liever uit.
  if (echt.length < 16 || !code) return false;
  if (nu > new Date(bedrijvenLink.totIso).getTime()) return false;
  const a = Buffer.from(code);
  const b = Buffer.from(echt);
  return a.length === b.length && timingSafeEqual(a, b);
}
