import { Injectable } from '@angular/core';
import { articulos_prestados } from './articulos-prestados';
import { articulo } from './articulo';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ArticulosPrestadosService {
  data!:articulos_prestados[];
  constructor(private http : HttpClient) { }

  insert(data:articulos_prestados){
    return this.http.post('http://127.0.0.1:8000/Prestamo',data);
  }
}
