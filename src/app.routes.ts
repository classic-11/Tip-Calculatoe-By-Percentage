import { Routes, provideRouter } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'input' },
  { path: 'input', loadComponent: () => import('./pages/input/input.component').then(m => m.InputComponent) },
  { path: 'output', loadComponent: () => import('./pages/output/output.component').then(m => m.OutputComponent) },
  { path: '**', redirectTo: 'input' }
];

export const appRouter = provideRouter(routes);
