import { Component } from '@angular/core';
import { almacenCrudService } from '../../service/almacen-crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-almacen-details',
  templateUrl: './almacen-details.component.html',
  styleUrls: ['./almacen-details.component.scss']
})
export class almacenDetailsComponent {
  item: any;
  constructor(public crudService: almacenCrudService,public router: Router,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.item = this.crudService.almacenSelected;
  }
}
