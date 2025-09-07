import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemDeleteNinvComponent } from './item-delete-ninv.component';

describe('ItemDeleteNinvComponent', () => {
  let component: ItemDeleteNinvComponent;
  let fixture: ComponentFixture<ItemDeleteNinvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemDeleteNinvComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemDeleteNinvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
