import { TestBed } from '@angular/core/testing';

import { ArticulosPrestadosService } from './articulos-prestados.service';

describe('ArticulosPrestadosService', () => {
  let service: ArticulosPrestadosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArticulosPrestadosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
