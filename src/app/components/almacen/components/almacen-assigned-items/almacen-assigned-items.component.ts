import { Component, Input } from '@angular/core';
import { almacenCrudService } from '../../service/almacen-crud.service';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-almacen-assigned-items',
  templateUrl: './almacen-assigned-items.component.html',
  styleUrls: ['./almacen-assigned-items.component.scss']
})
export class almacenAssignedItemsComponent {
  @Input('almacenSelected') almacenSelected: any;
  
  constructor(
    public confirmationService: ConfirmationService,
    public crudService: almacenCrudService,
    public messageService: MessageService,
    public router: Router,
  ) {
    
    this.crudService.almacenSelected = this.almacenSelected;
  }
}
