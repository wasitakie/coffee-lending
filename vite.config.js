import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' ทำให้ deploy ลง GitHub Pages ได้ทุกชื่อ repo โดยไม่ต้องแก้ค่า
export default defineConfig({
  plugins: [react()],
  base: './',
})
