import { ChangeDetectionStrategy, ChangeDetectorRef, Injectable } from '@angular/core';
import { EmployeeEditComponent } from '../components/employee-edit/employee-edit.component';
import { EmployeeCreateComponent } from '../components/employee-create/employee-create.component';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EmployeeAssignedItemsComponent } from '../components/employee-assigned-items/employee-assigned-items.component';
import { Router } from '@angular/router';
import { EmployeeAssignItemComponent } from '../components/employee-assign-item/employee-assign-item.component';
import { EmployeeMockService } from './employee-mock.service';
import { LoadingService } from '../../../services/loading.service';
import { Employee } from '../interfaces/employee';
import { empleado} from '../../../empleado';
import { empleadoService} from '../../../empleado.service';
import { docenteService } from '../../../docente.service';
import { responsableService } from '../../../responsable.service';
import { AbstractControl } from '@angular/forms';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ArticulosAsignadosComponent } from '../components/articulos-asignados/articulos-asignados.component';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmployeeCrudService {
  create: any = EmployeeCreateComponent;
  edit: any = EmployeeEditComponent;
  detail: any = ArticulosAsignadosComponent;
  assignedItems: any = EmployeeAssignedItemsComponent;
  assignItem: any = EmployeeAssignItemComponent;

  employees: Array<empleado> = [];
  docentes: Array<empleado> = [];
  responsables: Array<empleado> = [];
  employeeSelected!: any;
  itemSelected: any;
  filteredEmployees: any[] = []
  ref!: DynamicDialogRef;
  form!: FormGroup;

  actions: MenuItem[] = [];

  rolUsr: string = '';
  constructor(
    public dialogService: DialogService,
    public messageService: MessageService,
    public confirmationService: ConfirmationService,
    public loadingService: LoadingService,
    public config: DynamicDialogConfig,
    public formBuilder: FormBuilder,
    public employeesMockService: EmployeeMockService,
    public empleadoService: empleadoService,
    public docenteService: docenteService,
    public responsableService: responsableService,
    private http: HttpClient,
    private router: Router,
  ) {
    const userInfoString = localStorage.getItem('user_info') as string;
    // Convertir la cadena JSON a un objeto JavaScript
    const userInfo = JSON.parse(userInfoString);
    // Acceder al atributo 'rol' del objeto userInfo
    const rol = userInfo.rol;

    // Asignar el valor a la propiedad 'rolUsr' en tu componente o clase
    this.rolUsr = rol;
    this.menuActions();

  }
  getAssignedItemsByDocenteRFC(rfc: string) {
    return this.http.get<any[]>('http://127.0.0.1:8000/emp_asig_pres_art/'+rfc); // Reemplaza 'URL_DE_TU_API_AQUÍ' con la URL de tu API
  }

  getdocentes(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.empleadoService.readdocentes().subscribe({
      next : (arti: any) => {
       //console.log('E:', emple);
        this.docentes = arti;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.docentes = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }

  getresponsables(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.empleadoService.readresponsables().subscribe({
      next : (arti: any) => {
       //console.log('E:', emple);
        this.responsables = arti;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.responsables = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }
  menuActions(): void {

      this.actions = [
        /*{
          label: "Actualizar",
          icon: "pi pi-pencil",
          command: () => this.OnEdit(),
        },*/
        {
          label: "Artículos asignados",
          icon: "pi pi-list",
          command: () => this.OnDetail(),
         },
        /*{
          label: "Eliminar",
          icon: "pi pi-trash",
          command: () => this.OnRemove(),
        }*/
      ];
 
  }

  reset() {
    window.location.reload();
  }

  setEmployeeSelected(empleado: any): void {
    this.employeeSelected = empleado;
  }

  setItemSelected(item: any): void {
    this.itemSelected = item;
  }

  createForm(item?: empleado): FormGroup {
    const form =this.formBuilder.group({
      rfc: new FormControl(item?.rfc || '', [
        Validators.required,
        Validators.minLength(12),
        Validators.maxLength(13),
        Validators.pattern(/^([A-Z&Ñ]{3,4})\d{6,7}([A-Z]{1,2}\d{0,2}[A-Z]{0,3})$/),
      ]),
      nombre: new FormControl(item?.nombre || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(30),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
      ]),
      apellido_p: new FormControl(item?.apellido_p || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
      ]),
      apellido_m: new FormControl(item?.apellido_m || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
      ]),
      email: new FormControl(item?.email || '', [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ]),
      telefono: new FormControl(item?.telefono || '', [
        Validators.required,
        Validators.pattern(/^[0-9]+$/),
        Validators.minLength(10),
        Validators.maxLength(10),
      ]),
      tipoEmpleado: new FormControl('', [
        Validators.required,
      ]),
      actPass: new FormControl('', [

      ]),
      acctAcceso: new FormControl('', [

      ]),
      puesto: new FormControl('', [
   
      ]),
      idusuario: new FormControl('', [

      ]),
      password: new FormControl('',[

      ]),
      rol: new FormControl('', [
    
      ]),
      passwordC: new FormControl('', [

      ]),
      perfil: new FormControl('', [
   
      ]),
      nocubiculo: new FormControl('', [
   
      ]),
    
    });
    
  return form;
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

  
  
  setForm(form: FormGroup): void {
    this.form = form;
  }

  onSave(): void {
    if (this.isValidForm(this.form)) {
      // Petición para guardar la información
      this.loadingService.setHttpProgressStatus(true);
  
      // Obtén los valores del formulario
      const formData = this.form.value;
  
      // Llama a la función insert del servicio
      this.empleadoService.insert(formData).subscribe({
        next: () => {
          // Recarga la lista de empleados después de la inserción
         // this.getEmployees();
         this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Empleado guardado correctamente',
          });
          this.form.reset();
          // Cierra el formulario después de la inserción exitosa
          this.close();
        },
        error: (error) => {
          this.loadingService.setHttpProgressStatus(false);
          // Verifica si el error proviene del servidor y contiene mensajes de validación personalizados
          if (error.status === 422 && error.error && error.error.errors) {
            const errors = error.error.errors;
            // Verifica si hay un mensaje específico para el campo 'email' ya en uso
            if (errors.email && errors.email.includes('El correo electrónico ya está en uso.')) {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'El correo electrónico ya está en uso. Por favor, elija otro.',
              });
              return;
            }
            // Verifica si hay un mensaje específico para el campo 'rfc' ya en uso
            if (errors.rfc && errors.rfc.includes('El RFC ya está en uso.')) {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'El RFC ya está en uso. Por favor, elija otro.',
              });
              return;
            } 
            // Si ninguno de los mensajes de validación personalizados coincide, muestra un mensaje genérico
            else {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'El RFC ya está en uso. Por favor, elija otro',
              });
            }
            this.loadingService.setHttpProgressStatus(false);
          } else {
            // Si el error no proviene del servidor o no contiene mensajes de validación personalizados, muestra un mensaje genérico
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'El RFC ya está en uso. Por favor, elija otro.',
            });
          }
        },
      });
    }
  }
  
  

  onUpdate(): void {
    if (this.isValidForm(this.form)) {
      this.loadingService.setHttpProgressStatus(true);
  
      const formData = this.form.value;
      // Llamar al servicio para actualizar el empleado
      this.empleadoService.update(formData).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Exito',
            detail: 'Empleado actualizado correctamente',
          });
  
          // Petición para obtener la lista actualizada de empleados (opcional)
          //this.getEmployees();
          this.form.reset();
          this.loadingService.setHttpProgressStatus(false);
          this.close();
        },
        error: (error) => {
          console.error('Error al actualizar empleado:', error);
          this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Ha ocurrido un error al actualizar el empleado. Por favor, inténtelo más tarde',
          });
        },
      });
    }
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

  getEmployees(): void {
    //console.log('GetEmpleados');
    this.loadingService.setHttpProgressStatus(true);
    this.empleadoService.read().subscribe({
      next : (emple: any) => {
       //console.log('E:', emple);
        this.employees = emple;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.employees = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }
  
  searchEmployees(event: any, auto?: any): void {
    if(this.employeeSelected) this.reset();

    const query = event?.query;
    this.employeesMockService.search(query).subscribe({
      next: (employees: any) => {
        this.filteredEmployees = employees;
      },
      error: (err: any) => {
        this.filteredEmployees = [];
      },
    })
  }

  OnCreate(): void {

    this.open(this.create, "Registrar empleado");
  }

  OnAssignItem(): void {
    this.open(this.assignItem, "Asignar artículo");
    //Fomulario para asignar el artículo
  }

  OnRemoveItem(): void {
    this.confirmationService.confirm({
      message: '¿Deseas registrar la devolución?',
      header: 'Registrar devolución',
      icon: 'pi pi-exclamation-circle',
      acceptLabel: 'Registrar',
      rejectLabel: 'Cancelar',
      accept: () => {
        //Petición para remover el articulo
        this.loadingService.setHttpProgressStatus(true);
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Devolución registrada correctamente' });
      },
    });
  }

  OnEdit(): void {
    this.open(this.edit, "Actualizar empleado");
  }
  OnDetail(): void {
    this.open(this.detail, "Articulos asignados");
  }

  OnRemove() {
    this.confirmationService.confirm({
      message: '¿Deseas eliminar al empleado seleccionado?',
      header: 'Eliminar empleado',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.loadingService.setHttpProgressStatus(true);
  
        // Llamar al servicio para eliminar el empleado en la base de datos
        this.empleadoService.delete(this.employeeSelected.rfc).subscribe({
          next: () => {
            // Eliminar el empleado de la lista local
            const index = this.employees.findIndex(emp => emp.rfc === this.employeeSelected.rfc);
            if (index !== -1) {
              this.employees.splice(index, 1);
            }
  
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({ severity: 'success', summary: 'Exito', detail: 'Empleado eliminado correctamente' });
            //this.getEmployees();
            this.form.reset();
          },
          error: (error) => {
            this.loadingService.setHttpProgressStatus(false);
            if (error && error.status === 500 && error.error) {
                if (error.error.message && error.error.message.includes('foreign key constraint "articulos_asignados_rfc_docente_foreign"')) {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar al empleado porque tiene operaciones registradas (préstamos o asignaciones).' });
                } else if (error.error.message && error.error.message.includes('foreign key constraint "articulos_prestados_rfc_docente_foreign"')) {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar al empleado porque tiene operaciones registradas (préstamos o asignaciones).' });
                } else if (error.error.message && error.error.message.includes('foreign key constraint "usuarios_rfc_foreign"')) {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar al empleado porque tiene operaciones registradas (préstamos o asignaciones).' });
                } else {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar al empleado porque tiene operaciones registradas (préstamos o asignaciones).' });
                }
            } else {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar al empleado porque tiene operaciones registradas (préstamos o asignaciones).' });
            }
        }
        
        });
      },
    });
  }
  


  open(component: any, title: string): void {
    this.ref = this.dialogService.open(component, {
      header: title,
      width: '65%',
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
    });
  }

  close(): void {
    this.ref.close();
    this.form.reset();
  }

  goBack(): void {
    this.router.navigateByUrl("/empleados/list");
  }
}
