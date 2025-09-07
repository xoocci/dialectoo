import { Injectable } from '@angular/core';
import { almacen } from './almacen';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class almacenService {

  data!:almacen[];

  constructor(private http : HttpClient,) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Almacen');
  }
  insert(data:almacen){
    return this.http.post('http://127.0.0.1:8000/Almacen',data);
  }
  update(data:almacen){
    return this.http.put('http://127.0.0.1:8000/Almacen/'+data.idalmacen,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Almacen/'+id);
  }
}
