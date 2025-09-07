// mock-data.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { almacen } from '../interfaces/almacen';

@Injectable({
    providedIn: 'root',
})
export class almacenMockService {
    private articulos1 = [
        {   
            fecha_asignacion: "2023-02-10",
            asignado_por: "José Perez Hernandez",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-83834849-ES-3534-65545' , serie: 'GJ3IW98',id: 1, codigo: "005", nombre: "Computadora", stock: 2 }},
        {   
            fecha_asignacion: "2023-03-02",
            asignado_por: "José Perez Hernandez",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-3290849328-ES-3534-65545' , serie: 'CMFIE45',id: 2, codigo: "002", nombre: "Escritorio", stock: 1 }},
        {   
            fecha_asignacion: "2023-06-12",
            asignado_por: "Maria Hernandez Rendon",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-9859843948-ES-3534-65545' , serie: 'CVOINEO',id: 3, codigo: "003", nombre: "Proyector", stock: 2 }},
        {   
            fecha_asignacion: "2024-01-01",
            asignado_por: "Pedro Vazques Gonzales",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-9384983-ES-3534-65545' , serie: 'CKVNSU4',id: 4, codigo: "004", nombre: "Auricular", stock: 1 }},
        {   
            asignado_por: "Brisa Santiago Mendez",
            fecha_asignacion: "2024-03-03",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'GJ3IW98',id: 5, codigo: "005", nombre: "Computadora", stock: 2 }},
    ]

    private articulos2 = [
        {   
            fecha_asignacion: "2023-03-02",
            asignado_por: "Pedro Vazques Gonzales",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'IUGN34IGU',id: 6, codigo: "008", nombre: "Articulo uno", stock: 6 }},
        {   
            fecha_asignacion: "2022-10-10",
            asignado_por: "José Perez Hernandez",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: '93JIGU3N4',id: 7, codigo: "009", nombre: "Articulo dos", stock: 10 }},
        {   
            fecha_asignacion: "2023-12-12",
            asignado_por: "Pedro Vazques Gonzales",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'IFI3U4NHF',id: 8, codigo: "010", nombre: "Articulo tre", stock: 8 }},
    ];

    private articulos3 = [
        {   
            fecha_asignacion: "2022-12-03",
            asignado_por: "Maria Hernandez Rendon",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'NFI3U4HI3',id: 9, codigo: "011", nombre: "Articulo uno", stock: 6 }},
        {   
            fecha_asignacion: "2023-03-02",
            asignado_por: "José Perez Hernandez",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'IGNI3434U',id: 10, codigo: "012", nombre: "Articulo dos", stock: 10 }},
        {   
            fecha_asignacion: "2023-06-12",
            asignado_por: "Maria Hernandez Rendon",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'EIRGUH343',id: 11, codigo: "013", nombre: "Articulo tre", stock: 8 }},
        {   
            fecha_asignacion: "2023-12-11",
            asignado_por: "José Perez Hernandez",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'ERIGUH343',id: 12, codigo: "014", nombre: "Articulo cuatro", stock: 15 }},
        {   
            fecha_asignacion: "2023-05-12",
            asignado_por: "José Perez Hernandez",
            articulo: {descripcion: "Sin descripción",no_inventario: 'IS-92323434-ES-3534-65545' , serie: 'GOIJ3O533',id: 13, codigo: "015", nombre: "Articulo cinco", stock: 2 }},
    ]

    private employess: Array<almacen> = [
      
    ];

    getAll(): Observable<any> {
        return of(this.employess);
    }
    
    search(query: string): Observable<any> {
        return of(this.employess);
    }
}
