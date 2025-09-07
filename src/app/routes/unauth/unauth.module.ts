import { NgModule } from '@angular/core';
import { UnauthRoutingModule } from './unauth-routing.module';
import { UnauthComponent } from './unauth.component';
import { SharedModule } from '../../shared/shared.module';
import { LoginModule } from 'src/app/modules/login/login.module';
import { RegisterModule } from 'src/app/modules/register/register.module';

@NgModule({
  declarations: [
    UnauthComponent,
  ],
  imports: [
    SharedModule,
    UnauthRoutingModule,
    LoginModule,
    RegisterModule,
  ]
})

export class UnauthModule { }
