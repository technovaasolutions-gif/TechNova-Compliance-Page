import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://technovacompliance.com',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'always',
  security: { checkOrigin: false }, // formulario público sin sesión; detrás del proxy el protocolo no coincide
});
