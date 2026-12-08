import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <main>
      <h1>Create an account</h1>

      <form #registerForm="ngForm" (ngSubmit)="submit()">
        <label for="register-username">Username</label>
        <input
          id="register-username"
          name="username"
          autocomplete="nickname"
          [(ngModel)]="username"
          required
          maxlength="100"
        />

        <label for="register-email">Email</label>
        <input
          id="register-email"
          name="email"
          type="email"
          autocomplete="username"
          [(ngModel)]="email"
          required
          email
        />

        <label for="register-password">Password</label>
        <input
          id="register-password"
          name="password"
          type="password"
          autocomplete="new-password"
          aria-describedby="password-hint"
          [(ngModel)]="password"
          required
          minlength="15"
          maxlength="256"
        />
        <p id="password-hint">Use at least 15 characters.</p>

        <button
          type="submit"
          [disabled]="registerForm.invalid || !username.trim() || submitting()"
        >
          {{ submitting() ? 'Creating account…' : 'Create account' }}
        </button>

        @if (errorMessage()) {
          <p role="alert">{{ errorMessage() }}</p>
        }
      </form>

      <a routerLink="/login">Back to login</a>
    </main>
  `,
})
export class Register {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  email = '';
  password = '';
  readonly submitting = signal(false);
  readonly errorMessage = signal('');

  submit(): void {
    if (this.submitting()) {
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    this.auth.register(this.username.trim(), this.email.trim(), this.password).subscribe({
      next: () => {
        this.submitting.set(false);
        void this.router.navigateByUrl('/login');
      },
      error: (error) => {
        this.submitting.set(false);

        if (error.status === 409) {
          this.errorMessage.set('An account already uses that email. Try logging in.');
        } else if (error.status === 400) {
          this.errorMessage.set('Check your username, email, and password and try again.');
        } else {
          this.errorMessage.set('Could not create your account. Please try again.');
        }
      },
    });
  }
}