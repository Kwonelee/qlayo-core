import {defineConfig} from 'vite';

export default defineConfig({
  base: './',
  build: {
    // Electron serves local fonts under a CSP that excludes data URLs for fonts.
    assetsInlineLimit: (filePath) => filePath.endsWith('.woff2') ? false : undefined,
  },
  server: {host: '127.0.0.1'},
  preview: {host: '127.0.0.1'},
});
