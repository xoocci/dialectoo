import { Injectable } from '@angular/core';
import { docente } from './docente';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class docenteService {
  data!:docente[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Docente');
  }
  insert(data:docente){
    return this.http.post('http://127.0.0.1:8000/Docente',data);
  }
  update(data:docente){
    return this.http.put('http://127.0.0.1:8000/Docente/'+data.iddocente,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Docente/'+id);
  }
  getByEmpleadoId(rfc: string) {
    return this.http.get<docente>('http://127.0.0.1:8000/Docente/getByEmpleadoId/'+rfc);
  }
}
