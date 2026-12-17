import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssMinify: 'esbuild'
  },
  resolve: {
    alias:
      [
        {
          find: /^#domain\/(.*)$/,
          replacement: resolve(__dirname, 'src/core/domain/$1')
        },
        {
          find: /^#errors\/(.*)$/,
          replacement: resolve(__dirname, 'src/core/errors/$1')
        },
        {
          find: /^#use-cases\/(.*)$/,
          replacement: resolve(__dirname, 'src/core/use-cases/$1')
        },
        {
          find: /^#pages\/(.*)$/,
          replacement: resolve(__dirname, 'src/pages/$1')
        },
        {
          find: /^#components\/(.*)$/,
          replacement: resolve(__dirname, 'src/components/$1')
        },
        {
          find: /^#repositories\/(.*)$/,
          replacement: resolve(__dirname, 'src/persistence/repositories/$1')
        },
        {
          find: '#repository',
          replacement: resolve(__dirname, 'src/core/repositories/repository.js')
        }
      ]

  },
  server: {
    port: 3025,
    strictPort: true
  }
})
