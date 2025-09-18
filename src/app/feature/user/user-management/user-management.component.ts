import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { AuthService } from 'src/app/core/services/auth.service';
import { userModel } from 'src/app/models/user.model';
import { USERS } from 'src/app/shared/static/users';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss'],
})
export class UserManagementComponent {
  public userList: any = [];
  public visible: boolean = false;
  public displayedColumns = [
    'no',
    'firsName',
    'middleName',
    'lastName',
    'email',
    'role',
    'edit',
    'delete',
  ];
  public dataSource = new MatTableDataSource<Element>();
  public userForm!: FormGroup;
  public roleList: any = [];
  public users: userModel[] = USERS;
  public updatedUser: any;
  public loginedUserId: any;

  constructor(private authService: AuthService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initUserForm();
    this.getAllUsersList();
    let user = JSON.parse(sessionStorage.getItem('USER_DETAILS') ?? '');
    this.loginedUserId = user.id;
  }

  public initUserForm() {
    this.userForm = this.fb.group({
      id: [''],
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.pattern('^[0-9]{10}$')],
      profilePictureUrl: [''],
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required],
    });
  }

  private getAllUsersList() {
    const saved = localStorage.getItem('USER_PERMISSION');
    if (saved) {
      this.userList = JSON.parse(saved);
    } else {
      this.userList = this.users;
    }
    this.dataSource = this.userList;
  }

  public showDialog() {
    this.visible = true;
  }

  public editUserDetails(data: any) {
    this.visible = true;
    this.userForm.patchValue({
      id: data.id,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      profilePictureUrl: data.profilePictureUrl,
      username: data.username,
      password: data.password,
      role: data.role,
    });
  }
  
  public onSubmit() {
    const userData = localStorage.getItem('USER_PERMISSION');
    if (userData) {
      this.users = JSON.parse(userData);
    }
    if (this.userForm.invalid) {
      alert('Invalid form, please verify the data!!');
      return;
    }
    if (!this.userForm.value.id) {
      this.userList = this.users;
      const userWithHighestId = this.userList.reduce(
        (prev: { id: number }, current: { id: number }) =>
          prev.id > current.id ? prev : current
      );
      this.userForm.value.id = userWithHighestId.id + 1;
      this.users.push(this.userForm.value);
      // localStorage.setItem('USER_PERMISSION', JSON.stringify(this.users));
      this.setUpdatedData();
    } else {
      let usrDtls: any;
      this.users.forEach((element: any) => {
        if (element.id == this.userForm.value.id) {
          usrDtls = element;
        }
      });

      if (usrDtls) {
        usrDtls.firstName = this.userForm.value.firstName;
        usrDtls.lastName = this.userForm.value.lastName;
        usrDtls.email = this.userForm.value.email;
        usrDtls.phoneNumber = this.userForm.value.phoneNumber;
        usrDtls.profilePictureUrl = this.userForm.value.profilePictureUrl;
        usrDtls.username = this.userForm.value.username;
        usrDtls.password = this.userForm.value.password;
        usrDtls.role = this.userForm.value.role;
        this.updatedUser = usrDtls;
        this.users.forEach((element: any) => {
          if (element.id == usrDtls.id) {
            element.firstName = usrDtls.firstName;
            element.lastName = usrDtls.lastName;
            element.email = usrDtls.email;
            element.phoneNumber = usrDtls.phoneNumber;
            element.profilePictureUrl = usrDtls.profilePictureUrl;
            element.username = usrDtls.username;
            element.password = usrDtls.password;
            element.role = usrDtls.role;
          }
        });
        this.setUpdatedData();
        alert('Updated');
      }
    }
  }

  public closePopup() {
    this.userForm.reset();
    this.visible = false;
  }

  public deleteUser(id: any) {
    if (id) {
      const index = this.users.findIndex((u: any) => u.id === id);
      if (index != -1) {
        this.users.splice(index);
        this.setUpdatedData();
      }
    }
  }

  private setUpdatedData() {
    this.authService.setUserList(this.users);
    localStorage.setItem('USER_PERMISSION', JSON.stringify(this.users));
    if (this.updatedUser.id == this.loginedUserId) {
      sessionStorage.setItem('USER_DETAILS', JSON.stringify(this.updatedUser));
    }
    var updatedUserList = this.authService.getUpdatedUserList();
    this.visible = false;

    this.dataSource = new MatTableDataSource(updatedUserList);
  }
}
