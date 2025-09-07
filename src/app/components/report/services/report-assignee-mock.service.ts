import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportAssigneeMockService {
  data: any[] = [];
  constructor() {
    this.data = [
      { 
        id: 1,
        empleado: {
          nombre: "Brisa Rendón López"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        asignado_por: {
          nombre: "José Antonio Pérez Sánchez",
        },
        fecha_asignacion: "12-20-2002",
        fecha_devolucion: "05-12-2003",
      },
      { 
        id: 2,
        empleado: {
          nombre: "Yajandi Hernández López"
        },
        articulo: {
          nombre: "Bocina HP"
        },
        asignado_por: {
          nombre: "Antonio Rodriguez Sánchez",
        },
        fecha_asignacion: "09-11-2002",
        fecha_devolucion: "10-10-2003",
      },
      { 
        id: 3,
        empleado: {
          nombre: "Brisa Rendón López"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        asignado_por: {
          nombre: "José Antonio Pérez Sánchez",
        },
        fecha_asignacion: "12-20-2002",
        fecha_devolucion: "05-12-2003",
      },
      { 
        id: 1,
        empleado: {
          nombre: "Brisa Rendón López"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        asignado_por: {
          nombre: "José Antonio Pérez Sánchez",
        },
        fecha_asignacion: "12-20-2002",
        fecha_devolucion: "05-12-2003",
      },
    ];
  }

  getAll() {
    return of(this.data);
  }
}
