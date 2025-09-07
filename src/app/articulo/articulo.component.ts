import { Component, OnInit } from '@angular/core';
import { articulo} from '../articulo';
import { articuloService} from '../articulo.service';
@Component({
  selector: 'app-articulo',
  templateUrl: './articulo.component.html',
  styleUrls: ['./articulo.component.scss']
})
export class articuloComponent implements OnInit {

  
  data!: articulo[];
  current_articulo!: articulo;
  crud_operation={is_new:false,is_visible:false};
  constructor(private service:articuloService) { 
    this.data=[];
  }

  ngOnInit(): void {
    this.service.read().subscribe((res:any) =>{
      this.data=res;
      this.current_articulo=new articulo();
    })
  }
  new(){
    this.current_articulo = new articulo();
    this.crud_operation.is_visible= true;
    this.crud_operation.is_new= true;
  }
  save(){
    if(this.crud_operation.is_new){
      this.service.insert(this.current_articulo).subscribe((res:any) =>{
        this.current_articulo=new articulo();
        this.crud_operation.is_visible=false;
        this.ngOnInit();
      });
      return;
    }
    this.service.update(this.current_articulo).subscribe((res:any) =>{
      this.current_articulo=new articulo();
      this.crud_operation.is_visible=false;
      this.ngOnInit();
    });
  }
  edit(row:any){
    this.crud_operation.is_visible=true;
    this.crud_operation.is_new=false;
    this.current_articulo=row;
  }
  delete(idempleado:any){
    this.service.delete(idempleado).subscribe((res:any) =>{
      this.crud_operation.is_new=false;
      this.ngOnInit();
    });
  }


}
