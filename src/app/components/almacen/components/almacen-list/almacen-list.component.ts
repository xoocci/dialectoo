import { Component,  ViewChild, ViewEncapsulation, ElementRef } from '@angular/core';
import { almacenCrudService } from '../../service/almacen-crud.service';
import { Table } from 'primeng/table';
import { Router } from '@angular/router';

@Component({
  selector: 'app-almacen-list',
  templateUrl: './almacen-list.component.html',
  styleUrls: ['./almacen-list.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class almacenListComponent {
  @ViewChild('buscador') buscadorInput!: ElementRef<HTMLInputElement>;
  rolUsr: string = '';
  constructor(
    public crudService: almacenCrudService,
    public router: Router,
  ) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.crudService.getalmacens();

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
  //console.log('Valor de searchTerm:', searchTerm);  // Imprime el valor en la consola

  if (searchTerm) {
    table.filterGlobal(searchTerm, 'contains');
  } else {
    // Si no hay un término de búsqueda, elimina el filtro global
    table.filterGlobal('', 'contains');
  }
}

}