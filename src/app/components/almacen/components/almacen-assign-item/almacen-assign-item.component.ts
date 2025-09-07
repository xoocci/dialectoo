import { Component, ViewEncapsulation } from '@angular/core';
import { almacenCrudService } from '../../service/almacen-crud.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Message, MessageService } from 'primeng/api';
import { ArticlesMockService } from '../../service/articles-mock.service';

@Component({
  selector: 'app-almacen-assign-item',
  templateUrl: './almacen-assign-item.component.html',
  styleUrls: ['./almacen-assign-item.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class almacenAssignItemComponent {
  searching: boolean = false;
  filteredItems: any[] = [];
  itemSelected: any;
  formAssignItem: FormGroup;
  message: Message[] = [];
  noStockMessage: boolean = false;

  constructor(
    public crudService: almacenCrudService,
    public articlesService: ArticlesMockService,
    public messageService: MessageService,
  ) {


    this.formAssignItem = new FormGroup({
      articleId: new FormControl(null, Validators.required),
      stock: new FormControl(null, Validators.required),
      cantidad: new FormControl(1, Validators.required),
    });

    this.message = [{ severity: 'error', summary: 'Error', detail: 'No hay artículos suficientes' }];
  }

  searchItems(event: any): void {
    const query = event?.query;
    this.articlesService.search(query).subscribe({
      next: (articles: any) => {
        this.filteredItems = articles;
      },
      error: (err: any) => {
        this.filteredItems = [];
      },
    })
  }

  onSelectItem(event: any): void {
    this.itemSelected = event;
    this.formAssignItem.patchValue({
      articleId: this.itemSelected.nombre,
      stock: this.itemSelected.stock,
      cantidad: 1,
    });
  }

  OnAssign(): void {
    //Peticion para guardar el item asignado
    if (this.crudService.isValidForm(this.formAssignItem) && !this.noStockMessage) {
      this.messageService.add({
        severity: 'success',
        summary: 'success',
        detail: 'Artículo agregado con éxito',
      });
      //Petición para actualizar la información
      this.crudService.close();
    }
  }

  change(event: any): void {
    if (event && (event.value > this.itemSelected.stock)) {
      this.noStockMessage = true;
    }
    else {
      this.noStockMessage = false;
    }
  }
}
