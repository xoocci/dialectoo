import { Injectable } from '@angular/core';
import { actfijo } from './actfijo';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class actfijoService {

  
  data!:actfijo[];
  constructor(private http : HttpClient) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Actfijo');
  }
  insert(data:actfijo){
    return this.http.post('http://127.0.0.1:8000/Actfijo',data);
  }
  update(data:actfijo){
    return this.http.put('http://127.0.0.1:8000/Actfijo/'+data.noinventario,data);
  }
  delete(id:BigInt){
    return this.http.delete('http://127.0.0.1:8000/Actfijo/'+id);
  }
  getByArticuloId(idarticulo: number) {
    return this.http.get<actfijo>('http://127.0.0.1:8000/Actfijo/getByArticuloId/'+idarticulo);
  }
}
