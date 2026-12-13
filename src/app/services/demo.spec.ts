import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { DemoService } from './demo';

describe('DemoService', () => {
  it('sends only the changed demo fields', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    const service = TestBed.inject(DemoService);
    const http = TestBed.inject(HttpTestingController);

    service.updateDemo('abc', { title: 'Second take' }).subscribe();
    const req = http.expectOne({ method: 'PATCH', url: 'http://localhost:3000/api/demos/abc' });
    expect(req.request.body).toEqual({ title: 'Second take' });
    req.flush({ _id: 'abc', title: 'Second take' });
    http.verify();
  });
});
