import { Component, ViewEncapsulation } from '@angular/core';
import { ReportService } from '../../services/report.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-report-list',
  templateUrl: './report-list.component.html',
  styleUrls: ['./report-list.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ReportListComponent {

  constructor(public reportService: ReportService,public router: Router) {
    if (!localStorage.getItem('user_info') || !localStorage.getItem('empleado_info') || !localStorage.getItem('responsable_info')) {
      // Redirigir al inicio de sesión
      this.router.navigateByUrl('/login');
    }
   // reportService.getEntries();
    reportService.activeItem=0;
  }

  exportExcel(): void {
    //this.reportService.exportExcel();
  }

  
  onActiveItemChange(event: any) {
    this.reportService.onActiveItemChange(event);
  }
}
