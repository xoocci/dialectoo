import { Injectable } from '@angular/core';
import { responsable } from './responsable';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class responsableService {

  data!:responsable[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Responsable');
  }
  insert(data:responsable){
    return this.http.post('http://127.0.0.1:8000/Responsable',data);
  }
  update(data:responsable){
    return this.http.put('http://127.0.0.1:8000/Responsable/'+data.idresponsable,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Responsable/'+id);
  }
  getByEmpleadoId(rfc: string) {
    return this.http.get<responsable>('http://127.0.0.1:8000/Responsable/getByEmpleadoId/'+rfc);
  }
}
