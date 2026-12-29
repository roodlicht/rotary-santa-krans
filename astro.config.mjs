import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { afsluiting } from './src/config/site.ts';

const site = process.env.SITE_URL || 'https://www.rotarykerstkrans.nl';

export default defineConfig({
  site,
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Eigen, proxy-bewuste CSRF-check in src/middleware.ts (de ingebouwde check
  // gebruikt url.origin, wat achter Passenger/Plesk onbetrouwbaar is).
  security: { checkOrigin: false },
  // Sommige tools zoeken de sitemap op /sitemap.xml; Astro maakt een index.
  redirects: { '/sitemap.xml': { status: 301, destination: '/sitemap-index.xml' } },
  integrations: [
    sitemap({
      // Na de afsluiting staat alleen de bedankpagina (de homepage) in de sitemap.
      filter: (page) =>
        afsluiting.actief ? new URL(page).pathname === '/' : !page.includes('/beheer') && !page.includes('/api/') && !page.includes('/bedankt'),
    }),
  ],
});
