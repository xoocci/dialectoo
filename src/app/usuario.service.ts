import { Injectable } from '@angular/core';
import { usuario } from './usuario';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class usuarioService {

  data!:usuario[];
  constructor(private http : HttpClient) { }
  update(data:usuario){
    return this.http.put('http://127.0.0.1:8000/Usuario/'+data.idusuario,data);
  }
}
