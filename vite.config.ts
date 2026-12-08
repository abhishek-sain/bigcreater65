import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://abhishek-sain.github.io/bigcreater65/ — base must match the repo name.
// If a custom domain / CNAME is configured later, change this back to '/'.
export default defineConfig({
  base: '/bigcreater65/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
