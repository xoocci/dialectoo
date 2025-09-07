import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportEntriesTableComponent } from './report-entries-table.component';

describe('ReportEntriesTableComponent', () => {
  let component: ReportEntriesTableComponent;
  let fixture: ComponentFixture<ReportEntriesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportEntriesTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportEntriesTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
