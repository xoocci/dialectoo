import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportAssigneeTableComponent } from './report-assignee-table.component';

describe('ReportAssigneeTableComponent', () => {
  let component: ReportAssigneeTableComponent;
  let fixture: ComponentFixture<ReportAssigneeTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportAssigneeTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportAssigneeTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
