// mock-data.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class ArticlesMockService {
    private articulos1 = [
        { id: 1, code: "001", nombre: "Hojas blancas", stock: 50 },
        { id: 2, code: "002", nombre: "Escritorio", stock: 1 },
        { id: 3, code: "003", nombre: "Proyector", stock: 2 },
        { id: 4, code: "004", nombre: "Auricular", stock: 1 },
        { id: 5, code: "005", nombre: "Computadora", stock: 2 },
    ]

    private articulos2 = [
        { id: 6, code: "008", nombre: "Articulo uno", stock: 6 },
        { id: 7, code: "009", nombre: "Articulo dos", stock: 10 },
        { id: 8, code: "010", nombre: "Articulo tre", stock: 8 },
    ];

    private articulos3 = [
        { id: 9, code: "011", nombre: "Articulo uno", stock: 6 },
        { id: 10, code: "012", nombre: "Articulo dos", stock: 10 },
        { id: 11, code: "013", nombre: "Articulo tre", stock: 8 },
        { id: 12, code: "014", nombre: "Articulo cuatro", stock: 15 },
        { id: 13, code: "015", nombre: "Articulo cinco", stock: 2 },
    ]

    search(query: string): Observable<any> {
        return of([...this.articulos1, ...this.articulos2, ...this.articulos3]);
    }
}
