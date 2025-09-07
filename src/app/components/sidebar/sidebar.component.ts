import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router, RoutesRecognized } from '@angular/router';
import { MegaMenuItem, MenuItem } from 'primeng/api';
import { filter } from 'rxjs/operators';
import { AuthService } from 'src/app/shared/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class SidebarComponent implements OnInit {

  name: string = '';
  email: string = '';
  initials: string ='';
  items!: MenuItem[];
  currentRoute: string = '';

  rolUsr: string = '';

  constructor(private router: Router,private authService: AuthService) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    const userInfoString = localStorage.getItem('user_info') as string;
      // Convertir la cadena JSON a un objeto JavaScript
      const userInfo = JSON.parse(userInfoString);
      // Acceder al atributo 'rol' del objeto userInfo
      const rol = userInfo.rol;

      // Asignar el valor a la propiedad 'rolUsr' en tu componente o clase
      this.rolUsr = rol;
    this.listenRouter();

  }
 
  listenRouter() {
    this.router.events.pipe(filter((event) => event instanceof RoutesRecognized)).subscribe({
      next: (event: any) => {
        this.currentRoute = event.urlAfterRedirects.split('?')[0];
        this.loadMenu();
      },
    });
  }
  logout(): void {
    this.authService.logout();
  }
  ngOnInit(): void {
    this.currentRoute = this.router.url;
    this.loadMenu();
    const empleadoInfo = this.authService.getEmpleadoInfoFromLocalStorage();
    if (empleadoInfo) {
      this.name = empleadoInfo.nombre + ' ' + empleadoInfo.apellido_p + ' ' + empleadoInfo.apellido_m;
      this.email = empleadoInfo.email;
      this.initials = empleadoInfo.nombre.substring(0, 1) + empleadoInfo.apellido_p.substring(0, 1);
    }
    //console.log(this.authService.user_info);
    //console.log(this.authService.empleado_info);
    //ocalStorage.getItem(token);
  }

  loadMenu(): void {
    if(this.rolUsr==='operador'){
      this.items = [
        {
          label: 'Inicio',
          icon: 'pi pi-home',
          routerLink: '/',
          styleClass: !this.linkActivated('/') ? '' : 'active',
        },
        {
          label: 'Empleados',
          icon: 'pi pi-users',
          styleClass: this.linkActivated('/empleados') ? 'active' : '',
          items: [
            {
              label: 'Lista de usuarios',
              routerLink: '/empleados',
              icon: 'pi pi-globe',
            },
            {
              label: 'Lista de docentes',
              routerLink: '/empleados/docentes',
              icon: 'pi pi-id-card',
            }
          ]
        },
        {
          label: 'Inventario',
          icon: 'pi pi-box',
          styleClass: !this.linkActivated('/inventario') ? '' : 'active',
          items: [
            {
              label: 'Equipos de computo',
              routerLink: '/inventario/eqcomp',
              icon: 'pi pi-desktop',
            },
            {
              label: 'Activos fijos',
              routerLink: '/inventario/actfijo',
              icon: 'pi pi-money-bill',
            },
            {
              label: 'Consumibles',
              routerLink: '/inventario/consumible',
              icon: 'pi pi-shopping-cart',
            },
          ]
        },
        {
          label: 'Operaciones inventario',
          icon: 'pi pi-briefcase',
          styleClass: !this.linkActivated('/inventario') ? '' : 'active',
          items: [
            {
              label: 'Registrar asignacion',
              routerLink: '/inventario/asignar',
              icon: 'pi pi-calendar-plus',
            },
            {
              label: 'Registrar prestamo', 
              routerLink: '/inventario/prestar',
              icon: 'pi pi-clock',
            },
            {
              label: 'Registrar devolucion',
              routerLink: '/inventario/designar',
              icon: 'pi pi-directions-alt',
            },
          ]
        },
        {
          label: 'Almacen',
          icon: 'pi pi-building',
          styleClass: this.linkActivated('/almacenes') ? 'active' : '',
          items: [
            {
              label: 'Lista de almacenes',
              routerLink: '/almacenes',
              icon: 'pi pi-building',
            }, 
          ]
        },
        {
          label: 'Reportes',
          icon: 'pi pi-chart-bar',
          styleClass: !this.linkActivated('/reporte') ? '' : 'active',
          items: [
            {
              label: 'Entradas',
              routerLink: '/reporte/entradas',
              icon: 'pi pi-sign-in',
            },
            {
              label: 'Salidas',
              routerLink: '/reporte/salidas',
              icon: 'pi pi-external-link',
            },
            {
              label: 'Inventario',
              routerLink: '/reporte/inventario',
              icon: 'pi pi-tags',
            },
            {
              label: 'Vales',
              routerLink: '/reporte/vales',
              icon: 'pi pi-tags',
            },
             
          ]
        },
        
        {
          label: 'Opciones',
          icon: 'pi pi-cog',
          styleClass: this.linkActivated('/Empleados') ? 'active' : '',
          items: [
            {
              label: 'Cambiar contraseña',
              routerLink: '/empleados/chngpassword',
              icon: 'pi pi-cog',
            },
          ]
        },

      ];
    }else if(this.rolUsr==='encargado'){
      this.items = [
        {
          label: 'Inicio',
          icon: 'pi pi-home',
          routerLink: '/',
          styleClass: !this.linkActivated('/') ? '' : 'active',
        },
        {
          label: 'Empleados',
          icon: 'pi pi-users',
          styleClass: this.linkActivated('/empleados') ? 'active' : '',
          items: [
            {
              label: 'Lista de usuarios',
              routerLink: '/empleados',
              icon: 'pi pi-globe',
            },
            {
              label: 'Lista de docentes',
              routerLink: '/empleados/docentes',
              icon: 'pi pi-id-card',
            },
          ]
        },
        {
          label: 'Inventario',
          icon: 'pi pi-box',
          styleClass: !this.linkActivated('/inventario') ? '' : 'active',
          items: [
            {
              label: 'Equipos de computo',
              routerLink: '/inventario/eqcomp',
              icon: 'pi pi-desktop',
            },
            {
              label: 'Activos fijos',
              routerLink: '/inventario/actfijo',
              icon: 'pi pi-money-bill',
            },
            {
              label: 'Consumibles',
              routerLink: '/inventario/consumible',
              icon: 'pi pi-shopping-cart',
            },
            {
              label: 'Registrar articulo',
              routerLink: '/inventario/agregar',
              icon: 'pi pi-plus-circle',
            },
            {
              label: 'Registrar numero de inventario a articulo',
              routerLink: '/inventario/rgninvart',
              icon: 'pi pi-plus-circle',
            },
            {
              label: 'Editar articulo',
              routerLink: '/inventario/editar',
              icon: 'pi pi-pencil',
            },
            {
              label: 'Borrar articulo',
              routerLink: '/inventario/borrar',
              icon: 'pi pi-trash',
            },
            {
              label: 'Borrar numero de inventario de articulo',
              routerLink: '/inventario/borrninvart',
              icon: 'pi pi-trash',
            },
          
          ]
        },
        {
          label: 'Operaciones inventario',
          icon: 'pi pi-briefcase',
          styleClass: !this.linkActivated('/inventario') ? '' : 'active',
          items: [
          
            {
              label: 'Almacenar articulo',
              routerLink: '/inventario/almacenar',
              icon: 'pi pi-inbox',
            },
            {
              label: 'Registrar asignacion',
              routerLink: '/inventario/asignar',
              icon: 'pi pi-calendar-plus',
            },
            {
              label: 'Registrar prestamo', 
              routerLink: '/inventario/prestar',
              icon: 'pi pi-clock',
            },
            {
              label: 'Registrar devolucion',
              routerLink: '/inventario/designar',
              icon: 'pi pi-directions-alt',
            },
          ]
        },
        {
          label: 'Almacen',
          icon: 'pi pi-building',
          styleClass: this.linkActivated('/almacenes') ? 'active' : '',
          items: [
            {
              label: 'Lista de almacenes',
              routerLink: '/almacenes',
              icon: 'pi pi-building',
            },
            {
              label: 'Agregar almacen',
              routerLink: '/almacenes/agregar',
              icon: 'pi pi-plus',
            },
           /* {
              label: 'Editar almacen',
              routerLink: '/almacenes/editar',
              icon: 'pi pi-plus',
            },
            {
              label: 'Borrar almacen',
              routerLink: '/almacenes/borrar',
              icon: 'pi pi-plus',
            },*/  
          ]
        },
        {
          label: 'Reportes',
          icon: 'pi pi-chart-bar',
          styleClass: !this.linkActivated('/reporte') ? '' : 'active',
          items: [
            {
              label: 'Entradas',
              routerLink: '/reporte/entradas',
              icon: 'pi pi-sign-in',
            },
            {
              label: 'Salidas',
              routerLink: '/reporte/salidas',
              icon: 'pi pi-external-link',
            },
            {
              label: 'Inventario',
              routerLink: '/reporte/inventario',
              icon: 'pi pi-tags',
            },
           {
              label: 'Asignaciones',
              routerLink: '/reporte/asignaciones',
              icon: 'pi pi-check',
            },
            {
              label: 'Prestamos',
              routerLink: '/reporte/prestamos',
              icon: 'pi pi-calendar-times',
            },
            {
              label: 'Devoluciones',
              routerLink: '/reporte/devoluciones',
              icon: 'pi pi-undo',
            },
            {
              label: 'Vales',
              routerLink: '/reporte/vales',
              icon: 'pi pi-tags',
            },
          ]
        },
        
        {
          label: 'Opciones',
          icon: 'pi pi-cog',
          styleClass: this.linkActivated('/Empleados') ? 'active' : '',
          items: [
            {
              label: 'Cambiar contraseña',
              routerLink: '/empleados/chngpassword',
              icon: 'pi pi-cog',
            },
          ]
        },

      ];
    }else{
      this.items = [
        {
          label: 'Inicio',
          icon: 'pi pi-home',
          routerLink: '/',
          styleClass: !this.linkActivated('/') ? '' : 'active',
        },
        {
          label: 'Empleados',
          icon: 'pi pi-users',
          styleClass: this.linkActivated('/empleados') ? 'active' : '',
          items: [
            {
              label: 'Lista de usuarios',
              routerLink: '/empleados',
              icon: 'pi pi-globe',
            },
            {
              label: 'Lista de docentes',
              routerLink: '/empleados/docentes',
              icon: 'pi pi-id-card',
            },
            {
              label: 'Agregar empleado',
              routerLink: '/empleados/agregar',
              icon: 'pi pi-plus-circle',
            },
            {
              label: 'Editar empleado',
              routerLink: '/empleados/editar',
              icon: 'pi pi-pencil',
            },
            {
              label: 'Eliminar empleado',
              routerLink: '/empleados/eliminar',
              icon: 'pi pi-trash',
            },
          ]
        },
        {
          label: 'Inventario',
          icon: 'pi pi-box',
          styleClass: !this.linkActivated('/inventario') ? '' : 'active',
          items: [
            {
              label: 'Equipos de computo',
              routerLink: '/inventario/eqcomp',
              icon: 'pi pi-desktop',
            },
            {
              label: 'Activos fijos',
              routerLink: '/inventario/actfijo',
              icon: 'pi pi-money-bill',
            },
            {
              label: 'Consumibles',
              routerLink: '/inventario/consumible',
              icon: 'pi pi-shopping-cart',
            },
            {
              label: 'Registrar articulo',
              routerLink: '/inventario/agregar',
              icon: 'pi pi-plus-circle',
            },
            {
              label: 'Registrar numero de inventario a articulo',
              routerLink: '/inventario/rgninvart',
              icon: 'pi pi-plus-circle',
            },
            {
              label: 'Editar articulo',
              routerLink: '/inventario/editar',
              icon: 'pi pi-pencil',
            },
            {
              label: 'Borrar articulo',
              routerLink: '/inventario/borrar',
              icon: 'pi pi-trash',
            },
            {
              label: 'Borrar numero de inventario de articulo',
              routerLink: '/inventario/borrninvart',
              icon: 'pi pi-trash',
            },
          
          ]
        },
        {
          label: 'Operaciones inventario',
          icon: 'pi pi-briefcase',
          styleClass: !this.linkActivated('/inventario') ? '' : 'active',
          items: [
          
            {
              label: 'Almacenar articulo',
              routerLink: '/inventario/almacenar',
              icon: 'pi pi-inbox',
            },
            {
              label: 'Registrar asignacion',
              routerLink: '/inventario/asignar',
              icon: 'pi pi-calendar-plus',
            },
            {
              label: 'Registrar prestamo', 
              routerLink: '/inventario/prestar',
              icon: 'pi pi-clock',
            },
            {
              label: 'Registrar devolucion',
              routerLink: '/inventario/designar',
              icon: 'pi pi-directions-alt',
            },
          ]
        },
        {
          label: 'Almacen',
          icon: 'pi pi-building',
          styleClass: this.linkActivated('/almacenes') ? 'active' : '',
          items: [
            {
              label: 'Lista de almacenes',
              routerLink: '/almacenes',
              icon: 'pi pi-building',
            },
            {
              label: 'Agregar almacen',
              routerLink: '/almacenes/agregar',
              icon: 'pi pi-plus',
            },
           /* {
              label: 'Editar almacen',
              routerLink: '/almacenes/editar',
              icon: 'pi pi-plus',
            },
            {
              label: 'Borrar almacen',
              routerLink: '/almacenes/borrar',
              icon: 'pi pi-plus',
            },*/  
          ]
        },
        {
          label: 'Reportes',
          icon: 'pi pi-chart-bar',
          styleClass: !this.linkActivated('/reporte') ? '' : 'active',
          items: [
            {
              label: 'Entradas',
              routerLink: '/reporte/entradas',
              icon: 'pi pi-sign-in',
            },
            {
              label: 'Salidas',
              routerLink: '/reporte/salidas',
              icon: 'pi pi-external-link',
            },
            {
              label: 'Inventario',
              routerLink: '/reporte/inventario',
              icon: 'pi pi-tags',
            },
            {
              label: 'Asignaciones',
              routerLink: '/reporte/asignaciones',
              icon: 'pi pi-check',
            },
            {
              label: 'Prestamos',
              routerLink: '/reporte/prestamos',
              icon: 'pi pi-calendar-times',
            },
            {
              label: 'Devoluciones',
              routerLink: '/reporte/devoluciones',
              icon: 'pi pi-undo',
            },
            {
              label: 'Vales',
              routerLink: '/reporte/vales',
              icon: 'pi pi-tags',
            },
          ]
        },
        
        {
          label: 'Opciones',
          icon: 'pi pi-cog',
          styleClass: this.linkActivated('/Empleados') ? 'active' : '',
          items: [
            {
              label: 'Cambiar contraseña',
              routerLink: '/empleados/chngpassword',
              icon: 'pi pi-cog',
            },
          ]
        },

      ];
    }
  }

  linkActivated(url?: string): boolean {
    return url === this.currentRoute;
  }
}

  /*  {
        label: 'Reportes',
        icon: 'pi pi-chart-bar',
        styleClass: this.linkActivated('/reportes') ? 'active' : '',
        items: [
          {
            label: 'Entradas',
            routerLink: '/reportes/entradas',
            icon: 'pi pi-chart-bar',
          },
          {
            label: 'Salidad',
            routerLink: '/reportes/salidas',
            icon: 'pi pi-chart-bar',
          },
          {
            label: 'Asignaciones',
            routerLink: '/reportes/asignaciones',
            icon: 'pi pi-chart-bar',
          },
          {
            label: 'Devoluciones',
            routerLink: '/reportes/devoluciones',
            icon: 'pi pi-chart-bar',
          },
        ]
      },*/