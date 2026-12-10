import { DOCUMENT } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from './services/auth';

@Component({
  imports: [RouterLink, RouterOutlet, MatToolbarModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly darkMode = signal(true);
  protected readonly currentUser = this.auth.currentUser;

  constructor() {
    effect(() => {
      this.document.documentElement.dataset['theme'] =
        this.darkMode() ? 'dark' : 'light';
    });
  }

  protected toggleDarkMode(): void {
    this.darkMode.update((enabled) => !enabled);
  }

  protected logOut(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
