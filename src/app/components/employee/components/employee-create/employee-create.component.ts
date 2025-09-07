import { Component, OnInit } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { FormBuilder, FormGroup, Validators  } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { PasswordModule } from 'primeng/password';
@Component({
  selector: 'app-employee-create',
  templateUrl: './employee-create.component.html',
  styleUrls: ['./employee-create.component.scss']
})
export class EmployeeCreateComponent implements OnInit {
  form!: FormGroup;
  type: boolean = false;

  additionalFields: { [key: string]: string } = {
    TipoA: 'campoTipoA',
    TipoB: 'campoTipoB',
    TipoC: 'campoTipoC'
  };

  constructor(public crudService: EmployeeCrudService, private activatedroute: ActivatedRoute, private router: Router) {
    
  }

  ngOnInit(): void {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.form = this.crudService.createForm();
    this.crudService.setForm(this.form);
    this.activatedroute.data.subscribe(data => this.type = data?.type);
    //this.watchTipoEmpleadoChanges();
    this.form.get('idusuario')?.setValue(this.form.get('email')?.value);
    this.form.get('nombre')?.disable();
    this.form.get('apellido_p')?.disable();
    this.form.get('apellido_m')?.disable();
    this.form.get('email')?.disable();
    this.form.get('telefono')?.disable();
    this.form.get('tipoEmpleado')?.disable();
    this.form.get('perfil')?.disable();
    this.form.get('nocubiculo')?.disable();
    this.form.get('puesto')?.disable();
    this.form.get('rol')?.disable();
    //this.form.get('password')?.disable();
    //this.form.get('passwordC')?.disable();
    this.bdc();
    this.form.get('rfc')?.enable();
  }
  onChangeTipoEmpleado(event: any) {
    const tipoEmpleado = event.target.value;
  
    // Verifica si el tipo de empleado es 'TipoA' (Responsable)
    if (tipoEmpleado == 'TipoA') {
      // Asigna el valor del campo email al campo idusuario
      this.form.get('idusuario')?.setValue(this.form.get('email')?.value);
  
      this.form.get('puesto')?.setValidators([
        Validators.required,
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ.\s]+$/),
        Validators.maxLength(40),
    ]);
      // Agrega el validador Validators.required a los campos correspondientes
      this.form.get('idusuario')?.setValidators([Validators.required]);

  
      this.form.get('rol')?.setValidators([
        Validators.required,
    ]);
      this.form.get('password')?.setValidators([
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(25),
        this.validatePassword.bind(this)
    ]);

    // Agrega los validadores para el campo 'passwordC'
    this.form.get('passwordC')?.setValidators([
        Validators.required,
        this.validateConfirmPassword.bind(this)
    ]);
      
  
      // Quita el validador Validators.required de los campos que no son obligatorios para el tipo de empleado 'TipoA'
      this.form.get('nocubiculo')?.clearValidators();
      this.form.get('perfil')?.clearValidators();

      this.form.get('nocubiculo')?.setValue('');
      this.form.get('perfil')?.setValue('');
    } else if (tipoEmpleado == 'TipoB') { // Verifica si el tipo de empleado es 'TipoB' (Docente)
      // Quita el validador Validators.required de los campos que no son obligatorios para el tipo de empleado 'TipoB'
      this.form.get('idusuario')?.clearValidators();
      this.form.get('rol')?.clearValidators();
      this.form.get('password')?.clearValidators();
      this.form.get('passwordC')?.clearValidators();

      this.form.get('idusuario')?.setValue('');
      this.form.get('password')?.setValue('');
      this.form.get('passwordC')?.setValue('');
  
      // Agrega el validador Validators.required a los campos correspondientes

      this.form.get('nocubiculo')?.setValidators([
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(5),
    ]);

    // Agrega los validadores para el campo 'passwordC'
    this.form.get('perfil')?.setValidators([
        Validators.required,
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ.\s]+$/),
        Validators.maxLength(20),
    ]);
    }
  
    // Actualiza los validadores
    this.form.get('idusuario')?.updateValueAndValidity();
    this.form.get('password')?.updateValueAndValidity();
    this.form.get('passwordC')?.updateValueAndValidity();
    this.form.get('rol')?.updateValueAndValidity();
    this.form.get('rfc')?.updateValueAndValidity();
    this.form.get('perfil')?.updateValueAndValidity();
  }

  validateConfirmPassword(control: AbstractControl): { [key: string]: boolean } | null  {
      const password = control.value;
      const confirmPassword = this.form.get('password')?.value;
  
      if (password !== confirmPassword) {
        return { 'passwordMismatch': true };
      }
      return null;
  }

  validatePassword(control: AbstractControl): { [key: string]: boolean } | null {
    const value = control.value;

    // Agrega tus condiciones para validar la contraseña aquí
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+/.test(value);

    const isValid = hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && value.length >= 8 && value.length <= 25;
    //console.log('resultado'+isValid);
    if (!isValid) {
        return { 'invalidPassword': true };
    }

    return null;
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
  bdc() {
    this.form.get('rfc')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('nombre')?.enable(); // Desbloquear el campo de apellido paterno cuando el nombre tenga un valor
      }else{
        this.form.get('nombre')?.disable();
        this.form.get('apellido_p')?.disable();
        this.form.get('apellido_m')?.disable();
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
        this.form.get('tipoEmpleado')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('nombre')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('apellido_p')?.enable(); // Desbloquear el campo de apellido paterno cuando el nombre tenga un valor
      }else{
        this.form.get('apellido_p')?.disable();
        this.form.get('apellido_m')?.disable();
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
        this.form.get('tipoEmpleado')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });

    this.form.get('apellido_p')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('apellido_m')?.enable(); // Desbloquear el campo de apellido materno cuando el apellido paterno tenga un valor
      }else{
        this.form.get('apellido_m')?.disable();
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
        this.form.get('tipoEmpleado')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });

    this.form.get('apellido_m')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('email')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
        this.form.get('tipoEmpleado')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('email')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('telefono')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('telefono')?.disable();
        this.form.get('tipoEmpleado')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('telefono')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('tipoEmpleado')?.enable(); 
      }else{
        this.form.get('tipoEmpleado')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('tipoEmpleado')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('perfil')?.enable(); 
        this.form.get('puesto')?.enable(); 
      }else{
        this.form.get('puesto')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('perfil')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('nocubiculo')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('nocubiculo')?.disable();
      }
    });
    this.form.get('puesto')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('rol')?.enable(); 
      }else{
        this.form.get('rol')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('rol')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('password')?.enable(); 
      }else{

      }
    });
    this.form.get('password')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('passwordC')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
      
      }
    });

    // Continuar con los demás campos según el flujo deseado
  }

  convertToUppercase(event: any): void {
    // Obtén el valor del evento
    let value = event.target.value;

    // Convierte el valor a mayúsculas
    value = value.toUpperCase();

    // Asigna el valor convertido de vuelta al campo RFC
    this.form.get('rfc')?.patchValue(value);
  }

  updateUserFieldsVisibility(tipoEmpleado: string): void {
    const userFields = ['idusuario', 'password'];
    userFields.forEach(field => {
      if (tipoEmpleado === 'TipoA') {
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
