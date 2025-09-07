import { Injectable } from '@angular/core';
import { salida } from './salida';
import { articulo } from './articulo';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class salidaService {

  
  data!:salida[];
  constructor(private http : HttpClient) { }
  read2(){
    return this.http.get('http://127.0.0.1:8000/Salida');
  }
  insert(data:salida){
    return this.http.post('http://127.0.0.1:8000/Salida',data);
  }
  update(data:salida){
    return this.http.put('http://127.0.0.1:8000/Salida/'+data.idsalida,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Salida/'+id);
  }
}
