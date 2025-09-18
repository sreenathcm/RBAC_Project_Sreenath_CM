import { Routes } from '@angular/router';

export const Defualt_Routes: Routes = [
    { path: '', loadChildren: () => import('../../app/feature/auth/auth.module').then(m => m.AuthModule) },
  ];
  