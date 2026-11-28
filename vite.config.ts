import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // на GitHub Pages сайт живёт в подпапке: VITE_BASE=/nutrios-landing/
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
