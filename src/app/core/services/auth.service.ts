import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { userModel } from 'src/app/models/user.model';
import { Role } from 'src/app/shared/static/role';
import { USERS } from 'src/app/shared/static/users';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private users: userModel[] = USERS;
  private loginUser: any = null;
  private userList: any = [];

  constructor(private router: Router) {
    this.loadFromStorage();
  }

  login(username: string, password: string): boolean {
    let user
    const saved = localStorage.getItem('USER_PERMISSION');
    if (saved) {
      this.users = JSON.parse(saved);
        user = this.users.find(
      (u) => u.username === username && u.password === password
    );
    } else {
       user = this.users.find(
      (u) => u.username === username && u.password === password
    );
    }
   
    if (user) {
      this.loginUser = user;
      sessionStorage.setItem('USER_DETAILS', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    this.loginUser = null;
    sessionStorage.removeItem('USER_DETAILS');
    if (!sessionStorage.getItem('USER_DETAILS')) {
      this.router.navigate(['/login']);
    }
  }
  getRole(): Role | null {
    const user = this.getUser();
    return user ? user.role : null;
  }
  setUserList(data: any) {
    ;
    this.userList = data;
  }
  getUpdatedUserList() {
    return this.userList;
  }
  getUser() {
    if (!this.loginUser) {
      const userDtls = sessionStorage.getItem('USER_DETAILS');
      this.loginUser = userDtls ? JSON.parse(userDtls) : null;
    }
    return this.loginUser;
  }
  getUsersList(): userModel[] {
    return this.users || [];
  }
  updateUserPermissions(id: number, permissions: any) {
    ;
    const user = this.users.find((u) => u.id === id);
    if (user) {
      user.permissions = permissions;
    }
    this.saveToStorage();
  }
  saveToStorage() {
    localStorage.setItem('USER_PERMISSION', JSON.stringify(this.users));
  }

  loadFromStorage() {
    const saved = localStorage.getItem('USER_PERMISSION');
    if (saved) {
      this.users = JSON.parse(saved);
    }
  }
}
