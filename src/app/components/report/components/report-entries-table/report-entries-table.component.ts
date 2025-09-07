import { Component, OnInit } from '@angular/core';
import { ReportService } from '../../services/report.service';
import { ingresoService} from '../../../../ingreso.service';
import { Router } from '@angular/router';
import { almacenService} from '../../../../almacen.service';
import { empleadoService} from '../../../../empleado.service';
import { articuloService} from '../../../../articulo.service';
@Component({
  selector: 'app-report-entries-table',
  templateUrl: './report-entries-table.component.html',
  styleUrls: ['./report-entries-table.component.scss']
})
export class ReportEntriesTableComponent implements OnInit {
  tab: number = 0;
  fechaInicio!: Date;
  fechaFin!: Date;
  minFechaInicio!: Date;
  devSelected: any = undefined;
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
   // reportService.getEntries();
   reportService.entries=[];
    reportService.activeItem=0;
   // console.log(reportService.activeItem);
  }

  ngOnInit(): void {
    this.getAlmacenes();
  }

  loadEntries(): void {
    if (!this.fechaInicio || !this.fechaFin || this.nombrealmacen === '') {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas y un almacén
      return;
    }
    console.log(this.employeeSelected);
    this.reportService.getEntries(this.fechaInicio, this.fechaFin, this.nombrealmacen,this.employeeSelected,this.itemSelected);
}
  Actalmacen(event: any): void {
    this.nombrealmacen = event.target.value;
}

    getAlmacenes(): void {
      this.nombrealmacen = '';
      this.almacenService.read().subscribe((data) => { 
        this.almacenes = data as any[];
      });
    }
  exportExcel(): void {
    if (!this.fechaInicio || !this.fechaFin ||  this.nombrealmacen === '') {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas
      return;
    }else{// Llamar al método exportExcel del servicio reportService y pasar las fechas como parámetros
      var tipo="ENTRADAS"
      // Llamar al método exportExcel del servicio reportService y pasar las fechas como parámetros
      this.reportService.exportExcel(this.fechaInicio, this.fechaFin,this.nombrealmacen,tipo);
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

  setEmployeeSelected(event: any): void {
    this.employeeSelected = event;
    this.loadEntries();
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
    this.loadEntries();
    //console.log(this.almacenes);
  }

  clearEmployee(): void {
    this.employeeSelected = undefined;
    this.filteredEmployees = [];
    this.loadEntries();
  }
  clearItem(): void {
    this.itemSelected = undefined;
    this.filteredItems = [];
    this.loadEntries();
  }
  onActiveItemChange(event: any) {
    this.reportService.onActiveItemChange(event);
  }
}

