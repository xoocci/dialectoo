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
import { ArticulosPrestadosService} from '../../../../articulos-prestados.service';
import { LoadingService } from '../../../../services/loading.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-item-prestamo',
  templateUrl: './item-prestamo.component.html',
  styleUrls: ['./item-prestamo.component.scss']
})
export class ItemPrestamoComponent implements OnInit {

  searching: boolean = false;
  searchingEmployee: boolean = false;
  filteredItems: any[] = [];
  filteredEmployees: any[] = [];
  employeeSelected: any = undefined;
  itemSelected: any = undefined;
  noStockMessage: boolean = false;
  message: Message[] = [];
  identificadores_articulo: any[] = [];
  formAssignItem: FormGroup;
  tipoArticuloSeleccionado: string | undefined;
  nombreResponsable: string = '';
  idresponsable!: number ;
  almacenes: any[] = [];
  identificadores: any[] = [];
  constructor(
    public crudService: EmployeeCrudService,
    public articlesService: ItemMockService,
    public employeeService: EmployeeMockService,
    public empleadoService: empleadoService,
    public articuloService: articuloService,
    public messageService: MessageService,
    public asignacionService: asignacionService,
    public ArticulosPrestadosService: ArticulosPrestadosService,
    public loadingService: LoadingService,
    private authService: AuthService,
    public router: Router,
  ) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    let tipoAsignado: number;
    //console.log(this.itemSelected);
    tipoAsignado = 0;
    if (this.itemSelected?.tipo === 'Equipo de cómputo' || this.itemSelected?.tipo === 'Activo fijo') {
      tipoAsignado = 0;
    } else if (this.itemSelected?.tipo === 'Consumible') {
      tipoAsignado = 2;
    } 
    const responsableInfo = this.authService.getResponsableInfoFromLocalStorage();
    if (responsableInfo) {
      this.idresponsable = responsableInfo.rfc;
    }
    //console.log('ContSTRA:'+this.itemSelected?.tipo);
    this.formAssignItem = new FormGroup({
      idarticulo: new FormControl('', ),
      iddocente: new FormControl('', ),
      idresponsable: new FormControl('', ),
      noinventario: new FormControl('', ),
      nombre: new FormControl('', ),
      nombrealmacen: new FormControl('', ),
      fecha_asignacion: new FormControl('', ),
      hora_asignacion: new FormControl(this.getCurrentTime() ), 
      tipo: new FormControl(tipoAsignado),
      stock: new FormControl('', ),
      cantidad: new FormControl('', ),
      marca: new FormControl('', ),
      color: new FormControl('', ),
      idalmacen: new FormControl('', Validators.required),
      cantidad_almacen: new FormControl('', ),
      identificador: new FormControl('', Validators.required),
      noserie: new FormControl('', ),
      materia: new FormControl('', [
        Validators.required,
        Validators.maxLength(50),
      ]),
      aula: new FormControl('', [
        Validators.required,
        Validators.maxLength(50),
      ]),
      observaciones: new FormControl('', ),
    });

    this.message = [{ severity: 'error', summary: 'Error', detail: 'No hay artículos suficientes' }];
  }
  ngOnInit(): void {
    // Llama al método read() del servicio para obtener los almacenes

  }
  reset() {
    window.location.reload();
  }
  getCurrentDate(): string {
    const currentDate = new Date();
    const formattedDate = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${currentDate.getDate().toString().padStart(2, '0')}`;
    return formattedDate;
  }

  getCurrentTime(): string {
    const currentDate = new Date();
    const formattedTime = `${currentDate.getHours().toString().padStart(2, '0')}:${currentDate.getMinutes().toString().padStart(2, '0')}:${currentDate.getSeconds().toString().padStart(2, '0')}`;
    //console.log(formattedTime);
    return formattedTime;
  }

  searchItems(event: any): void {
    const query = event?.query;
    this.articuloService.search11(query).subscribe({
      next: (articles: any) => {
        this.formAssignItem.reset();
        this.almacenes=[];
        this.identificadores=[];
        this.filteredItems = articles;
      },
      error: (err: any) => {
        this.filteredItems = [];
      },
    })
  }
  Actalmacen(event: any): void {
    const selectedAlmacenId = event.target.value;
    let cantidadAlmacen = 0;
    for (let i = 0; i < this.almacenes.length; i++) {
      const almacen = this.almacenes[i];
      if (almacen.idalmacen == selectedAlmacenId) {
        cantidadAlmacen = almacen.cantidad;
        break; 
      }
    }
    this.formAssignItem.patchValue({
      cantidad_almacen: cantidadAlmacen
    });
  }

  Actidentificador(event: any): void {
    const selectedIdentificador = event.target.value;
    let noserie = 0;
    for (let i = 0; i < this.identificadores.length; i++) {
      const identificador = this.identificadores[i];
      if (identificador.identificador_articulo == selectedIdentificador) {
        noserie = identificador.numero_serie;
        break; 
      }
    }
    this.formAssignItem.patchValue({
      noserie: noserie
    });
  }
  
  

  searchEmployees(event: any, auto: any): void {
    if(this.employeeSelected) this.reset();
    this.filteredEmployees = [];
    const query = event?.query;
    if(this.employeeSelected) this.reset();
    this.empleadoService.search(query).subscribe({
      next: (employees: any) => {
        this.filteredEmployees = employees;
        this.searchingEmployee = false;
      },
      error: (err: any) => {
        this.filteredEmployees = [];
      },
    });
  }

  onSelectEmployee(event: any): void {
    this.employeeSelected = event;
  }

  onSelectItem(event: any): void {
    this.itemSelected = event;
    this.tipoArticuloSeleccionado = this.itemSelected?.tipo // Asegúrate de tener un campo 'tipo' en tu objeto 'itemSelected'
    //console.log('onSelSTRA:'+this.tipoArticuloSeleccionado);
    
    let tipoAsignado: number;
    tipoAsignado = 0;
    if (this.tipoArticuloSeleccionado === 'Equipo de cómputo' || this.tipoArticuloSeleccionado === 'Activo fijo') {
      tipoAsignado = 0;
    } else if (this.tipoArticuloSeleccionado === 'Consumible') {
      tipoAsignado = 2;
    } 
    //console.log('onSelNUMA:'+tipoAsignado);
    this.formAssignItem.patchValue({
      idarticulo: this.itemSelected.idarticulo,
      idresponsable:this.idresponsable,
      iddocente: this.employeeSelected.rfc,
      fecha_asignacion:this.getCurrentDate(),
      hora_asignacion:this.getCurrentTime(),
      nombre: this.itemSelected.nombre,
      nombrealmacen:this.itemSelected.nombrealmacen,
      noinventario: this.itemSelected?.noinventarioe || this.itemSelected?.noinventarioa ,
      stock: this.itemSelected.stock,
      cantidad: 1,
      tipo: tipoAsignado, 
      marca: this.itemSelected.marca,
      color: this.itemSelected.color, 
    });
    
    this.almacenes = this.itemSelected?.almacen_articulo;
    this.identificadores = this.itemSelected?.identificadores_articulo;
    //console.log(this.almacenes);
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
  OnPrestar(): void {
    if (this.isValidForm(this.formAssignItem)&& !this.noStockMessage ) {
      
      // Petición para guardar la información
      this.loadingService.setHttpProgressStatus(true);
  
        // Obtén los valores del formulario
    const formData = this.formAssignItem.value;
    console.log(formData);
  
      // Llama a la función insert del servicio
      this.ArticulosPrestadosService.insert(formData).subscribe({
        next: () => {

          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Asisgnacion guardada correctamente',
          });
          this.reset();
          //console.log('Notificación de éxito mostrada');
          
        },
        error: (error) => {
          this.loadingService.setHttpProgressStatus(false);
          let errorMessage = 'Ha ocurrido un error al guardar la asignación. Por favor, intenta nuevamente.';
          if (error && error.error && error.error.message) {
            errorMessage = error.error.message;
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

  ActTipo(event: any): void {
    const tipoSeleccionado = event.target.value;
    console.log('--'+tipoSeleccionado);
    this.formAssignItem.patchValue({
        tipo: tipoSeleccionado,
    });
  }

  change(event: any): void {
    this.noStockMessage = (event && (event.value > this.itemSelected.stock));
  }
}
