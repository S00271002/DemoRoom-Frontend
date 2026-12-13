import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth';

describe('AuthService', () => {
  it('stores the signed-in user and clears the session on logout', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    const service = TestBed.inject(AuthService);
    const http = TestBed.inject(HttpTestingController);

    const user = { id: 'abc', username: 'Alex', email: 'alex@example.com' };
    const payload = btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 60 }));
    const token = 'header.' + payload + '.signature';
    service.login(user.email, 'example password').subscribe();
    http.expectOne({ method: 'POST', url: 'http://localhost:3000/api/users/login' }).flush({ user, token });
    expect(service.token()).toBe(token);
    expect(service.currentUser()).toEqual(user);
    service.logout();
    expect(service.isAuthenticated()).toBe(false);
    expect(service.currentUser()).toBeNull();
    http.verify();
  });
});
