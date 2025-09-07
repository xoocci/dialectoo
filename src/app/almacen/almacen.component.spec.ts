import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenComponent } from './almacen.component';

describe('AlmacenComponent', () => {
  let component: almacenComponent;
  let fixture: ComponentFixture<almacenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
