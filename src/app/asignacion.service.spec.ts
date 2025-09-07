import { TestBed } from '@angular/core/testing';

import { asignacionService } from './asignacion.service';

describe('asignacionService', () => {
  let service: asignacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(asignacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
