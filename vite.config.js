import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  base: '/how-to-use-unity-particlesystem/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
})
