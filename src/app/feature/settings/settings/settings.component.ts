import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { AuthService } from 'src/app/core/services/auth.service';
import { userModel } from 'src/app/models/user.model';
import { USERS } from 'src/app/shared/static/users';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent {
  public userList: any = [];
  public visible: boolean = false;
  public displayedColumns = [
    'no',
    'firsName',
    'middleName',
    'lastName',
    'email',
    'role',
    'access',
  ];

  public permissions = {
    firstName: false,
    middleName: false,
    lastName: false,
    email: false,
    phone: false,
    profilePicture: false,
    username: false,
    password: false,
    role: false,
  };

  public selectedUser: any;
  public dataSource = new MatTableDataSource<Element>();
  public users: userModel[] = USERS;
  public userId: number = 0;

  constructor(private authService: AuthService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.getAllUsersList();
  }

  private getAllUsersList() {
    const saved = localStorage.getItem('USER_PERMISSION');
    if (saved) {
      this.userList = JSON.parse(saved).filter((x: any) => x.role != 'Admin');
    } else {
      this.userList = this.users.filter((x: any) => x.role != 'Admin');
    }
    this.dataSource = this.userList;
  }

  public setUserAccess(data: any) {
    this.userId = data.id;
    if (this.userId) {
      this.permissions = { ...data.permissions };
      const userList = localStorage.getItem('USER_PERMISSION');
      if (userList) {
        this.userList = JSON.parse(userList);
      }
      let user = this.userList.filter((x: any) => x.id === this.userId);
      this.permissions.email = user[0].permissions?.email;
      this.permissions.firstName = user[0].permissions?.firstName;
      this.permissions.lastName = user[0].permissions?.lastName;
      this.permissions.middleName = user[0].permissions?.middleName;
      this.permissions.phone = user[0].permissions?.phone;
      this.permissions.username = user[0].permissions?.username;
      this.permissions.password = user[0].permissions?.password;
      this.permissions.profilePicture = user[0].permissions?.profilePicture;
      this.permissions.role = user[0].permissions?.role;
      this.selectedUser = { ...data, permissions: { ...data.permissions } };
      this.visible = true;
    }
  }

  public closeDialog() {
    this.visible = false;
  }

  public savePermissions() {
    this.visible = false;
    if (this.selectedUser) {
      this.authService.updateUserPermissions(
        this.selectedUser.id,
        this.permissions
      );
      const index = this.userList.findIndex(
        (u: any) => u.id === this.selectedUser.id
      );
      if (index !== -1) {
        this.userList[index].permissions = { ...this.permissions };
      }
      this.dataSource = new MatTableDataSource(this.userList);
    }
    this.visible = false;
  }
}
