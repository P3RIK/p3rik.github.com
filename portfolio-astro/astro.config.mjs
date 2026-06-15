// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://p3rik.github.io',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uk', 'de', 'nl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
