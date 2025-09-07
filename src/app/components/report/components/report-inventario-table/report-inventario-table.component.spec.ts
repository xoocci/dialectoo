import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportInventarioTableComponent } from './report-inventario-table.component';

describe('ReportInventarioTableComponent', () => {
  let component: ReportInventarioTableComponent;
  let fixture: ComponentFixture<ReportInventarioTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportInventarioTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportInventarioTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
