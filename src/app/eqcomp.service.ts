import { Injectable } from '@angular/core';
import { eqcomp } from './eqcomp';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class eqcompService {

  data!:eqcomp[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Eqcomp');
  }
  insert(data:eqcomp){
    return this.http.post('http://127.0.0.1:8000/Eqcomp',data);
  }
  update(data:eqcomp){
    return this.http.put('http://127.0.0.1:8000/Eqcomp/'+data.noinventario,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Eqcomp/'+id);
  }
  getByArticuloId(idarticulo: number) {
    return this.http.get<eqcomp>('http://127.0.0.1:8000/Eqcomp/getByArticuloId/'+idarticulo);
  }
}
