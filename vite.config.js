import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 👈 Yeh line honi chahiye

export default defineConfig({
  plugins: [react(), tailwindcss()], // 👈 Plugins mein tailwindcss() hona chahiye
})