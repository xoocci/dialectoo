import { Component, OnInit } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { FormGroup,FormControl } from '@angular/forms';
import { AbstractControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { empleadoService} from '../../../../empleado.service';
import { LoadingService } from '../../../../services/loading.service';
import { ConfirmationService, Message, MessageService } from 'primeng/api';

@Component({
  selector: 'app-employee-delete',
  templateUrl: 'employee-delete.component.html',
  styleUrls: ['./employee-delete.component.scss']
})
export class EmployeeDeleteComponent implements OnInit {
  type: boolean = false;
  filteredEmployees: any[] = [];
  employeeSelected: any = undefined;
  searchingEmployee: boolean = false;
  form!: FormGroup;
  constructor(
    public crudService: EmployeeCrudService, 
    private router: Router,
    public empleadoService: empleadoService,
    public messageService: MessageService,
    public loadingService: LoadingService,
    public confirmationService: ConfirmationService,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.form = crudService.createForm(crudService.employeeSelected);
    this.crudService.setForm(this.form);
    
  }

  validateConfirmPassword(control: AbstractControl): { [key: string]: boolean } | null  {
    const password = control.value;
    const confirmPassword = this.form.get('password')?.value;

    if (password !== confirmPassword) {
      return { 'passwordMismatch': true };
    }
    return null;
}
onSelectEmployee(event: any): void {
  this.employeeSelected = event;
  this.crudService.employeeSelected = event;
  this.form.get('nombre')?.enable();
  // Asigna los valores del empleado seleccionado a los controles del formulario
  this.form.patchValue({
    rfc: this.employeeSelected.rfc,
    nombre: this.employeeSelected.nombre,
    apellido_p: this.employeeSelected.apellido_p,
    apellido_m: this.employeeSelected.apellido_m,
    email: this.employeeSelected.email,
    telefono: this.employeeSelected.telefono,
    tipoEmpleado: this.employeeSelected.tipo,
    // Agrega más campos según sea necesario
    perfil: this.employeeSelected.perfil,
    nocubiculo: this.employeeSelected.no_cubiculo,
    puesto: this.employeeSelected.puesto,
    idusuario: this.employeeSelected.email,
    rol: this.employeeSelected.rol,

  });

  // Si el tipo de empleado es 'TipoA', también asigna los valores adicionales
  if (this.employeeSelected.tipoEmpleado === 'TipoA') {
    this.form.patchValue({
      // Asigna los valores adicionales para TipoA
      // Por ejemplo: idusuario, rol, etc.
    });
  } else if (this.employeeSelected.tipoEmpleado === 'TipoB') {
    this.form.patchValue({
      // Asigna los valores adicionales para TipoB
      // Por ejemplo: rfc, perfil, etc.
    });
  }
}

onChangeTipoEmpleado(event: any) {
  const tipoEmpleado = event.target.value;

  // Verifica si el tipo de empleado es 'TipoA' (Responsable)
  if (tipoEmpleado === 'TipoA') {
    // Asigna el valor del campo email al campo idusuario
    this.form.get('idusuario')?.setValue(this.form.get('email')?.value);

    this.form.get('puesto')?.setValidators([
      Validators.required,
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ.\s]+$/),
      Validators.maxLength(20),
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
  } else if (tipoEmpleado === 'TipoB') { // Verifica si el tipo de empleado es 'TipoB' (Docente)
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
searchEmployees(event: any, auto: any): void {
  //if(this.employeeSelected) this.reset();
  this.filteredEmployees = [];
  const query = event?.query;
  //if(this.employeeSelected) this.reset();
  this.empleadoService.searchdetal(query).subscribe({
    next: (employees: any) => {
      this.filteredEmployees = employees;
      this.searchingEmployee = false;
    },
    error: (err: any) => {
      this.filteredEmployees = [];
    },
  });
}
validatePassword(control: AbstractControl): { [key: string]: boolean } | null {
  const value = control.value;

  // Agrega tus condiciones para validar la contraseña aquí
  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+/.test(value);

  const isValid = hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && value.length >= 8 && value.length <= 25;

  if (!isValid) {
      return { 'invalidPassword': true };
  }

  return null;
}

OnDelete(){
 console.log('holaaaa');
  this.crudService.OnRemove();
}
  bdc() {
    this.form.get('nombre')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('apellido_p')?.enable(); // Desbloquear el campo de apellido paterno cuando el nombre tenga un valor
      }else{
        this.form.get('apellido_p')?.disable();
        this.form.get('apellido_m')?.disable();
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
        //this.form.get('tipoEmpleado')?.disable();
        this.form.get('rfc')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable(); 
        //this.form.get('passwordC')?.disable();
this.form.get('actPass')?.disable();

      }
    });

    this.form.get('apellido_p')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('apellido_m')?.enable(); // Desbloquear el campo de apellido materno cuando el apellido paterno tenga un valor
      }else{
        this.form.get('apellido_m')?.disable();
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
       // this.form.get('tipoEmpleado')?.disable();
        this.form.get('rfc')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
        this.form.get('actPass')?.disable();
      }
    });

    this.form.get('apellido_m')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('email')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('email')?.disable();
        this.form.get('telefono')?.disable();
       // this.form.get('tipoEmpleado')?.disable();
        this.form.get('rfc')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
this.form.get('actPass')?.disable();
      }
    });
    this.form.get('email')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('telefono')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('telefono')?.disable();
       // this.form.get('tipoEmpleado')?.disable();
        this.form.get('rfc')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
this.form.get('actPass')?.disable();
      }
    });
    this.form.get('telefono')?.valueChanges.subscribe(value => {
      if (value) {
        //this.form.get('tipoEmpleado')?.enable(); 
        this.form.get('rfc')?.enable(); 
        this.form.get('password')?.enable(); 
        this.form.get('actPass')?.enable();
      }else{
       // this.form.get('tipoEmpleado')?.disable();
        this.form.get('rfc')?.disable();
        this.form.get('perfil')?.disable();
        //this.form.get('password')?.disable();
        //this.form.get('passwordC')?.disable();
        this.form.get('actPass')?.disable();
      }
    });

    

    this.form.get('rfc')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('perfil')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('perfil')?.disable();
      }
    });
    this.form.get('password')?.valueChanges.subscribe(value => {
      if (value) {
        //this.form.get('passwordC')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        //this.form.get('passwordC')?.disable();
      }
    });

    // Continuar con los demás campos según el flujo deseado
  }

  onChangeOpAcc(event: any) {
    const tipo = event.target.value;
    // Verifica si el tipo de empleado es 'TipoA' (Responsable)
    if (tipo === 'Cambiar contraseña') {
      this.form.get('rol')?.setValidators([
        Validators.required,
    ]);
      // Asigna el valor del campo email al campo idusuario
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
 
    } else { // Verifica si el tipo de empleado es 'TipoB' (Docente)
      // Quita el validador Validators.required de los campos que no son obligatorios para el tipo de empleado 'TipoB'
      this.form.get('idusuario')?.clearValidators();
      this.form.get('rol')?.clearValidators();
      this.form.get('password')?.clearValidators();
      this.form.get('passwordC')?.clearValidators();
      this.form.get('password')?.setValue('');
      this.form.get('passwordC')?.setValue('');
    }
  
    // Actualiza los validadores
    this.form.get('idusuario')?.updateValueAndValidity();
    this.form.get('rol')?.updateValueAndValidity();
    this.form.get('password')?.updateValueAndValidity();
    this.form.get('passwordC')?.updateValueAndValidity();
  }
  onChangeacctAcceso(event: any) {
    const tipo = event.target.value;
    // Verifica si el tipo de empleado es 'TipoA' (Responsable)
    if (tipo === 'Cc') {
      this.form.get('rol')?.setValidators([
        Validators.required,
    ]);
 
    } else { 
      this.form.get('rol')?.clearValidators();
    }
  
    // Actualiza los validadores
    this.form.get('idusuario')?.updateValueAndValidity();
    this.form.get('rol')?.updateValueAndValidity();
  }
  convertToUppercase(event: any): void {
    // Obtén el valor del evento
    let value = event.target.value;

    // Convierte el valor a mayúsculas
    value = value.toUpperCase();

    // Asigna el valor convertido de vuelta al campo RFC
    this.form.get('rfc')?.patchValue(value);
  }

  ngOnInit(): void {
    // Lógica para cargar automáticamente información específica según el tipo de empleado
    const employeeType = this.crudService.employeeSelected?.tipoEmpleado;

    if (employeeType === 'TipoA' && this.crudService.employeeSelected?.responsable) {
      const responsable = this.crudService.employeeSelected.responsable;
      this.form.get('idusuario')?.setValue(responsable.idusuario);

         
  
      // Quita el validador Validators.required de los campos que no son obligatorios para el tipo de empleado 'TipoA'
      this.form.get('rfc')?.clearValidators();
      this.form.get('perfil')?.clearValidators();

      this.form.get('rfc')?.setValue('');
      this.form.get('perfil')?.setValue('');
      
    } else if (employeeType === 'TipoB' && this.crudService.employeeSelected?.docente) {
      const docente = this.crudService.employeeSelected.docente;
      this.form.get('rfc')?.setValue(docente.rfc);
      this.form.get('perfil')?.setValue(docente.perfil);
      this.crudService.form.get('idusuario')?.clearValidators();
      this.crudService.form.get('password')?.clearValidators();
      this.crudService.form.get('passwordC')?.clearValidators();

      this.crudService.form.get('idusuario')?.setValue('');
      this.crudService.form.get('password')?.setValue('');
      this.crudService.form.get('passwordC')?.setValue('');
  
      // Agrega el validador Validators.required a los campos correspondientes

      this.crudService.form.get('rfc')?.setValidators([
        Validators.required,
        Validators.minLength(12),
        Validators.maxLength(13),
        Validators.pattern(/^([A-Z&Ñ]{3,4})\d{6}([A-Z]{1,2}\d{0,2}[A-Z]{0,3})$/),
    ]);

    // Agrega los validadores para el campo 'passwordC'
    this.crudService.form.get('perfil')?.setValidators([
        Validators.required,
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ.\s]+$/),
        Validators.maxLength(20),
    ]);
    }
      // Actualiza los validadores
      this.crudService.form.get('idusuario')?.updateValueAndValidity();
      this.crudService.form.get('password')?.updateValueAndValidity();
      this.crudService.form.get('passwordC')?.updateValueAndValidity();
      this.crudService.form.get('rfc')?.updateValueAndValidity();
      this.crudService.form.get('perfil')?.updateValueAndValidity();
    const tipoEmpleadoControl = this.form.get('tipoEmpleado') as FormControl;
    //tipoEmpleadoControl.disable();
    const idusuariocontrol = this.form.get('idusuario') as FormControl;
    //idusuariocontrol.disable();
    this.form.get('apellido_p')?.disable();
    this.form.get('apellido_m')?.disable();
    this.form.get('email')?.disable();
    this.form.get('telefono')?.disable();
   // this.form.get('tipoEmpleado')?.disable();
    this.form.get('perfil')?.disable();
    this.bdc();
    this.form.get('nombre')?.disable();
    this.form.get('tipoEmpleado')?.disable();
    //console.log(tipoEmpleadoControl);
  }


  onUpdate(): void {
    this.crudService.onUpdate();
  }

}
