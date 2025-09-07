import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportEntriesMockService {
  data: any[] = [];
  constructor() {
    this.data = [
      { 
        id: 1,
        almacen: {
          nombre: "Almacen 1"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 3,
        detalle_entrada : {
          id: 1,
          fecha_entrada: "12-20-2002"
        }
      },
      { 
        id: 2,
        almacen: {
          nombre: "Almacen 2"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 34,
        detalle_entrada : {
          id: 1,
          fecha_entrada: "12-20-2002"
        }
      },
      { 
        id: 3,
        almacen: {
          nombre: "Almacen 1"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 51,
        detalle_entrada : {
          id: 1,
          fecha_entrada: "12-20-2002"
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
        cantidad: 64,
        detalle_entrada : {
          id: 1,
          fecha_entrada: "12-20-2002"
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
        cantidad: 22,
        detalle_entrada : {
          id: 1,
          fecha_entrada: "12-20-2002"
        }
      },
      { 
        id: 6,
        almacen: {
          nombre: "Almacen 1"
        },
        articulo: {
          nombre: "Artículo 1"
        },
        cantidad: 33,
        detalle_entrada : {
          id: 1,
          fecha_entrada: "12-20-2002"
        }
      },
    ];
  }

  getAll() {
    return of(this.data);
  }
}
