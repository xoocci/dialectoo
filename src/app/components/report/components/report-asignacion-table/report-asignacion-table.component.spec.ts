import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportAsignacionTableComponent } from './report-asignacion-table.component';

describe('ReportAsignacionTableComponent', () => {
  let component: ReportAsignacionTableComponent;
  let fixture: ComponentFixture<ReportAsignacionTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportAsignacionTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportAsignacionTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
