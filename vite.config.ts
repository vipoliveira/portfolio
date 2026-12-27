import { defineConfig } from 'vite'

export default defineConfig({
  // Multi-page: unknown paths return a 404 in dev instead of falling back to index.html.
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        en: 'index.html',
        pt: 'pt/index.html',
        notFound: '404.html',
      },
    },
  },
})
