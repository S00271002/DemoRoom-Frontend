import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  submitting = false;
  errorMessage = '';

  submit() {
    this.errorMessage = '';
    this.submitting = true;

    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.submitting = false;
        void this.router.navigateByUrl('/');
      },
      error: (error) => {
        this.submitting = false;
        this.errorMessage = error.status === 401
          ? 'Invalid email or password.'
          : 'Could not log in. Please try again.';
      },
    });
  }
}