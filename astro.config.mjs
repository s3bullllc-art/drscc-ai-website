import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.drsccinc.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
