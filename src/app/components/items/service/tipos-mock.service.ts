// mock-data.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class TiposMockService {
    private tipos = [
        { id: 1 ,tipo: "Equipo de cómputo" }, { id: 2 ,tipo: "Activo fijo" }, { id: 3 ,tipo: "Consumible" }
    ];
    getAll(): Observable<any> {
        return of(this.tipos);
    }
}
