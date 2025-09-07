import { Component, ViewChild, ViewEncapsulation, ElementRef } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { Table } from 'primeng/table';
import { Router } from '@angular/router';
@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class EmployeeListComponent {
  @ViewChild('buscador') buscadorInput!: ElementRef<HTMLInputElement>;
  rolUsr: string = '';
  
  constructor(public crudService: EmployeeCrudService, private router: Router) {
    // Verificar si existen datos en el almacenamiento local
  if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
    // Redirigir al inicio de sesión
    this.router.navigateByUrl('/login');
  } 
    
    this.crudService.getresponsables();
    const userInfoString = localStorage.getItem('user_info') as string;
    // Convertir la cadena JSON a un objeto JavaScript
    const userInfo = JSON.parse(userInfoString);
    // Acceder al atributo 'rol' del objeto userInfo
    const rol = userInfo.rol;

    // Asignar el valor a la propiedad 'rolUsr' en tu componente o clase
    this.rolUsr = rol;
  

  }

  clear(table: Table): void {
    table.clear();
    this.buscadorInput.nativeElement.value = '';
  }

  globalFilter($event: any, table: Table): void {
    const searchTerm = $event?.target.value;
    if (searchTerm) {
      table.filterGlobal(searchTerm, 'contains');
    } else {
      table.filterGlobal('', 'contains');
    }
  }
}
