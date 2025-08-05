import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createRouterInstance } from './router'

const initializeApp = async () => {
  const app = createApp(App);
  const router = await createRouterInstance();
  app.use(router);
  app.mount('#app');
};

initializeApp();
