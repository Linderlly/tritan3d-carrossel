import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/tritan3d-carrossel/',  // ← substitua pelo nome do seu repositório
})