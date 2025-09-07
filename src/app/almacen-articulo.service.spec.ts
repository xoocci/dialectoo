import { TestBed } from '@angular/core/testing';

import { AlmacenArticuloService } from './almacen-articulo.service';

describe('AlmacenArticuloService', () => {
  let service: AlmacenArticuloService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlmacenArticuloService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
