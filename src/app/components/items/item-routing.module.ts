import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItemListComponent } from './components/item-list/item-list.component';
import { eqcompListComponent } from './components/eqcomp-list/eqcomp-list.component';
import { actfijoListComponent } from './components/actfijo-list/actfijo-list.component';
import { consumibleListComponent } from './components/consumible-list/consumible-list.component';
import { ItemCreateComponent } from './components/item-create/item-create.component';
import { ItemPrestamoComponent } from './components/item-prestamo/item-prestamo.component';
import { ItemAssignComponent } from './components/item-assign/item-assign.component';
import { ItemDesignComponent } from './components/item-design/item-design.component';
import { ItemStoreComponent } from './components/item-store/item-store.component';
import { ItemDeleteComponent } from './components/item-delete/item-delete.component';
import { ItemEditComponent } from './components/item-edit/item-edit.component';
import { ItemDeleteNinvComponent } from './components/item-delete-ninv/item-delete-ninv.component';
import { ItemInsertNinvComponent } from './components/item-insert-ninv/item-insert-ninv.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: ItemListComponent,
      },
      {
        path: 'agregar',
        data :{ type:"routing"},
        component: ItemCreateComponent,
      },
      {
        path: 'rgninvart',
        data :{ type:"routing"},
        component: ItemInsertNinvComponent,
      },
      {
        path: 'editar',
        data :{ type:"routing"},
        component: ItemEditComponent,
      },
      {
        path: 'asignar',
        component: ItemAssignComponent,
      },
      {
        path: 'designar',
        component: ItemDesignComponent,
      },
      {
        path: 'eqcomp',
        component: eqcompListComponent,
      },
      {
        path: 'actfijo',
        component: actfijoListComponent,
      },
      {
        path: 'consumible',
        component: consumibleListComponent,
      },
      {
        path: 'almacenar',
        component: ItemStoreComponent,
      },
      {
        path: 'prestar',
        component: ItemPrestamoComponent,
      },
      {
        path: 'borrar',
        component: ItemDeleteComponent,
      },
      {
        path: 'borrninvart',
        component: ItemDeleteNinvComponent,
      },
      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ItemRoutingModule { }
