import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/bolo': {
        target: 'https://api.bolospot.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/bolo/, ''),
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            if (process.env.MARS_BOLO_KEY) {
              proxyReq.setHeader('Authorization', `Bearer ${process.env.MARS_BOLO_KEY}`)
            }
          })
        },
      },
    },
  },
})
