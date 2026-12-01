import { TestBed } from '@angular/core/testing';

import { Confservice } from './confservice';

describe('Confservice', () => {
  let service: Confservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Confservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
