import { TestBed } from '@angular/core/testing';

import { GpayService } from './gpay.service';

describe('GpayService', () => {
  let service: GpayService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GpayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
