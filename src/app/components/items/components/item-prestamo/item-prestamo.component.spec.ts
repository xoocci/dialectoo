import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemPrestamoComponent } from './item-prestamo.component';

describe('ItemPrestamoComponent', () => {
  let component: ItemPrestamoComponent;
  let fixture: ComponentFixture<ItemPrestamoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemPrestamoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemPrestamoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
