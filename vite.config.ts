import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

// Keep the font licenses with both the web build and the portable HTML.
const fontLicenses = ['fredoka', 'nunito'].map(family =>
  readFileSync(`node_modules/@fontsource-variable/${family}/LICENSE`, 'utf8')).join('\n');

import { viteSingleFile } from 'vite-plugin-singlefile';
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [{
    name: 'font-licenses',
    transformIndexHtml: () => [{ tag: 'script', attrs: { type: 'text/plain', id: 'font-licenses' }, children: fontLicenses }]
  }, mode === 'single' && viteSingleFile()],
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist', chunkSizeWarningLimit: 2000, rollupOptions: { output: { entryFileNames: 'assets/nobi-cafe.js', assetFileNames: asset => asset.name?.endsWith('.woff2') ? 'assets/[name][extname]' : 'assets/nobi-cafe[extname]' } } },
  server: { host: true, allowedHosts: ['.trycloudflare.com'] }
}));
