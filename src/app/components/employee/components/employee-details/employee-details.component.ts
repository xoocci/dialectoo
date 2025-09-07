import { Component } from '@angular/core';
import { EmployeeCrudService } from '../../service/employee-crud.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.scss']
})
export class EmployeeDetailsComponent {
  item: any;
  constructor(public crudService: EmployeeCrudService, private router: Router) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
    this.item = this.crudService.employeeSelected;
  }
}
