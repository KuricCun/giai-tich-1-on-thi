import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/giai-tich-1-on-thi/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('katex')) return 'vendor-katex';
            if (id.includes('lucide-react') || id.includes('react-dom') || id.includes('react')) {
              return 'vendor-react';
            }
          }
          if (id.includes('/src/data/translations/') || id.includes('\\src\\data\\translations\\')) {
            return 'data-translations';
          }
          if (
            id.includes('/src/data/exams/') ||
            id.includes('\\src\\data\\exams\\') ||
            id.includes('/src/data/sbt/') ||
            id.includes('\\src\\data\\sbt\\')
          ) {
            return 'data-bank';
          }
        },
      },
    },
  },
});
