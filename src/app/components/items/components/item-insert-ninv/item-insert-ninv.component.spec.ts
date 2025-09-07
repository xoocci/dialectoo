import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemInsertNinvComponent } from './item-insert-ninv.component';

describe('ItemInsertNinvComponent', () => {
  let component: ItemInsertNinvComponent;
  let fixture: ComponentFixture<ItemInsertNinvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemInsertNinvComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemInsertNinvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
