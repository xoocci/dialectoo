import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Role } from '../../components/shared/roles';

@Injectable({
    providedIn: 'root'
})
export class AuthRoleGuard implements CanActivate {
    constructor(private router: Router, private authService: AuthService) { }

    canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
        const currentUser = this.authService.getCurrentUser();
        if (currentUser && currentUser.roles) {
            let roles = ["ADMIN", "USER"];
            const hasRequiredRole = currentUser.roles.some((role: any) => roles.includes(role));
            if (!hasRequiredRole) {
                this.router.navigateByUrl('/access-denied');
                return false;
            }
        }
        else {
            alert("NO AUTH")
        }

        return true;
    }
}