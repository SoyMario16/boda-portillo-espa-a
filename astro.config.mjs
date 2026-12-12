import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  adapter: netlify({ devFeatures: { edgeFunctions: false } }),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
