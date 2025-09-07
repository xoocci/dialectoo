import { Component, ViewEncapsulation, OnInit } from '@angular/core';
import { ItemCrudService } from '../../service/item-crud.service';
import { FormGroup,FormControl,AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Message, MessageService } from 'primeng/api';
import { articuloService} from '../../../../articulo.service';

@Component({
  selector: 'app-item-edit',
  templateUrl: 'item-insert-ninv.component.html',
  styleUrls: ['./item-insert-ninv.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ItemInsertNinvComponent implements OnInit {
  form!: FormGroup;
  valtipo!:string;
  public numerosInventarioe: string[] = [];
  public series: string[] = [];
  public numerosInventarioa: string[] = [];


  public numerosInventarioeD: string[] = [];
  public seriesD: string[] = [];
  public numerosInventarioaD: string[] = [];

  public numerosInventarioeE: string[] = [];
  public seriesE: string[] = [];
  public numerosInventarioaE: string[] = [];

  searching: boolean = false;
  searchingEmployee: boolean = false;
  filteredItems: any[] = [];
  filteredEmployees: any[] = [];
  employeeSelected: any = undefined;
  itemSelected: any = undefined;
  noStockMessage: boolean = false;
  message: Message[] = [];
  identificadores_articulo: any[] = [];
  formAssignItem!: FormGroup;
  tipoArticuloSeleccionado: string | undefined;
  nombreResponsable: string = '';
  idresponsable!: number ;
  almacenes: any[] = [];
  identificadores: any[] = [];

  stockAct !:number;
  stockNuevo!:number;

  constructor(
    public crudService: ItemCrudService, 
    private router: Router,
    public articuloService: articuloService,
    public messageService: MessageService,) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    console.log(crudService.itemSelected);
    this.form = crudService.createForm(crudService.itemSelected);
    crudService.getTipos();
    crudService.getAlmacenes();
    crudService.setForm(this.form);
    //crudService.setTypeSelected({ value: crudService.itemSelected.tipo });
    //crudService.setAlmacenSelected({ idalmacen : crudService.itemSelected.idalmacen, nombre : crudService.itemSelected.nombrealmacen });
    // this.form.get('almacen')?.setValue({ idalmacen : crudService.itemSelected.idalmacen, nombre : crudService.itemSelected.nombrealmacen });
    //console.log({ idalmacen: crudService.itemSelected.idalmacen, nombre: crudService.itemSelected.nombrealmacen });
    //console.log(crudService.itemSelected.nombrealmacen);
  }
  ngOnInit(): void {
    
    const tipoart = this.form.get('tipo');
    tipoart?.disable();
   
    this.form.get('modeloe')?.disable();
        this.form.get('tipoa')?.disable();
        this.form.get('presentacion')?.disable();
        this.form.get('marca')?.disable();
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
       this.form.get('stockmax')?.disable();
   // this.valtipo=tipoart?.value.tipo as string;
    this.bdc();
  }
  onSelectItem(event: any): void {
    this.itemSelected = event;
    this.crudService.itemSelected= event;
    this.tipoArticuloSeleccionado = this.itemSelected?.tipo_articulo // Asegúrate de tener un campo 'tipo' en tu objeto 'itemSelected'
    console.log(this.itemSelected);
    this.stockAct=this.itemSelected.stock;

    let tipoAsignado: number;
    tipoAsignado = 0;
    if (this.tipoArticuloSeleccionado === 'Equipo de cómputo' ) {
      tipoAsignado = 1;

          if((this.stockNuevo < this.stockAct)){
            for (let i = 0; i < this.itemSelected.identificadores_articulo_comp.length; i++) {
              const item = this.itemSelected.identificadores_articulo_comp[i];
              if (item.estado === 'Disponible') {
                  this.numerosInventarioeD.push(item.identificador_articulo);
                  this.seriesD.push(item.numero_serie);
              }
          }
      }  
      
    } else   if ( this.tipoArticuloSeleccionado === 'Activo fijo') {
      tipoAsignado = 2;
      if((this.stockNuevo < this.stockAct)){
        for (let i = 0; i < this.itemSelected.identificadores_articulo_comp.length; i++) {
          const item = this.itemSelected.identificadores_articulo_comp[i];
          if (item.estado === 'Disponible') {
              this.numerosInventarioaD.push(item.identificador_articulo);
          }
      }
    }
      
    }else if (this.tipoArticuloSeleccionado === 'Consumible') {
      tipoAsignado = 3;
    } 
    //console.log('onSelNUMA:'+tipoAsignado);
    this.form.patchValue({
      idarticulo: this.itemSelected.idarticulo,
      nombre: this.itemSelected.nombre,
      marca: this.itemSelected.marca,
      color: this.itemSelected.color, 
      descripcion: this.itemSelected.descripcion,
      stock: 0,
      stockmin: this.itemSelected.stockmin,
      stockmax: this.itemSelected.stockmax,
      tipo: {id:tipoAsignado,tipo:this.itemSelected.tipo_articulo}, 
      modeloe: this.itemSelected.modelo,
      tipoa: this.itemSelected.tipo,
      presentacion: this.itemSelected.presentacion,
    });
    this.stockAct=this.itemSelected.stock;
    this.almacenes = this.itemSelected?.almacen_articulo;
    this.identificadores = this.itemSelected?.identificadores_articulo;
    this.crudService.typeSelected= {id:tipoAsignado,tipo:this.itemSelected.tipo_articulo};
    //console.log(this.almacenes);
  }
  change(event: any): void {
    this.noStockMessage = (event && (event.value > this.itemSelected.stock));
  }
  onChangeVS(event: any): void {
    const valcha = event;
    console.log(event);
    this.stockNuevo=this.stockAct+valcha;
  }
  searchItems(event: any): void {
    const query = event?.query;
    this.articuloService.search111CC(query).subscribe({
      next: (articles: any) => {
        this.form.reset();
        this.almacenes=[];
        this.identificadores=[];
        this.filteredItems = articles;
        this.numerosInventarioe = [];
        this.series = [];
        this.numerosInventarioa = [];
        this.numerosInventarioeD = [];
        this.seriesD = [];
        this.numerosInventarioaD = [];
        this.numerosInventarioeE = [];
        this.seriesE = [];
        this.numerosInventarioaE = [];
        this.stockAct=0;
        this.stockNuevo=-1;
      },
      error: (err: any) => {
        this.filteredItems = [];
      },
    });
  }
  bdc() {
    
    this.form.get('nombre')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('modeloe')?.enable(); 
        this.form.get('presentacion')?.enable();
        this.form.get('tipoa')?.enable();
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
      }
    });

    

    

 
     this.form.get('tipoa')?.valueChanges.subscribe(value => {
       if (value) {
         this.form.get('marca')?.enable(); 
       }else{
         //this.form.get('marca')?.disable();
         //this.form.get('color')?.disable();
        // this.form.get('descripcion')?.disable();
        // this.form.get('stock')?.disable();
         //this.form.get('stockmin')?.disable();
       // this.form.get('stockmax')?.disable();
       }
     });

     
    this.form.get('modeloe')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('marca')?.enable(); 
      }else{
        //this.form.get('marca')?.disable();
        //this.form.get('color')?.disable();
        //this.form.get('descripcion')?.disable();
        //this.form.get('stock')?.disable();
       // this.form.get('stockmin')?.disable();
       //this.form.get('stockmax')?.disable();
      }
    });

    this.form.get('presentacion')?.valueChanges.subscribe(value => {
     console.log(value);
     if (value) {
       this.form.get('marca')?.enable(); 
     }else{
       //this.form.get('marca')?.disable();
       //this.form.get('color')?.disable();
      // this.form.get('descripcion')?.disable();
       //this.form.get('stock')?.disable();
       //this.form.get('stockmin')?.disable();
      //this.form.get('stockmax')?.disable();
     }
   });      
    
    this.form.get('marca')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('color')?.enable(); 
      }else{
        this.form.get('color')?.disable();
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
       this.form.get('stockmax')?.disable();
      }
    });
    
    this.form.get('color')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('descripcion')?.enable(); 
      }else{
        this.form.get('descripcion')?.disable();
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
       this.form.get('stockmax')?.disable();
      }
    });

    this.form.get('descripcion')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('stock')?.enable(); 
      }else{
        this.form.get('stock')?.disable();
        this.form.get('stockmin')?.disable();
       this.form.get('stockmax')?.disable();
      }
    });

    this.form.get('stock')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('stockmin')?.enable(); 
      }else{
        this.form.get('stockmin')?.disable();
       this.form.get('stockmax')?.disable();
      }
    });

    this.form.get('stockmin')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('stockmax')?.enable(); 
      }else{
       this.form.get('stockmax')?.disable();
      }
    });
   
    // Continuar con los demás campos según el flujo deseado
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
  
   const res= this.agregarNumeroInventarioe();
    if(res===1) this.agregarSerie();
   
  }
  agregarNumeroInventarioe():number {
    const numeroInventario = this.form.get('noinventarioe')?.value;
    
    if (numeroInventario && !this.numerosInventarioe.includes(numeroInventario) && this.numerosInventarioe.length < (this.stockNuevo - this.stockAct) ) {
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
    } else if(this.numerosInventarioe.length === (this.stockNuevo - this.stockAct) ){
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
  if (numeroInventario && !this.numerosInventarioa.includes(numeroInventario) && this.numerosInventarioa.length < (this.stockNuevo - this.stockAct) ) {
    this.numerosInventarioa.push(numeroInventario);
    this.form.get('numerosInventarioa')?.setValue(this.numerosInventarioa);
    this.form.get('noinventarioa')?.reset(); // Limpiar el campo después de agregar
  } else if(!numeroInventario){
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Escriba un número de inventario',
    });
  } else if(this.numerosInventarioa.length === (this.stockNuevo - this.stockAct) ){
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
    if (serie  && !this.series.includes(serie) && this.series.length < (this.stockNuevo - this.stockAct) ) {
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
    }else if(this.series.length === (this.stockNuevo - this.stockAct) ){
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

eliminarIdentificadoresListD(index: number){
  this.eliminarNumeroInventarioeD(index);
  this.eliminarNumeroSerieD(index);
  this.stockAct=this.stockAct-1;
}
eliminarNumeroInventarioeD(index: number) {
  const numeroInventarioEliminado = this.numerosInventarioeD.splice(index, 1)[0]; 
  this.numerosInventarioeE.push(numeroInventarioEliminado); 
  this.form.get('numerosInventarioeD')?.setValue(this.numerosInventarioeE); 
  this.messageService.add({
    severity: 'info',
    summary: 'Informacion',
    detail: 'El numero de inventario '+(numeroInventarioEliminado) +' se ha eliminado.',
  });
 // console.log(this.form.get('numerosInventarioeD')?.value);
}

eliminarNumeroSerieD(index: number) {
  const numeroSerieEliminado = this.seriesD.splice(index, 1)[0];
  this.seriesE.push(numeroSerieEliminado); 
  this.form.get('numerosSerieD')?.setValue(this.seriesE);
  this.messageService.add({
    severity: 'info',
    summary: 'Informacion',
    detail: 'El numero de serie '+(numeroSerieEliminado) +' se ha eliminado.',
  });
}
eliminarNumeroInventarioaD(index: number) {
  const numeroInventarioEliminado = this.numerosInventarioaD.splice(index, 1)[0];
  this.numerosInventarioaE.push(numeroInventarioEliminado); 
  this.form.get('numerosInventarioaD')?.setValue(this.numerosInventarioaE);
  this.stockAct=this.stockAct-1;
  this.messageService.add({
    severity: 'info',
    summary: 'Informacion',
    detail: 'El numero de inventario '+(numeroInventarioEliminado) +' se ha eliminado.',
  });
}


  async onUpdate(): Promise<void> {
    if( this.form.get('tipo')?.value.tipo==='Equipo de cómputo'){
      if ( (this.stockNuevo > this.stockAct) && this.numerosInventarioe.length !==  (this.stockNuevo - this.stockAct)) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Se deben proporcionar '+(this.stockNuevo - this.stockAct) +' nuevos numeros de inventario.',
        });
        return; 
      }
      if ((this.stockNuevo > this.stockAct) && this.series.length !==  (this.stockNuevo - this.stockAct)) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Se deben proporcionar '+(this.stockNuevo - this.stockAct) +' nuevos numeros de serie.',
        });
        return; 
      }
      if ( (this.stockNuevo < this.stockAct) && this.numerosInventarioeE.length !==  ( this.stockAct - this.stockNuevo)) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Se deben eliminar '+(this.stockAct - this.stockNuevo) +'  numeros de inventario.',
        });
        return; 
      }
      if ((this.stockNuevo < this.stockAct) && this.series.length !==  ( this.stockAct - this.stockNuevo)) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Se deben eliminar '+( this.stockAct - this.stockNuevo) +' numeros de serie.',
        });
        return; 
      }
}
if( this.form.get('tipo')?.value.tipo==='Activo fijo'){
    if ((this.stockNuevo > this.stockAct) && this.numerosInventarioa.length !==  (this.stockNuevo - this.stockAct)) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail:'Se deben proporcionar '+(this.stockNuevo - this.stockAct) +' nuevos numeros de inventario.',
      });
      return; // Detener el proceso si no coincide
    }
    if ((this.stockNuevo < this.stockAct) && this.numerosInventarioa.length !==  (this.stockAct - this.stockNuevo)) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail:'Se deben eliminar '+(this.stockAct - this.stockNuevo) +' numeros de inventario.',
      });
      return; // Detener el proceso si no coincide
    }
  }
  this.form.get('stock')?.setValue(this.stockNuevo);
var res=this.crudService.onUpdate();
this.form.get('stock')?.setValue(this.stockNuevo-this.stockAct*2);
/*
this.messageService.add({
  severity: 'info',
  summary: 'Informacion',
  detail:(await res).valueOf+' val res'+ (this.stockNuevo-this.stockAct*2),
});
*/


console.log((await res).valueOf+' val res');
if(await res===0){
  this.crudService.form.reset();
  this.numerosInventarioe = [];
  this.series = [];
  this.numerosInventarioa = [];
  this.numerosInventarioeD = [];
  this.seriesD = [];
  this.numerosInventarioaD = [];
  this.numerosInventarioeE = [];
  this.seriesE = [];
  this.numerosInventarioaE = [];
  this.stockAct=0;
  this.stockNuevo=-1;
  this.crudService.typeSelected=0;
  this.crudService.form.reset();
  this.form.get('numerosInventarioeD')?.setValue(this.numerosInventarioeE); 
  this.form.get('numerosInventarioaD')?.setValue(this.numerosInventarioaE); 
  this.form.get('numerosSerieD')?.setValue(this.seriesE);
}
  

  }
  

}
