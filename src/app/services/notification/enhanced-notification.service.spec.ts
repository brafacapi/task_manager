import { TestBed } from '@angular/core/testing';

import { EnhancedNotificationService } from './enhanced-notification.service';

describe('EnhancedNotificationService', () => {
  let service: EnhancedNotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnhancedNotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
