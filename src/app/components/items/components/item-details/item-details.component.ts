import { Component } from '@angular/core';
import { ItemCrudService } from '../../service/item-crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-item-details',
  templateUrl: './item-details.component.html',
  styleUrls: ['./item-details.component.scss']
})
export class ItemDetailsComponent {
  item: any;
  constructor(public crudService: ItemCrudService, private router: Router) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.item = this.crudService.itemSelected;
  }
}
