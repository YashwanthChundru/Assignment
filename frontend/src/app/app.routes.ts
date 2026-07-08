import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent)
  },
  {
    path: 'organization',
    loadComponent: () =>
      import('./pages/organization/organization.component').then((m) => m.OrganizationComponent)
  },
  {
    path: 'sites/:siteId',
    loadComponent: () =>
      import('./pages/site-detail/site-detail.component').then((m) => m.SiteDetailComponent)
  },
  {
    path: 'devices/:deviceId',
    loadComponent: () =>
      import('./pages/device-detail/device-detail.component').then((m) => m.DeviceDetailComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent)
  }
];
