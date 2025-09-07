import { Injectable } from '@angular/core';
import { asignacion } from './asignacion';
import { devolucion } from './devolucion';
import { articulo } from './articulo';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class asignacionService {
  data!:asignacion[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Asignacion');
  }
  
  search2() {
    return this.http.get<asignacion>('http://127.0.0.1:8000/emp_asig_dvlts_art_comp');
  }
  search734() {
    return this.http.get<devolucion>('http://127.0.0.1:8000/dev_emp_arti');
  }
  search3() {
    return this.http.get<asignacion>('http://127.0.0.1:8000/emp_prest_art_comp');
  }
  insert(data:asignacion){
    return this.http.post('http://127.0.0.1:8000/Asignacion',data);
  }
  update(data:asignacion){
    return this.http.put('http://127.0.0.1:8000/Asignacion/'+data.idasignacion,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Asignacion/'+id);
  }
  getArticuloById(idarticulo: number) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Asignacion/getArticuloById/'+idarticulo);
  }
  getEmpleadoResponsableById(idresponsable: number) {
    return this.http.get<any>('http://127.0.0.1:8000/Asignacion/getEmpleadoResponsableById/'+idresponsable);
  }
  getEmpleadoDocenteById(iddocente: number) {
    return this.http.get<any>('http://127.0.0.1:8000/Asignacion/getEmpleadoDocenteById/'+iddocente);
  }
}
