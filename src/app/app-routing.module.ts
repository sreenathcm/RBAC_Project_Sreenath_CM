import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardModule } from './feature/dashboard/dashboard.module';
import { LoginLayoutComponent } from './feature/layout/login-layout/login-layout.component';
import { Defualt_Routes } from './routes/login-routes';
import { InnerLayoutComponent } from './feature/layout/inner-layout/inner-layout.component';
import { Inner_Routes } from './routes/inner-routes';
import { AuthGuard } from './core/guard/auth.guard';
import { RoleGuard } from './core/guard/role.guard';

const routes: Routes = [
  {
    path: 'login',
    component: LoginLayoutComponent,
    children: Defualt_Routes
  },
  {
    path: '',
    canActivate: [RoleGuard],
    component: InnerLayoutComponent,
    children: Inner_Routes
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
