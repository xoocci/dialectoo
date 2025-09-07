import { Component, OnInit } from '@angular/core';
import { almacenCrudService } from '../../service/almacen-crud.service';
import { FormGroup,FormControl } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-almacen-edit',
  templateUrl: 'almacen-edit.component.html',
  styleUrls: ['./almacen-edit.component.scss']
})
export class almacenEditComponent implements OnInit {

  form!: FormGroup;
  constructor(public crudService: almacenCrudService,public router: Router,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.form = crudService.createForm(crudService.almacenSelected);
    crudService.setForm(this.form);
  }


  ngOnInit(): void {
    
  }


  onUpdate(): void {
    this.crudService.onUpdate();
  }

}
