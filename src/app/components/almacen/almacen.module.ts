import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { almacenCreateComponent } from './components/almacen-create/almacen-create.component';
import { almacenEditComponent } from './components/almacen-edit/almacen-edit.component';
import { almacenListComponent } from './components/almacen-list/almacen-list.component';
import { almacenDetailsComponent } from './components/almacen-details/almacen-details.component';
import { TooltipModule } from 'primeng/tooltip';
import { almacenCrudService } from './service/almacen-crud.service';
import { ReactiveFormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MenuModule } from 'primeng/menu';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { almacenAssignedItemsComponent } from './components/almacen-assigned-items/almacen-assigned-items.component';
import { almacenRoutingModule } from './almacen-routing.module';
import { almacenAssignItemComponent } from './components/almacen-assign-item/almacen-assign-item.component';
import { MessagesModule } from 'primeng/messages';

@NgModule({
  declarations: [
    almacenCreateComponent,
    almacenEditComponent,
    almacenListComponent,
    almacenDetailsComponent,
    almacenAssignedItemsComponent,
    almacenAssignItemComponent],
  exports: [
    almacenCreateComponent,
    almacenEditComponent,
    almacenListComponent,
    almacenRoutingModule,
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
    InputNumberModule,
    ReactiveFormsModule],
  providers: [almacenCrudService]
})
export class almacenModule { }
