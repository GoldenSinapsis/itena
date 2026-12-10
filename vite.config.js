// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- Import plugin Tailwind

export default defineConfig({
  plugins: [react(), tailwindcss()], // <-- Tambahkan tailwindcss() di sini
})