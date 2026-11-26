import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Üdvözöljük | Időpontfoglalás',
    loadComponent: () => import('./features/welcome/welcome-page/welcome-page').then((m) => m.WelcomePage),
  },
  {
    path: 'foglalas',
    title: 'Időpontfoglalás',
    loadComponent: () => import('./features/booking/booking-page/booking-page').then((m) => m.BookingPage),
  },
  { path: '**', redirectTo: '' },
];
