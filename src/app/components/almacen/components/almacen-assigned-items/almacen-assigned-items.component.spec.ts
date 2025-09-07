import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenAssignedItemsComponent } from './almacen-assigned-items.component';

describe('almacenAssignedItemsComponent', () => {
  let component: almacenAssignedItemsComponent;
  let fixture: ComponentFixture<almacenAssignedItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenAssignedItemsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenAssignedItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
