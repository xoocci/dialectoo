import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ReportService } from '../../services/report.service';
import { Router } from '@angular/router';
import { almacenService} from '../../../../almacen.service';

import { empleadoService} from '../../../../empleado.service';
import { articuloService} from '../../../../articulo.service';

@Component({
  selector: 'app-report-exits-table',
  templateUrl: './report-exits-table.component.html',
  styleUrls: ['./report-exits-table.component.scss'],
 // encapsulation:ViewEncapsulation.None
})
export class ReportExitsTableComponent implements  OnInit{
  tab: number = 1;
  fechaInicio!: Date;
  fechaFin!: Date;
  minFechaInicio!: Date;
  nombrealmacen: string='' ;
  almacenes: any[] = [];

  filteredItems: any[] = [];
  itemSelected: any = undefined;

  filteredEmployees: any[] = [];
  employeeSelected: any = undefined;
  searchingEmployee: boolean = false;
  constructor(
    public reportService: ReportService,
    public router: Router,
    public almacenService: almacenService,
    public empleadoService: empleadoService,
    public articuloService: articuloService,) { 
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    //reportService.getExits();
    reportService.exits=[];
    reportService.activeItem=1;
   // console.log(reportService.activeItem);
  }
  ngAfterViewInit(): void {
   console.log(this.reportService.salida);
  }

  ngOnInit(): void {
    this.getAlmacenes();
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
    this.loadExits();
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
    this.loadExits();
    //console.log(this.almacenes);
  }


  exportExcel(): void {
    if (!this.fechaInicio || !this.fechaFin || this.nombrealmacen === '') {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas
      return;
    }

    var tipo="SALIDAS"
    // Llamar al método exportExcel del servicio reportService y pasar las fechas como parámetros
    this.reportService.exportExcel(this.fechaInicio, this.fechaFin,this.nombrealmacen,tipo);
  }

  

  getAlmacenes(): void {
    this.nombrealmacen = '';
    this.almacenService.read().subscribe((data) => { 
      this.almacenes = data as any[];
    });
  }

  loadExits(): void {
    if (!this.fechaInicio || !this.fechaFin || this.nombrealmacen === '') {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas y un almacén
      return;
    }

    this.reportService.getExits(this.fechaInicio, this.fechaFin, this.nombrealmacen,this.employeeSelected,this.itemSelected);
}

  onActiveItemChange(event: any) {
    this.reportService.onActiveItemChange(event);
  }

  clearEmployee(): void {
    this.employeeSelected = undefined;
    this.filteredEmployees = [];
    this.loadExits();
  }
  clearItem(): void {
    this.itemSelected = undefined;
    this.filteredItems = [];
    this.loadExits();
  }
}
