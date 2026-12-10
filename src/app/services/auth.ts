import { HttpClient } from '@angular/common/http';
import { Account } from '../models/account';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap, map } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api/users';

  private readonly accessToken = signal<string | null>(null);
  private expiryTimer?: ReturnType<typeof setTimeout>;
  private readonly account = signal<Account | null>(null);
  readonly currentUser = this.account.asReadonly();
  readonly token = this.accessToken.asReadonly();
  readonly isAuthenticated = computed(() => this.token() !== null);

  register(username: string, email: string, password: string) { //creates the account
    return this.http.post<Account>(
      `${this.baseUrl}/register`,
      { username, email, password }
    );
  }

  login(email: string, password: string) {
    return this.http.post<{ token: string; user: Account }>(
      `${this.baseUrl}/login`,
      { email, password },
    ).pipe(
      tap(({ token, user }) => {
        // Read the expiry for the UI. Express verifies the signature on API requests.
        const payload = token.split('.')[1];
        const { exp } = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));

        this.accessToken.set(token);
        this.account.set(user);
        this.scheduleExpiry(exp * 1000);
      }),
      map((response) => response.user),
    );
  }

  logout(): void {
    clearTimeout(this.expiryTimer);
    this.accessToken.set(null);
    this.account.set(null);
  }

  private scheduleExpiry(expiresAt: number): void {
    clearTimeout(this.expiryTimer);
    const remaining = expiresAt - Date.now();

    if (remaining <= 0) {
      this.logout();
      return;
    }

    this.expiryTimer = setTimeout(
      () => this.scheduleExpiry(expiresAt),
      Math.min(remaining, 2_147_483_647),
    );
  }
}
