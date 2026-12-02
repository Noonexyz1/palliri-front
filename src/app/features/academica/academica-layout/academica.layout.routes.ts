import { Routes } from '@angular/router';

export const academicaLayoutRoutes: Routes = [
  {
    path: '',
    redirectTo: 'plan-estudio',
    pathMatch: 'full', // Obligatorio cuando rediriges una ruta vacía
  },
  {
    path: 'plan-estudio',
    loadComponent: () => import('../pages/plan-estudio/plan-estudio').then((m) => m.PlanEstudio),
  },
  {
    path: 'estudiante',
    loadComponent: () => import('../pages/estudiante/estudiante').then((m) => m.Estudiante),
  },
  {
    path: 'actividad',
    loadComponent: () => import('../pages/actividad/actividad').then((m) => m.Actividad),
  },
  {
    path: 'profesional',
    loadComponent: () => import('../pages/profesional/profesional').then((m) => m.Profesional),
  },
  {
    path: 'seguimiento',
    loadComponent: () => import('../pages/seguimiento/seguimiento').then((m) => m.Seguimiento),
  },
  {
    path: 'participacion',
    loadComponent: () =>
      import('../pages/participacion/participacion').then((m) => m.Participacion),
  },
  {
    path: 'familia',
    loadComponent: () => import('../pages/familia/familia').then((m) => m.Familia),
  },
];
