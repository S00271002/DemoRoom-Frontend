import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './api-credentials';
import { AuthService } from './auth';

describe('authInterceptor', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { token: () => 'test-token' } },
      ],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('adds the bearer token to API requests', () => {
    const url = 'http://localhost:3000/api/bands';
    TestBed.inject(HttpClient).get(url).subscribe();
    const req = TestBed.inject(HttpTestingController).expectOne(url);
    expect(req.request.headers.get('Authorization')).toBe('Bearer test-token');
    req.flush([]);
  });

  it('leaves requests outside the API unchanged', () => {
    TestBed.inject(HttpClient).get('/assets/example.json').subscribe();
    const req = TestBed.inject(HttpTestingController).expectOne('/assets/example.json');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});
