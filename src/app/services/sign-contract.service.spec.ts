import { TestBed } from '@angular/core/testing';

import { SignContractService } from './sign-contract.service';

describe('SignContractService', () => {
  let service: SignContractService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SignContractService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
