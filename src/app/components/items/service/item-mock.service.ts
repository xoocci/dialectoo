// mock-data.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class ItemMockService {
    private articulos = [
        { asignable: false ,id: 1, stock_min: 200, stock_max: 1000, color: "", marca: "Ni idea", nombre: "Hojas blancas", stock: 500, tipo: { tipo: "Consumible", id: 3 } },
        { asignable: true ,id: 2, stock_min: 3, stock_max: 34, color: "blanco", marca: "HP", nombre: "Escritorio", stock: 23, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: false ,id: 3, stock_min: 3, stock_max: 21, color: "gris", marca: "Dell", nombre: "Proyector", stock: 53, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: false ,id: 4, stock_min: 8, stock_max: 20, color: "rojo", marca: "Dell", nombre: "Lapiceros", stock: 32, tipo: { tipo: "Consumible", id: 3 } },
        { asignable: true ,id: 5, stock_min: 5, stock_max: 14, color: "negro", marca: "HP", nombre: "Computadora", stock: 34, tipo: { tipo: "Equipo de cómputo", id: 2 } },
        { asignable: true ,id: 6, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registro", nombre: "Articulo uno", stock: 36, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 7, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registro", nombre: "Articulo dos", stock: 340, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 8, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registro", nombre: "Articulo tre", stock: 34, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 9, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registros", nombre: "Articulo uno", stock: 234, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 10, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registros", nombre: "Articulo dos", stock: 343, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 11, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registros", nombre: "Articulo tre", stock: 34, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 12, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registros", nombre: "Articulo cuatro", stock: 15, tipo: { tipo: "Activo fijo", id: 1 } },
        { asignable: true ,id: 13, stock_min: 2, stock_max: 10, color: "negro", marca: "Sin registros", nombre: "Articulo cinco", stock: 34, tipo: { tipo: "Activo fijo", id: 1 } },
    ]

    search(query: string): Observable<any> {
        return of(this.articulos);
    }

    getAll(): Observable<any> {
        return of(this.articulos);
    }
}
