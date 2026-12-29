import { db } from './db';
import { betaaldeBestellingen } from './orders';
import { maakFactuurPdf } from './invoice';
import { bestellingenCsv } from './csv';
import { maakZip } from './zip';
import { club } from '../config/site';

/** Tekst die je moet typen om alles te wissen. */
export const BEVESTIGING = 'VERWIJDER ALLES';

export function aantallen(): { orders: number; betaald: number; links: number } {
  const n = (sql: string) => (db.prepare(sql).get() as { n: number }).n;
  return {
    orders: n('SELECT COUNT(*) AS n FROM orders'),
    betaald: n("SELECT COUNT(*) AS n FROM orders WHERE status = 'paid'"),
    links: n('SELECT COUNT(*) AS n FROM bestellinks'),
  };
}

/**
 * Volledige backup als zip: de database zelf, alle tabellen als JSON, de
 * betaalde bestellingen als CSV en van elke betaalde bestelling de factuur.
 */
export async function maakBackupZip(nu = new Date()): Promise<{ naam: string; zip: Buffer }> {
  const stempel = nu.toISOString().slice(0, 10);
  const betaald = betaaldeBestellingen();
  const tabellen = {
    orders: db.prepare('SELECT * FROM orders ORDER BY created_at').all(),
    order_items: db.prepare('SELECT * FROM order_items ORDER BY id').all(),
    bestellinks: db.prepare('SELECT * FROM bestellinks ORDER BY created_at').all(),
  };
  const facturen = [];
  for (const o of betaald) facturen.push({ naam: `facturen/factuur-${o.id}.pdf`, data: await maakFactuurPdf(o, o.items) });

  const leesmij = [
    `Backup Rotary Santa Krans ${club.jaar}, gemaakt op ${nu.toLocaleString('nl-NL', { timeZone: 'Europe/Amsterdam' })}.`,
    '',
    `santakrans-${club.jaar}.db       De volledige database (SQLite), te openen met bv. DB Browser for SQLite.`,
    'alle-tabellen.json          Alle bestellingen (ook onbetaalde), bestelregels en bestellinks.',
    'bestellingen-betaald.csv    De betaalde bestellingen, zoals de export in het beheer (Excel).',
    'facturen/                   De factuur van elke betaalde bestelling (PDF).',
    '',
    `Aantallen: ${tabellen.orders.length} bestellingen, waarvan ${betaald.length} betaald; ${tabellen.bestellinks.length} bestellinks.`,
    '',
    'Let op: dit bestand bevat persoonsgegevens (namen, e-mailadressen, telefoonnummers,',
    'adressen). Bewaar het op een veilige plek, deel het niet verder dan nodig, en',
    'verwijder het als de bewaartermijn voor de administratie voorbij is.',
  ].join('\r\n');

  const zip = maakZip([
    { naam: 'LEESMIJ.txt', data: leesmij },
    { naam: `santakrans-${club.jaar}.db`, data: db.serialize() },
    { naam: 'alle-tabellen.json', data: JSON.stringify(tabellen, null, 2) },
    { naam: 'bestellingen-betaald.csv', data: bestellingenCsv(betaald) },
    ...facturen,
  ], nu);
  return { naam: `backup-santakrans-${club.jaar}-${stempel}.zip`, zip };
}

/**
 * Wist alle bestellingen, bestelregels en bestellinks. Met secure_delete en
 * VACUUM worden de gegevens ook echt uit het databasebestand gehaald.
 */
export function wisAlleGegevens(): void {
  db.pragma('secure_delete = ON');
  db.transaction(() => {
    db.exec('DELETE FROM order_items; DELETE FROM orders; DELETE FROM bestellinks;');
    db.exec("DELETE FROM sqlite_sequence WHERE name = 'order_items'");
  })();
  db.exec('VACUUM');
  db.pragma('wal_checkpoint(TRUNCATE)');
}
