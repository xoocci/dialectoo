import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportListComponent } from './components/report-list/report-list.component';
import { ReportEntriesTableComponent } from './components/report-entries-table/report-entries-table.component';
import { ReportAssigneeTableComponent } from './components/report-assignee-table/report-assignee-table.component';
import { ReportAsignacionTableComponent } from './components/report-asignacion-table/report-asignacion-table.component';
import { ReportPrestamoTableComponent } from './components/report-prestamo-table/report-prestamo-table.component';
import { ReportExitsTableComponent } from './components/report-exits-table/report-exits-table.component';
import { ReportInventarioTableComponent } from './components/report-inventario-table/report-inventario-table.component';
import { ValeComponent } from './components/vales/vale.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'list',
        component: ReportListComponent,
      },
      {
        path: 'agregar',
        component: ReportEntriesTableComponent,
      },
      {
        path: 'devoluciones',
        component: ReportAssigneeTableComponent,
      },
      {
        path: 'asignaciones',
        component: ReportAsignacionTableComponent,
      },
      {
        path: 'prestamos',
        component: ReportPrestamoTableComponent,
      },
      {
        path: 'salidas',
        component: ReportExitsTableComponent,
      },
      {
        path: 'entradas',
        component: ReportEntriesTableComponent,
      },
      {
        path: 'inventario',
        component: ReportInventarioTableComponent,
      },
      {
        path: 'vales',
        component: ValeComponent,
      },
      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportRoutingModule { }
