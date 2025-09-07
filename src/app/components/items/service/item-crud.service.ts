import { Injectable } from '@angular/core';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

import { Router } from '@angular/router';
import { ItemCreateComponent } from '../components/item-create/item-create.component';
import { ItemEditComponent } from '../components/item-edit/item-edit.component';
import { ItemDetailsComponent } from '../components/item-details/item-details.component';
import { ItemMockService } from './item-mock.service';
import { TiposMockService } from './tipos-mock.service';
import { AlmacenesMockService } from './almacenes-mock.service';
import { LoadingService } from '../../../services/loading.service';

import { HttpClient } from '@angular/common/http';
import { articulo} from '../../../articulo';
import { articuloService} from '../../../articulo.service';
import { eqcompService } from '../../../eqcomp.service';
import { actfijoService } from '../../../actfijo.service';
import { consumibleService } from '../../../consumible.service';
import { almacenService } from '../../../almacen.service';
import {  NgZone } from '@angular/core';
import { almacen } from '../../../almacen';

import { AbstractControl } from '@angular/forms';
@Injectable({
  providedIn: 'root'
})
export class ItemCrudService {
  create: any = ItemCreateComponent;
  edit: any = ItemEditComponent;
  detail: any = ItemDetailsComponent;
  tipos: any[] = [{}]
  //items: any[] = [];
  //itemSelected: any;
  typeSelected: any;
  alm: any;
  items: Array<articulo> = [];
  eqcomps: Array<articulo> = [];
  actfijos: Array<articulo> = [];
  consumibles: Array<articulo> = [];
  almacenes:  any[] = [{}]
  itemSelected!: any;
  filteredItem: any[] = []

  ref!: DynamicDialogRef;
  form!: FormGroup;

  actions: MenuItem[] = [];

  constructor(
    public dialogService: DialogService,
    public messageService: MessageService,
    public confirmationService: ConfirmationService,
    public config: DynamicDialogConfig,
    public formBuilder: FormBuilder,
    private router: Router,
    public itemsMockService: ItemMockService,
    public tiposMockService: TiposMockService,
    public almacenesMockService: AlmacenesMockService,
    public loadingService: LoadingService,
    public articuloService: articuloService,
    public eqcompService: eqcompService,
    public actfijoService: actfijoService,
    public consumibleService: consumibleService,
    private almacenService: almacenService,
    private http: HttpClient,
    private ngZone: NgZone
  ) {
    this.menuActions();
  }

  menuActions(): void {
    this.actions = [
      {
        label: "Ver detalles",
        icon: "pi pi-list",
        command: () => this.OnDetail(),
      },
      /*{
        label: "Actualizar",
        icon: "pi pi-pencil",
        command: () => this.OnEdit(),
      },
      {
        label: "Eliminar",
        icon: "pi pi-trash",
        command: () => this.OnRemove(),
      }*/
    ];
  }

  setItemSelected(item: any): void {
    this.itemSelected = item;
    this.http.get<any>('http://127.0.0.1:8000/Articulo_alm_ca/'+item.idarticulo).subscribe(data => {
      this.itemSelected.almacenamiento = data;
      });

    // Llamar a la ruta '/Articulo_e_idt_u' para obtener información de identificadores únicos
    this.http.get<any>('http://127.0.0.1:8000/Articulo_e_idt_u/'+item.idarticulo).subscribe(data => {
      this.itemSelected.identificadoresUnicos = data;
     });
     console.log(this.itemSelected);
  }

  setTypeSelected($event: any): void {
    this.typeSelected = $event?.value;
    this.form.get('nombre')?.setValue('');
    this.form.get('modeloe')?.setValue('');
    this.form.get('tipoa')?.setValue('');
    this.form.get('presentacion')?.setValue('');
    this.form.get('marca')?.setValue('');
    this.form.get('color')?.setValue('');
    this.form.get('descripcion')?.setValue('');
    this.form.get('stock')?.setValue('');
    this.form.get('stockmin')?.setValue('');
    this.form.get('stockmax')?.setValue('');
    this.setValidationForm(this.typeSelected);
  }

  setAlmacenSelected($event: any): void {
    this.alm = $event?.value;
    console.log(this.alm);
  }

  setValidationForm(type: any): void {
    const fields1 = ['modeloe'];
    const fields2 = ['tipoa'];
    const fields3 = ['presentacion'];
    if (type?.id === 1) {
      fields1.forEach((field: string) => {
        this.form.get(field)?.setValidators([Validators.required]);
        
        if(field==='modeloe'){
          this.form.get(field)?.setValidators([
            Validators.required,
            Validators.pattern(/^[a-zA-Z0-9-_áéíóúÁÉÍÓÚüÜñÑ\s]+$/),
            Validators.minLength(2),
            Validators.maxLength(20),
        ]);
        this.form.get('stock')?.clearValidators();
        this.form.get('stockmin')?.clearValidators();
        this.form.get('stockmax')?.clearValidators();

        }
       
        this.form.get(field)?.updateValueAndValidity();
      });
      fields2.forEach((field: string) => {
        this.form.get(field)?.clearValidators();
        this.form.get(field)?.updateValueAndValidity();
      });
      fields3.forEach((field: string) => {
        this.form.get(field)?.clearValidators();
        this.form.get(field)?.updateValueAndValidity();
      });
      this.form.get('stock')?.updateValueAndValidity();
      this.form.get('stockmin')?.updateValueAndValidity();
      this.form.get('stockmax')?.updateValueAndValidity();
      this.form.get('stockmax')?.setValidators([
        Validators.required,
          Validators.pattern(/[0-9]+/),
          this.stockMinMaxValidator.bind(this)
      ]);
      this.form.get('stock')?.setValidators([
        Validators.required,
          Validators.pattern(/[0-9]+/),
          this.stockMensmaxValidator.bind(this),
          this.stockMsmValidator.bind(this),
      ]);

      this.form.get('stockmax')?.updateValueAndValidity();
      this.form.get('stock')?.updateValueAndValidity();      

      return;
    }
    if (type?.id === 2) {
      fields2.forEach((field: string) => {
        this.form.get(field)?.setValidators([Validators.required]);
        if(field==='tipoa'){
          this.form.get(field)?.setValidators([
            Validators.required,
            Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
            Validators.minLength(2),
            Validators.maxLength(20),
        ]);
        }
        this.form.get(field)?.updateValueAndValidity();
      });
      fields1.forEach((field: string) => {
        this.form.get(field)?.clearValidators();
        this.form.get(field)?.updateValueAndValidity();
      });
      fields3.forEach((field: string) => {
        this.form.get(field)?.clearValidators();
        this.form.get(field)?.updateValueAndValidity();
      });
      this.form.get('stock')?.updateValueAndValidity();
      this.form.get('stockmin')?.updateValueAndValidity();
      this.form.get('stockmax')?.updateValueAndValidity();
      this.form.get('stockmax')?.setValidators([
        Validators.required,
          Validators.pattern(/[0-9]+/),
          this.stockMinMaxValidator.bind(this)
      ]);
      this.form.get('stock')?.setValidators([
        Validators.required,
          Validators.pattern(/[0-9]+/),
          this.stockMensmaxValidator.bind(this),
          this.stockMsmValidator.bind(this),
      ]);

      this.form.get('stockmax')?.updateValueAndValidity();
      this.form.get('stock')?.updateValueAndValidity();      

      return;
    }
    if (type?.id === 3) {
      fields3.forEach((field: string) => {
        this.form.get(field)?.setValidators([Validators.required]);
        if(field==='presentacion'){
          this.form.get(field)?.setValidators([
            Validators.required,
            Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
            Validators.minLength(2),
            Validators.maxLength(20),
        ]);
        }
        this.form.get(field)?.updateValueAndValidity();
      });
      fields1.forEach((field: string) => {
        this.form.get(field)?.clearValidators();
        this.form.get(field)?.updateValueAndValidity();
      });
      fields2.forEach((field: string) => {
        this.form.get(field)?.clearValidators();
        this.form.get(field)?.updateValueAndValidity();
      });
      this.form.get('stockmax')?.setValidators([
        Validators.required,
          Validators.pattern(/[0-9]+/),
          this.stockMinMaxValidator.bind(this)
      ]);
      this.form.get('stock')?.setValidators([
        Validators.required,
          Validators.pattern(/[0-9]+/),
          this.stockMensmaxValidator.bind(this),
          this.stockMsmValidator.bind(this),
      ]);

      this.form.get('stockmax')?.updateValueAndValidity();
      this.form.get('stock')?.updateValueAndValidity();      

      return;
    }
    
    
    
    
  }

  createForm(item?: articulo): FormGroup {
    //console.log(item?.idarticulol);
    const form = this.formBuilder.group({
      idarticulo: new FormControl(item?.idarticulol || '', [
      ]),
      tipo: new FormControl('', [
        Validators.required,
      ]),
      tipo1: new FormControl('', [
 
      ]),

      nombre: new FormControl(item?.nombre || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(30),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
      ]),
      marca: new FormControl(item?.marca || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/^[0-9a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
      ]),
      color: new FormControl(item?.color || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/),
      ]),
      descripcion: new FormControl(item?.descripcion || '', [
        Validators.required,
        Validators.maxLength(300),
      ]),
      stock: new FormControl(item?.stock || 1, [
       // Validators.required,
        //Validators.pattern(/[0-9]+/),
      ]),
      stockmin: new FormControl(item?.stockmin || 1, [
       // Validators.required,
        //Validators.pattern(/[0-9]+/),
      ]),
      stockmax: new FormControl(item?.stockmax || 1, [
        //Validators.required,
       // Validators.pattern(/[0-9]+/),
        
      ]),
      modeloe: new FormControl(item?.modeloe || '', [
      ]),
      tipoa: new FormControl(item?.modeloa || '', [

      ]),
      presentacion: new FormControl(item?.presentacion || '', [

      ]),
      noinventarioe: new FormControl('', [
      ]),
      seriee: new FormControl('', [
      ]),
      noinventarioa: new FormControl( '', [
      ]),
      numerosInventarioe: [[]],
      numerosInventarioa: [[]],
      numerosSerie: [[]],
      numerosInventarioeD: [[]],
      numerosInventarioaD: [[]],
      numerosSerieD: [[]]
  
    });
    const tipoart = item?.tipo as string; 
    //console.log('tipo arta:', tipoart);
   
    if(tipoart==='Equipo de cómputo'){
      this.typeSelected={ id: 1 ,tipo: "Equipo de cómputo" };
    }
    if(tipoart==='Activo fijo'){
      this.typeSelected={ id: 2 ,tipo: "Activo fijo" };
    }
    if(tipoart==='Consumible'){
      this.typeSelected={ id: 3 ,tipo: "Consumible" };
    }
  /*  const alma = item?.nombrealmacen ; 
    const idalma = item?.idalmacen ; 
    this.alm = {idalmacen:idalma, nombre:alma} ;
    console.log();
*/

    
    this.ngZone.run(() => {
      form.get('tipo')?.setValue(this.typeSelected);
     
    });

    return form;
  }
  stockMinMaxValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const stockmax = control.value;
    const stockmin = this.form.get('stockmin')?.value;

    if (stockmin !== '' && stockmax !== '' && Number(stockmax) < Number(stockmin)) {
      return { 'stockMinMaxError': true };
    }

    return null;
  }
  stockMsmValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const stock = control.value;
    const stockmin = this.form.get('stockmin')?.value;

    if (stockmin !== '' && stock !== '' && Number(stock) < Number(stockmin)) {
      return { 'stockMsmError': true };
    }

    return null;
  }
  
  stockMensmaxValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const stock = control.value;
    const stockmax = this.form.get('stockmax')?.value;

    if (stockmax !== '' && stock !== '' && Number(stock) > Number(stockmax)) {
      return { 'stockMensmaxError': true };
    }

    return null;
  }

  
  setForm(form: FormGroup): void {
    this.form = form;
  }

  async onSave(): Promise<number> {
    let valor = -1;
    if (this.isValidForm(this.form)) {
      // Petición para guardar la información
      this.loadingService.setHttpProgressStatus(true);
      // Obtén los valores del formulario
      const formData = this.form.value;
      // Obtén el idalmacen seleccionado
      console.log('>>>' + this.form.value);
  
      try {
        await new Promise<void>((resolve, reject) => {
          this.articuloService.insert(formData).subscribe({
            next: () => {
              this.messageService.add({
                severity: 'success',
                summary: 'Éxito',
                detail: 'Articulo guardado correctamente',
              });
              this.form.reset();
              //console.log('Notificación de éxito mostrada');
              // Cierra el formulario después de la inserción exitosa
              this.close();
              this.loadingService.setHttpProgressStatus(false);
              valor = 0;
            },
            error: (error) => {
              this.loadingService.setHttpProgressStatus(false);
              // Si hay un error de violación de clave única
              if (error.error.message.includes('Unique violation')) {
                // Extraer el identificador del inventario o serie que está duplicado
                const mensajeError = error.error.message;
                const inicio = mensajeError.indexOf('=(') + 2;
                const fin = mensajeError.indexOf(').');
                const identificadorDuplicado = mensajeError.substring(inicio, fin);
  
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: `El identificador o numero de serie '${identificadorDuplicado}' ya está en uso. Por favor, elija otro.`,
                });
              } else if (error.error.message.includes('Ya existe un artículo con esta información. Puede agregar un nuevo número de inventario al artículo existente.')) {
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'Ya existe un artículo con esta información. Puede agregar un nuevo número de inventario al artículo existente desde el apartado: Inventario >> Registrar numero de inventario a articulo.',
                });
              } else {
                // Si ninguno de los mensajes de validación personalizados coincide, muestra un mensaje genérico
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'Ha ocurrido un error al editar el artículo. Por favor, inténtelo de nuevo más tarde.',
                });
              }
            },
          });
        });
      } catch (error) {
        console.error('Error al actualizar el artículo:', error);
        valor = -1;
      }
    }
    return valor;
  }
  

  

  async onUpdate(): Promise<number> {
    let valor = -1;
    if (this.isValidForm(this.form)) {
        this.loadingService.setHttpProgressStatus(true);
        const formData = this.form.value;
        const idAlmacenSeleccionado = this.form.get('almacen')?.value?.idalmacen;
        formData.idalmacen = idAlmacenSeleccionado;

        try {
            await new Promise<void>((resolve, reject) => {
                this.articuloService.update(formData).subscribe({
                    next: () => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Exito',
                            detail: 'Articulo actualizado correctamente',
                        });
                        this.loadingService.setHttpProgressStatus(false);
                        valor = 0;
                        resolve();
                    },
                    error: (error) => {
                        this.loadingService.setHttpProgressStatus(false);
                        if (error.error.message.includes('Unique violation')) {
                            const mensajeError = error.error.message;
                            const inicio = mensajeError.indexOf('=(') + 2;
                            const fin = mensajeError.indexOf(').');
                            const identificadorDuplicado = mensajeError.substring(inicio, fin);
                            
                            this.messageService.add({
                                severity: 'error',
                                summary: 'Error',
                                detail: `El identificador o numero de serie  '${identificadorDuplicado}' ya está en uso. Por favor, elija otro.`,
                            });
                        } else if (error.error.message.includes('Foreign key violation')) { 
                            this.messageService.add({
                                severity: 'error',
                                summary: 'Error',
                                detail: 'El identificador que se quiere eliminar ya ha sido usado para registrar operaciones(Asignacion,Prestamos) por lo que no se puede eliminar vuelva a intentarlo con un identificador diferente',
                            });
                        }else  { 
                          this.messageService.add({
                              severity: 'error',
                              summary: 'Error',
                              detail: 'Ha ocurrido un error al guardar el artículo. Por favor, inténtelo de nuevo más tarde.',
                          });
                      }
                        
                        valor = 1;
                        resolve();
                    },
                });
            });
        } catch (error) {
            console.error('Error al actualizar el artículo:', error);
            valor = -1;
        }
    }
    return valor;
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

  getItems(): void {
    //console.log('GetEmpleados');
    this.loadingService.setHttpProgressStatus(true);
    this.articuloService.read().subscribe({
      next : (arti: any) => {
       //console.log('E:', emple);
        this.items = arti;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.items = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }

  geteqcomps(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.articuloService.readeqcomps().subscribe({
      next : (arti: any) => {
       //console.log('E:', emple);
        this.eqcomps = arti;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.eqcomps = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }

  getactfijos(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.articuloService.readactfijos().subscribe({
      next : (arti: any) => {
       //console.log('E:', emple);
        this.actfijos = arti;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.actfijos = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }

  getconsumibles(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.articuloService.readconsumibles().subscribe({
      next : (arti: any) => {
       //console.log('E:', emple);
        this.consumibles = arti;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (error) => {
        this.consumibles = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de empleados, por favor inténtelo más tarde" });
      }
    })
  }

  getTipos(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.tiposMockService.getAll().subscribe({
      next: (tipos: any) => {
        this.tipos = tipos;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: () => {
        this.tipos = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ah ocurrido un error al obtener la lista de los tipos, por favor intentelo más tarde " });
      }
    })
  }

  getAlmacenes(): void {
    this.loadingService.setHttpProgressStatus(true);
    this.almacenService.read().subscribe({
      next: (almacenes: any) => {
        this.almacenes = almacenes;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: () => {
        this.almacenes = [];
        this.loadingService.setHttpProgressStatus(false);
        this.messageService.add({ severity: "error", summary: "Error", detail: "Ha ocurrido un error al obtener la lista de almacenes, por favor inténtelo más tarde" });
      }
    });
  }
  

  OnCreate(): void {
    this.open(this.create, "Agregar");
  }

  OnDetail(): void {
    this.open(this.detail, "Detalles del artículo");
  }

  OnEdit(): void {
    this.open(this.edit, "Actualizar");
  }

  OnRemove() {
    this.confirmationService.confirm({
      message: '¿Deseas eliminar al artículo seleccionado?',
      header: 'Eliminar artículo',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.loadingService.setHttpProgressStatus(false);
  
        // Llamar al servicio para eliminar el empleado en la base de datos
        this.articuloService.delete(this.itemSelected.idarticulo).subscribe({
          next: () => {
            // Eliminar el empleado de la lista local
            const index = this.items.findIndex(item => item.idarticulo === this.itemSelected.idarticulo);
            if (index !== -1) {
              this.items.splice(index, 1);
            }
  
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({ severity: 'success', summary: 'Exito', detail: 'Articulo eliminado correctamente' });
            //this.getItems();
            this.form.reset();
          },
          error: () => {
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se puede eliminar un articulo con operaciones(entrada,salida o asignacion) registradas' });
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
    this.ref?.close();
    this.form.reset();
    this.typeSelected = undefined;
    this.alm = undefined;
  }
}
