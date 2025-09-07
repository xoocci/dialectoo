import { TestBed } from '@angular/core/testing';

import { EqcompService } from './eqcomp.service';

describe('EqcompService', () => {
  let service: EqcompService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EqcompService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
