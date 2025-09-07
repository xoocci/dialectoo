import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportListComponent } from './components/report-list/report-list.component';
import { ReportRoutingModule } from './report-routing.module';
import { TabMenuModule } from 'primeng/tabmenu';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { MenuModule } from 'primeng/menu';
import { MessagesModule } from 'primeng/messages';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TagModule } from 'primeng/tag';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { ReactiveFormsModule } from '@angular/forms';
import { TabViewModule } from 'primeng/tabview';
import { ReportAssigneeTableComponent } from './components/report-assignee-table/report-assignee-table.component';
import { ReportEntriesTableComponent } from './components/report-entries-table/report-entries-table.component';
import { ReportExitsTableComponent } from './components/report-exits-table/report-exits-table.component';
import { ReportAsignacionTableComponent } from './components/report-asignacion-table/report-asignacion-table.component';
import { ReportPrestamoTableComponent } from './components/report-prestamo-table/report-prestamo-table.component';
import { ReportInventarioTableComponent } from './components/report-inventario-table/report-inventario-table.component';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { ValeComponent } from './components/vales/vale.component';


@NgModule({
  declarations: [
    ReportListComponent,
    ReportAssigneeTableComponent,
    ReportEntriesTableComponent,
    ReportExitsTableComponent,
    ReportAsignacionTableComponent,
    ReportPrestamoTableComponent,
    ReportInventarioTableComponent,
    ValeComponent
  ],
  exports: [
    ReportRoutingModule,
    ReportListComponent,
    ReportAssigneeTableComponent,
    ReportEntriesTableComponent,
    ReportExitsTableComponent,
    ReportAsignacionTableComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TabMenuModule,
    CalendarModule,
    TabViewModule,
    ToastModule,
    TableModule,
    MenuModule,
    MessagesModule,
    ButtonModule,
    DynamicDialogModule,
    AutoCompleteModule,
    TooltipModule,
    ConfirmDialogModule,
    TagModule,
    InputNumberModule,
    DropdownModule,
    ReactiveFormsModule
  ]
})
export class ReportModule { }
