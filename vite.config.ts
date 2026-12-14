import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Connect } from 'vite';
import routes from './src/content/routes.json' with { type: 'json' };
import siteMedia from './src/site-breakpoints.json' with { type: 'json' };

const localRoutes: Connect.NextHandleFunction = (request, response, next) => {
  const url = new URL((request as { url?: string }).url || '/', 'http://localhost');
  const path = url.pathname.replace(/\/$/, '') || '/';
  const clean = path.replace(/\.html$/, '');
  const target = clean === '/turkiye' ? '/projects' : clean === '/profile' ? '/company'
    : clean === '/index' ? '/' : clean !== path && Object.hasOwn(routes, clean) ? clean : null;
  if (!target) return next();
  response.writeHead(308, { Location: `${target}${url.search}${clean === '/turkiye' ? '#turkiye' : ''}` });
  response.end();
};

export default defineConfig({
  plugins: [{
    name: 'site-breakpoints',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.css') || !code.includes('(--site-')) return;
      // Emit classic media queries for Safari and share their widths with React.
      return code.replace(/\(--site-(mobile|drawer|desktop)\)/g, (_, name: keyof typeof siteMedia) => siteMedia[name]);
    },
  }, react(), tailwindcss({ optimize: false }), {
    name: 'local-public-routes',
    configureServer(server) { server.middlewares.use(localRoutes); },
    configurePreviewServer(server) { server.middlewares.use(localRoutes); },
  }],
  build: {
    // iOS 15 Safari ignores width range queries such as (width <= 700px).
    cssTarget: 'safari15',
    rollupOptions: { input: {
      index: 'index.html', profile: 'profile.html',
    } },
  },
});
