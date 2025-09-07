import { ComponentFixture, TestBed } from '@angular/core/testing';

import { empleadoComponent } from './empleado.component';

describe('EmpleadoComponent', () => {
  let component: empleadoComponent;
  let fixture: ComponentFixture<empleadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ empleadoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(empleadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
