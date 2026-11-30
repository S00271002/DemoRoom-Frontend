import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Account } from '../models/account';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api/users';

  register(username: string, email: string, password: string) { //creates the account
    return this.http.post<Account>(
      `${this.baseUrl}/register`,
      { username, email, password }
    );
  }

  login(email: string, password: string) { //signs user in
    return this.http.post<Account>(
      `${this.baseUrl}/login`,
      { email, password },
      { withCredentials: true }
    );
  }

  getCurrentUser() {
    return this.http.get<Account>(
      `${this.baseUrl}/me`,
      { withCredentials: true }
    );
  }

  logout() {
    return this.http.post<void>(
      `${this.baseUrl}/logout`,
      null,
      { withCredentials: true }
    );
  }
}