import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenEditComponent } from './almacen-edit.component';

describe('almacenEditComponent', () => {
  let component: almacenEditComponent;
  let fixture: ComponentFixture<almacenEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenEditComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
