import { ComponentFixture, TestBed } from '@angular/core/testing';

import { almacenDetailsComponent } from './almacen-details.component';

describe('almacenDetailsComponent', () => {
  let component: almacenDetailsComponent;
  let fixture: ComponentFixture<almacenDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ almacenDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(almacenDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
