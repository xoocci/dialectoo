import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenAssignItemComponent } from './almacen-assign-item.component';

describe('almacenAssignItemComponent', () => {
  let component: almacenAssignItemComponent;
  let fixture: ComponentFixture<almacenAssignItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenAssignItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenAssignItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
