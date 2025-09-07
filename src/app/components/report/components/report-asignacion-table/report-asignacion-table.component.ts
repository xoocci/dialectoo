import { Component, OnInit } from '@angular/core';
import { ReportService } from '../../services/report.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { empleadoService} from '../../../../empleado.service';
import { articuloService} from '../../../../articulo.service';

@Component({
  selector: 'app-report-asignacion-table',
  templateUrl: './report-asignacion-table.component.html',
  styleUrls: ['./report-asignacion-table.component.scss']
})
export class ReportAsignacionTableComponent implements OnInit {
  tab: number = 3;
  fechaInicio!: Date;
  fechaFin!: Date;
  minFechaInicio!: Date;
  nombrealmacen: string='' ;

  filteredItems: any[] = [];
  itemSelected: any = undefined;

  filteredEmployees: any[] = [];
  employeeSelected: any = undefined;
  searchingEmployee: boolean = false;

  constructor(
    public reportService: ReportService, 
    public router: Router,
    public empleadoService: empleadoService,
    public articuloService: articuloService,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    reportService.asignaciones=[];
    reportService.activeItem = 3;
    //this.minFechaInicio = new Date();
  }

  exportExcel(): void {
    if (!this.fechaInicio || !this.fechaFin) {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas
      return;
    }
    
    var tipo="ASIGNACIONES"
    // Llamar al método exportExcel del servicio reportService y pasar las fechas como parámetros
    this.reportService.exportExcel(this.fechaInicio, this.fechaFin,this.nombrealmacen,tipo);
  }



  onActiveItemChange(event: any) {
    this.reportService.onActiveItemChange(event);
  }

  ngOnInit(): void {
  }

  loadAsignaciones(): void {
    if (!this.fechaInicio || !this.fechaFin) {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas y un almacén
      return;
    }
    this.reportService.getAsignaciones(this.fechaInicio, this.fechaFin,this.employeeSelected,this.itemSelected);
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

  setEmployeeSelected(event: any): void {
    this.employeeSelected = event;
    this.loadAsignaciones();
  }



  searchItems(event: any): void {
    const query = event?.query;
    this.articuloService.search111C(query).subscribe({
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
    this.loadAsignaciones();
    //console.log(this.almacenes);
  }
  clearEmployee(): void {
    this.employeeSelected = undefined;
    this.filteredEmployees = [];
    this.loadAsignaciones();
  }
  clearItem(): void {
    this.itemSelected = undefined;
    this.filteredItems = [];
    this.loadAsignaciones();
  }

}

