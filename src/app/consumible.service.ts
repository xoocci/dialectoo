import { Injectable } from '@angular/core';
import { consumible } from './consumible';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class consumibleService {

  data!:consumible[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Consumible');
  }
  insert(data:consumible){
    return this.http.post('http://127.0.0.1:8000/Consumible',data);
  }
  update(data:consumible){
    return this.http.put('http://127.0.0.1:8000/Consumible/'+data.idconsumible,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Consumible/'+id);
  }
  getByArticuloId(idarticulo: number) {
    return this.http.get<consumible>('http://127.0.0.1:8000/Consumible/getByArticuloId/'+idarticulo);
  }
}
