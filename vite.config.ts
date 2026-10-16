import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// Resolve the project root from this config file rather than relying on
// __dirname, which is not defined in native ESM runtimes used by some previews.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const disableHmr = process.env.DISABLE_HMR === 'true';

export default defineConfig({
  root: projectRoot,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': projectRoot,
    },
  },
  server: {
    host: '0.0.0.0',
    // AI Studio can disable HMR while editing to avoid preview flicker.
    hmr: !disableHmr,
    // Vite supports null to disable its file watcher in that environment.
    watch: disableHmr ? null : undefined,
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(projectRoot, 'index.html'),
        connexion: path.resolve(projectRoot, 'connexion.html'),
      },
    },
  },
});
