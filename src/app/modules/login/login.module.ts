import { NgModule } from '@angular/core';
import { LoginComponent } from './login.component';
import { PasswordModule } from 'primeng/password';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [LoginComponent],
  imports: [SharedModule, PasswordModule],
  exports: [LoginComponent],
  providers: [],
})
export class LoginModule { }
