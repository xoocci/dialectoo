import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Message, MessageService } from 'primeng/api';
import { EmployeeCrudService } from '../../../employee/service/employee-crud.service';
import { ArticlesMockService } from '../../../employee/service/articles-mock.service';
import { EmployeeMockService } from '../../../employee/service/employee-mock.service';
import { ItemMockService } from '../../service/item-mock.service';
import { empleadoService} from '../../../../empleado.service';
import { articuloService} from '../../../../articulo.service';
import { asignacionService} from '../../../../asignacion.service';
import { AlmacenArticuloService} from '../../../../almacen-articulo.service';
import { LoadingService } from '../../../../services/loading.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { Router } from '@angular/router';
import { almacenService } from 'src/app/almacen.service';

@Component({
  selector: 'app-item-store',
  templateUrl: './item-store.component.html',
  styleUrls: ['./item-store.component.scss']
})
export class ItemStoreComponent implements OnInit{

  almacenes: any[] = [];
  searching: boolean = false;
  searchingEmployee: boolean = false;
  filteredItems: any[] = [];
  filteredEmployees: any[] = [];
  employeeSelected: any = undefined;
  itemSelected: any = undefined;
  noStockMessage: boolean = false;
  message: Message[] = [];
  formStoreItem: FormGroup;
  tipoArticuloSeleccionado: string | undefined;
  nombreResponsable: string = '';
  idresponsable!: number ;
  constructor(
    public crudService: EmployeeCrudService,
    public articlesService: ItemMockService,
    public employeeService: EmployeeMockService,
    public empleadoService: empleadoService,
    public articuloService: articuloService,
    public messageService: MessageService,
    public asignacionService: asignacionService,
    public AlmacenArticuloService: AlmacenArticuloService,
    public loadingService: LoadingService,
    private authService: AuthService,
    public router: Router,
    private almacenService: almacenService,
  ) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    //console.log('ContSTRA:'+this.itemSelected?.tipo);
    this.formStoreItem = new FormGroup({
      idarticulo: new FormControl('', ),
      nombre: new FormControl('', ),
      marca: new FormControl('', ),
      stock: new FormControl('', ),
      cantidad: new FormControl('', [Validators.required, Validators.min(1)]), 
      idalmacen: new FormControl('', Validators.required)
    });

    this.message = [{ severity: 'error', summary: 'Error', detail: 'No hay artículos suficientes' }];
  }
  Actalmacen(event: any): void{

  }
  ngOnInit(): void {
    // Llama al método read() del servicio para obtener los almacenes
    this.almacenService.read().subscribe((data: Object) => { // Cambia any[] a Object
      this.almacenes = data as any[]; // Asigna los datos de los almacenes a la propiedad almacenes
    });
  }
  reset() {
    window.location.reload();
  }

  searchItems(event: any): void {
    const query = event?.query;
    this.articuloService.searchinf(query).subscribe({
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
    //console.log('onSelNUMA:'+tipoAsignado);
    this.formStoreItem.patchValue({
      idarticulo: this.itemSelected.idarticulo,
      nombre: this.itemSelected.nombre,
      marca:this.itemSelected.marca,
      stock: this.itemSelected.stock,
      cantidad: 1,
    });
  }

  isValidForm(form: FormGroup): boolean {
    let isValid = true;
    if (!form.valid) {
      Object.values(form.controls).forEach((control: any) => {
        control.markAsDirty();
        control.markAsTouched();
      })
      isValid = false;
    }
    return isValid;
  }
  OnStore(): void {
    if (this.isValidForm(this.formStoreItem)&& !this.noStockMessage ) {
      
      // Petición para guardar la información
      this.loadingService.setHttpProgressStatus(true);
  
        // Obtén los valores del formulario
    const formData = this.formStoreItem.value;
    console.log(formData);
  
      // Llama a la función insert del servicio
      this.AlmacenArticuloService.insert(formData).subscribe({
        next: () => {

          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Articulo almacenado correctamente',
          });
          this.reset();
          //console.log('Notificación de éxito mostrada');
          
        },
        error: (error) => {
          this.loadingService.setHttpProgressStatus(false);
          let errorMessage = 'Ha ocurrido un error al guardar el artículo';
          if (error && error.error && error.error.error) {
            errorMessage = error.error.error;
          }
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: errorMessage,
          });
        },
      });
    }
  }


  change(event: any): void {
    this.noStockMessage = (event && (event.value > this.itemSelected.stock));
  }
}
