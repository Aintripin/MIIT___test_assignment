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
    port: 5001,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    }
  },
  preview: {
    port: 5001,
    cors: true,
  },
  plugins: [
    vue(),
    vueDevTools(),
    federation({
      name: 'remote-app-1',
      filename: 'remoteEntry.js',
      exposes: {
        './Page1': './src/components/Page1.vue',
      },
      shared: ['vue'],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})

