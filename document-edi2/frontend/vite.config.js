import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/static': 'http://localhost:8000',
      '/api': 'http://localhost:8000',
      '/upload': 'http://localhost:8000',
      '/ask': 'http://localhost:8000',
      '/documents': 'http://localhost:8000',
      '/sessions': 'http://localhost:8000',
      '/compare': 'http://localhost:8000',
      '/summarize': 'http://localhost:8000',
      '/analyze-page': 'http://localhost:8000',
      '/generate-video-script': 'http://localhost:8000',
      '/page-images': 'http://localhost:8000',
      '/embed-images': 'http://localhost:8000',
    },
  },
})
