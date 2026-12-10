import { defineConfig } from "astro/config";
import trustKit, { pageDates } from './src/integrations/trust-kit.mjs';
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  trailingSlash: 'always',  site: "https://ordenadoliquido.com",
  integrations: [
    trustKit({ lang: 'pt', siteUrl: 'https://ordenadoliquido.com', siteName: 'Salário Líquido', founded: '2026-06-27', about: '/sobre/', method: '/metodologia/' }), react(),
    // /embed/ : page d'iframe en noindex, hors sitemap
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/embed/'),
      serialize: (item) => ({ ...item, lastmod: pageDates.get(item.url) }) })],
  vite: {
    plugins: [tailwindcss()],
  },
});
