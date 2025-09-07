import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './auth.component';
import { DashboardComponent } from 'src/app/components/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: '',
        component: DashboardComponent
      },
      {
        path: 'empleados',
        loadChildren: () => import('../../components/employee/employee-routing.module').then(m => m.EmployeeRoutingModule)
      },
      {
        path: 'inventario',
        loadChildren: () => import('../../components/items/item-routing.module').then(m => m.ItemRoutingModule)
      },
      {
        path: 'reporte',
        loadChildren: () => import('../../components/report/report-routing.module').then(m => m.ReportRoutingModule)
      },
      {
        path: 'almacenes',
        loadChildren: () => import('../../components/almacen/almacen-routing.module').then(m => m.almacenRoutingModule)
      },
      {
        path: 'reportes',
        loadChildren: () => import('../../components/report/report-routing.module').then(m => m.ReportRoutingModule)
      },

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class AuthRoutingModule { }
