import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule],
  template: `
    <main class="account-page">
      <h1>Create an account</h1>

      <form class="form-panel" #registerForm="ngForm" (ngSubmit)="submit()">
        <mat-form-field appearance="outline">
          <mat-label>Username</mat-label>
          <input
            matInput
            id="register-username"
            name="username"
            autocomplete="nickname"
            [(ngModel)]="username"
            required
            maxlength="100"
          />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input
            matInput
            id="register-email"
            name="email"
            type="email"
            autocomplete="username"
            [(ngModel)]="email"
            required
            email
          />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Password</mat-label>
          <input
            matInput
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
        </mat-form-field>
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

      <a routerLink="/login" class="login-link">Back to login</a>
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
