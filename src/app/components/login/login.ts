import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {

    this.loading = true;
    this.errorMessage = '';

    const payload = {
      email: this.email,
      password: this.password
    };

    this.authService.login(payload).subscribe({
      next: () => {

        const role = this.authService.getRole();

        if (role === 'Admin') {
          this.router.navigate(['/admin-dashboard']);
        }
        else if (role === 'Agent') {
          this.router.navigate(['/agent-dashboard']);
        }
        else if (role === 'Customer') {
          this.router.navigate(['/customer-dashboard']);
        }

        this.loading = false;
      },

      error: (err: any) => {
        this.loading = false;
        this.errorMessage =
          err?.error?.message || 'Invalid email or password';
      }
    });
  }
}