import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base, so the build works at a domain root or in a subfolder such as GitHub Pages.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
