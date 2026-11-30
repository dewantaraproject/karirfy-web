/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

function karirfyMultiPageSpaPlugin() {
  const rewriteSpaRoutes = (url?: string) => {
    if (!url) return url;
    const [pathname, search = ''] = url.split('?');
    if (
      pathname === '/login' ||
      pathname === '/dashboard' ||
      pathname.startsWith('/dashboard/')
    ) {
      return `/app.html${search ? `?${search}` : ''}`;
    }
    if (pathname === '/privacy') return '/privacy.html';
    if (pathname === '/terms') return '/terms.html';
    if (pathname === '/support') return '/support.html';
    if (pathname === '/delete-account' || pathname === '/hapus-akun') {
      return '/privacy.html#choices';
    }
    return url;
  };

  return {
    name: 'karirfy-multipage-spa-rewrite',
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewriteSpaRoutes(req.url);
        next();
      });
    },
    configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewriteSpaRoutes(req.url);
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), karirfyMultiPageSpaPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5175,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: {
        landing: path.resolve(__dirname, 'index.html'),
        app: path.resolve(__dirname, 'app.html'),
      },
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          const normalized = id.replace(/\\/g, '/');
          if (
            normalized.includes('/node_modules/recharts/') ||
            normalized.includes('/node_modules/d3-') ||
            normalized.includes('/node_modules/victory-vendor/') ||
            normalized.includes('/node_modules/react-smooth/') ||
            normalized.includes('/node_modules/recharts-scale/')
          ) {
            return 'vendor-charts';
          }
          if (normalized.includes('/node_modules/@supabase/')) {
            return 'vendor-supabase';
          }
          if (
            normalized.includes('/node_modules/react-router') ||
            normalized.includes('/node_modules/@remix-run/')
          ) {
            return 'vendor-router';
          }
          if (
            normalized.includes('/node_modules/react/') ||
            normalized.includes('/node_modules/react-dom/') ||
            normalized.includes('/node_modules/scheduler/') ||
            normalized.includes('/node_modules/clsx/') ||
            normalized.includes('/node_modules/tailwind-merge/')
          ) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
});
