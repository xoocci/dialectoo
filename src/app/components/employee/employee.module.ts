import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { EmployeeCreateComponent } from './components/employee-create/employee-create.component';
import { EmployeeEditComponent } from './components/employee-edit/employee-edit.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { docenteListComponent } from './components/docente-list/docente-list.component';
import { EmployeeDetailsComponent } from './components/employee-details/employee-details.component';
import { TooltipModule } from 'primeng/tooltip';
import { EmployeeCrudService } from './service/employee-crud.service';
import { ReactiveFormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MenuModule } from 'primeng/menu';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { EmployeeAssignedItemsComponent } from './components/employee-assigned-items/employee-assigned-items.component';
import { EmployeeRoutingModule } from './employee-routing.module';
import { EmployeeAssignItemComponent } from './components/employee-assign-item/employee-assign-item.component';
import { MessagesModule } from 'primeng/messages';
import { PasswordModule } from 'primeng/password';
import { SharedModule } from 'src/app/shared/shared.module';
import { ArticulosAsignadosComponent } from './components/articulos-asignados/articulos-asignados.component';
import { DialogModule } from 'primeng/dialog';
import { OrderByTypePipe } from './components/order-by-type.pipe';
import { EmployeeDeleteComponent } from './components/employee-delete/employee-delete.component';

@NgModule({
  declarations: [
    EmployeeCreateComponent,
    EmployeeEditComponent,
    EmployeeListComponent,
    EmployeeDetailsComponent,
    EmployeeAssignedItemsComponent,
    EmployeeAssignItemComponent,
    ArticulosAsignadosComponent,
    EmployeeDeleteComponent,
    OrderByTypePipe,
    docenteListComponent],
  exports: [
    EmployeeCreateComponent,
    EmployeeEditComponent,
    EmployeeListComponent,
    EmployeeDeleteComponent,
    docenteListComponent,
    EmployeeRoutingModule,
    EmployeeAssignedItemsComponent,
  ],
  imports: [
    CommonModule,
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
    DialogModule,
    InputNumberModule,
    ReactiveFormsModule,
        SharedModule, 
        PasswordModule,
  ],
  providers: [EmployeeCrudService]
})
export class EmployeeModule { }
