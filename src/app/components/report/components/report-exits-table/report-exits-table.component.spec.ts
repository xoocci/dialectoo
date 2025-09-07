import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportExitsTableComponent } from './report-exits-table.component';

describe('ReportExitsTableComponent', () => {
  let component: ReportExitsTableComponent;
  let fixture: ComponentFixture<ReportExitsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportExitsTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportExitsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
