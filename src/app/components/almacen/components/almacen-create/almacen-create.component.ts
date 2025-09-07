import { Component, OnInit } from '@angular/core';
import { almacenCrudService } from '../../service/almacen-crud.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-almacen-create',
  templateUrl: './almacen-create.component.html',
  styleUrls: ['./almacen-create.component.scss']
})
export class almacenCreateComponent implements OnInit {
  form!: FormGroup;
  type: boolean = false;

  additionalFields: { [key: string]: string } = {
    TipoA: 'campoTipoA',
    TipoB: 'campoTipoB',
    TipoC: 'campoTipoC'
  };

  constructor(public crudService: almacenCrudService, private activatedroute: ActivatedRoute,public router: Router) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.form = crudService.createForm();
    crudService.setForm(this.form);
  }

  ngOnInit(): void {
    this.activatedroute.data.subscribe(data => this.type = data?.type);
    this.watchTipoEmpleadoChanges();
  }

  watchTipoEmpleadoChanges() {
    this.form.get('tipoEmpleado')?.valueChanges.subscribe((tipoEmpleado: string) => {
      this.updateAdditionalFields(tipoEmpleado);
      this.updateUserFieldsVisibility(tipoEmpleado);
    });
  }

  updateAdditionalFields(tipoEmpleado: string): void {
    Object.keys(this.additionalFields).forEach(field => {
      this.form.get(this.additionalFields[field])?.setValue('');
    });

    const additionalField = this.additionalFields[tipoEmpleado];
    if (additionalField) {
      this.form.get(additionalField)?.setValidators([Validators.required]);
      this.form.get(additionalField)?.updateValueAndValidity();
    }
  }

  updateUserFieldsVisibility(tipoEmpleado: string): void {
    const userFields = ['idusuario', 'password'];
    userFields.forEach(field => {
      if (tipoEmpleado === 'responsable') {
        this.form.get(field)?.setValidators([Validators.required]);
      } else {
        this.form.get(field)?.clearValidators();
      }
      this.form.get(field)?.updateValueAndValidity();
    });
  }

  onSave(): void {
    const tipoEmpleado = this.form.get('tipoEmpleado')?.value;

    if (tipoEmpleado === 'responsable') {
      // Realizar lógica de registro para empleado responsable
      // (Registra en las tablas empleado, usuario, y responsable)
      // this.crudService.registerResponsable(this.form.value);
    } else {
      // Realizar lógica de registro para empleado docente
      // (Registra en las tablas empleado y docente)
     // this.crudService.registerDocente(this.form.value);
    }
    this.crudService.onSave();

  }
}
