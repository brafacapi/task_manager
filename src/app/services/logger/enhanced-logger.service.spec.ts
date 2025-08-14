import { TestBed } from '@angular/core/testing';

import { EnhancedLoggerService } from './enhanced-logger.service';

describe('EnhancedLoggerService', () => {
  let service: EnhancedLoggerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnhancedLoggerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
