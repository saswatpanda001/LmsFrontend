import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on all interfaces (0.0.0.0)
    port: 5173,
    allowedHosts: [
      '18d920908639.ngrok-free.app'  // ✅ Add your ngrok domain here
    ],
  },

})

