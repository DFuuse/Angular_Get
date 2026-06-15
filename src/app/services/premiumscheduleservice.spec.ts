import { TestBed } from '@angular/core/testing';

import { Premiumscheduleservice } from './premiumscheduleservice';

describe('Premiumscheduleservice', () => {
  let service: Premiumscheduleservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Premiumscheduleservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
