import type { APIRoute } from 'astro';
import { sessieGeldig, COOKIE_NAAM } from '../../../lib/auth';
import { maakLink, trekLinkIn } from '../../../lib/bedrijvenlink';
import { isDeli } from '../../../config/site';

export const prerender = false;

/** Eenmalige bestellink voor bedrijven aanmaken of intrekken. */
export const POST: APIRoute = async ({ cookies, request, redirect }) => {
  if (!sessieGeldig(cookies.get(COOKIE_NAAM)?.value)) return new Response('Niet toegestaan', { status: 403 });
  const form = await request.formData();
  const actie = form.get('actie')?.toString();
  if (actie === 'maak') {
    const keuze = form.get('ophaal')?.toString();
    const ophaal = isDeli(keuze) ? keuze : 'particulier';
    const code = maakLink((form.get('notitie')?.toString() || '').trim(), ophaal);
    return redirect(`/beheer?nieuwelink=${code}#links`, 303);
  }
  if (actie === 'intrekken') {
    trekLinkIn(form.get('code')?.toString() || '');
    return redirect('/beheer#links', 303);
  }
  return new Response('Onbekende actie.', { status: 400 });
};
