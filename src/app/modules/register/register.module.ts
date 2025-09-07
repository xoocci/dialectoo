import { NgModule } from '@angular/core';
import { RegisterComponent } from './register.component';
import { PasswordModule } from 'primeng/password';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [RegisterComponent],
  imports: [SharedModule, PasswordModule],
  exports: [RegisterComponent],
  providers: [],
})
export class RegisterModule { }
