import { Component, OnInit } from '@angular/core';
import { almacen} from '../almacen';
import { almacenService} from '../almacen.service';

@Component({
  selector: 'app-almacen',
  templateUrl: './almacen.component.html',
  styleUrls: ['./almacen.component.scss']
})
export class almacenComponent implements OnInit {

  data!: almacen[];
  current_almacen!: almacen;
  crud_operation={is_new:false,is_visible:false};
  constructor(private service:almacenService) { 
    this.data=[];
  }

  ngOnInit(): void {
    this.service.read().subscribe((res:any) =>{
      this.data=res;
      this.current_almacen=new almacen();
    })
  }
  new(){
    this.current_almacen = new almacen();
    this.crud_operation.is_visible= true;
    this.crud_operation.is_new= true;
  }
  save(){
    if(this.crud_operation.is_new){
      this.service.insert(this.current_almacen).subscribe((res:any) =>{
        this.current_almacen=new almacen();
        this.crud_operation.is_visible=false;
        this.ngOnInit();
      });
      return;
    }
    this.service.update(this.current_almacen).subscribe((res:any) =>{
      this.current_almacen=new almacen();
      this.crud_operation.is_visible=false;
      this.ngOnInit();
    });
  }
  edit(row:any){
    this.crud_operation.is_visible=true;
    this.crud_operation.is_new=false;
    this.current_almacen=row;
  }
  delete(idalmacen:any){
    this.service.delete(idalmacen).subscribe((res:any) =>{
      this.crud_operation.is_new=false;
      this.ngOnInit();
    });
  }

}

