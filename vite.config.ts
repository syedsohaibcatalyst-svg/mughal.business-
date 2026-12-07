import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss({ optimize: false })],
  build: {
    // iOS 15 Safari ignores width range queries such as (width <= 700px).
    cssTarget: 'safari15',
    rollupOptions: { input: { index: 'index.html', profile: 'profile.html' } },
  },
});
