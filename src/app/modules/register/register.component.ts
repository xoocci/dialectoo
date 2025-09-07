import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/shared/services/auth.service';

export class User {
  constructor(
    public email: string,
    public password: string) { }
}

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  wrongCredentials: boolean = false;
  loginForm: any;

  constructor(
    private authService: AuthService,
    private formBuilder: UntypedFormBuilder,
  ) { }

  ngOnInit(): void {
    localStorage.removeItem('token');
    this.loginForm = this.formBuilder.group({
      email: ['admin@correo.com', [Validators.required], []],
      password: ['12345678', [Validators.required, Validators.minLength(8)]],
    });
  }

  onSubmit() {
   //this.authService.login();
  }
}
