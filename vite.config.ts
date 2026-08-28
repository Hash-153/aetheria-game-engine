import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  server: {
    port: 3000,
    open: false,
    cors: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  },
  resolve: {
    alias: {
      '@core': resolve(__dirname, 'src/core'),
      '@physics': resolve(__dirname, 'src/physics'),
      '@renderer': resolve(__dirname, 'src/renderer'),
      '@audio': resolve(__dirname, 'src/audio'),
      '@ai': resolve(__dirname, 'src/ai'),
      '@procgen': resolve(__dirname, 'src/procgen'),
      '@gameplay': resolve(__dirname, 'src/gameplay'),
      '@ui': resolve(__dirname, 'src/ui'),
      '@save': resolve(__dirname, 'src/save'),
      '@network': resolve(__dirname, 'src/network'),
      '@editor': resolve(__dirname, 'src/editor'),
      '@modding': resolve(__dirname, 'src/modding'),
      '@app': resolve(__dirname, 'src/app')
    }
  }
});
