
import { Role } from '../enum/roles';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    key: string = "TOKEN";
    user_info: any; // Para almacenar la información del usuario
  empleado_info: any;
    constructor(private router: Router, private http: HttpClient,public messageService: MessageService,) { }

    isAuthenticated(): boolean {
        return !!localStorage.getItem(this.key);
    }

    getCurrentUser() {
      return {
          name: "hidden hidden hidden",
          roles: [Role.USER]
      }
  }

    login(idusuario: string, password: string): void {
        // Realiza la solicitud de autenticación al servidor Laravel
        this.http.post<any>('http://127.0.0.1:8000/login', {idusuario, password }).subscribe(
            response => {
                // Almacena el token de acceso en localStorage o en otro lugar seguro
                localStorage.setItem(this.key, response.token);
                localStorage.setItem('user_info', JSON.stringify(response.user_info)); // Guarda la información del usuario en localStorage
                localStorage.setItem('empleado_info', JSON.stringify(response.empleado_info)); // Guarda la información del empleado en localStorage
                localStorage.setItem('responsable_info', JSON.stringify(response.responsable_info));
                this.router.navigateByUrl('/');
            },
            error => {
                if (error.status === 401 && error.error && error.error.error === 'Contraseña incorrecta') {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Contraseña incorrecta',
                    });
                } else if (error.status === 401 && error.error && error.error.error === 'Usuario no encontrado') {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Usuario no encontrado',
                    });
                } else {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Fallo algo',
                    });
                }
                console.error('Error de autenticación:', error);
            }
        );
    }
    getUserInfoFromLocalStorage(): any {
      const userInfoString = localStorage.getItem('user_info');
      return userInfoString ? JSON.parse(userInfoString) : null;
    }
    getEmpleadoInfoFromLocalStorage(): any {
      const empleadoInfoString = localStorage.getItem('empleado_info');
      return empleadoInfoString ? JSON.parse(empleadoInfoString) : null;
    }
    getResponsableInfoFromLocalStorage(): any {
      const responsableInfoString = localStorage.getItem('responsable_info');
      return responsableInfoString ? JSON.parse(responsableInfoString) : null;
    }

    register(): void {
        // Implementa la lógica para el registro de usuario si es necesario
        // Puedes enviar una solicitud POST al backend para registrar un nuevo usuario
    }

    logout(): void {
        localStorage.removeItem(this.key);
        localStorage.removeItem('user_info');
        localStorage.removeItem('empleado_info');
        this.router.navigateByUrl('/login');
    }
}
