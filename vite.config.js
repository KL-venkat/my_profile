import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/my_profile/",
  server: {
    proxy: {
      "/api": "http://localhost:8787",
    },
  },
  build: { chunkSizeWarningLimit: 1600,}
})
