import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeAssignedItemsComponent } from './employee-assigned-items.component';

describe('EmployeeAssignedItemsComponent', () => {
  let component: EmployeeAssignedItemsComponent;
  let fixture: ComponentFixture<EmployeeAssignedItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeAssignedItemsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeAssignedItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
