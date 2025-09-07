import { Injectable } from '@angular/core';
import { devolucion } from './devolucion';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class devolucionService {

  data!:devolucion[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Devolucion');
  }
  search2() {
    return this.http.get<devolucion>('http://127.0.0.1:8000/empls_devn_arts');
  }
  insert(data:devolucion){
    return this.http.post('http://127.0.0.1:8000/Devolucion',data);
  }
  update(data:devolucion){
    return this.http.put('http://127.0.0.1:8000/Devolucion/'+data,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Devolucion/'+id);
  }
  
}
