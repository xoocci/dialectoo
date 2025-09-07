import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ItemCrudService } from '../../service/item-crud.service';
import { FormGroup,FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import {  MessageService } from 'primeng/api';
import { articuloService} from '../../../../articulo.service';
import { LoadingService } from '../../../../services/loading.service';

@Component({
  selector: 'app-item-create',
  templateUrl: './item-create.component.html',
  styleUrls: ['./item-create.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ItemCreateComponent implements OnInit {
  form!: FormGroup;
  type: boolean = false;
 public numerosInventarioe: string[] = [];
 public series: string[] = [];
 public numerosInventarioa: string[] = [];
 public NSex: any[] = [];
 public NIex: any[] = [];

 
  constructor(
    public messageService: MessageService,
    public crudService: ItemCrudService, 
    private activatedroute: ActivatedRoute,
    public router: Router,
    public articuloService: articuloService,
    public loadingService: LoadingService,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.form = crudService.createForm();
    crudService.setForm(this.form);
    crudService.getTipos();
    crudService.getAlmacenes();
  }
  ngOnInit(): void {
    this.activatedroute.data.subscribe(data => this.type = data?.type);
    this.form.get('almacen')?.disable();
    this.form.get('nombre')?.disable();
    this.form.get('seriee')?.disable();
    this.form.get('modeloe')?.disable();
    this.form.get('modeloa')?.disable();
    this.form.get('presentacion')?.disable();
    this.form.get('marca')?.disable();
    this.form.get('color')?.disable();
    this.form.get('descripcion')?.disable();
    this.form.get('stock')?.disable();
    this.form.get('stockmin')?.disable();
    this.form.get('stockmax')?.disable();
    this.form.get('noinventarioe')?.disable();
    this.form.get('seriee')?.disable();
    this.form.get('noinventarioa')?.disable();
    this.bdc();
    this.form.get('tipo')?.enable();
    this.obtenerNsyNi();
    console.log(this.NIex);
    console.log('<<<>>>');
    console.log(this.NSex);
  }

  bdc() {
    this.form.get('tipo')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('nombre')?.enable(); // Desbloquear el campo de apellido materno cuando el apellido paterno tenga un valor
      }else{
        this.form.get('nombre')?.disable();
        this.form.get('modeloe')?.disable();
        this.form.get('tipoa')?.disable();
        this.form.get('presentacion')?.disable();
        this.form.get('marca')?.disable();
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });

    this.form.get('nombre')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('modeloe')?.enable(); 
        this.form.get('tipoa')?.enable();
        this.form.get('presentacion')?.enable();
      }else{
        this.form.get('modeloe')?.disable();
        this.form.get('tipoa')?.disable();
        this.form.get('presentacion')?.disable();
        this.form.get('marca')?.disable();
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });
   
    this.form.get('presentacion')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('marca')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('marca')?.disable();
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });

    this.form.get('tipoa')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('marca')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('marca')?.disable();
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });

    this.form.get('modeloe')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('marca')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('marca')?.disable();
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });

    this.form.get('marca')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('color')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });
    this.form.get('color')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('descripcion')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });
    this.form.get('descripcion')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('stock')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });
    
    this.form.get('stock')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('stockmin')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('stockmin')?.disable();
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });
    this.form.get('stockmin')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('stockmax')?.enable(); // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('stockmax')?.disable();
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });
    this.form.get('stockmax')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('noinventarioe')?.enable(); 
        this.form.get('noinventarioa')?.enable(); 
        this.form.get('seriee')?.enable();
        // Desbloquear el campo de email cuando el apellido materno tenga un valor
      }else{
        this.form.get('noinventarioe')?.disable();
        this.form.get('seriee')?.disable();
        this.form.get('noinventarioa')?.disable();
      }
    });

    // Continuar con los demás campos según el flujo deseado
  }
  obtenerNsyNi()
  {
    this.loadingService.setHttpProgressStatus(true);
    this.articuloService.cargarNS().subscribe({
      next: (response: any) => {
        console.log("response");
        // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
        this.NSex = response;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (err: any) => {
        this.loadingService.setHttpProgressStatus(false);
        this.NSex = [];
      },
    });
    this.articuloService.cargarNI().subscribe({
      next: (response: any) => {
        console.log(response);
        // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
        this.NIex = response;
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (err: any) => {
        this.loadingService.setHttpProgressStatus(false);
        this.NIex = [];
      },
    });
    
  }
    
  agregarIdentificadoresList(){

    
    const noinventarioeValue = this.form.get('noinventarioe')?.value;
    const serieeValue = this.form.get('seriee')?.value;
    if (!noinventarioeValue || !serieeValue) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El numero de inventario y el numero de serie no deben estar vacios',
      });
      return;
    }
    const numeroInventario = this.form.get('noinventarioe')?.value;
const serie = this.form.get('seriee')?.value;

// Verificar si numeroInventario está en this.NIex
let encontradoNIex = false;
for (var i=0;i < this.NIex.length;i++) {
  console.log(this.NIex[i] +'---'+numeroInventario);
    if (this.NIex[i].identificador_articulo === numeroInventario) {
        encontradoNIex = true;
        break;
    }
}

// Verificar si serie está en this.NSex
let encontradoNSex = false;
for (const item of this.NSex) {
  console.log(item?.numero_serie);
    if (item?.numero_serie === serie) {
        encontradoNSex = true;
        break;
    }
}

if (encontradoNIex) {
    this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El No. inventario'+(this.form.get('noinventarioe')?.value?this.form.get('noinventarioe')?.value:this.form.get('noinventarioa')?.value)+' ya está en uso. Por favor, elija otro.',
    });
    return;
}

if (encontradoNSex) {
    this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El numero  de serie '+(this.form.get('seriee')?.value)+' ya está en uso. Por favor, elija otro.',
    });
    return;
}
  
   const res= this.agregarNumeroInventarioe();
    if(res===1) this.agregarSerie();
   
  }
  agregarNumeroInventarioe():number {
    const numeroInventario = this.form.get('noinventarioe')?.value;
    
    if (numeroInventario && !this.numerosInventarioe.includes(numeroInventario) && this.numerosInventarioe.length < this.form.get('stock')?.value ) {
      this.numerosInventarioe.push(numeroInventario);
      this.form.get('numerosInventarioe')?.setValue(this.numerosInventarioe);
      //this.form.get('noinventarioe')?.reset(); 
      return 1;
    } else if(!numeroInventario){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Escriba un número de inventario',
      });
      return 0;
    } else if(this.numerosInventarioe.length === this.form.get('stock')?.value ){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No es posible agregar mas numeros de inventarios',
      });
      return 0;
    }
    else if(this.numerosInventarioe.includes(numeroInventario) ){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El número de inventario ya existe en la lista.',
      });
      return 0;
    }
    return 0;
  }

agregarNumeroInventarioa() {
  const numeroInventario = this.form.get('noinventarioa')?.value;
  // Verificar si numeroInventario está en this.NIex
  let encontradoNIex = false;
  for (var i=0;i < this.NIex.length;i++) {
    console.log(this.NIex[i] +'---'+numeroInventario);
      if (this.NIex[i].identificador_articulo === numeroInventario) {
          encontradoNIex = true;
          break;
      }
  }
  // Verificar si serie está en this.NSex
  if (encontradoNIex) {
      this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'El No. inventario'+(this.form.get('noinventarioe')?.value?this.form.get('noinventarioe')?.value:this.form.get('noinventarioa')?.value)+' ya está en uso. Por favor, elija otro.',
      });
      return;
  }
    
  
  if (numeroInventario && !this.numerosInventarioa.includes(numeroInventario) && this.numerosInventarioa.length < this.form.get('stock')?.value ) {
    this.numerosInventarioa.push(numeroInventario);
    this.form.get('numerosInventarioa')?.setValue(this.numerosInventarioa);
    this.form.get('noinventarioa')?.reset(); // Limpiar el campo después de agregar
  } else if(!numeroInventario){
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Escriba un número de inventario',
    });
  } else if(this.numerosInventarioa.length === this.form.get('stock')?.value ){
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'No es posible agregar mas numeros de inventarios',
    });
  }
  else if(this.numerosInventarioa.includes(numeroInventario) ){
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'El número de inventario ya existe en la lista.',
    });
  }
}

agregarSerie() {
    const serie = this.form.get('seriee')?.value;
    const numerosSerie = this.form.get('numerosSerie')?.value;
    if (serie  && !this.series.includes(serie) && this.series.length < this.form.get('stock')?.value ) {
        this.series.push(serie);
        this.form.get('numerosSerie')?.setValue(this.series);
        this.form.get('seriee')?.reset(); // Limpiar el campo después de agregar
        this.form.get('noinventarioe')?.reset();
    }else if(!serie){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Escriba un número de serie',
      });
    }else if(this.series.length === this.form.get('stock')?.value ){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No es posible agregar mas números de serie',
      });
    }
    else if(this.series.includes(serie) ){
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El número de serie ya existe en la lista.',
      });
      const index = this.series.length;
      this.eliminarNumeroInventarioe(index);
    }
}
eliminarIdentificadoresList(index: number){
  this.eliminarNumeroInventarioe(index);
  this.eliminarNumeroSerie(index);
}
eliminarNumeroInventarioe(index: number) {
  this.numerosInventarioe.splice(index, 1);
  this.form.get('numerosInventarioe')?.setValue(this.numerosInventarioe);
}
eliminarNumeroSerie(index: number) {
  this.series.splice(index, 1);
  this.form.get('numerosSerie')?.setValue(this.series);
}
eliminarNumeroInventarioa(index: number) {
  this.numerosInventarioa.splice(index, 1);
  this.form.get('numerosInventarioa')?.setValue(this.numerosInventarioa);
}
  async onSave(): Promise<void> {
    //console.log(this.form.get('tipo')?.value);
    if( this.form.get('tipo')?.value.tipo==='Equipo de cómputo'){
          if (this.numerosInventarioe.length !== this.form.get('stock')?.value) {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Debe proporcionar '+this.form.get('stock')?.value+' numeros de inventario y de serie',
            });
            return; 
          }
          if (this.series.length !== this.form.get('stock')?.value) {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Debe proporcionar '+this.form.get('stock')?.value+' numeros de serie.',
            });
            return; 
          }
    }
    if( this.form.get('tipo')?.value.tipo==='Activo fijo'){
        if (this.numerosInventarioa.length !== this.form.get('stock')?.value) {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Debe proporcionar '+this.form.get('stock')?.value+' numeros de inventario',
          });
          return; // Detener el proceso si no coincide
        }
      }
    var res=this.crudService.onSave();
    console.log('gh'+ await res);
    if(await res===0){
      this.numerosInventarioe = [];
      this.series = [];
      this.numerosInventarioa = [];
     // this.obtenerNsyNi();
    }
  }
  setTypeSelected($event: any): void {
    this.numerosInventarioe = [];
    this.series = [];
    this.numerosInventarioa = [];
    this.crudService.setTypeSelected($event);
    this.obtenerNsyNi();
  }
}