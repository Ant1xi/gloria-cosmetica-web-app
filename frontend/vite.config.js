import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El front llama a /api con rutas relativas. En desarrollo, Vite hace de proxy
// hacia el backend Spring (8080), así no hay CORS en local y las rutas son
// idénticas en dev y prod. El puerto 5173 debe coincidir con el origen que el
// backend permite por CORS.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      // Imágenes subidas: las sirve el backend en /media/**, no Vite.
      '/media': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
