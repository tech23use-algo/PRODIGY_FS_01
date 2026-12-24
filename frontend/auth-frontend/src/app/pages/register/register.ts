import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, ValidationErrors, ValidatorFn, AbstractControl } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Title } from '@angular/platform-browser';

const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {

  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  return password === confirmPassword ? null : { passwordMismatch: true };

};

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  successMessage = signal('');
  errorMessage = signal('');

  constructor(
    private authService: AuthService,
    private title: Title
  ) { 
    this.title.setTitle('Register');
  }

  registerForm = new FormGroup({

    fullName: new FormControl('', Validators.required),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', Validators.required)
  },
    { validators: passwordMatchValidator });

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { fullName, email, password } = this.registerForm.value;

    this.authService.register({ fullName, email, password }).subscribe({
      next: (response: any) => {
        this.successMessage.set('Registration successful! You can now login.');
        this.errorMessage.set('');
        console.log('Registration successful:', response);
      },

      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Registration failed. Please try again.'
        );
        this.successMessage.set('');
      }
    });


  }
}
