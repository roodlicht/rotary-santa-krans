import type { APIRoute } from 'astro';
import { bedrijvenLinkGeldig, BEDRIJVEN_COOKIE } from '../../lib/bedrijvenlink';
import { bedrijvenLink } from '../../config/site';

export const prerender = false;

/**
 * Geheime link voor bedrijven: zet een cookie en stuurt door naar het
 * bestelformulier. De code staat daarna niet meer in de adresbalk, dus ook
 * niet in de statistieken of in een doorgestuurde schermafbeelding.
 */
export const GET: APIRoute = ({ params, cookies, redirect }) => {
  if (!bedrijvenLinkGeldig(params.code)) return redirect('/bestellen', 302);
  cookies.set(BEDRIJVEN_COOKIE, params.code!, {
    path: '/',
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    expires: new Date(bedrijvenLink.totIso),
  });
  return redirect('/bestellen?zakelijk=1', 302);
};
