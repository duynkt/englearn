import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cấu hình Vite — đơn giản, chỉ cần plugin React.
export default defineConfig({
  plugins: [react()],
})
