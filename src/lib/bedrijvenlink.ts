import { randomBytes } from 'node:crypto';
import { db } from './db';
import { bedrijvenLink } from '../config/site';

/**
 * Eenmalige bestellinks voor bedrijven na hun deadline. Je maakt ze aan in het
 * beheer; een link werkt tot er één bestelling mee is betaald (of tot de
 * einddatum in de config). Bewust eenvoudig: geen geheim in Plesk nodig.
 */
export const BEDRIJVEN_COOKIE = 'bedrijven_link';

export type Bestellink = {
  code: string;
  created_at: string;
  notitie: string | null;
  status: 'open' | 'gebruikt' | 'ingetrokken';
  order_id: string | null;
  gebruikt_op: string | null;
};

export const linkVerlopen = (nu = Date.now()) => nu > new Date(bedrijvenLink.totIso).getTime();

export function maakLink(notitie: string): string {
  const code = randomBytes(9).toString('base64url'); // 12 tekens, niet te raden
  db.prepare('INSERT INTO bestellinks (code, created_at, notitie) VALUES (?, ?, ?)').run(code, new Date().toISOString(), notitie.slice(0, 120) || null);
  return code;
}

/** Of deze code nu een werkende link is: bestaat, nog niet gebruikt of ingetrokken, en vóór de einddatum. */
export function linkGeldig(code: string | null | undefined, nu = Date.now()): boolean {
  if (!code || code.length > 40 || linkVerlopen(nu)) return false;
  const rij = db.prepare('SELECT status FROM bestellinks WHERE code = ?').get(code) as { status: string } | undefined;
  return rij?.status === 'open';
}

/** Na een betaalde bestelling: de link waarmee besteld is, is daarna dood. */
export function markeerLinkGebruikt(code: string, orderId: string): void {
  db.prepare("UPDATE bestellinks SET status = 'gebruikt', order_id = ?, gebruikt_op = ? WHERE code = ? AND status = 'open'")
    .run(orderId, new Date().toISOString(), code);
}

export function trekLinkIn(code: string): void {
  db.prepare("UPDATE bestellinks SET status = 'ingetrokken' WHERE code = ? AND status = 'open'").run(code);
}

export function alleLinks(): Bestellink[] {
  return db.prepare('SELECT * FROM bestellinks ORDER BY created_at DESC').all() as Bestellink[];
}
