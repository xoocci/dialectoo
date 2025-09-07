import { TestBed } from '@angular/core/testing';

import { actfijoService } from './actfijo.service';

describe('actfijoService', () => {
  let service: actfijoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(actfijoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
