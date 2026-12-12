import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule],
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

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
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        void this.router.navigateByUrl(returnUrl === '/demos/new' ? returnUrl : '/');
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
