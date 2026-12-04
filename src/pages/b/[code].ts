import type { APIRoute } from 'astro';
import { linkGeldig, BEDRIJVEN_COOKIE } from '../../lib/bedrijvenlink';
import { bedrijvenLink } from '../../config/site';

export const prerender = false;

/**
 * Eenmalige bestellink voor bedrijven: zet een cookie en stuurt door naar het
 * bestelformulier. De code staat daarna niet meer in de adresbalk (en dus niet
 * in de statistieken). Ongeldige of gebruikte link: gewoon het bestelformulier.
 */
export const GET: APIRoute = ({ params, cookies, redirect }) => {
  if (!linkGeldig(params.code)) {
    cookies.delete(BEDRIJVEN_COOKIE, { path: '/' });
    return redirect('/bestellen', 302);
  }
  cookies.set(BEDRIJVEN_COOKIE, params.code!, {
    path: '/',
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    expires: new Date(bedrijvenLink.totIso),
  });
  return redirect('/bestellen?zakelijk=1', 302);
};
