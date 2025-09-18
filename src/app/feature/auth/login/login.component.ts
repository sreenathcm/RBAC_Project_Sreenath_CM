import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  public loginForm!: FormGroup;
  public error: any;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initLoginForm();
  }

  private initLoginForm() {
    this.loginForm = this.fb.group({
      username: [''],
      password: [''],
    });
  }

  public authenticateUser() {
    if (this.loginForm.invalid) {
      return;
    }
    if (
      this.authService.login(
        this.loginForm.value.username,
        this.loginForm.value.password
      )
    ) {
      this.router.navigate(['/']);
    } else {
      this.error = 'Invalid credentials';
    }
  }
}
