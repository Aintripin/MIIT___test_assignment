import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5173,
    cors: false,
  },
  preview: {
    port: 5173,
    cors: false,
  },
  plugins: [
    vue(),
    vueDevTools(),
    federation({
      name: 'host-app',
      remotes: {
        'remote-app-1': 'http://localhost:5001/assets/remoteEntry.js',
        'remote-app-2': 'http://localhost:5002/assets/remoteEntry.js',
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
