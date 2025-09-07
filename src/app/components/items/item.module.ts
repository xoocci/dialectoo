import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { TooltipModule } from 'primeng/tooltip';
import { ReactiveFormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MenuModule } from 'primeng/menu';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { MessagesModule } from 'primeng/messages';
import { ItemRoutingModule } from './item-routing.module';
import { ItemListComponent } from './components/item-list/item-list.component';
import { eqcompListComponent } from './components/eqcomp-list/eqcomp-list.component';
import { actfijoListComponent } from './components/actfijo-list/actfijo-list.component';
import { consumibleListComponent } from './components/consumible-list/consumible-list.component';
import { ItemCrudService } from './service/item-crud.service';
import { ItemCreateComponent } from './components/item-create/item-create.component';
import { ItemEditComponent } from './components/item-edit/item-edit.component';
import { ItemStoreComponent } from './components/item-store/item-store.component';
import { ItemDetailsComponent } from './components/item-details/item-details.component';
import { DropdownModule } from 'primeng/dropdown';
import { ItemAssignComponent } from './components/item-assign/item-assign.component';
import { ItemPrestamoComponent } from './components/item-prestamo/item-prestamo.component';
import { ItemDesignComponent } from './components/item-design/item-design.component';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { OrderByTypePipe } from './components/order-by-type.pipe';
import { DialogModule } from 'primeng/dialog';
import { ItemDeleteComponent } from './components/item-delete/item-delete.component';
import { ItemDeleteNinvComponent } from './components/item-delete-ninv/item-delete-ninv.component';
import { ItemInsertNinvComponent } from './components/item-insert-ninv/item-insert-ninv.component';

@NgModule({
  declarations: [
    ItemInsertNinvComponent,
    ItemDeleteNinvComponent,
    ItemListComponent,
    eqcompListComponent,
    actfijoListComponent,
    ItemDeleteComponent,
    consumibleListComponent,
    ItemStoreComponent,
    ItemCreateComponent,
    ItemEditComponent,
    ItemDetailsComponent,
    ItemAssignComponent,
    ItemPrestamoComponent,
    ItemDesignComponent,
    OrderByTypePipe,
    
  ],
  exports: [
    ItemRoutingModule,
    ItemListComponent,
    ItemStoreComponent,
    eqcompListComponent,
    actfijoListComponent,
    consumibleListComponent,
    ItemPrestamoComponent,
    ItemDeleteComponent,
    ItemCreateComponent,
    ItemEditComponent,
    ItemDetailsComponent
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
    DropdownModule,
    DialogModule,
    ToggleButtonModule,
    ReactiveFormsModule],
  providers: [ItemCrudService]
})
export class ItemModule { }
