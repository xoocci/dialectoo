import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportExistsMockService {
  data: any[] = [];
  constructor() {
    this.data = [
      { 
        id: 1,
        almacen: {
          nombre: "Almacen 2"
        },
        articulo: {
          nombre: "Bocina"
        },
        cantidad: 3,
        detalle_salida : {
          id: 1,
          fecha_salida: "12-20-2021"
        }
      },
      { 
        id: 2,
        almacen: {
          nombre: "Almacen 1"
        },
        articulo: {
          nombre: "Proyector"
        },
        cantidad: 35,
        detalle_salida : {
          id: 1,
          fecha_salida: "12-20-2002"
        }
      },
      { 
        id: 3,
        almacen: {
          nombre: "Almacen 1"
        },
        articulo: {
          nombre: "Escritorio"
        },
        cantidad: 63,
        detalle_salida : {
          id: 1,
          fecha_salida: "12-14-2023"
        }
      },
      { 
        id: 4,
        almacen: {
          nombre: "Almacen 2"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 23,
        detalle_salida : {
          id: 1,
          fecha_salida: "12-20-2002"
        }
      },
      { 
        id: 5,
        almacen: {
          nombre: "Almacen 2"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 20,
        detalle_salida : {
          id: 1,
          fecha_salida: "12-20-2002"
        }
      },
      { 
        id: 6,
        almacen: {
          nombre: "Almacen 2"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 50,
        detalle_salida : {
          id: 1,
          fecha_salida: "12-25-2002"
        }
      },
    ];
  }

  getAll() {
    return of(this.data);
  }
}
