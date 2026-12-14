import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sert le site sous /fanbase-ghibli/ ; en dev on reste a la racine
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/fanbase-ghibli/' : '/',
}))
