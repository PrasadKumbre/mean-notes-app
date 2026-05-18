import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(
    public authService: AuthService,
    private router: Router
  ) { }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.clearLoggedIn();
        this.router.navigate(['/login']);
      },
      error: () => {
        // clear locally even if server fails
        this.authService.clearLoggedIn();
        this.router.navigate(['/login']);
      }
    });
  }
}
