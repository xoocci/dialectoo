import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeAssignItemComponent } from './employee-assign-item.component';

describe('EmployeeAssignItemComponent', () => {
  let component: EmployeeAssignItemComponent;
  let fixture: ComponentFixture<EmployeeAssignItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeAssignItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeAssignItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
