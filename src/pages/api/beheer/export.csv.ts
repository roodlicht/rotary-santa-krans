import type { APIRoute } from 'astro';
import { betaaldeBestellingen } from '../../../lib/orders';
import { sessieGeldig, COOKIE_NAAM } from '../../../lib/auth';
import { bestellingenCsv } from '../../../lib/csv';

export const prerender = false;

/** CSV-export van bestellers (punt 16). Met ?groep=zakelijk|particulier|donatie
    exporteer je één afhaalgroep (punt 6). ';' + BOM voor Excel-NL. */
export const GET: APIRoute = async ({ cookies, url }) => {
  if (!sessieGeldig(cookies.get(COOKIE_NAAM)?.value)) return new Response('Niet toegestaan', { status: 403 });

  const groep = url.searchParams.get('groep');
  let orders = betaaldeBestellingen();
  let bestandsnaam = 'bestellingen-santakrans.csv';
  if (groep) {
    orders = orders.filter((o) => (o.ophaal_type || 'donatie') === groep);
    bestandsnaam = `bestellingen-${groep}.csv`;
  }
  return new Response(bestellingenCsv(orders), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="${bestandsnaam}"` },
  });
};
