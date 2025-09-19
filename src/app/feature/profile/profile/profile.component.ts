import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { userModel } from 'src/app/models/user.model';
import { USERS } from 'src/app/shared/static/users';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  userDetails: any;

  userModel = {
    id: '',
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    profilePicture: '',
    username: '',
    role: '',
    password: '',
  };

  firstName: boolean = true;
  middleName: boolean = true;
  lastName: boolean = true;
  email: boolean = true;
  phone: boolean = true;
  profilePicture: boolean = true;
  username: boolean = true;
  role: boolean = true;
  password: boolean = true;
  userRole: any;
  fullUsersList: any;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const saved = localStorage.getItem('USER_PERMISSION');
    let usrDtls = this.authService.getUser();
    this.userRole = usrDtls.role;
    let user;
    if (saved) {
      this.fullUsersList = JSON.parse(saved);
      let individualUsrData = this.fullUsersList.filter(
        (x: any) => x.id == usrDtls.id
      );
      this.userDetails = individualUsrData[0];
    } else {
      this.userDetails = usrDtls;
    }
    if (this.userRole == 'Admin') {
      debugger
      this.firstName = false;
      this.middleName = false;
      this.lastName = false;
      this.email = false;
      this.phone = false;
      this.profilePicture = false;
      this.username = false;
      this.role = false;
      this.password = false;
    }
    this.userModel = {
      id: this.userDetails.id,
      firstName: this.userDetails.firstName,
      middleName: this.userDetails.middleName,
      lastName: this.userDetails.lastName,
      email: this.userDetails.email,
      phone: this.userDetails.phoneNumber,
      profilePicture: this.userDetails.profilePicture,
      role: this.userDetails.role,
      username: this.userDetails.username,
      password: this.userDetails.password,
    };
    this.setUserAccessPrevilage();
  }

  private setUserAccessPrevilage() {
    if (this.userDetails) {
      if (this.userDetails.permissions?.email) {
        this.email = false;
      }
      if (this.userDetails.permissions?.firstName) {
        this.firstName = false;
      }
      if (this.userDetails.permissions?.middleName) {
        this.middleName = false;
      }
      if (this.userDetails.permissions?.lastName) {
        this.lastName = false;
      }
      if (this.userDetails.permissions?.phone) {
        this.phone = false;
      }
      if (this.userDetails.permissions?.profilePicture) {
        this.profilePicture = false;
      }
      if (this.userDetails.permissions?.username) {
        this.username = false;
      }
      if (this.userDetails.permissions?.password) {
        this.password = false;
      }
    }
  }

  public updateUserProfile() {
    if (this.userModel.id) {
      this.fullUsersList.forEach((element: any) => {
        if (this.userModel.id == element.id) {
          element.firstName = this.userModel.firstName;
          element.lastName = this.userModel.lastName;
          element.middleName = this.userModel.middleName;
          element.email = this.userModel.email;
          element.phoneNumber = this.userModel.phone;
          element.profilePicture = this.userModel.profilePicture;
          element.username = this.userModel.username;
          element.password = this.userModel.password;
        }
      });
      sessionStorage.setItem('USER_DETAILS', JSON.stringify(this.userModel));
      localStorage.setItem(
        'USER_PERMISSION',
        JSON.stringify(this.fullUsersList)
      );
      alert('Updated');
    }
  }
}
