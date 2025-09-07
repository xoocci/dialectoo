import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenCreateComponent } from './almacen-create.component';

describe('almacenCreateComponent', () => {
  let component: almacenCreateComponent;
  let fixture: ComponentFixture<almacenCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenCreateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
