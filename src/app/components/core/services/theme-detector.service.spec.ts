import { TestBed } from '@angular/core/testing';

import { ThemeDetectorService } from './theme-detector.service';

describe('ThemeDetectorService', () => {
  let service: ThemeDetectorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeDetectorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
