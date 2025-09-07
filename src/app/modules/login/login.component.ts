import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/shared/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm !: FormGroup;


  constructor(private authService: AuthService, private formBuilder: FormBuilder) {}


  ngOnInit(): void {
    //this.authService.logout();
    this.loginForm = this.formBuilder.group({
      idusuario: ['', [Validators.required], []],
      password: ['', [Validators.required,// Validators.minLength(8)
    ]],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { idusuario, password } = this.loginForm.value;
      //console.log( this.loginForm.value);
      this.authService.login(idusuario, password);
    }
  }
}