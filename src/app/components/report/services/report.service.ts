import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import { MenuItem, MessageService,Message } from 'primeng/api';
import { ReportEntriesMockService } from './report-entries-mock.service';
import { ReportExistsMockService } from './report-exits-mock.service';
import { ReportAssigneeMockService } from './report-assignee-mock.service';

import * as xlsx from 'xlsx';
import { LoadingService } from '../../../services/loading.service';
import { ingresoService} from '../../../ingreso.service';
import { salidaService} from '../../../salida.service';
import { almacenService} from '../../../almacen.service';
import { devolucionService} from '../../../devolucion.service';
import { asignacionService} from '../../../asignacion.service';
import { InventarioService } from '../../../inventario.service';  // Importa el servicio InventarioService


import * as jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  menu: MenuItem[] = []
  activeItem: number = 0;

  message: Message[] = [];

  entries: any[] = [];
  fieldsentries!: any[] | string;
  exits: any[] = [];
  fieldsexits!: any[] | string;
  assignee: any[] = [];
  fieldsAssignee!: any[] | string;
  inventario: any[] = [];
  fieldinventario!: any[] | string;
  asignaciones: any[] = [];
  fieldasignaciones!: any[] | string;
  prestamos: any[] = [];
  fieldprestamos!: any[] | string;
  salida:any[]=[];
  fieldsAsignaciones !: any[] | string;

  
  constructor(
    public entriesServies: ReportEntriesMockService,
    public exitsServices: ReportExistsMockService,
    public assigneeServices: ReportAssigneeMockService,
    public messageService: MessageService,
    public loadingService: LoadingService,
    public ingresoService: ingresoService,
    public salidaService: salidaService,
    public almacenService: almacenService, 
    public devolucionService: devolucionService,
    public asignacionService: asignacionService,
    public inventarioService: InventarioService,

  ) {
    this.menu = [
      { id: "1", label: 'Entradas', icon: 'pi pi-plus' },
      { id: "2", label: 'Salidas', icon: 'pi pi-minus' },
      { id: "3", label: 'Devoluciones', icon: 'pi pi-tag' },
      { id: "4", label: 'Asignaciones', icon: 'pi pi-tag' },
      { id: "5", label: 'Inventario', icon: 'pi pi-tag' },
      { id: "6", label: 'Prestamos', icon: 'pi pi-tag' },
    ];
  
  }

  getEntries(fechaInicio: Date, fechaFin: Date, idAlmacen: string, empleado:any,articulo:any): void {
    this.loadingService.setHttpProgressStatus(true);
    this.ingresoService.read().subscribe({
      next: (response: any) => {
        console.log(response);
        console.log(empleado);
        console.log(articulo);
        // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
        this.entries = response.filter((item: any) => {
          const fechaEntrada = new Date(item.fecha);
          if(empleado && articulo){
            console.log("ambos");
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen && item.nombredocente === empleado.nombre && item.idarticulo === articulo.idarticulo ;
          }
         else  if(empleado){
            console.log(empleado.nombre);
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen && item.nombredocente === empleado.nombre;
          }
          else if(articulo){
            console.log(articulo.idarticulo);
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen && item.idarticulo === articulo.idarticulo ;
          }
          
         else  return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen;
        });
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (err: any) => {
        this.loadingService.setHttpProgressStatus(false);
        this.entries = [];
      },
    });
}


getExits(fechaInicio: Date, fechaFin: Date, idAlmacen: string, empleado:any,articulo:any): void {
  this.loadingService.setHttpProgressStatus(true);
  this.salidaService.read2().subscribe({
    next: (response: any) => {
     
      // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
      this.exits = response.filter((item: any) => {
        const fechaEntrada = new Date(item.fecha);
        if(empleado && articulo){
          console.log("ambos");
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen && item.nombredocente === empleado.nombre && item.idarticulo === articulo.idarticulo ;
        }
       else  if(empleado){
          console.log(empleado.nombre);
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen && item.nombredocente === empleado.nombre;
        }
        else if(articulo){
          console.log(articulo.idarticulo);
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen && item.idarticulo === articulo.idarticulo ;
        }
        
       else  return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.nombrealmacenentrada === idAlmacen;
      });
      console.log(this.salida);
      this.loadingService.setHttpProgressStatus(false);
    },
    error: (err: any) => {
      this.loadingService.setHttpProgressStatus(false);
      this.exits = [];
    },
  });
}
 



  getAssignee(fechaInicio: Date, fechaFin: Date , empleado:any,articulo:any): void {
    this.loadingService.setHttpProgressStatus(true);
    this.asignacionService.search734().subscribe({
      next: (response: any) => {
        console.log(response);
        // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
        this.assignee = response.filter((item: any) => {
          const fechaEntrada = new Date(item.fecha);
          if(empleado && articulo){
            console.log("ambos");
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin  && item.nombre_completo_docente === empleado.nombre && item.idarticulo === articulo.idarticulo ;
          }
         else  if(empleado){
            console.log(empleado.nombre);
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin  && item.nombre_completo_docente === empleado.nombre;
          }
          else if(articulo){
            console.log(articulo.idarticulo);
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.idarticulo === articulo.idarticulo ;
          }
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin ;
        });
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (err: any) => {
        this.loadingService.setHttpProgressStatus(false);
        this.assignee = [];
      },
    });
}

  getAsignaciones(fechaInicio: Date, fechaFin: Date, empleado:any,articulo:any): void {
    this.loadingService.setHttpProgressStatus(true);
    this.asignacionService.search2().subscribe({
      next: (response: any) => {
        console.log(response);
        // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
        this.asignaciones = response.filter((item: any) => {
          const fechaEntrada = new Date(item.fecha);

          if(empleado && articulo){
            console.log("ambos");
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin  && item.nombre_completo_docente === empleado.nombre && item.idarticulo === articulo.idarticulo ;
          }
         else  if(empleado){
            console.log(empleado.nombre);
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin  && item.nombre_completo_docente === empleado.nombre;
          }
          else if(articulo){
            console.log(articulo.idarticulo);
            return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.idarticulo === articulo.idarticulo ;
          }
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin ;
        });
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (err: any) => {
        this.loadingService.setHttpProgressStatus(false);
        this.asignaciones = [];
      },
    });
}

getPrestamos(fechaInicio: Date, fechaFin: Date, empleado:any,articulo:any): void {
  this.loadingService.setHttpProgressStatus(true);
  this.asignacionService.search3().subscribe({
    next: (response: any) => {
      console.log(response);
      // Filtrar las entradas por las fechas de inicio, fin y el id del almacén
      this.prestamos = response.filter((item: any) => {
        const fechaEntrada = new Date(item.fecha);
        if(empleado && articulo){
          console.log("ambos");
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin  && item.nombre_completo_docente === empleado.nombre && item.idarticulo === articulo.idarticulo ;
        }
       else  if(empleado){
          console.log(empleado.nombre);
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin  && item.nombre_completo_docente === empleado.nombre;
        }
        else if(articulo){
          console.log(articulo.idarticulo);
          return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin && item.idarticulo === articulo.idarticulo ;
        }
        return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin ;
      });
      this.loadingService.setHttpProgressStatus(false);
    },
    error: (err: any) => {
      this.loadingService.setHttpProgressStatus(false);
      this.prestamos = [];
    },
  });
}

  getInventario(almacen:string,articulo:any): void {
    console.log('ds');
    this.loadingService.setHttpProgressStatus(true);
    this.inventarioService.read1().subscribe({
      next: (response: any) => {
        this.inventario = response.filter((item: any) => {
          if(articulo){
            return item.nombre_almacen === almacen && item.idarticulo === articulo.idarticulo;
          }
          return item.nombre_almacen === almacen;
        });
        console.log(this.inventario);
        this.loadingService.setHttpProgressStatus(false);
      },
      error: (err: any) => {
        this.loadingService.setHttpProgressStatus(false);
        this.inventario = [];
      },
    })
  }

  onActiveItemChange(event: any) {
    this.activeItem = event;
  }

  getCurrentDate(): string {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const day = currentDate.getDate().toString().padStart(2, '0');
    return day+'/'+month+'/'+year;
   
}
 formatDateFromDB(dateString: string): string {
  const parts = dateString.split('-');
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];
  return `${day}/${month}/${year}`;
}
generatePDF2(articulos :any[],empleado:any) {
  const doc = new jsPDF.default({
    orientation: 'landscape' // Establecer orientación horizontal
  });
 
  const infheader = `
  UNIDAD RESPONSABLE: TECNOLOGICO NACIONAL DE MEXICO   CLAVE : 513
  PLANTEL O AREA :  INSTITUTO TECNOLOGICO DE OAXACA     CENTRO DE TRABAJO: 20DITO002N
  `;

  var descripcionArt = ' ' as string;
  var noInvt = ' ' as string;
  var noSerie = ' ' as string;
  var fechaArtAsignado = ' ' as string;
  

// Agregar el contenido principal de la primera página


const addPageWithHeader = () => {
  doc.addPage();
  
  doc.setFontSize(11); 
  doc.setFont('helvetica', 'bold');  
  doc.text('TECNOLOGICO NACIONAL DE MEXICO',110, 10);  
  doc.setFontSize(9.4); 
  doc.text('INSTITUTO TECNOLOGICO DE OAXACA ', 115, 15); 
  doc.setFontSize(9.25);  
  doc.text('DEPARTAMENTO DE RECURSOS MATERIALES Y SERVICIOS', 98.9, 20);
  doc.setFontSize(12.3);  
  doc.text('VALE UNICO DE RESGUARDO DE BIENES MUEBLES', 92, 25);  
  doc.setFontSize(9.25); 


  doc.setFont('helvetica', 'bold');  
  doc.text('UNIDAD RESPONSABLE:  ', 20, 35); 
  doc.setFont('helvetica', 'normal');  
  doc.text('TECNOLOGICO NACIONAL DE MEXICO', 68,35);

  doc.setFont('helvetica', 'bold');  
  doc.text('CLAVE:  ', 210, 35); 
  doc.setFont('helvetica', 'normal');  
  doc.text('513', 250,35);

  doc.setFont('helvetica', 'bold');  
  doc.text('PLANTEL O AREA:  ', 20, 40); 
  doc.setFont('helvetica', 'normal');  
  doc.text('INSTITUTO TECNOLOGICO DE OAXACA', 68,40);

  doc.setFont('helvetica', 'bold');  
  doc.text('CENTRO DE TRABAJO:  ', 210, 40); 
  doc.setFont('helvetica', 'normal');  
  doc.text('20DITO002N', 248,40);


  doc.setFontSize(10); 
  doc.setFont('helvetica', 'bold');  
  doc.text('DATOS DEL SERVIDOR PUBLICO ', 120, 47); 

  // Añadir tabla manualmente
const table = [
['NOMBRE COMPLETO', 'R.F.C. O C.U.R.P.', 'FECHA DE ASIGNACION', 'FECHA DE ELABORACION', 'FIRMA'],
[empleado?.perfil +' '+ empleado?.nombre, empleado?.rfc, this.formatDateFromDB(fechaArtAsignado),this.getCurrentDate(), '']
];

let y = 50; // Posición vertical para comenzar la tabla

// Definir el ancho de cada columna
const columnWidths = [90, 60, 39, 38, 30];

// Dibujar filas y columnas de la tabla
for (let i = 0; i < table.length; i++) {
const row = table[i];
let x = 20; // Posición horizontal para comenzar la fila

// Dibujar celdas y bordes
for (let j = 0; j < row.length; j++) {
  const cellValue = row[j];

  // Establecer la fuente en negrita para los encabezados de columna
  if (i === 0) {
    doc.setFont('helvetica', 'bold');
    doc.rect(x, y, columnWidths[j], 10); // Dibujar borde de la celda
  } else {
    doc.setFont('helvetica', 'normal'); // Restablecer la fuente a normal para los datos de la tabla
    doc.rect(x, y, columnWidths[j], 7); // Dibujar borde de la celda
  }

 
  
  // Dividir el texto en varias líneas si es necesario
  const lines = doc.splitTextToSize(cellValue.toString(), columnWidths[j]);
  
  // Agregar texto en la celda con salto de línea si es necesario
  doc.text(lines, x + 2, y + 5); 
  
  x += columnWidths[j]; // Mover a la siguiente celda
}

y += 10; // Mover a la siguiente fila
}

//-----------------------------------------------------------

doc.setFontSize(10); 
doc.setFont('helvetica', 'bold');  
doc.text('BIENES ASIGNADOS', 135, 73); 
//-----------------------------------------------------------



        // Añadir tabla manualmente
        const table2 = [
        ['DESCRIPCION DEL BIEN ', 'No. INVENTARIO', 'OBSERVACIONES'],
        [descripcionArt,noInvt, ''],
        ];

        y += 5; // Posición vertical para comenzar la tabla

        // Definir el ancho de cada columna
        const columnWidths2 = [90, 60, 107];

        // Dibujar filas y columnas de la tabla
        for (let i = 0; i < table2.length; i++) {
        const row = table2[i];
        let x = 20; // Posición horizontal para comenzar la fila

        // Dibujar celdas y bordes
        for (let j = 0; j < row.length; j++) {
          const cellValue = row[j];

          // Establecer la fuente en negrita para los encabezados de columna
          if (i === 0) {
            doc.setFont('helvetica', 'bold');
            doc.rect(x, y, columnWidths2[j], 10); // Dibujar borde de la celda
          } else {
            if (j === 2) {
              doc.setFont('helvetica', 'normal'); // Restablecer la fuente a normal para los datos de la tabla
              doc.rect(x, y, columnWidths2[j], 100); // Dibujar borde de la celda
            }else{
            doc.setFont('helvetica', 'normal'); // Restablecer la fuente a normal para los datos de la tabla
            doc.rect(x, y, columnWidths2[j], 20); // Dibujar borde de la celda
            }
            //-------------------------------------------------
            //-----------------------------------
          }
          
          // Dividir el texto en varias líneas si es necesario
          const lines = doc.splitTextToSize(cellValue.toString(), columnWidths2[j]);
          
          // Agregar texto en la celda con salto de línea si es necesario
          doc.text(lines, x + 2, y + 5); 
          
          x += columnWidths2[j]; // Mover a la siguiente celda
        }

        y += 10; // Mover a la siguiente fila
        }

//----------------------------------------------------------------

      // Añadir tabla manualmente
      const table3 = [
      ['SERIE :', noSerie, '' ],
      [ '' ]
      ];

      // Añadir tabla manualmente

      y += 10; // Posición vertical para comenzar la tabla

      // Definir el ancho de cada columna
      const columnWidths3 = [45, 45, 60];

      // Dibujar filas y columnas de la tabla
      for (let i = 0; i < table3.length; i++) {
      const row = table3[i];
      let x = 20; // Posición horizontal para comenzar la fila

      // Dibujar celdas y bordes
      for (let j = 0; j < row.length; j++) {
        const cellValue = row[j];


        
        if (i == 1 && j == 0) {
              doc.setFont('helvetica', 'bold');
              doc.rect(x, y+2, 150, 70); // Dibujar borde de la celda
        }else{
          doc.setFont('helvetica', 'bold');
          doc.rect(x, y, columnWidths3[j], 10); // Dibujar borde de la celda
        }
        

        
        // Dividir el texto en varias líneas si es necesario
        const lines = doc.splitTextToSize(cellValue ? cellValue.toString() : '', columnWidths3[j]);

        
        // Agregar texto en la celda con salto de línea si es necesario
        doc.text(lines, x + 2, y + 5); 
        
        x += columnWidths3[j]; // Mover a la siguiente celda
      }

      y += 8; // Mover a la siguiente fila

    }

    doc.setFontSize(8); 
    doc.setFont('helvetica', 'normal');  
    doc.text('NOTAS: PARA EL LLENADO DE ESTE FORMATO SE REQUIERE QUE: ', 20, 190); 
    doc.text('1.-Todas las hojas deber ser firmadas por el responsable del resguardo', 20, 195); 
    doc.text('2.-En el caso de haber dos o mas hojas, estas deben incluir el R.F.C. del servidor publico en el espacio correspondiente', 20, 200); 
};




// Agregar la primera página con encabezado


for (let i = 0; i < articulos.length; i++) {

// Modificar la asignación de la descripción del artículo
descripcionArt = articulos[i]?.descripcion_articulo as string ?? '';
// Reemplazar caracteres especiales
  noInvt = articulos[i]?.identificador_articulo  as string ?? '';
  noSerie = articulos[i]?.numero_serie  as string ?? '';
  noSerie = articulos[i]?.numero_serie  as string ?? '';
  fechaArtAsignado = articulos[i]?.fecha  as string ?? '';
  addPageWithHeader();

  // Cargar las imágenes
  const leftImage = new Image();
  const rightImage = new Image();
  leftImage.src = 'assets/img/left-image.png'; // Ruta relativa dentro de tu aplicación Angular
  rightImage.src = 'assets/img/right-image.png'; // Ruta relativa dentro de tu aplicación Angular

  // Agregar las imágenes al documento después de que se carguen
  leftImage.onload = function() {
      const leftImageWidth = 40; // Ancho de la imagen
      const leftImageHeight = (leftImage.height / leftImage.width) * leftImageWidth; // Calcular altura manteniendo la proporción de la imagen
      doc.addImage(leftImage, 'PNG', 10, 10, leftImageWidth, leftImageHeight);

      // Si es la última página, abre el PDF en una nueva ventana
      if (i === articulos.length - 1) {
          //openPDF();
      }
  };

  rightImage.onload = function() {
      const rightImageWidth = 40; // Ancho de la imagen
      const rightImageHeight = (rightImage.height / rightImage.width) * rightImageWidth; // Calcular altura manteniendo la proporción de la imagen
      const pageWidth = doc.internal.pageSize.getWidth();
      doc.addImage(rightImage, 'PNG', pageWidth - rightImageWidth - 10, 10, rightImageWidth, rightImageHeight);

      // Si es la última página, abre el PDF en una nueva ventana
      if (i === articulos.length - 1) {
          //openPDF();
      }
  };
}
doc.deletePage(1);
  
  const pdfData = doc.output();

  // Crear un objeto Blob a partir de los datos del PDF
  const blob = new Blob([pdfData], { type: 'application/pdf' });

  // Crear una URL para mostrar el PDF en el navegador
  const pdfUrl = URL.createObjectURL(blob);

  // Abrir el PDF en una nueva ventana del navegador
  window.open(pdfUrl, '_blank');
  //doc.save();
 
}



generatePDF3(articulos :any[],empleado:any) {
  const doc = new jsPDF.default({
    orientation: 'landscape'
  });
 
  const infheader = `
  UNIDAD RESPONSABLE: TECNOLOGICO NACIONAL DE MEXICO   CLAVE : 513
  PLANTEL O AREA :  INSTITUTO TECNOLOGICO DE OAXACA     CENTRO DE TRABAJO: 20DITO002N
  `;

  var NI1 = ' ' as string;
  var NS1 = ' ' as string;
  var NSM1 = ' ' as string;

  var NI2 = ' ' as string;
  var NS2 = ' ' as string;
  var NSM2 = ' ' as string;

  var NI3 = ' ' as string;
  var NS3 = ' ' as string;
  var NSM3 = ' ' as string;

  var NI4 = ' ' as string;
  var NS4 = ' ' as string;
  var NSM4 = ' ' as string;

  var NI5 = ' ' as string;
  var NS5 = ' ' as string;
  var NSM5 = ' ' as string;

  var NI6 = ' ' as string;
  var NS6 = ' ' as string;
  var NSM6 = ' ' as string;

  var NI7 = ' ' as string;
  var NS7 = ' ' as string;
  var NSM7 = ' ' as string;

  var NI8 = ' ' as string;
  var NS8 = ' ' as string;
  var NSM8 = ' ' as string;

  var NI9 = ' ' as string;
  var NS9 = ' ' as string;
  var NSM9 = ' ' as string;

  var NI10 = ' ' as string;
  var NS10 = ' ' as string;
  var NSM10 = ' ' as string;

  var NI11 = ' ' as string;
  var NS11 = ' ' as string;
  var NSM11 = ' ' as string;

  var NI12 = ' ' as string;
  var NS12 = ' ' as string;
  var NSM12 = ' ' as string;

  var NI13 = ' ' as string;
  var NS13 = ' ' as string;
  var NI14 = ' ' as string;
  var NS14 = ' ' as string;
  var NI15 = ' ' as string;
  var NS15 = ' ' as string;
  var NI16 = ' ' as string;
  var NS16 = ' ' as string;
  var NI17 = ' ' as string;
  var NS17 = ' ' as string;
  var NI18 = ' ' as string;
  var NS18 = ' ' as string;
  var NI19 = ' ' as string;
  var NS19 = ' ' as string;
  var NI20 = ' ' as string;
  var NS20 = ' ' as string;
  var NI21 = ' ' as string;
  var NS21= ' ' as string;
  var NI22 = ' ' as string;
  var NS22 = ' ' as string;
  var NI23 = ' ' as string;
  var NS23 = ' ' as string;
  var NI24 = ' ' as string;
  var NS24 = ' ' as string;
 
 

// Agregar el contenido principal de la primera página


const addPageWithHeader = () => {
  doc.addPage();
  
  doc.setFontSize(11); 
  doc.setFont('helvetica', 'bold');  
  doc.text('TECNOLOGICO NACIONAL DE MEXICO',110, 10);  
  doc.setFontSize(9.4); 
  doc.text('INSTITUTO TECNOLOGICO DE OAXACA ', 115, 15); 
  doc.setFontSize(9.25);  
  doc.text('DEPARTAMENTO DE RECURSOS MATERIALES Y SERVICIOS', 98.9, 20);
  doc.setFontSize(12.3);  
  doc.text('VALE UNICO DE RESGUARDO DE BIENES MUEBLES', 92, 25);  
  doc.setFontSize(9.25); 


  doc.setFont('helvetica', 'bold');  
  doc.text('UNIDAD RESPONSABLE:  ', 20, 35); 
  doc.setFont('helvetica', 'normal');  
  doc.text('TECNOLOGICO NACIONAL DE MEXICO', 68,35);

  doc.setFont('helvetica', 'bold');  
  doc.text('CLAVE:  ', 210, 35); 
  doc.setFont('helvetica', 'normal');  
  doc.text('513', 250,35);

  doc.setFont('helvetica', 'bold');  
  doc.text('PLANTEL O AREA:  ', 20, 40); 
  doc.setFont('helvetica', 'normal');  
  doc.text('INSTITUTO TECNOLOGICO DE OAXACA', 68,40);

  doc.setFont('helvetica', 'bold');  
  doc.text('CENTRO DE TRABAJO:  ', 210, 40); 
  doc.setFont('helvetica', 'normal');  
  doc.text('20DITO002N', 248,40);

  const logo = new Image();
  logo.src = 'assets/img/seplogo.png'; 
  logo.onload = function() {
    const canvas = document.createElement('canvas');
    canvas.width = logo.width;
    canvas.height = logo.height;
    const ctx = canvas.getContext('2d');
    ctx?.drawImage(logo, 0, 0);

    const imageData = canvas.toDataURL('image/png');

    const base64Image = imageData.substring('data:image/png;base64,'.length);

    doc.addImage(imageData, 'PNG', 25, 3, 40, 30, undefined, 'FAST');
  };

  const logo2 = new Image();
  logo2.src = 'assets/img/itologo.png';
  logo2.onload = function() {
    const canvas = document.createElement('canvas');
    canvas.width = logo2.width;
    canvas.height = logo2.height;
    const ctx = canvas.getContext('2d');
    ctx?.drawImage(logo2, 0, 0);

    const imageData = canvas.toDataURL('image/png');

    doc.addImage(imageData, 'PNG', 230, 3, 30, 30);
    
  };
  //doc.addImage('assets/img/itologo.png', 'PNG', 230, 3, 30, 30);

  doc.setFontSize(10); 
  doc.setFont('helvetica', 'bold');  
  doc.text('DATOS DEL SERVIDOR PUBLICO ', 120, 47); 

  // Añadir tabla manualmente
const table = [
['NOMBRE COMPLETO', 'R.F.C. O C.U.R.P.', 'FECHA DE ASIGNACION', 'FECHA DE ELABORACION', 'FIRMA'],
['M.C.A. Maricela Morales Hernandez', 'MOHM700105AD6',this.getCurrentDate(),this.getCurrentDate(), '']
];

let y = 50; // Posición vertical para comenzar la tabla

// Definir el ancho de cada columna
const columnWidths = [90, 60, 39, 38, 30];

// Dibujar filas y columnas de la tabla
for (let i = 0; i < table.length; i++) {
const row = table[i];
let x = 20; // Posición horizontal para comenzar la fila

// Dibujar celdas y bordes
for (let j = 0; j < row.length; j++) {
  const cellValue = row[j];

  // Establecer la fuente en negrita para los encabezados de columna
  if (i === 0) {
    doc.setFont('helvetica', 'bold');
    doc.rect(x, y, columnWidths[j], 10); // Dibujar borde de la celda
  } else {
    doc.setFont('helvetica', 'normal'); // Restablecer la fuente a normal para los datos de la tabla
    doc.rect(x, y, columnWidths[j], 7); // Dibujar borde de la celda
  }

 
  
  // Dividir el texto en varias líneas si es necesario
  const lines = doc.splitTextToSize(cellValue.toString(), columnWidths[j]);
  
  // Agregar texto en la celda con salto de línea si es necesario
  doc.text(lines, x + 2, y + 5); 
  
  x += columnWidths[j]; // Mover a la siguiente celda
}

y += 10; // Mover a la siguiente fila
}

//-----------------------------------------------------------

doc.setFontSize(10); 
doc.setFont('helvetica', 'bold');  
doc.text('BIENES ASIGNADOS', 135, 73); 
//-----------------------------------------------------------


//----------------------------------------------------------------

// Añadir tabla manualmente
const table3 = [
[ 'ARTICULO','STOCK', 'STOCK MINIMO','OBSERVACIONES' ],
[NI1, NS1, NSM1,''],
[NI2, NS2, NSM2],
[NI3, NS3, NSM3],
[NI4, NS4, NSM4],
[NI5, NS5, NSM5],
[NI6, NS6, NSM6],
[NI7, NS7, NSM7],
[NI8, NS8, NSM8],
[NI9, NS9, NSM9],
[NI10,NS10, NSM10],
[NI11,NS11, NSM11],
[NI12,NS12, NSM12]
];

// Añadir tabla manualmente

y += 10; // Posición vertical para comenzar la tabla

// Definir el ancho de cada columna
const columnWidths3 = [50, 49.5 , 49.9,107];

// Dibujar filas y columnas de la tabla
for (let i = 0; i < table3.length; i++) {
const row = table3[i];
let x = 20; // Posición horizontal para comenzar la fila

// Dibujar celdas y bordes
for (let j = 0; j < row.length; j++) {
  const cellValue = row[j];

  // Establecer la fuente en negrita para los encabezados de columna
 
 

    if (i == 1 && j == 3) {
      doc.setFont('helvetica', 'bold');
      doc.rect(x, y, 107, 96); // Dibujar borde de la celda
 }else{
  doc.setFontSize(8); 
  doc.setFont('helvetica', 'normal');
  doc.rect(x, y, columnWidths3[j], 8); // Dibujar borde de la celda
 }
  
  // Dividir el texto en varias líneas si es necesario
  const lines = doc.splitTextToSize(cellValue.toString(), columnWidths3[j]);
  
  // Agregar texto en la celda con salto de línea si es necesario
  doc.text(lines, x + 2, y + 5); 
  
  x += columnWidths3[j]; // Mover a la siguiente celda
}

y += 8; // Mover a la siguiente fila
}

doc.setFontSize(8); 
doc.setFont('helvetica', 'normal');  
doc.text('NOTAS: PARA EL LLENADO DE ESTE FORMATO SE REQUIERE QUE: ', 20, 190); 
doc.text('1.-Todas las hojas deber ser firmadas por el responsable del resguardo', 20, 195); 
doc.text('2.-En el caso de haber dos o mas hojas, estas deben incluir el R.F.C. del servidor publico en el espacio correspondiente', 20, 200); 
};


//console.log('articuos:  '+articulos.length);
for (let i = 0; i < articulos.length; i++) {
const indexInGroup = i % 14; // Índice dentro del grupo de 24 artículos
//console.log('indice:  '+ indexInGroup);
// Asignar valores a las variables NI y NS según el índice dentro del grupo
switch (indexInGroup) {
  case 0:
    NI1 = articulos[i]?.nombre as string ?? ' ';
    NS1 = articulos[i]?.stock as string ?? ' ';
    NSM1 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 1:
    NI2 = articulos[i]?.nombre as string ?? ' ';
    NS2 = articulos[i]?.stock as string ?? ' ';
    NSM2 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 2:
    NI3 = articulos[i]?.nombre as string ?? ' ';
    NS3 = articulos[i]?.stock as string ?? ' ';
    NSM3 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 3:
    NI4 = articulos[i]?.nombre as string ?? ' ';
    NS4 = articulos[i]?.stock as string ?? ' ';
    NSM4 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 4:
    NI5 = articulos[i]?.nombre as string ?? ' ';
    NS5 = articulos[i]?.stock as string ?? ' ';
    NSM5 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 5:
    NI6 = articulos[i]?.nombre as string ?? ' ';
    NS6 = articulos[i]?.stock as string ?? ' ';
    NSM6 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 6:
    NI7 = articulos[i]?.nombre as string ?? ' ';
    NS7 = articulos[i]?.stock as string ?? ' ';
    NSM7 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 7:
    NI8 = articulos[i]?.nombre as string ?? ' ';
    NS8 = articulos[i]?.stock as string ?? ' ';
    NSM8 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 8:
    NI9 = articulos[i]?.nombre as string ?? ' ';
    NS9 = articulos[i]?.stock as string ?? ' ';
    NSM9 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 9:
    NI10 = articulos[i]?.nombre as string ?? ' ';
    NS10 = articulos[i]?.stock as string ?? ' ';
    NSM10 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 10:
    NI11 = articulos[i]?.nombre as string ?? ' ';
    NS11 = articulos[i]?.stock as string ?? ' ';
    NSM11 = articulos[i]?.stockmin as string ?? ' ';
    break;
  case 11:
    NI12 = articulos[i]?.nombre as string ?? ' ';
    NS12 = articulos[i]?.stock as string ?? ' ';
    NSM12 = articulos[i]?.stockmin as string ?? ' ';
    break;
}

// Si i es un múltiplo de 24 (excepto 0) o es el último artículo, insertar una nueva página
if ((i + 1) % 12 === 0 || i === articulos.length - 1) {
  // Agregar la tabla3 al PDF
  addPageWithHeader();
   NI1 = ' ' as string;
   NS1 = ' ' as string;
   NSM1 = ' ' as string;

   NI2 = ' ' as string;
   NS2 = ' ' as string;
   NSM2 = ' ' as string;

   NI3 = ' ' as string;
   NS3 = ' ' as string;
   NSM3 = ' ' as string;

   NI4 = ' ' as string;
   NS4 = ' ' as string;
   NSM4 = ' ' as string;

   NI5 = ' ' as string;
   NS5 = ' ' as string;
   NSM5 = ' ' as string;

   NI6 = ' ' as string;
   NS6 = ' ' as string;
   NSM6 = ' ' as string;

   NI7 = ' ' as string;
   NS7 = ' ' as string;
   NSM7 = ' ' as string;

   NI8 = ' ' as string;
   NS8 = ' ' as string;
   NSM8 = ' ' as string;

   NI9 = ' ' as string;
   NS9 = ' ' as string;
   NSM9 = ' ' as string;

   NI10 = ' ' as string;
   NS10 = ' ' as string;
   NSM10 = ' ' as string;

   NI11 = ' ' as string;
   NS11 = ' ' as string;
   NSM11 = ' ' as string;

   NI12 = ' ' as string;
   NS12 = ' ' as string;
   NSM12 = ' ' as string;
   
   NI13 = ' ' as string;
   NS13 = ' ' as string;
   NI14 = ' ' as string;
   NS14 = ' ' as string;
   NI15 = ' ' as string;
   NS15 = ' ' as string;
   NI16 = ' ' as string;
   NS16 = ' ' as string;
   NI17 = ' ' as string;
   NS17 = ' ' as string;
   NI18 = ' ' as string;
   NS18 = ' ' as string;
   NI19 = ' ' as string;
   NS19 = ' ' as string;
   NI20 = ' ' as string;
   NS20 = ' ' as string;
   NI21 = ' ' as string;
   NS21= ' ' as string;
   NI22 = ' ' as string;
   NS22 = ' ' as string;
   NI23 = ' ' as string;
   NS23 = ' ' as string;
   NI24 = ' ' as string;
   NS24 = ' ' as string;
}
}


// Agregar la primera página con encabezado
//addPageWithHeader();
doc.deletePage(1);
  // Obtener los datos del PDF como una cadena de bytes
  const pdfData = doc.output();

  // Crear un objeto Blob a partir de los datos del PDF
  const blob = new Blob([pdfData], { type: 'application/pdf' });

  // Crear una URL para mostrar el PDF en el navegador
  const pdfUrl = URL.createObjectURL(blob);

  // Abrir el PDF en una nueva ventana del navegador
  window.open(pdfUrl, '_blank');
}

  generatePDF1(articulos :any[],empleado:any) {
    const doc = new jsPDF.default({
      orientation: 'landscape'
    });
   
    const infheader = `
    UNIDAD RESPONSABLE: TECNOLOGICO NACIONAL DE MEXICO   CLAVE : 513
    PLANTEL O AREA :  INSTITUTO TECNOLOGICO DE OAXACA     CENTRO DE TRABAJO: 20DITO002N
    `;

    var NI1 = ' ' as string;
    var NS1 = ' ' as string;
    var NI2 = ' ' as string;
    var NS2 = ' ' as string;
    var NI3 = ' ' as string;
    var NS3 = ' ' as string;
    var NI4 = ' ' as string;
    var NS4 = ' ' as string;
    var NI5 = ' ' as string;
    var NS5 = ' ' as string;
    var NI6 = ' ' as string;
    var NS6 = ' ' as string;
    var NI7 = ' ' as string;
    var NS7 = ' ' as string;
    var NI8 = ' ' as string;
    var NS8 = ' ' as string;
    var NI9 = ' ' as string;
    var NS9 = ' ' as string;
    var NI10 = ' ' as string;
    var NS10 = ' ' as string;
    var NI11 = ' ' as string;
    var NS11 = ' ' as string;
    var NI12 = ' ' as string;
    var NS12 = ' ' as string;
    var NI13 = ' ' as string;
    var NS13 = ' ' as string;
    var NI14 = ' ' as string;
    var NS14 = ' ' as string;
    var NI15 = ' ' as string;
    var NS15 = ' ' as string;
    var NI16 = ' ' as string;
    var NS16 = ' ' as string;
    var NI17 = ' ' as string;
    var NS17 = ' ' as string;
    var NI18 = ' ' as string;
    var NS18 = ' ' as string;
    var NI19 = ' ' as string;
    var NS19 = ' ' as string;
    var NI20 = ' ' as string;
    var NS20 = ' ' as string;
    var NI21 = ' ' as string;
    var NS21= ' ' as string;
    var NI22 = ' ' as string;
    var NS22 = ' ' as string;
    var NI23 = ' ' as string;
    var NS23 = ' ' as string;
    var NI24 = ' ' as string;
    var NS24 = ' ' as string;
   
   

  // Agregar el contenido principal de la primera página


  const addPageWithHeader = () => {
    doc.addPage();
    
    doc.setFontSize(11); 
    doc.setFont('helvetica', 'bold');  
    doc.text('TECNOLOGICO NACIONAL DE MEXICO',110, 10);  
    doc.setFontSize(9.4); 
    doc.text('INSTITUTO TECNOLOGICO DE OAXACA ', 115, 15); 
    doc.setFontSize(9.25);  
    doc.text('DEPARTAMENTO DE RECURSOS MATERIALES Y SERVICIOS', 98.9, 20);
    doc.setFontSize(12.3);  
    doc.text('VALE UNICO DE RESGUARDO DE BIENES MUEBLES', 92, 25);  
    doc.setFontSize(9.25); 


    doc.setFont('helvetica', 'bold');  
    doc.text('UNIDAD RESPONSABLE:  ', 20, 35); 
    doc.setFont('helvetica', 'normal');  
    doc.text('TECNOLOGICO NACIONAL DE MEXICO', 68,35);

    doc.setFont('helvetica', 'bold');  
    doc.text('CLAVE:  ', 210, 35); 
    doc.setFont('helvetica', 'normal');  
    doc.text('513', 250,35);

    doc.setFont('helvetica', 'bold');  
    doc.text('PLANTEL O AREA:  ', 20, 40); 
    doc.setFont('helvetica', 'normal');  
    doc.text('INSTITUTO TECNOLOGICO DE OAXACA', 68,40);

    doc.setFont('helvetica', 'bold');  
    doc.text('CENTRO DE TRABAJO:  ', 210, 40); 
    doc.setFont('helvetica', 'normal');  
    doc.text('20DITO002N', 248,40);


    

  
  



   const logo = new Image();
  logo.src = 'assets/img/seplogo.png'; // Ruta relativa dentro de tu aplicación Angular
  logo.onload = function() {
    const canvas = document.createElement('canvas');
    canvas.width = logo.width;
    canvas.height = logo.height;
    const ctx = canvas.getContext('2d');
    ctx?.drawImage(logo, 0, 0);
  
    const imageData = canvas.toDataURL('image/png');

    const base64Image = imageData.substring('data:image/png;base64,'.length);

    // Agregar la imagen al PDF sin el prefijo 'data:'
    doc.addImage(imageData, 'PNG', 25, 3, 40, 30, undefined, 'FAST');
  };
  
  const logo2 = new Image();
  logo2.src = 'assets/img/itologo.png'; // Ruta relativa dentro de tu aplicación Angular
  logo2.onload = function() {
    const canvas = document.createElement('canvas');
    canvas.width = logo2.width;
    canvas.height = logo2.height;
    const ctx = canvas.getContext('2d');
    ctx?.drawImage(logo2, 0, 0);
  
    const imageData = canvas.toDataURL('image/png');
  
    doc.addImage(imageData, 'PNG', 230, 3, 30, 30);
    
  };
  //doc.addImage('assets/img/itologo.png', 'PNG', 230, 3, 30, 30);


    doc.setFontSize(10); 
    doc.setFont('helvetica', 'bold');  
    doc.text('DATOS DEL SERVIDOR PUBLICO ', 120, 47); 

    // Añadir tabla manualmente
const table = [
  ['NOMBRE COMPLETO', 'R.F.C. O C.U.R.P.', 'FECHA DE ASIGNACION', 'FECHA DE ELABORACION', 'FIRMA'],
  ['M.C.A. Maricela Morales Hernandez', 'MOHM700105AD6',this.getCurrentDate(),this.getCurrentDate(), '']
];

let y = 50; // Posición vertical para comenzar la tabla

// Definir el ancho de cada columna
const columnWidths = [90, 60, 39, 38, 30];

// Dibujar filas y columnas de la tabla
for (let i = 0; i < table.length; i++) {
  const row = table[i];
  let x = 20; // Posición horizontal para comenzar la fila

  // Dibujar celdas y bordes
  for (let j = 0; j < row.length; j++) {
    const cellValue = row[j];

    // Establecer la fuente en negrita para los encabezados de columna
    if (i === 0) {
      doc.setFont('helvetica', 'bold');
      doc.rect(x, y, columnWidths[j], 10); // Dibujar borde de la celda
    } else {
      doc.setFont('helvetica', 'normal'); // Restablecer la fuente a normal para los datos de la tabla
      doc.rect(x, y, columnWidths[j], 7); // Dibujar borde de la celda
    }

   
    
    // Dividir el texto en varias líneas si es necesario
    const lines = doc.splitTextToSize(cellValue.toString(), columnWidths[j]);
    
    // Agregar texto en la celda con salto de línea si es necesario
    doc.text(lines, x + 2, y + 5); 
    
    x += columnWidths[j]; // Mover a la siguiente celda
  }

  y += 10; // Mover a la siguiente fila
}

//-----------------------------------------------------------

doc.setFontSize(10); 
doc.setFont('helvetica', 'bold');  
doc.text('BIENES ASIGNADOS', 135, 73); 
//-----------------------------------------------------------


//----------------------------------------------------------------

// Añadir tabla manualmente
const table3 = [
  [ 'No. INVENTARIO','SERIES', 'No. INVENTARIO', 'SERIES','OBSERVACIONES' ],
  [NI1, (NS1==' ' && NI1!=' ')?'N/A':NS1, NI13,(NS13==' ' && NI13!=' ')?'N/A':NS13,''],
  [NI2, (NS2==' ' && NI2!=' ')?'N/A':NS2, NI14,(NS14==' ' && NI14!=' ')?'N/A':NS14],
  [NI3, (NS3==' ' && NI3!=' ')?'N/A':NS3, NI15,(NS15==' ' && NI15!=' ')?'N/A':NS15],
  [NI4, (NS4==' ' && NI4!=' ')?'N/A':NS4, NI16,(NS16==' ' && NI16!=' ')?'N/A':NS16],
  [NI5, (NS5==' ' && NI5!=' ')?'N/A':NS5, NI17,(NS17==' ' && NI17!=' ')?'N/A':NS17],
  [NI6, (NS6==' ' && NI6!=' ')?'N/A':NS6, NI18,(NS18==' ' && NI18!=' ')?'N/A':NS18],
  [NI7, (NS7==' ' && NI7!=' ')?'N/A':NS7, NI19,(NS19==' ' && NI19!=' ')?'N/A':NS19],
  [NI8, (NS8==' ' && NI8!=' ')?'N/A':NS8, NI20,(NS20==' ' && NI20!=' ')?'N/A':NS20],
  [NI9, (NS9==' ' && NI9!=' ')?'N/A':NS9, NI21,(NS21==' ' && NI21!=' ')?'N/A':NS21],
  [NI10,(NS10==' ' && NI10!=' ')?'N/A':NS10, NI22,(NS22==' ' && NI22!=' ')?'N/A':NS22],
  [NI11,(NS11==' ' && NI11!=' ')?'N/A':NS11, NI23,(NS23==' ' && NI23!=' ')?'N/A':NS23],
  [NI12,(NS12==' ' && NI12!=' ')?'N/A':NS12, NI24,(NS24==' ' && NI24!=' ')?'N/A':NS24]
];

// Añadir tabla manualmente

 y += 10; // Posición vertical para comenzar la tabla

// Definir el ancho de cada columna
const columnWidths3 = [38, 38, 37, 37,107];

// Dibujar filas y columnas de la tabla
for (let i = 0; i < table3.length; i++) {
  const row = table3[i];
  let x = 20; // Posición horizontal para comenzar la fila

  // Dibujar celdas y bordes
  for (let j = 0; j < row.length; j++) {
    const cellValue = row[j];

    // Establecer la fuente en negrita para los encabezados de columna
   
   
  
      if (i == 1 && j == 4) {
        doc.setFont('helvetica', 'bold');
        doc.rect(x, y, 107, 96); // Dibujar borde de la celda
   }else{
    doc.setFontSize(8); 
    doc.setFont('helvetica', 'normal');
    doc.rect(x, y, columnWidths3[j], 8); // Dibujar borde de la celda
   }
    
    // Dividir el texto en varias líneas si es necesario
    const lines = doc.splitTextToSize(cellValue.toString(), columnWidths3[j]);
    
    // Agregar texto en la celda con salto de línea si es necesario
    doc.text(lines, x + 2, y + 5); 
    
    x += columnWidths3[j]; // Mover a la siguiente celda
  }

  y += 8; // Mover a la siguiente fila
}

doc.setFontSize(8); 
doc.setFont('helvetica', 'normal');  
doc.text('NOTAS: PARA EL LLENADO DE ESTE FORMATO SE REQUIERE QUE: ', 20, 190); 
doc.text('1.-Todas las hojas deber ser firmadas por el responsable del resguardo', 20, 195); 
doc.text('2.-En el caso de haber dos o mas hojas, estas deben incluir el R.F.C. del servidor publico en el espacio correspondiente', 20, 200); 
};


//console.log('articuos:  '+articulos.length);
for (let i = 0; i < articulos.length; i++) {
  const indexInGroup = i % 24; // Índice dentro del grupo de 24 artículos
//console.log('indice:  '+ indexInGroup);
  // Asignar valores a las variables NI y NS según el índice dentro del grupo
  switch (indexInGroup) {
    case 0:
      NI1 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS1 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 1:
      NI2 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS2 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 2:
      NI3 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS3 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 3:
      NI4 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS4 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 4:
      NI5 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS5 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 5:
      NI6 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS6 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 6:
      NI7 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS7 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 7:
      NI8 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS8 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 8:
      NI9 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS9 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 9:
      NI10 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS10 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 10:
      NI11 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS11 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 11:
      NI12 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS12 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 12:
      NI13 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS13 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 13:
      NI14 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS14 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 14:
      NI15 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS15 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 15:
      NI16 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS16 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 16:
      NI17 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS17 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 17:
      NI18 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS18 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 18:
      NI19 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS19 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 19:
      NI20 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS20 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 20:
      NI21 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS21 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 21:
      NI22 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS22 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 22:
      NI23 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS23 = articulos[i]?.numero_serie as string ?? ' ';
      break;
    case 23:
      NI24 = articulos[i]?.identificador_articulo as string ?? ' ';
      NS24 = articulos[i]?.numero_serie as string ?? ' ';
      break;
  }

  // Si i es un múltiplo de 24 (excepto 0) o es el último artículo, insertar una nueva página
  if ((i + 1) % 24 === 0 || i === articulos.length - 1) {
    // Agregar la tabla3 al PDF
    addPageWithHeader();
     NI1 = ' ' as string;
     NS1 = ' ' as string;
     NI2 = ' ' as string;
     NS2 = ' ' as string;
     NI3 = ' ' as string;
     NS3 = ' ' as string;
     NI4 = ' ' as string;
     NS4 = ' ' as string;
     NI5 = ' ' as string;
     NS5 = ' ' as string;
     NI6 = ' ' as string;
     NS6 = ' ' as string;
     NI7 = ' ' as string;
     NS7 = ' ' as string;
     NI8 = ' ' as string;
     NS8 = ' ' as string;
     NI9 = ' ' as string;
     NS9 = ' ' as string;
     NI10 = ' ' as string;
     NS10 = ' ' as string;
     NI11 = ' ' as string;
     NS11 = ' ' as string;
     NI12 = ' ' as string;
     NS12 = ' ' as string;
     NI13 = ' ' as string;
     NS13 = ' ' as string;
     NI14 = ' ' as string;
     NS14 = ' ' as string;
     NI15 = ' ' as string;
     NS15 = ' ' as string;
     NI16 = ' ' as string;
     NS16 = ' ' as string;
     NI17 = ' ' as string;
     NS17 = ' ' as string;
     NI18 = ' ' as string;
     NS18 = ' ' as string;
     NI19 = ' ' as string;
     NS19 = ' ' as string;
     NI20 = ' ' as string;
     NS20 = ' ' as string;
     NI21 = ' ' as string;
     NS21= ' ' as string;
     NI22 = ' ' as string;
     NS22 = ' ' as string;
     NI23 = ' ' as string;
     NS23 = ' ' as string;
     NI24 = ' ' as string;
     NS24 = ' ' as string;
  }
}


  // Agregar la primera página con encabezado
  //addPageWithHeader();
  doc.deletePage(1);
    // Obtener los datos del PDF como una cadena de bytes
    const pdfData = doc.output();

    // Crear un objeto Blob a partir de los datos del PDF
    const blob = new Blob([pdfData], { type: 'application/pdf' });

    // Crear una URL para mostrar el PDF en el navegador
    const pdfUrl = URL.createObjectURL(blob);

    // Abrir el PDF en una nueva ventana del navegador
    window.open(pdfUrl, '_blank');
  }


  formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Los meses empiezan en 0
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

  exportExcel(fechaInicio: Date , fechaFin: Date , almacen: string , tipo:string) {
    this.loadingService.setHttpProgressStatus(true);
    try {
        let exports = this.reportObj(fechaInicio, fechaFin, almacen);

        // Generar el PDF
        const doc = new jsPDF.default({
          orientation: 'landscape'
        });

        // Establecer tamaño de fuente para el texto
        doc.setFontSize(12);
        //doc.setFontStyle('bold');

        // Agregar texto antes de la tabla
        const textLines = [
            ' ',
            ' ',
            ' ',
            ' ',
            ' ',
            ' ',
        ];
        
        const startX = 10;
        let currentY = 10;

        textLines.forEach(line => {
            doc.text(line, startX, currentY);
            currentY += 7; // Incremento para la siguiente línea
        });
         // Formatear las fechas
         const formattedFechaInicio = this.formatDate(fechaInicio);
         const formattedFechaFin = this.formatDate(fechaFin);
        doc.setFontSize(11); 
        doc.setFont('helvetica', 'bold');  
        doc.text('TECNOLOGICO NACIONAL DE MEXICO',110, 10);  
        doc.setFontSize(9.4); 
        doc.text('INSTITUTO TECNOLOGICO DE OAXACA ', 115, 15); 
        doc.setFontSize(9.25);  
        doc.text('DEPARTAMENTO DE RECURSOS MATERIALES Y SERVICIOS', 98.9, 20);
        doc.setFontSize(12.3);  
        if(tipo=="INVENTARIO"){
          doc.text(`REPORTE DE ${tipo} `, 120, 27);
        }else{ doc.text(`REPORTE DE ${tipo} DEL ${formattedFechaInicio} AL ${formattedFechaFin}`, 87, 27);}
       
        doc.setFontSize(9.25); 
        
    
    
        doc.setFont('helvetica', 'bold');  
        doc.text('UNIDAD RESPONSABLE:  ', 20, 35); 
        doc.setFont('helvetica', 'normal');  
        doc.text('TECNOLOGICO NACIONAL DE MEXICO', 68,35);
    
        doc.setFont('helvetica', 'bold');  
        doc.text('CLAVE:  ', 210, 35); 
        doc.setFont('helvetica', 'normal');  
        doc.text('513', 250,35);
    
        doc.setFont('helvetica', 'bold');  
        doc.text('PLANTEL O AREA:  ', 20, 40); 
        doc.setFont('helvetica', 'normal');  
        doc.text('INSTITUTO TECNOLOGICO DE OAXACA', 68,40);
    
        doc.setFont('helvetica', 'bold');  
        doc.text('CENTRO DE TRABAJO:  ', 210, 40); 
        doc.setFont('helvetica', 'normal');  
        doc.text('20DITO002N', 248,40);

        const logo = new Image();
        logo.src = 'assets/img/seplogo.png'; 
        logo.onload = function() {
          const canvas = document.createElement('canvas');
          canvas.width = logo.width;
          canvas.height = logo.height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(logo, 0, 0);
      
          const imageData = canvas.toDataURL('image/png');
      
          const base64Image = imageData.substring('data:image/png;base64,'.length);
      
          doc.addImage(imageData, 'PNG', 25, 3, 40, 30, undefined, 'FAST');
        };
      
        const logo2 = new Image();
        logo2.src = 'assets/img/itologo.png';
        logo2.onload = function() {
          const canvas = document.createElement('canvas');
          canvas.width = logo2.width;
          canvas.height = logo2.height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(logo2, 0, 0);
      
          const imageData = canvas.toDataURL('image/png');
      
          doc.addImage(imageData, 'PNG', 230, 3, 30, 30);
          
        };
        // Definir encabezados de columna
        const colHeaders = Object.keys(exports.fields[0]);
        const startY = currentY + 10; // Dejar un espacio después del texto
        const rowHeight = 10;
        const maxWidth = 270; // Máximo ancho permitido para el contenido en la hoja
        currentY = startY;

        // Calcular ancho de cada columna
        const colWidth = (maxWidth - startX) / colHeaders.length;

        // Establecer tamaño de fuente para los datos de la tabla
        doc.setFontSize(12);
        //doc.setFontStyle('normal');

        // Agregar encabezados de columna
        colHeaders.forEach((header, index) => {
            doc.text(header, startX + (index * colWidth), currentY);
        });

        currentY += rowHeight;

        // Agregar filas de datos
        exports.fields.forEach((entry: any) => {
            let maxRowHeight = rowHeight;

            colHeaders.forEach((key, index) => {
                const cellText = String(entry[key]);
                const cellLines = doc.splitTextToSize(cellText, colWidth);

                // Calcular la altura máxima de la fila
                maxRowHeight = Math.max(maxRowHeight, cellLines.length * rowHeight);

                // Agregar texto de celda con saltos de línea
                doc.text(cellLines, startX + (index * colWidth), currentY);
            });

            currentY += maxRowHeight;

            // Si el texto se sale de la página, añadir una nueva página
            if (currentY > doc.internal.pageSize.height - rowHeight) {
                doc.addPage();
                currentY = startY;
            }
        });

        // Guardar el archivo PDF
        doc.save(`${exports.tab}.pdf`);
        this.loadingService.setHttpProgressStatus(false);

    } catch (error) {
        this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Ha ocurrido un error al intentar generar el PDF, por favor, inténtelo más tarde: ' + error,
        });
        this.loadingService.setHttpProgressStatus(false);
    }
}




// Función para obtener el ancho máximo de cada columna en función del contenido de las celdas
getColumnWidths(worksheet: any): number[] {
    const columnWidths: number[] = [];
    const range = xlsx.utils.decode_range(worksheet['!ref']);
    for (let C = range.s.c; C <= range.e.c; ++C) {
        let max_width = 0;
        for (let R = range.s.r; R <= range.e.r; ++R) {
            const cell = worksheet[xlsx.utils.encode_cell({ r: R, c: C })];
            if (cell && cell.v) {
                const cellTextLength = String(cell.v).length;
                max_width = Math.max(max_width, cellTextLength);
            }
        }
        columnWidths.push(max_width);
    }
    return columnWidths;
}


reportObj(fechaInicio: Date, fechaFin: Date , almacen: string): { tab?: string, data?: never[], fields?: any } {
  let exports = {};

  switch (this.activeItem) {
      case 0:
      this.fieldsentries = this.getFieldsEntries(fechaInicio, fechaFin,almacen);
      console.log(this.fieldsentries);
        if (typeof this.fieldsentries === 'string') {
          // Mostrar el mensaje al usuario
          this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'info',
            summary: 'Información',
            detail: this.fieldsentries, // Mensaje indicando que no hay datos en el período seleccionado
          });
        } else {
          // Exportar los datos
          exports = { tab: "entradas", data: this.fieldsentries, fields: this.fieldsentries };
        }
          break;
      case 1:
        this.fieldsexits = this.getFieldsExits(fechaInicio, fechaFin,almacen);
        console.log(this.fieldsexits);
          if (typeof this.fieldsexits === 'string') {
            // Mostrar el mensaje al usuario
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({
              severity: 'info',
              summary: 'Información',
              detail: this.fieldsexits, // Mensaje indicando que no hay datos en el período seleccionado
            });
          } else {
            // Exportar los datos
            exports = { tab: "salidas", data: this.fieldsexits, fields: this.fieldsexits };
          }
     
          break;
      case 2:
        this.fieldsAssignee = this.getFieldsAssignee(fechaInicio, fechaFin);
        console.log(this.fieldsAssignee);
          if (typeof this.fieldsAssignee === 'string') {
            // Mostrar el mensaje al usuario
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({
              severity: 'info',
              summary: 'Información',
              detail: this.fieldsAssignee, // Mensaje indicando que no hay datos en el período seleccionado
            });
          } else {
            // Exportar los datos
            exports = { tab: "devoluciones", data: this.fieldsAssignee, fields: this.fieldsAssignee };
          }
          break;
      case 3:
         this.fieldsAsignaciones = this.getFieldsAsignaciones(fechaInicio, fechaFin);
        if (typeof this.fieldsAsignaciones === 'string') {
          // Mostrar el mensaje al usuario
          this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'info',
            summary: 'Información',
            detail: this.fieldsAsignaciones, // Mensaje indicando que no hay datos en el período seleccionado
          });
        } else {
          // Exportar los datos
          exports = { tab: "asignaciones", data: this.fieldsAsignaciones, fields: this.fieldsAsignaciones };
        }
        
          break;
       case 4:
         this.fieldinventario = this.getFieldsInventario(almacen);
        if (typeof this.fieldinventario === 'string') {
          // Mostrar el mensaje al usuario
          this.loadingService.setHttpProgressStatus(false);
          this.messageService.add({
            severity: 'info',
            summary: 'Información',
            detail: this.fieldinventario, // Mensaje indicando que no hay datos en el período seleccionado
          });
        } else {
          // Exportar los datos
          exports = { tab: "inventario", data: this.fieldinventario, fields: this.fieldinventario };
        }
        
          break;
      case 5:
          this.fieldprestamos = this.getFieldsPrestamos(fechaInicio, fechaFin);
          if (typeof this.fieldprestamos === 'string') {
            // Mostrar el mensaje al usuario
            this.loadingService.setHttpProgressStatus(false);
            this.messageService.add({
              severity: 'info',
              summary: 'Información',
              detail: this.fieldprestamos, // Mensaje indicando que no hay datos en el período seleccionado
            });
          } else {
            // Exportar los datos
            exports = { tab: "prestamos", data: this.fieldprestamos, fields: this.fieldprestamos };
          }
          
            break;
      default:
          break;
  }

  return exports;
}

filterEntriesByDate(fechaInicio: Date, fechaFin: Date): any[] {
  // Filtrar las entradas por las fechas de inicio y fin
  return this.entries.filter(item => {
      // Obtener la fecha de la entrada
      const fechaEntrada = new Date(item.fecha_ingreso); // Suponiendo que item.fecha_ingreso es un string en formato de fecha

      // Verificar si la fecha de entrada está dentro del rango especificado
      return fechaEntrada >= fechaInicio && fechaEntrada <= fechaFin;
  });
}


filterInventarioByAlmacen(almacen:string): any[]{
  const inventarioFiltrado = this.inventario.filter(item => {
    return item.nombre_almacen === almacen;
  });
    return inventarioFiltrado;
}

filterExitsByDate(fechaInicio: Date, fechaFin: Date,almacen:string): any[]{
  // Formatear fechaInicio y fechaFin para que coincidan con el formato de las fechas almacenadas en asignaciones
  const formattedFechaInicio = fechaInicio.toISOString().slice(0, 10); // "YYYY-MM-DD"
  const formattedFechaFin = fechaFin.toISOString().slice(0, 10); // "YYYY-MM-DD"

  console.log(this.asignaciones);
  console.log(formattedFechaInicio);
  console.log(formattedFechaFin);
  console.log('----------');

  const salidasFiltradas = this.exits.filter(item => {
    // Obtener la fecha de la asignación
    const fechaAsignacion = item.fecha; // Suponiendo que item.fecha es una cadena en formato de fecha "YYYY-MM-DD"
    console.log(fechaAsignacion);

    // Verificar si la fecha de asignación está dentro del rango especificado
    return fechaAsignacion >= formattedFechaInicio && fechaAsignacion <= formattedFechaFin && item.nombrealmacenentrada === almacen;
  });


    return salidasFiltradas;
  
}


filterAssigneeByDate(fechaInicio: Date, fechaFin: Date): any[] {
  const formattedFechaInicio = fechaInicio.toISOString().slice(0, 10); // "YYYY-MM-DD"
  const formattedFechaFin = fechaFin.toISOString().slice(0, 10); // "YYYY-MM-DD"

  const devolucionesFiltradas = this.assignee.filter(item => {
    // Obtener la fecha de la asignación
    const fechaAsignacion = item.fecha; 

    // Verificar si la fecha de asignación está dentro del rango especificado
    return fechaAsignacion >= formattedFechaInicio && fechaAsignacion <= formattedFechaFin;
 });
 return devolucionesFiltradas;
}


filterPrestamosByDate(fechaInicio: Date, fechaFin: Date): any[]{
  // Formatear fechaInicio y fechaFin para que coincidan con el formato de las fechas almacenadas en asignaciones
  const formattedFechaInicio = fechaInicio.toISOString().slice(0, 10); // "YYYY-MM-DD"
  const formattedFechaFin = fechaFin.toISOString().slice(0, 10); // "YYYY-MM-DD"

  console.log(this.asignaciones);
  console.log(formattedFechaInicio);
  console.log(formattedFechaFin);
  console.log('----------');

  const prestamosFiltradas = this.prestamos.filter(item => {
    // Obtener la fecha de la asignación
    const fechaAsignacion = item.fecha; // Suponiendo que item.fecha es una cadena en formato de fecha "YYYY-MM-DD"
    console.log(fechaAsignacion);

    // Verificar si la fecha de asignación está dentro del rango especificado
    return fechaAsignacion >= formattedFechaInicio && fechaAsignacion <= formattedFechaFin;
  });


    return prestamosFiltradas;
  
}
filterAsignacionesByDate(fechaInicio: Date, fechaFin: Date): any[]{
  // Formatear fechaInicio y fechaFin para que coincidan con el formato de las fechas almacenadas en asignaciones
  const formattedFechaInicio = fechaInicio.toISOString().slice(0, 10); // "YYYY-MM-DD"
  const formattedFechaFin = fechaFin.toISOString().slice(0, 10); // "YYYY-MM-DD"

  console.log(this.asignaciones);
  console.log(formattedFechaInicio);
  console.log(formattedFechaFin);
  console.log('----------');

  const asignacionesFiltradas = this.asignaciones.filter(item => {
    // Obtener la fecha de la asignación
    const fechaAsignacion = item.fecha; // Suponiendo que item.fecha es una cadena en formato de fecha "YYYY-MM-DD"
    console.log(fechaAsignacion);

    // Verificar si la fecha de asignación está dentro del rango especificado
    return fechaAsignacion >= formattedFechaInicio && fechaAsignacion <= formattedFechaFin;
  });


    return asignacionesFiltradas;
  
}
filterEntradasByDate(fechaInicio: Date, fechaFin: Date,almacen:string): any[]{
  // Formatear fechaInicio y fechaFin para que coincidan con el formato de las fechas almacenadas en asignaciones
  const formattedFechaInicio = fechaInicio.toISOString().slice(0, 10); // "YYYY-MM-DD"
  const formattedFechaFin = fechaFin.toISOString().slice(0, 10); // "YYYY-MM-DD"

  console.log(this.asignaciones);
  console.log(formattedFechaInicio);
  console.log(formattedFechaFin);
  console.log('----------');

  const entradasFiltradas = this.entries.filter(item => {
    // Obtener la fecha de la asignación
    const fechaAsignacion = item.fecha; // Suponiendo que item.fecha es una cadena en formato de fecha "YYYY-MM-DD"
    console.log(fechaAsignacion);

    // Verificar si la fecha de asignación está dentro del rango especificado
    return fechaAsignacion >= formattedFechaInicio && fechaAsignacion <= formattedFechaFin && item.nombrealmacenentrada === almacen;
  });


    return entradasFiltradas;
  
}




  getFieldsEntries(fechaInicio: Date, fechaFin: Date,almacen:string): any[] | string  {

    // Filtra las asignaciones según las fechas de inicio y fin
    const entradasfiltradas = this.filterEntradasByDate(fechaInicio, fechaFin,almacen);
      
    // Si no hay asignaciones en el período, retornar un mensaje indicando que no hay datos
    if (entradasfiltradas.length === 0) {
      return 'Sin información para mostrar';
    } else {

      //console.log(this.fieldsentries);
    return entradasfiltradas.map(item => ({
      Fecha: item.fecha,
      Idarticulo: item.idarticulo,
      Articulo: item.articulo,
      Identificador: item.identificadordelarticulo,
      Almacen: item.nombrealmacenentrada,
      Docente: item.nombredocente,
      Responsable: item.recibidopor,
    }));
    }
  }
  getFieldsExits(fechaInicio: Date, fechaFin: Date,almacen:string): any[] | string  {

    // Filtra las asignaciones según las fechas de inicio y fin
    const salidasfiltradas = this.filterExitsByDate(fechaInicio, fechaFin,almacen);
      
    // Si no hay asignaciones en el período, retornar un mensaje indicando que no hay datos
    if (salidasfiltradas.length === 0) {
      return 'Sin información para mostrar';
    } else {

      //console.log(this.fieldsentries);
    return salidasfiltradas.map(item => ({
      Fecha: item.fecha,
      Tipo_salida:item.tipo,
      Idarticulo: item.idarticulo,
      Articulo: item.artinombre,
      Identificador: item.identificadordelarticulo,
      Almacen: item.nombrealmacenentrada,
      Docente: item.nombredocente,
      Responsable: item.recibidopor,
    }));
    }
  }

  getFieldsInventario(almacen:string): any[] | string  {

    // Filtra las asignaciones según las fechas de inicio y fin
    const inventariofiltradas = this.filterInventarioByAlmacen(almacen);
      
    // Si no hay asignaciones en el período, retornar un mensaje indicando que no hay datos
    if (inventariofiltradas.length === 0) {
      return 'Sin información para mostrar';
    } else {

      //console.log(this.fieldsentries);
    return inventariofiltradas.map(item => ({
      IdArticulo: item.idarticulo,
      Nombre:item.nombre,
      Stock: item.stock,
      Almacen: item.nombre_almacen,
      Cantidad_en_almacen: item.cantidad_en_almacen,
    }));
    }
  }


    getFieldsAssignee(fechaInicio: Date, fechaFin: Date): any[] | string {
    // Filtra las asignaciones según las fechas de inicio y fin
    this.fieldsAssignee = this.filterAssigneeByDate(fechaInicio, fechaFin);
  
    // Si no hay asignaciones en el período, retornar un mensaje indicando que no hay datos
    if (this.fieldsAssignee.length === 0) {
      return 'Sin información para mostrar';
    }
    const devolucionesFiltradas= this.filterAssigneeByDate(fechaInicio, fechaFin);
    // Mapear las asignaciones filtradas para obtener los campos
    if (devolucionesFiltradas.length === 0) {
      return 'Sin información para mostrar';
    } else {
     // console.log(devolucionesFiltradas);
      return devolucionesFiltradas.map(item => ({
        IaArticulo: item.idarticulo,
        Articulo: item.nombre_articulo,
        No_Inventario: item.identificador_articulo,
        Docente: item.nombre_completo_docente,
        Asignado_Prestado_Por:(item.nombre_completo_responsable_p==="  " )?item.nombre_completo_responsable_a: item.nombre_completo_responsable_p ,
        Devolucion_Registada_por:item.nombre_completo_responsable_d,
        Tipo_Operacion: item.tipo,
        Fecha: item.fecha,
      }));
    }
  }


  getFieldsAsignaciones(fechaInicio: Date, fechaFin: Date): any[] | string {
    // Filtra las asignaciones según las fechas de inicio y fin
    this.fieldsAsignaciones = this.filterAsignacionesByDate(fechaInicio, fechaFin);
  
    // Si no hay asignaciones en el período, retornar un mensaje indicando que no hay datos
    if (this.fieldsAsignaciones.length === 0) {
      return 'Sin información para mostrar';
    }
    const asignacionesFiltradas= this.filterAsignacionesByDate(fechaInicio, fechaFin);
    // Mapear las asignaciones filtradas para obtener los campos
    if (asignacionesFiltradas.length === 0) {
      return 'Sin información para mostrar';
    } else {

      return asignacionesFiltradas.map(item => ({
        IdArticulo: item.idarticulo,
        Articulo: item.nombre_articulo,
        Noinventario: item.identificador_articulo,
        Docente: item.nombre_completo_docente,
        Asignado_por: item.nombre_completo_responsable,
        fecha_asignacion: item.fecha,
      }));
    }
  }
  getFieldsPrestamos(fechaInicio: Date, fechaFin: Date): any[] | string {
    // Filtra las asignaciones según las fechas de inicio y fin
    this.fieldprestamos = this.filterPrestamosByDate(fechaInicio, fechaFin);
  
    // Si no hay asignaciones en el período, retornar un mensaje indicando que no hay datos
    if (this.fieldprestamos.length === 0) {
      return 'Sin información para mostrar';
    }
    const prestamosFiltradas= this.filterPrestamosByDate(fechaInicio, fechaFin);
    // Mapear las asignaciones filtradas para obtener los campos
    if (prestamosFiltradas.length === 0) {
      return 'Sin información para mostrar';
    } else {

      return prestamosFiltradas.map(item => ({
        IdArticulo: item.idarticulo,
        Articulo: item.nombre_articulo,
        Noinventario: item.identificador_articulo,
        Docente: item.nombre_completo_docente,
        Prestado_por: item.nombre_completo_responsable,
        Fecha_prestamo: item.fecha,
        Hora_prestamo: item.hora,
        Materia: item.materia,
      }));
    }
  }
  
  saveAsExcelFile(buffer: any, fileName: string): void {
    let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    let EXCEL_EXTENSION = '.xlsx';
    const data: Blob = new Blob([buffer], {
      type: EXCEL_TYPE
    });
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
    this.loadingService.setHttpProgressStatus(false);
    this.messageService.add({
      severity: 'success',
      summary: 'success',
      detail: 'Reporte descargado correctamente!',
    });
  }
}


