import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes,ExtraOptions } from '@angular/router';
import { ErrorComponent } from './components/error/error.component';
import { empleadoComponent } from './empleado/empleado.component';
import { articuloComponent } from './articulo/articulo.component';
import { almacenComponent } from './almacen/almacen.component';
import { LoginComponent } from './modules/login/login.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { AuthGuard } from './shared/guards/auth.guard';
const routerOptions: ExtraOptions = {
  onSameUrlNavigation: 'reload'
};
const routes: Routes = [
  
  {
    path: '',
    loadChildren: () => import('./routes/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    loadChildren: () => import('./routes/unauth/unauth.module').then(m => m.UnauthModule)
  },
  { path: 'login', component: LoginComponent, canActivate: [AuthGuard], data: { access: true } },
  { path: 'home', component: SidebarComponent, canActivate: [AuthGuard], data: { access: false } },
  {
    path:'error',
    component: ErrorComponent
  },
  {
    path:'**',
    redirectTo: 'error'
  },
  {
    path:'empleados',
    component:empleadoComponent
  }
  ,
  {
    path:'articulos',
    component:articuloComponent
  }
  ,
  {
    path:'almacenes',
    component:almacenComponent
  }
  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
