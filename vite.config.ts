import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/tritan3d-carrossel/',  // nome do repositório, com barras no início e no fim
})