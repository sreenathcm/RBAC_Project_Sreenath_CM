import { Routes } from '@angular/router';
import { RoleGuard } from '../core/guard/role.guard';
import { Role } from '../shared/static/role';

export const Inner_Routes: Routes = [
//   {
//     path: '',
//     redirectTo: 'dashboard',
//     pathMatch: 'full',
    
//   },
  {
    path: '',
    loadChildren: () =>
      import('../../app/feature/dashboard/dashboard.module').then(
        (m) => m.DashboardModule
      ),
    canActivate: [RoleGuard],
    data: { roles: [Role.Admin, Role.User] },
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('../../app/feature/dashboard/dashboard.module').then(
        (m) => m.DashboardModule
      ),
      canActivate: [RoleGuard],
    data: { roles: [Role.Admin, Role.User] },
  },
  {
    path: 'users',
    loadChildren: () =>
      import('../../app/feature/user/user.module').then((m) => m.UserModule),
    canActivate: [RoleGuard],
    data: { roles: [Role.Admin] },
  },
  {
    path: 'settings',
    loadChildren: () =>
      import('../../app/feature/settings/settings.module').then(
        (m) => m.SettingsModule
      ),
      canActivate: [RoleGuard],
    data: { roles: [Role.Admin] },
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('../../app/feature/profile/profile.module').then(
        (m) => m.ProfileModule
      ),
      canActivate: [RoleGuard],
    data: { roles: [Role.Admin, Role.User] },
  },
  {
    path: 'login',
    loadChildren: () =>
      import('../../app/feature//auth/auth.module').then((m) => m.AuthModule),
  },
];
