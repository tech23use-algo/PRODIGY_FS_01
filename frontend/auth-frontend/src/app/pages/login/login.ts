import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})


export class Login {
  loginForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required
    ])
  });

  errorMessage = signal('');

  constructor(
    private authService: AuthService,
    private router: Router,
    private title: Title
  ) { 
    this.title.setTitle('Login')
  }

  onSubmit() {

    this.errorMessage.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.authService.login({ email, password }).subscribe({

      next: (response) => {
        console.log('Login successful:', response);
        this.router.navigate(['/dashboard']);
      },

      error: (error) => {
        console.log('Login Error: ', error);

        this.errorMessage.set(
          error.error?.message || 'Login failed. Please try again.'
        );

        console.log('Current errorMessage:', this.errorMessage);
      }

    });

  }

}
