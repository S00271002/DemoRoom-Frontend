import { TestBed } from '@angular/core/testing';
import { ApiCredentials } from './api-credentials';

describe('ApiCredentials', () => {
  let service: ApiCredentials;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiCredentials);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
