import type { APIRoute } from 'astro';
import { sessieGeldig, COOKIE_NAAM } from '../../../lib/auth';
import { wisAlleGegevens, BEVESTIGING } from '../../../lib/archief';

export const prerender = false;

/** Wist alle bestelgegevens. Alleen ingelogd, met vinkje en getypte bevestiging. */
export const POST: APIRoute = async ({ cookies, request, redirect }) => {
  if (!sessieGeldig(cookies.get(COOKIE_NAAM)?.value)) return new Response('Niet toegestaan', { status: 403 });
  const form = await request.formData();
  if (form.get('backup') !== 'ja' || (form.get('bevestiging') || '').toString().trim() !== BEVESTIGING) {
    return redirect('/beheer?wissen=geweigerd#afsluiten', 303);
  }
  wisAlleGegevens();
  return redirect('/beheer?wissen=klaar#afsluiten', 303);
};
