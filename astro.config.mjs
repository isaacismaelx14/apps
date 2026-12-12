// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://apps.isaacmartinez.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
