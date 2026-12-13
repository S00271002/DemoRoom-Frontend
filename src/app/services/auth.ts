import { HttpClient } from '@angular/common/http';
import { Account } from '../models/account';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private baseUrl = 'http://localhost:3000/api/users';

    private accessToken = signal<string | null>(null);
    private account = signal<Account | null>(null);

    readonly currentUser = this.account.asReadonly();
    readonly token = this.accessToken.asReadonly();

    readonly isAuthenticated = computed(
        () => this.token() !== null
    );

    register(username: string, email: string, password: string) {
        return this.http.post<Account>(
            `${this.baseUrl}/register`,
            { username, email, password }
        );
    }

    login(email: string, password: string) {
        return this.http.post<{ token: string; user: Account }>(
            `${this.baseUrl}/login`,
            { email, password }
        ).pipe(
            tap(response => {
                this.accessToken.set(response.token);
                this.account.set(response.user);
            })
        );
    }

    logout() {
        this.accessToken.set(null);
        this.account.set(null);
    }
}
