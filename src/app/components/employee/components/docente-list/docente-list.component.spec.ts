import { ComponentFixture, TestBed } from '@angular/core/testing';

import { docenteListComponent } from './docente-list.component';

describe('docenteListComponent', () => {
  let component: docenteListComponent;
  let fixture: ComponentFixture<docenteListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ docenteListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(docenteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
