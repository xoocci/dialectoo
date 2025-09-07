import { Injectable } from '@angular/core';
import { ingreso } from './ingreso';
import { articulo } from './articulo';
import { HttpClient,HttpParams  } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ingresoService {

  data!:ingreso[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Ingreso');
  }
  read1(fechaInicio: Date, fechaFin: Date) {
    // Forma las fechas en el formato adecuado para pasarlas como parámetros
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio.toISOString())
      .set('fechaFin', fechaFin.toISOString());

    // Realiza la solicitud HTTP con las fechas como parámetros
    return this.http.get<any[]>('http://127.0.0.1:8000/ingresos', { params });
  }
  insert(data:ingreso){
    return this.http.post('http://127.0.0.1:8000/Ingreso',data);
  }
  update(data:ingreso){
    return this.http.put('http://127.0.0.1:8000/Ingreso/'+data.idingreso,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Ingreso/'+id);
  }
  
}
