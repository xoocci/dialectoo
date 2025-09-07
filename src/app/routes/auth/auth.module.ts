import { NgModule } from '@angular/core';
import { AuthRoutingModule } from './auth-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { AuthComponent } from './auth.component';
import { DashboardComponent } from '../../components/dashboard/dashboard.component';
import { ErrorComponent } from '../../components/error/error.component'; 
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { MenuModule } from 'primeng/menu';
import { EmployeeModule } from '../../components/employee/employee.module';
import { almacenModule } from '../../components/almacen/almacen.module';
import { ItemModule } from '../../components/items/item.module';
import { ReportModule } from '../../components/report/report.module';
import { AccordionModule } from 'primeng/accordion';
import { MegaMenuModule } from 'primeng/megamenu';
import { MenubarModule } from 'primeng/menubar';


@NgModule({
  declarations: [
    AuthComponent,
    DashboardComponent,
    ErrorComponent,
    SidebarComponent, 
  ],
  imports: [
    AuthRoutingModule,
    EmployeeModule,
    almacenModule,
    ItemModule,
   // ReportModule,
    MenuModule,
    SharedModule,
    AccordionModule,
    MegaMenuModule,
    MenubarModule,
  ]
})

export class AuthModule { }
