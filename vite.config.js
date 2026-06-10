import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: { '@': '/src' },
  },

  build: {
    target: 'es2020',
    cssCodeSplit: true,
    reportCompressedSize: true,
    // Warn if any single chunk exceeds 500 kB gzipped
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'vendor-react'
          if (id.includes('node_modules/framer-motion')) return 'vendor-framer'
          if (id.includes('node_modules/react-icons')) return 'vendor-icons'
        },
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },

  // Inline assets smaller than 4 kB as base64
  assetsInlineLimit: 4096,

  // Development server
  server: {
    port: 5173,
    open: true,
  },

  // Production preview server
  preview: {
    port: 4173,
  },
})
