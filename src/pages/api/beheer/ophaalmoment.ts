import type { APIRoute } from 'astro';
import { verplaatsOphaalmoment, BestelFout } from '../../../lib/orders';
import { sessieGeldig, COOKIE_NAAM } from '../../../lib/auth';
import { ophaalMomenten, type OphaalType } from '../../../config/site';

export const prerender = false;

/** Zet een bestelling over naar een ander ophaalpunt. */
export const POST: APIRoute = async ({ cookies, request, redirect }) => {
  if (!sessieGeldig(cookies.get(COOKIE_NAAM)?.value)) return new Response('Niet toegestaan', { status: 403 });
  const form = await request.formData();
  const id = form.get('id')?.toString() || '';
  const naar = form.get('naar')?.toString() || '';
  if (!Object.hasOwn(ophaalMomenten, naar)) return new Response('Onbekend ophaalmoment.', { status: 400 });
  try {
    verplaatsOphaalmoment(id, naar as OphaalType);
  } catch (e) {
    if (e instanceof BestelFout) return new Response(e.message, { status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    throw e;
  }
  return redirect(`/beheer?verplaatst=${encodeURIComponent(id)}#alle`, 303);
};
