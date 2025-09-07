import { Injectable } from '@angular/core';
import { almacen_articulo } from './almacen-articulo';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class AlmacenArticuloService {

  data!:almacen_articulo[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/almacen_articulos');
  }
  insert(data:almacen_articulo){
    return this.http.post('http://127.0.0.1:8000/almacen_articulos',data);
  }
  update(data:almacen_articulo){
    return this.http.put('http://127.0.0.1:8000/almacen_articulos/'+data,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/almacen_articulos/'+id);
  }
}
