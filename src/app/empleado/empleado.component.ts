import { Component, OnInit } from '@angular/core';
import { empleado} from '../empleado';
import { empleadoService} from '../empleado.service';

@Component({
  selector: 'app-empleado',
  templateUrl: './empleado.component.html',
  styleUrls: ['./empleado.component.scss']
})
export class empleadoComponent implements OnInit {

  data!: empleado[];
  current_empleado!: empleado;
  crud_operation={is_new:false,is_visible:false};
  constructor(private service:empleadoService) { 
    this.data=[];
  }

  ngOnInit(): void {
    this.service.read().subscribe((res:any) =>{
      this.data=res;
      this.current_empleado=new empleado();
    })
  }
  new(){
    this.current_empleado = new empleado();
    this.crud_operation.is_visible= true;
    this.crud_operation.is_new= true;
  }
  save(){
    if(this.crud_operation.is_new){
      this.service.insert(this.current_empleado).subscribe((res:any) =>{
        this.current_empleado=new empleado();
        this.crud_operation.is_visible=false;
        this.ngOnInit();
      });
      return;
    }
    this.service.update(this.current_empleado).subscribe((res:any) =>{
      this.current_empleado=new empleado();
      this.crud_operation.is_visible=false;
      this.ngOnInit();
    });
  }
  edit(row:any){
    this.crud_operation.is_visible=true;
    this.crud_operation.is_new=false;
    this.current_empleado=row;
  }
  delete(idempleado:any){
    this.service.delete(idempleado).subscribe((res:any) =>{
      this.crud_operation.is_new=false;
      this.ngOnInit();
    });
  }

}
