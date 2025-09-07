import { TestBed } from '@angular/core/testing';

import { empleadoService } from './empleado.service';

describe('EmpleadoService', () => {
  let service: empleadoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(empleadoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
