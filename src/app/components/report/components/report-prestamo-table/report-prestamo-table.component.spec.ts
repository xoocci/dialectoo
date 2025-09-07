import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportPrestamoTableComponent } from './report-prestamo-table.component';

describe('ReportAsignacionTableComponent', () => {
  let component: ReportPrestamoTableComponent;
  let fixture: ComponentFixture<ReportPrestamoTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportPrestamoTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportPrestamoTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
