import { Routes } from '@angular/router';

export const personalLayoutRoutes: Routes = [
  {
    path: '',
    redirectTo: 'personal',
    pathMatch: 'full', // Obligatorio cuando rediriges una ruta vacía
  },
  {
    path: 'personal',
    loadComponent: () => import('../pages/personal/personal').then((m) => m.Personal),
  },
  {
    path: 'centro',
    loadComponent: () => import('../pages/centros/centros').then((m) => m.Centros),
  },
  {
    path: 'cargo',
    loadComponent: () => import('../pages/cargo/cargo').then((m) => m.Cargo),
  },
  {
    path: 'asignacion',
    loadComponent: () => import('../pages/asignacion/asignacion').then((m) => m.Asignacion),
  },
  {
    path: 'area',
    loadComponent: () => import('../pages/areas/areas').then((m) => m.Areas),
  },
];
