import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  vite: {
    server: {
      headers: {
        // axe-core uses some heavy work; loosen for dev sandbox
      },
    },
  },
});
