import { HttpClient } from '@angular/common/http';
import { Account } from '../models/account';
import { Injectable, inject, signal } from '@angular/core';
import { tap } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api/users';

  private readonly account = signal<Account | null>(null);
  readonly currentUser = this.account.asReadonly();

  register(username: string, email: string, password: string) { //creates the account
    return this.http.post<Account>(
      `${this.baseUrl}/register`,
      { username, email, password }
    );
  }

  login(email: string, password: string) {
    return this.http.post<Account>(
      `${this.baseUrl}/login`,
      { email, password },
      { withCredentials: true },
    ).pipe(tap((account) => this.account.set(account)));
  }

  getCurrentUser() {
    return this.http.get<Account>(
      `${this.baseUrl}/me`,
      { withCredentials: true },
    ).pipe(tap((account) => this.account.set(account)));
  }

  logout() {
    return this.http.post<void>(
      `${this.baseUrl}/logout`,
      null,
      { withCredentials: true },
    ).pipe(tap(() => this.account.set(null)));
  }
}