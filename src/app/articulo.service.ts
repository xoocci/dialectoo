import { Injectable } from '@angular/core';
import { articulo } from './articulo';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { forkJoin } from  'rxjs';
import { of } from 'rxjs';
import {  map , catchError} from   'rxjs/operators';
import { actfijoService } from './actfijo.service';
import { eqcompService } from './eqcomp.service';
import { consumibleService } from './consumible.service';
import {  NgZone } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class articuloService {

  data!:articulo[];

  constructor(
    private http : HttpClient,
    private actfijoService: actfijoService,
    private eqcompService: eqcompService,
    private consumibleService: consumibleService,
    private ngZone: NgZone) { }
  read(){
    return this.http.get('http://127.0.0.1:8000/Articulo');
  }
  readeqcomps(){
    return this.http.get('http://127.0.0.1:8000/Articulo_eqc');
  }
  readactfijos(){
    return this.http.get('http://127.0.0.1:8000/Articulo_act');
  }
  readconsumibles(){
    return this.http.get('http://127.0.0.1:8000/Articulo_cons');
  }
  insert(data:articulo){
    return this.http.post('http://127.0.0.1:8000/Articulo',data);
  }
  update(data:articulo){
    return this.http.put('http://127.0.0.1:8000/Articulo/'+data.idarticulo,data);
  }
  delete(id:string){
    return this.http.delete('http://127.0.0.1:8000/Articulo/'+id);
  }
  getArticulosInfo() {
    return this.http.get<any[]>('http://127.0.0.1:8000/articulos-info');
  }

  cargarNI(){
    return this.http.get('http://127.0.0.1:8000/cargarNI');
  }

  cargarNS(){
    return this.http.get('http://127.0.0.1:8000/cargarNS');
  }

  cargarIDTARTS(query: number){
    return this.http.get<articulo>('http://127.0.0.1:8000/idt_t_arts/'+query);
  }
  cargarIDTARTST(){
    return this.http.get<articulo>('http://127.0.0.1:8000/totl_artlos_cnsbles');
  }

  cargarIDTARTStockEQ(){
    return this.http.get<articulo>('http://127.0.0.1:8000/idt_t_artstockEQ');
  }
  cargarIDTARTStockAF(){
    return this.http.get<articulo>('http://127.0.0.1:8000/idt_t_artstockAF');
  }

  

  obtenerTipoDeArticulo(idArticulo: number): string {
    const actfijoObs = this.actfijoService.getByArticuloId(idArticulo);
    const eqcompObs = this.eqcompService.getByArticuloId(idArticulo);
    const consumibleObs = this.consumibleService.getByArticuloId(idArticulo);

    var resp:string='Desconocido';
   
    actfijoObs.subscribe((docenteData) => {
      if (docenteData ) {
        //console.log(docenteData.idarticulo);
        resp='Activo Fijo';
      }
    });
    eqcompObs.subscribe((docenteData) => {
      if (docenteData ) {
        //console.log(docenteData.idarticulo);
        resp='Equipo de computo';
      }
    });
    consumibleObs.subscribe((docenteData) => {
      if (docenteData ) {
        //console.log(docenteData.idarticulo);
        resp='Consumible';
      }
    });
    
    return resp;
  }
  search(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/search/'+query);
  }
  search1(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/search1/'+query);
  }
  search11(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/search11/'+query);
  }
  search111(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/search111/'+query);
  }
  search111C(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/search111C/'+query);
  }
  search111CC(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/search111CC/'+query);
  }
  searchinf(query: string) {
    return this.http.get<articulo>('http://127.0.0.1:8000/Articulo/searchinf/'+query);
  }
  searchinfalma(query: string) {
    return this.http.get<any>('http://127.0.0.1:8000/art_y_s_alm/'+query);
  }
  searchalmacen() {
    return this.http.get<any>('http://127.0.0.1:8000/Almacen');
  }

  
  
}
