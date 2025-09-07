import { Component,ElementRef, ViewChild  } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ConfirmationService, Message, MessageService } from 'primeng/api';
import { EmployeeCrudService } from '../../../employee/service/employee-crud.service';
import { EmployeeMockService } from '../../../employee/service/employee-mock.service';
import { Router } from '@angular/router';
import { empleadoService} from '../../../../empleado.service';
import { LoadingService } from '../../../../services/loading.service';
import { articuloService} from '../../../../articulo.service';
import { asignacionService} from '../../../../asignacion.service';
import { devolucionService} from '../../../../devolucion.service';
import { devolucion} from '../../../../devolucion';
import { AuthService } from 'src/app/shared/services/auth.service';
import { DialogModule } from 'primeng/dialog';
import { ReportService } from '../../services/report.service';


//import { DatePipe } from '@angular/common';
//import { Table } from 'primeng/table';
@Component({
  selector: 'app-vale',
  templateUrl: './vale.component.html',
  styleUrls: ['./vale.component.scss']
})
export class ValeComponent{

  @ViewChild('miSection') miSection: ElementRef | undefined;
  //@ViewChild('employeeTable') employeeTable!: Table;
  searchingEmployee: boolean = false;
  filteredEmployees: any[] = [];
  articulosasigandosa: any[] = [];
  articulostotal: any[] = [];
  message: Message[] = [];
  formStoreItem!: FormGroup;
  itemSelected: any = undefined;
  filteredItems: any[] = [];
  
  formAssignItem!: FormGroup;
  employeeSelected: any = undefined;
  devSelected: any = undefined;
  idresponsable!: string ;
  showModal: boolean = false;
  showModal2: boolean = false;
  almacenes: any[] = [];
  idalmacen!: number ;
  opcionVale!:number;
  opcionClasificacion!:number;
  isHoveredRow: boolean = false;

  singleItemArray!: any[];
  showRadioButtons: boolean = false;
  classificationType: number = 0;
  tipoInvent : number = 0;

  constructor(
    public crudService: EmployeeCrudService,
    public employeeService: EmployeeMockService,
    public messageService: MessageService,
    public confirmationService: ConfirmationService,
    public empleadoService: empleadoService,
    public router: Router,
    public loadingService: LoadingService,
    public asignacionService: asignacionService,
    public devolucionService: devolucionService,
    public articuloService: articuloService,
    private authService: AuthService,
    public reportService: ReportService, 
    //private datePipe: DatePipe,

  ) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    const responsableInfo = this.authService.getResponsableInfoFromLocalStorage();
    if (responsableInfo) {
      this.idresponsable = responsableInfo.rfc;
    }
    this.message = [{ severity: 'error', summary: 'Error', detail: 'No hay artículos suficientes' }];
  }
  reset() {
    window.location.reload();
  }

  getCurrentDate(): Date {
    const currentDate = new Date();
    const formattedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
    return formattedDate;
}
onChangetipoVale(event: any) {
  this.opcionVale = event.target.value;
  this.showRadioButtons=false;
}
onChangetipoClasificacion(event: any) {
  this.opcionClasificacion = event.target.value;
  this.showRadioButtons = !(this.opcionClasificacion == 0 || this.opcionClasificacion == 3);
}

  getCurrentTime(): string {
    const currentDate = new Date();
    const formattedTime = `${currentDate.getHours().toString().padStart(2, '0')}:${currentDate.getMinutes().toString().padStart(2, '0')}:${currentDate.getSeconds().toString().padStart(2, '0')}`;
    //console.log(formattedTime);
    return formattedTime;
  }

  onSelectItem(event: any): void {
    this.itemSelected = event;
    //console.log('onSelNUMA:'+this.itemSelected.nombre);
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

  getRowStyle(articulo: any): { [key: string]: string } {
    const currentDate = new Date();
    const asignacionDate = new Date(`${articulo.fecha} ${articulo.hora}`);
    const timeDifference = currentDate.getTime() - asignacionDate.getTime();
    const hoursDifference = timeDifference / (1000 * 3600); // Diferencia en horas
    //console.log('Diferencia tiempo'+hoursDifference);
    if (hoursDifference > 2 && articulo.tipo==='Préstamo') {
        return { 'background-color': '#ffb3b3' }; // Fila roja para más de 2 horas
    } else if (hoursDifference > 1 && articulo.tipo==='Préstamo') {
        return { 'background-color': '#eafa5afa' }; // Fila amarilla para más de 1 hora
    }else if (hoursDifference < 1 && articulo.tipo==='Préstamo') {
      return { 'background-color': '#a3e9a4' }; // Fila amarilla para más de 1 hora
  } else if(articulo.tipo==='Asignación') {
        return {'background-color': '#a3e9a4' }; // No se aplica ningún estilo adicional
    }else{
      return {};
    }
}

  searchEmployees(event: any, auto: any): void {
    //if(this.employeeSelected) this.reset();
    this.filteredEmployees = [];
    const query = event?.query;
   // if(this.employeeSelected) this.reset();
    this.empleadoService.searchEmpArt(query).subscribe({
      next: (employees: any) => {
        this.filteredEmployees = employees;
        this.searchingEmployee = false;
      },
      error: (err: any) => {
        this.filteredEmployees = [];
      },
    });
  }

generatePDF(){

    if(this.opcionVale==0 || !this.opcionVale ){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Seleccione un tipo de vale.',
      });
      return;
    }


    if(this.opcionVale==1  && this.tipoInvent==2 && this.itemSelected){
      this.singleItemArray = [this.itemSelected];
      this.reportService.generatePDF3(this.singleItemArray,this.employeeSelected);
      return;
    }
    
    if(this.opcionVale==1 && this.tipoInvent==1){

      if( this.opcionClasificacion==0 || !this.opcionClasificacion ){
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Seleccione  un tipo de clasificacion',
        });
        return;
      }


      
      if((this.opcionClasificacion==1 ||  this.opcionClasificacion==2) && this.classificationType==1){
        this.articuloService.cargarIDTARTS(this.opcionClasificacion).subscribe({
          next: (arti: any) => {
            this.articulostotal=arti;
            //console.log(this.articulostotal.length);
            this.reportService.generatePDF1(this.articulostotal,this.employeeSelected);
          },
          error: (err: any) => {
            this.articulostotal = [];
          },
        });
      }
      if((this.opcionClasificacion==1 ) && this.classificationType==2){
        this.articuloService.cargarIDTARTStockEQ().subscribe({
          next: (arti: any) => {
            this.articulostotal=arti;
            //console.log(this.articulostotal.length);
            this.reportService.generatePDF3(this.articulostotal,this.employeeSelected);
          },
          error: (err: any) => {
            this.articulostotal = [];
          },
        });
      }
      if((this.opcionClasificacion==2 ) && this.classificationType==2){
        this.articuloService.cargarIDTARTStockAF().subscribe({
          next: (arti: any) => {
            this.articulostotal=arti;
            //console.log(this.articulostotal.length);
            this.reportService.generatePDF3(this.articulostotal,this.employeeSelected);
          },
          error: (err: any) => {
            this.articulostotal = [];
          },
        });
      }
      




      if(this.opcionClasificacion==3){
        this.articuloService.cargarIDTARTST().subscribe({
          next: (arti: any) => {
            this.articulostotal=arti;
            console.log(this.articulostotal.length);
            this.reportService.generatePDF3(this.articulostotal,this.employeeSelected);
          },
          error: (err: any) => {
            this.articulostotal = [];
          },
        });
      }
      
      
    
      
    }
    if(this.opcionVale==2){
      if(!this.employeeSelected ){
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Seleccione  un docente',
        });
        return;
      }
     
      this.reportService.generatePDF2(this.articulosasigandosa,this.employeeSelected);
    }
  }
  setEmployeeSelected(event: any): void {
    this.employeeSelected = event;
    console.log(this.employeeSelected);
    this.empleadoService.searchEmpArt3(this.employeeSelected.rfc).subscribe({
      next: (employees: any) => {
        this.articulosasigandosa=employees;
        console.log(this.articulosasigandosa);
      },
      error: (err: any) => {
        this.articulosasigandosa = [];
      },
    });
    
  }
  
  OnAssign(): void {
    //Peticion para guardar el item asignado
    if (this.crudService.isValidForm(this.formAssignItem)) {
      this.messageService.add({
        severity: 'success',
        summary: 'Exito',
        detail: 'Devolucion registrada',
      });
      //Petición para actualizar la información
      this.crudService.close();
    }
  }
  setDevSelected(articulo:any): void {
    this.idalmacen=-1;
    this.devSelected=articulo;
    this.articuloService.searchinfalma(this.devSelected.idarticulo).subscribe((data) => {
      this.almacenes = data;
  });
    //console.log( this.devSelected);
    }
    verdetallesPrestamo(articulo:any): void {
      this.devSelected=articulo;
      //this.showModal = true;
      //console.log( this.devSelected);
      }
      Actalmacen(event: any): void {
        this.idalmacen = event.target.value;
    }
    onRegDev(): void {

      if (!this.idalmacen || isNaN(this.idalmacen) || this.idalmacen==-1  ) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Seleccione un almacen',
        });
        return;
    }
    this.confirmationService.confirm({
      message: '¿Deseas registrar la devolución?',
      header: 'Registrar devolución',
      icon: 'pi pi-exclamation-circle',
      acceptLabel: 'Registrar',
      rejectLabel: 'Cancelar',
      accept: () => {
        //Petición para remover el articulo
         // Petición para guardar la información
    this.loadingService.setHttpProgressStatus(true);
    //console.log( this.devSelected);
      // Obtén los valores del formulario
      const formData:devolucion= {
        rfc_docente: this.devSelected.rfc_docente, 
        rfc_responsable: this.idresponsable, 
        idarticulo: this.devSelected.idarticulo, 
        idalmacen:this.idalmacen,
        identificador_articulo:  this.devSelected.identificador_articulo, 
        fecha: this.getCurrentDate(),          
      };
      

    // Llama a la función insert del servicio
    this.devolucionService.insert(formData).subscribe({
      next: () => {

        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Devolución registrada correctamente',
        });
        this.reset();
        //this.employeeTable.reset();
        //this.resetSection();
        //console.log('Notificación de éxito mostrada');
        
      },
      error: (error) => {
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Ha ocurrido un error al guardar la asignacion'+error,
        });
      },
    });
      },
    });
     
    }
    resetSection(): void {
      // Aquí puedes realizar acciones específicas dentro de tu section
      // Por ejemplo, restablecer los datos o realizar otras operaciones específicas
      console.log('Resetear el section con identificador miSection');
  
      if (this.miSection) {
        // Acceder al elemento nativo y ejecutar algún código específico
        const sectionElement = this.miSection.nativeElement;
          // Limpiar los elementos secundarios
      sectionElement.innerHTML = '';
      }
    }

}