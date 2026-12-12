import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { envSchema } from './src/config/env.mjs';

export default defineConfig({
  adapter: netlify({ devFeatures: { edgeFunctions: false } }),
  env: { schema: envSchema },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
