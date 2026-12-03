import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/

export default defineConfig({
plugins: [react()],
base: '/Examen-frontend/', // nombre del repositorio entre barras
});