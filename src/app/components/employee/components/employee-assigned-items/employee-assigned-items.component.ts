
import { Component, OnInit } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { FormBuilder,FormControl, FormGroup, Validators  } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AbstractControl, } from '@angular/forms';
import { Router } from '@angular/router';
import { PasswordModule } from 'primeng/password';
import { usuario} from '../../../../usuario';
import { usuarioService } from '../../../../usuario.service';
import { LoadingService } from '../../../../services/loading.service';
import { ConfirmationService, MessageService } from 'primeng/api';
@Component({
  selector: 'app-employee-assigned-items',
  templateUrl: './employee-assigned-items.component.html',
  styleUrls: ['./employee-assigned-items.component.scss']
})
export class EmployeeAssignedItemsComponent implements OnInit {
  form!: FormGroup;
  type: boolean = false;
  rolUsr: string = '';
  inf_usr!: usuario;
  additionalFields: { [key: string]: string } = {

  };

  constructor(
    public crudService: EmployeeCrudService, 
    public usuarioService: usuarioService, 
    private activatedroute: ActivatedRoute, 
    private router: Router,
    public formBuilder: FormBuilder,
    public messageService: MessageService,
    public confirmationService: ConfirmationService,
    public loadingService: LoadingService,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    const userInfoString = localStorage.getItem('user_info') as string;
    // Convertir la cadena JSON a un objeto JavaScript
    const userInfo = JSON.parse(userInfoString);
    // Acceder al atributo 'rol' del objeto userInfo
    const rol = userInfo.rol;
    this.inf_usr = { idusuario:userInfo.idusuario,
    password: userInfo.password,
    rol: userInfo.rol } as usuario;
    // Asignar el valor a la propiedad 'rolUsr' en tu componente o clase
    this.rolUsr = rol;
    //console.log(this.inf_usr);
    this.form = this.createForm(this.inf_usr);
    this.setForm(this.form);
    //this.form.get('rol')?.disable();
  }
  setForm(form: FormGroup): void {
    this.form = form;
  }
  createForm(item?: any): FormGroup {
    const form = this.formBuilder.group({
      idusuario: [item?.idusuario || ''],
      restart: [0],
      rol: [item?.rol || ''],
      actPassword: ['', [Validators.required, this.validateActualPassword.bind(this)]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(25),
        this.validatePassword.bind(this)
      ]],
      passwordC: ['', []]
    });
      form.get('passwordC')?.setValidators([
        Validators.required, 
        this.validateConfirmPassword.bind(this)
    ]);

  return form;

  }

  ngOnInit(): void {
    this.form.get('idusuario')?.setValue(this.inf_usr.idusuario);
   // this.bdc();
    this.form.get('actPassword')?.enable();
   
  }
  

  validateActualPassword(control: AbstractControl): { [key: string]: boolean } | null  {
    const password = control.value;
    const actualPassword = this.inf_usr.password;

    if (password !== actualPassword) {
      return { 'passwordMismatchActual': true };
    }
    return null;
}

validateConfirmPassword(control: AbstractControl): { [key: string]: boolean } | null {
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
    this.form.get('actPassword')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('password')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('password')?.disable();
        this.form.get('passwordC')?.disable();
      }
    });
    this.form.get('password')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('passwordC')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('passwordC')?.disable();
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
      if (tipoEmpleado === 'responsable') {
        this.form.get(field)?.setValidators([Validators.required]);
      } else {
        this.form.get(field)?.clearValidators();
      }
      this.form.get(field)?.updateValueAndValidity();
    });
  }
  isValidForm(form: FormGroup): boolean {
    let isValid = true;
    if (!form.valid) {
      Object.values(form.controls).forEach((control: any) => {
        control.markAsDirty();
        control.markAsTouched();
      })
      isValid = false;
    }
    return isValid;
  }
  reset() {
    window.location.reload();
  }
  onSave(): void {
    if (this.isValidForm(this.form)) {
      // Petición para guardar la información
      this.loadingService.setHttpProgressStatus(true);
  
      // Obtén los valores del formulario
      const formData = this.form.value;
  
      // Llama a la función insert del servicio
      this.usuarioService.update(formData).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Contraseña actualizada correctamente',
          });
          const userInfoString = localStorage.getItem('user_info');
          if (userInfoString) {
              // Convertir los datos del usuario de formato de cadena JSON a objeto
              const userInfo = JSON.parse(userInfoString);
              
              // Actualizar el valor de la contraseña en los datos del usuario
              userInfo.password = formData.password;
              
              // Convertir los datos del usuario de nuevo a formato de cadena JSON
              const updatedUserInfoString = JSON.stringify(userInfo);
              
              // Guardar los datos actualizados del usuario en el localStorage
              localStorage.setItem('user_info', updatedUserInfoString);
          }
          this.form.reset();
          this.reset();
        },
        error: (error) => {
          this.loadingService.setHttpProgressStatus(false);
          // Verifica si el error proviene del servidor y contiene mensajes de validación personalizados
          
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Ha ocurrido un error al guardar los cambios. Por favor, inténtelo de nuevo más tarde.',
              });
        },
      });
    }
  }
}

