import { TestBed } from '@angular/core/testing';

import { responsableService } from './responsable.service';

describe('ResponsableService', () => {
  let service: responsableService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(responsableService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
