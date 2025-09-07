import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { empleado } from './empleado';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class empleadoService {

  data!:empleado[];

  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Empleado');
  }
  insert(data:empleado){
    return this.http.post('http://127.0.0.1:8000/Empleado',data);
  }
  update(data:empleado){
    return this.http.put('http://127.0.0.1:8000/Empleado/'+data.rfc,data);
  }
  delete(rfc:string){
    return this.http.delete('http://127.0.0.1:8000/Empleado/'+rfc);
  }

  
  search(query: string) {
    return this.http.get<empleado>('http://127.0.0.1:8000/Empleado/search/'+query);
  }
  searchdetal(query: string) {
    return this.http.get<empleado>('http://127.0.0.1:8000/Empleado/searchdetal/'+query);
  }

  readdocentes(){
    return this.http.get('http://127.0.0.1:8000/emp_con_doce');
  }
  readresponsables(){
    return this.http.get('http://127.0.0.1:8000/emp_con_resp');
  }
  searchEmpArt(query: string) {
    return this.http.get<empleado>('http://127.0.0.1:8000/Empleado/search/'+query);
  }
  searchEmpArt2(query: string) {
    return this.http.get<empleado>('http://127.0.0.1:8000/emp_asig_pres_art/'+query);
  }

  searchEmpArt3(query: string) {
    return this.http.get<empleado>('http://127.0.0.1:8000/emp_art_asig/'+query);
  }

}
