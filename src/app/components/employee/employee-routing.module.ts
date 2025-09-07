import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { docenteListComponent } from './components/docente-list/docente-list.component';
import { EmployeeAssignedItemsComponent } from './components/employee-assigned-items/employee-assigned-items.component';
import { EmployeeAssignItemComponent } from './components/employee-assign-item/employee-assign-item.component';
import { EmployeeCreateComponent } from './components/employee-create/employee-create.component';
import { ArticulosAsignadosComponent } from './components/articulos-asignados/articulos-asignados.component';
import { EmployeeEditComponent } from './components/employee-edit/employee-edit.component';
import { EmployeeDeleteComponent } from './components/employee-delete/employee-delete.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: EmployeeListComponent
      },
      {
        path: 'agregar',
        data :{ type:"routing"},
        component: EmployeeCreateComponent
      },
      {
        path: 'editar',
        data :{ type:"routing"},
        component: EmployeeEditComponent
      }, 
      {
        path: 'eliminar',
        data :{ type:"routing"},
        component: EmployeeDeleteComponent
      },
      {
        path: 'docentes',
        data :{ type:"routing"},
        component: docenteListComponent
      },
      {
        path: 'articulos-asignados',
        component: EmployeeAssignedItemsComponent
      },
      
      {
        path: 'asignar-articulos',
        component: EmployeeAssignItemComponent
      },
      {
        path: 'chngpassword',
        data :{ type:"routing"},
        component: EmployeeAssignedItemsComponent
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
