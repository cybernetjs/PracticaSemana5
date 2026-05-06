import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@componentes': fileURLToPath(new URL('./src/componentes', import.meta.url)),
      '@estilos': fileURLToPath(new URL('./src/estilos', import.meta.url)),
    },
  },
})
