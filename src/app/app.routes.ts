import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/product/presentation/pages/HomePage/HomePage').then((m) => m.HomePage),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./modules/product/presentation/pages/ProductListingPage/ProductListingPage').then(
        (m) => m.ProductListingPage,
      ),
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./modules/product/presentation/pages/ProductCardPage/ProductCardPage').then(
        (m) => m.ProductCardPage,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./modules/shell/presentation/pages/NotFoundPage/NotFoundPage').then(
        (m) => m.NotFoundPage,
      ),
  },
];

export const ROUTES = {
  HOME: { path: '/' },
  PRODUCTS: { path: '/products' },
  PRODUCT_DETAILS: {
    path: (id: string) => `/products/${id}`,
  },
};
