import { RenderMode, ServerRoute } from '@angular/ssr';

// Dane książek pobiera przeglądarka (jak onMounted w wersji Vue),
// więc serwer renderuje tylko szkielet strony
export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'products',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'products/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
    status: 404,
  },
];
