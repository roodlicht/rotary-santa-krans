import type { APIRoute } from 'astro';
import { sessieGeldig, COOKIE_NAAM } from '../../../lib/auth';
import { maakBackupZip } from '../../../lib/archief';

export const prerender = false;

/** Backup van alle gegevens als zip (alleen ingelogd). */
export const GET: APIRoute = async ({ cookies }) => {
  if (!sessieGeldig(cookies.get(COOKIE_NAAM)?.value)) return new Response('Niet toegestaan', { status: 403 });
  const { naam, zip } = await maakBackupZip();
  return new Response(zip, {
    headers: { 'Content-Type': 'application/zip', 'Content-Disposition': `attachment; filename="${naam}"` },
  });
};
