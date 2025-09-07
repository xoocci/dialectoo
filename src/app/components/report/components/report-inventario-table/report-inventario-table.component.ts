import { Component , OnInit} from '@angular/core';
import { ReportService } from '../../services/report.service';
import { ingresoService} from '../../../../ingreso.service';
import { Router } from '@angular/router';
import { almacenService} from '../../../../almacen.service';
import { articuloService} from '../../../../articulo.service';

@Component({
  selector: 'app-report-inventario-table',
  templateUrl: './report-inventario-table.component.html',
  styleUrls: ['./report-inventario-table.component.scss']
})
export class ReportInventarioTableComponent implements  OnInit {
  tab: number = 4;
  fechaInicio: Date = new Date();
  fechaFin: Date = new Date();
  minFechaInicio!: Date;
  nombrealmacen: string='' ;
  almacenes: any[] = [];

  filteredItems: any[] = [];
  itemSelected: any = undefined;

  constructor(
    public reportService: ReportService,
    public router: Router,
    public almacenService: almacenService,
    public articuloService: articuloService,) { 
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    //reportService.getInventario();
    reportService.inventario=[];
    reportService.activeItem=4;
    console.log(reportService.activeItem);
  }

  getAlmacenes(): void {
    this.nombrealmacen = '';
    this.almacenService.read().subscribe((data) => { 
      this.almacenes = data as any[];
    });
  }

  loadInventario(): void {
    if (this.nombrealmacen === '') {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas y un almacén
      return;
    }
   
    this.reportService.getInventario(this.nombrealmacen,this.itemSelected);
}

  ngOnInit(): void {
    this.getAlmacenes();
  }
  exportExcel(): void {
    if (this.nombrealmacen === '')  {
      // Muestra un mensaje de error o notificación indicando que se deben seleccionar ambas fechas
      return;
    }

    var tipo="INVENTARIO"
    // Llamar al método exportExcel del servicio reportService y pasar las fechas como parámetros
    this.reportService.exportExcel(this.fechaInicio, this.fechaFin,this.nombrealmacen,tipo);
  }

  onActiveItemChange(event: any) {
    this.reportService.onActiveItemChange(event);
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
    this.loadInventario();
    //console.log(this.almacenes);
  }


  clearItem(): void {
    this.itemSelected = undefined;
    this.filteredItems = [];
    this.loadInventario();
  }


}

