import { createRouter, createWebHistory } from 'vue-router';

// Asynchronously import the remote routes
const getRemoteRoutes = async () => {
  try {
    // @ts-ignore
    const remoteModule = await import('remote-app-2/routes');
    return remoteModule.default.routes;
  } catch (error) {
    console.error('Failed to load remote routes:', error);
    return []; // Return empty array on failure
  }
};

export const createRouterInstance = async () => {
  const remoteRoutes = await getRemoteRoutes();

  const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
      {
        path: '/page1',
        name: 'page1',
        // @ts-ignore
        component: () => import('remote-app-1/Page1'),
      },
      // Spread the loaded remote routes here
      ...remoteRoutes,
    ],
  });

  return router;
};
