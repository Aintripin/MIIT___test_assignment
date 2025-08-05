import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  publicDir: 'dist',
  cacheDir: 'node_modules/.vite-federation',
  server: {
    port: 5002,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    }
  },
  preview: {
    port: 5002,
    cors: true,
  },
  plugins: [
    vue(),
    vueDevTools(),
    federation({
      name: 'remote-app-2',
      filename: 'remoteEntry.js',
      exposes: {
        './routes': './src/router/index.ts',
      },
      shared: ['vue', 'vue-router'],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})

