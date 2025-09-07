import { ChangeDetectionStrategy, ChangeDetectorRef, Injectable } from '@angular/core';
import { almacenEditComponent } from '../components/almacen-edit/almacen-edit.component';
import { almacenCreateComponent } from '../components/almacen-create/almacen-create.component';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { almacenAssignedItemsComponent } from '../components/almacen-assigned-items/almacen-assigned-items.component';
import { Router } from '@angular/router';
import { almacenAssignItemComponent } from '../components/almacen-assign-item/almacen-assign-item.component';
import { almacenMockService } from './almacen-mock.service';
import { LoadingService } from '../../../services/loading.service';
import { almacen } from '../interfaces/almacen';
import { almacenService} from '../../../almacen.service';
import { docenteService } from '../../../docente.service';
import { responsableService } from '../../../responsable.service';

@Injectable({
  providedIn: 'root'
})
export class almacenCrudService {
  create: any = almacenCreateComponent;
  edit: any = almacenEditComponent;
  assignedItems: any = almacenAssignedItemsComponent;
  assignItem: any = almacenAssignItemComponent;

  almacens: Array<almacen> = [];
  almacenSelected!: any;
  itemSelected: any;
  filteredalmacens: any[] = []
  ref!: DynamicDialogRef;
  form!: FormGroup;

  actions: MenuItem[] = [];

  constructor(
    public dialogService: DialogService,
    public messageService: MessageService,
    public confirmationService: ConfirmationService,
    public loadingService: LoadingService,
    public config: DynamicDialogConfig,
    public formBuilder: FormBuilder,
    public almacensMockService: almacenMockService,
    public almacenService: almacenService,
    public docenteService: docenteService,
    public responsableService: responsableService,
    private router: Router,
    // private cdr: ChangeDetectorRef,
  ) {
    this.menuActions();
  }

  menuActions(): void {
    this.actions = [
      {
        label: "Actualizar",
        icon: "pi pi-pencil",
        command: () => this.OnEdit(),
      },
      // {
      //   label: "Artículos asignados",
      //   icon: "pi pi-list",
      //   command: () => this.router.navigateByUrl('/almacens/articulos-asignados'),
      // },
      {
        label: "Eliminar",
        icon: "pi pi-trash",
        command: () => this.OnRemove(),
      }
    ];
  }

  reset() {
    window.location.reload();
  }

  setalmacenSelected(almacen: any): void {
    this.almacenSelected = almacen;
  }

  setItemSelected(item: any): void {
    this.itemSelected = item;
  }

  createForm(item?: almacen): FormGroup {
    const form =this.formBuilder.group({
      idalmacen: new FormControl(item?.idalmacen || '', [
      ]),
      nombre: new FormControl(item?.nombre || '', [
        Validators.required,
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
        Validators.minLength(2),
        Validators.maxLength(20),
      ]),
  });
  return form;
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
      this.almacenService.insert(formData).subscribe({
        next: () => {
          //console.log('Inserción exitosa');
          // Recarga la lista de almacens después de la inserción
          this.getalmacens();
  
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'almacen guardado correctamente',
          });
          this.form.reset();
          //console.log('Notificación de éxito mostrada');
          // Cierra el formulario después de la inserción exitosa
          this.close();
          
        },
        error: (error) => {
          this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Ha ocurrido un error al guardar al almacen'+error,
          });
        },
      });
    }
  }
  

  onUpdate(): void {
    if (this.isValidForm(this.form)) {
      this.loadingService.setHttpProgressStatus(true);
  
      // Obtener el ID del almacen que se está actualizando
      const almacenId = this.form.get('idalmacen')?.value;
  
      // Obtener los datos actualizados del formulario
      const almacenActualizado: almacen = {
        idalmacen: this.form.get('idalmacen')?.value,
        nombre: this.form.get('nombre')?.value,
        // Agrega los demás campos que puedan ser actualizados
      };
      const formData = this.form.value;
      // Llamar al servicio para actualizar el almacen
      this.almacenService.update(formData).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'almacen actualizado correctamente',
          });
  
          // Petición para obtener la lista actualizada de almacens (opcional)
          this.getalmacens();
  
          this.loadingService.setHttpProgressStatus(false);
          this.close();
        },
        error: (error) => {
          console.error('Error al actualizar almacen:', error);
          this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Ha ocurrido un error al actualizar el almacen. Por favor, inténtelo más tarde',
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

  getalmacens(): void {
    //console.log('Getalmacens');
    this.loadingService.setHttpProgressStatus(true);
    this.almacenService.read().subscribe({
      next : (emple: any) => {
       //console.log('E:', emple);
        this.almacens = emple;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.almacens = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de almacenes, por favor inténtelo más tarde" });
      }
    })
  }
  
  searchalmacens(event: any, auto?: any): void {
    if(this.almacenSelected) this.reset();

    const query = event?.query;
    this.almacensMockService.search(query).subscribe({
      next: (almacens: any) => {
        this.filteredalmacens = almacens;
      },
      error: (err: any) => {
        this.filteredalmacens = [];
      },
    })
  }

  OnCreate(): void {
    this.open(this.create, "Registrar almacen");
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
    this.open(this.edit, "Actualizar almacen");
  }

  OnRemove() {
    this.confirmationService.confirm({
      message: '¿Deseas eliminar al almacen seleccionado?',
      header: 'Eliminar almacen',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.loadingService.setHttpProgressStatus(true);
  
        // Llamar al servicio para eliminar el almacen en la base de datos
        this.almacenService.delete(this.almacenSelected.idalmacen).subscribe({
          next: () => {
            // Eliminar el almacen de la lista local
            const index = this.almacens.findIndex(emp => emp.idalmacen === this.almacenSelected.idalmacen);
            if (index !== -1) {
              this.almacens.splice(index, 1);
            }
  
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({ severity: 'success', summary: 'Exito', detail: 'Almacen eliminado correctamente' });
          },
          error: () => {
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar un almacen con opereciones realizas o con articulos asignados' });
          }
        });
      },
    });
  }
  


  open(component: any, title: string): void {
    this.ref = this.dialogService.open(component, {
      header: title,
      width: '50%',
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
    });
  }

  close(): void {
    this.ref.close();
    this.form.reset();
  }

  goBack(): void {
    this.router.navigateByUrl("/almacenes/list");
  }
}
