// mock-data.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AlmacenesMockService {
    private almacenes = [
        { idalmacen: 1 ,nombre: "Almacen 1" }, { idalmacen: 2 ,nombre: "Almacen 2" }, { idalmacen: 3 ,nombre: "Almacen 3" }
    ];
    getAll(): Observable<any> {
        return of(this.almacenes);
    }
}
