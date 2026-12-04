import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// кпппк.рф в записи punycode
const PROD = 'https://xn--j1aaoaa.xn--p1ai';

const proxy = {
  target: PROD,
  changeOrigin: true,
  headers: { Origin: PROD, Referer: `${PROD}/` },
  cookieDomainRewrite: '',
};

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: { '/api': proxy, '/media': proxy },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // постоянные имена, как в шаблоне Django mysite/templates/index.html
        entryFileNames: 'assets/index.js',
        assetFileNames: (asset) =>
          asset.names.some((n) => n.endsWith('.css')) ? 'assets/index.css' : 'assets/[name]-[hash][extname]',
      },
    },
  },
});