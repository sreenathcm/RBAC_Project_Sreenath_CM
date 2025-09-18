import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-inner-layout',
  templateUrl: './inner-layout.component.html',
  styleUrls: ['./inner-layout.component.scss'],
})
export class InnerLayoutComponent {
  userDetails: any;
  userRole: any;
  isAdmin: boolean = false;
  isUser: boolean = false;
  userName: any;
  constructor(private authService: AuthService) {}
  ngOnInit(): void {
    this.userDetails = this.authService.getUser();
    
    let fistLetter = this.userDetails.firstName.split('');
    this.userName = fistLetter[0];
    this.userRole = this.userDetails.role;
    if (this.userRole) {
      this.setRoleBasedPermission();
    }
  }
  logout() {
    this.authService.logout();
  }

  private setRoleBasedPermission() {
    switch (this.userRole) {
      case 'Admin':
        this.isAdmin = true;
        this.isUser = false;
        break;
      case 'User':
        this.isUser = true;
        this.isAdmin = false;
        break;
      default:
        return;
    }
  }
}
