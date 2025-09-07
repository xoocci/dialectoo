import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenListComponent } from './almacen-list.component';

describe('almacenListComponent', () => {
  let component: almacenListComponent;
  let fixture: ComponentFixture<almacenListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
