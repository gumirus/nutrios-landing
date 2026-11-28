import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Читаем переменную окружения без зависимости от типов Node:
// на GitHub Pages сайт живёт в подпапке — VITE_BASE=/nutrios-landing/
type EnvHost = { process?: { env?: Record<string, string | undefined> } }
const base = (globalThis as unknown as EnvHost).process?.env?.VITE_BASE || '/'

export default defineConfig({
  base,
  plugins: [react()],
})
