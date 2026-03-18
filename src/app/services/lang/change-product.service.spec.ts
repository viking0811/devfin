import { TestBed } from '@angular/core/testing';

import { ChangeProductService } from './change-product.service';

describe('ChangeProductService', () => {
  let service: ChangeProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChangeProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
