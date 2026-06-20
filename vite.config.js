import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// أثناء التطوير: أي طلب يبدأ بـ /api يتحوّل للسيرفر المحلي (Express) على بورت 4000.
// في الإنتاج: الفرونت بيستخدم VITE_API_URL لو متحدد، وإلا بيطلب /api نسبيًا من نفس الدومين.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          charts: ['recharts'],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
})
