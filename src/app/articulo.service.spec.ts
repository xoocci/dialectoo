import { TestBed } from '@angular/core/testing';

import { articuloService } from './articulo.service';

describe('ArticuloService', () => {
  let service: articuloService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(articuloService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
