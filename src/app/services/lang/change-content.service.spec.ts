import { TestBed } from '@angular/core/testing';

import { ChangeContentService } from './change-content.service';

describe('ChangeContentService', () => {
  let service: ChangeContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChangeContentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
