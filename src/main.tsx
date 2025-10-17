import { createRouter, RouterProvider } from '@tanstack/react-router';

import './styles.css';
import { HeroUIProvider } from '@heroui/react';
import { createRoot } from 'react-dom/client';
import { routeTree } from '../routeTree.gen.ts';

// Create a new router instance
const router = createRouter({
   routeTree,
   context: {},
   defaultPreload: 'intent',
   scrollRestoration: true,
   defaultStructuralSharing: true,
   defaultPreloadStaleTime: 0,
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
   interface Register {
      router: typeof router;
   }
}

// Render the app
const rootElement = document.getElementById('app');
if (rootElement && !rootElement.innerHTML) {
   const root = createRoot(rootElement);
   root.render(
      <HeroUIProvider>
         <RouterProvider router={router} />
      </HeroUIProvider>,
   );
}
