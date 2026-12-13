import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { BandService } from './band';

describe('BandService', () => {
  it('creates a band with its name', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    const service = TestBed.inject(BandService);
    const http = TestBed.inject(HttpTestingController);

    service.createBand('Example Band').subscribe();
    const req = http.expectOne({ method: 'POST', url: 'http://localhost:3000/api/bands' });
    expect(req.request.body).toEqual({ name: 'Example Band' });
    req.flush({ _id: 'abc', name: 'Example Band' });
    http.verify();
  });
});
