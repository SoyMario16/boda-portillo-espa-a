import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { envSchema } from './src/config/env.mjs';

export default defineConfig({
  adapter: netlify({ devFeatures: { edgeFunctions: false } }),
  env: { schema: envSchema },
  integrations: [
    react(),
    {
      name: 'local-ui-preview',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') {
            injectRoute({
              pattern: '/__ui',
              entrypoint: './src/dev/ui-preview.astro',
            });
            injectRoute({
              pattern: '/__evento',
              entrypoint: './src/dev/event-preview.astro',
            });
            injectRoute({
              pattern: '/__evento/boda.ics',
              entrypoint: './src/dev/calendar-preview.ts',
            });
            injectRoute({
              pattern: '/__movimiento',
              entrypoint: './src/dev/motion-preview.astro',
            });
            injectRoute({
              pattern: '/audio/prueba-43.wav',
              entrypoint: './src/dev/audio-preview.ts',
            });
          }
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'gsap/DrawSVGPlugin'] },
  },
});
