import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { almacenListComponent } from './components/almacen-list/almacen-list.component';
import { almacenAssignedItemsComponent } from './components/almacen-assigned-items/almacen-assigned-items.component';
import { almacenAssignItemComponent } from './components/almacen-assign-item/almacen-assign-item.component';
import { almacenCreateComponent } from './components/almacen-create/almacen-create.component';
import { almacenEditComponent } from './components/almacen-edit/almacen-edit.component';
//import { almacenCreateComponent } from './components/almacen-create/almacen-create.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: almacenListComponent
      },
      {
        path: 'agregar',
        data :{ type:"routing"},
        component: almacenCreateComponent
      },
      {
        path: 'editar',
        data :{ type:"routing"},
        component: almacenEditComponent
      },
      {
        path: 'eliminar',
        data :{ type:"routing"},
        component: almacenEditComponent
      },
      {
        path: 'articulos-asignados',
        component: almacenAssignedItemsComponent
      },
      
      {
        path: 'asignar-articulos',
        component: almacenAssignItemComponent
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class almacenRoutingModule { }
