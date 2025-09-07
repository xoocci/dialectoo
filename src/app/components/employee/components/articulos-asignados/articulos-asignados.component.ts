import { Component,OnInit } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { Router } from '@angular/router';

import {ElementRef, ViewChild  } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ConfirmationService, Message, MessageService } from 'primeng/api';
import { EmployeeMockService } from '../../../employee/service/employee-mock.service';
import { empleadoService} from '../../../../empleado.service';
import { LoadingService } from '../../../../services/loading.service';
import { articuloService} from '../../../../articulo.service';
import { asignacionService} from '../../../../asignacion.service';
import { devolucionService} from '../../../../devolucion.service';
import { devolucion} from '../../../../devolucion';
import { AuthService } from 'src/app/shared/services/auth.service';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-articulos-asignados',
  templateUrl: './articulos-asignados.component.html',
  styleUrls: ['./articulos-asignados.component.scss']
})
export class ArticulosAsignadosComponent implements OnInit {
  item: any;
  searchingEmployee: boolean = false;
  filteredEmployees: any[] = [];
  articulosasigandosa: any[] = [];
  message: Message[] = [];
  formAssignItem!: FormGroup;
  employeeSelected: any = undefined;
  devSelected: any = undefined;
  idresponsable!: string ;
  showModal: boolean = false;
  showModal2: boolean = false;
  almacenes: any[] = [];
  idalmacen!: number ;
 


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
    private authService: AuthService,) {

    this.item = this.crudService.employeeSelected;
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
    getCurrentDate(): Date {
      const currentDate = new Date();
      const formattedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
      return formattedDate;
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
          //this.reset();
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
  ngOnInit(): void {
    this.crudService.getAssignedItemsByDocenteRFC(this.item.rfc)
    .subscribe(data => {
      this.articulosasigandosa = data;
    });
    }
}
