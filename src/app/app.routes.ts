import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';

/**
 * Application routes — all feature pages are lazy-loaded
 * for optimal bundle splitting and performance.
 */
export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home').then(m => m.HomeComponent),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./features/about/about').then(m => m.AboutComponent),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./features/projects/projects').then(m => m.ProjectsComponent),
      },
      {
        path: 'experience',
        loadComponent: () =>
          import('./features/experience/experience').then(m => m.ExperienceComponent),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./features/contact/contact').then(m => m.ContactComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
