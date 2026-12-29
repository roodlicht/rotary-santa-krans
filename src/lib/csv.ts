import type { OrderRow, ItemRow } from './orders';
import { producten } from '../config/site';

/** Eén CSV-cel, veilig voor Excel. */
export function cel(v: string | number): string {
  let s = String(v ?? '');
  // CSV-injectie: Excel voert cellen die met = + - @ beginnen uit als formule.
  // Telefoonnummers als +31 6… zijn onschuldig en blijven zoals ze zijn.
  if (/^[=@\t\r]/.test(s) || (/^[+-]/.test(s) && !/^[+-][\d\s().-]*$/.test(s))) s = `'${s}`;
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Bestellingen als CSV met ';' en BOM, voor Excel-NL. */
export function bestellingenCsv(orders: (OrderRow & { items: ItemRow[] })[]): string {
  const kop = [
    'Bestelnummer', 'Datum', 'Type', 'Bedrijfsnaam', 'Straat', 'Postcode', 'Plaats', 'Naam', 'E-mail', 'Telefoon', 'Afhalen',
    ...producten.map((p) => p.naam),
    'Totaal (EUR)', 'Opmerking',
  ];
  const regels = orders.map((o) => {
    const perProduct = producten.map((p) => o.items.filter((i) => i.product_id === p.id).reduce((a, i) => a + i.aantal, 0));
    return [
      o.id, new Date(o.created_at).toLocaleDateString('nl-NL'), o.klanttype, o.bedrijfsnaam || '',
      o.straat || '', o.postcode || '', o.plaats || '',
      o.naam, o.email, o.telefoon || '', o.ophaal_label || 'alleen donatie',
      ...perProduct,
      (o.totaal_cent / 100).toFixed(2).replace('.', ','), o.opmerking || '',
    ];
  });
  return '\uFEFF' + [kop, ...regels].map((r) => r.map(cel).join(';')).join('\r\n');
}
