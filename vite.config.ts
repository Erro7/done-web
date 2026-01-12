import { defineConfig } from 'vite';
import viteCompression from 'vite-plugin-compression';

export default defineConfig({
  root: './',
  base: './',
  plugins: [viteCompression()],
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
    open: true
  }
});
