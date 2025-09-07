import { Component, ViewChild, ViewEncapsulation, ElementRef } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { Table } from 'primeng/table';
import { Router } from '@angular/router';
@Component({
  selector: 'app-docente-list',
  templateUrl: './docente-list.component.html',
  styleUrls: ['./docente-list.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class docenteListComponent {
  @ViewChild('buscador') buscadorInput!: ElementRef<HTMLInputElement>;
  rolUsr: string = '';
  public noResults: boolean = false; // Variable para controlar si no hay resultados

  constructor(public crudService: EmployeeCrudService, private router: Router) {
    // Verificar si existen datos en el almacenamiento local
  if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
    // Redirigir al inicio de sesión
    this.router.navigateByUrl('/login');
  } 
    
    this.crudService.getdocentes();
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
      //this.noResults = table.filteredValue.length === 0; // Verificar si no hay resultados
    } else {
      table.filterGlobal('', 'contains');
      this.noResults = false; // Limpiar mensaje de no resultados

    }
    console.log(table.totalRecords);
  }
}
