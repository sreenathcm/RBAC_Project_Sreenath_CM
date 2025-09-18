import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Role } from 'src/app/shared/static/role';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}
  canActivate(route: ActivatedRouteSnapshot): boolean {
    let currentRoute: ActivatedRouteSnapshot | null = route;
    while (currentRoute?.firstChild) {
      currentRoute = currentRoute.firstChild;
    }
    const expectedRoles: Role[] = currentRoute?.data?.['roles'] || [];

    const userRole = this.authService.getRole();

    if (!userRole || !expectedRoles.includes(userRole)) {
      this.router.navigate(['/login']);
      return false;
    }

    return true;
  }
}
