import { DOCUMENT } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from './services/auth';

@Component({
  imports: [RouterLink, RouterOutlet, MatToolbarModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly darkMode = signal(true);
  protected readonly currentUser = this.auth.currentUser;
  protected readonly checkingSession = signal(true);
  protected readonly loggingOut = signal(false);
  protected readonly authMessage = signal('');

  constructor() {
    effect(() => {
      this.document.documentElement.dataset['theme'] =
        this.darkMode() ? 'dark' : 'light';
    });
  }

  ngOnInit(): void {
    this.auth.getCurrentUser().subscribe({
      next: () => this.checkingSession.set(false),
      error: (error) => {
        this.checkingSession.set(false);

        if (error.status !== 401) {
          this.authMessage.set('Could not check your session. Refresh to try again.');
        }
      },
    });
  }

  protected toggleDarkMode(): void {
    this.darkMode.update((enabled) => !enabled);
  }

  protected logOut(): void {
    if (this.loggingOut()) {
      return;
    }

    this.loggingOut.set(true);
    this.authMessage.set('');

    this.auth.logout().subscribe({
      next: () => {
        this.loggingOut.set(false);
        void this.router.navigateByUrl('/login');
      },
      error: () => {
        this.loggingOut.set(false);
        this.authMessage.set('Could not log out. Please try again.');
      },
    });
  }
}