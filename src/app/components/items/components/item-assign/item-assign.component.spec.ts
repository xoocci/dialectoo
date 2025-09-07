import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemAssignComponent } from './item-assign.component';

describe('ItemAssignComponent', () => {
  let component: ItemAssignComponent;
  let fixture: ComponentFixture<ItemAssignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemAssignComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemAssignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
