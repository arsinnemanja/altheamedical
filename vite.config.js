import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const pages = ['index', 'about', 'services', 'team', 'patients', 'news', 'contact', 'bol-u-zglobovima', 'reumatoidni-artritis'];

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [
        page,
        resolve(root, page === 'index' ? 'index.html' : `${page}.html`),
      ])),
    },
  },
});
