
import { Component, signal, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  fullName = signal('');
  enteredEmail = signal('');
  accountStatus = signal('Active');

  constructor(
    private authService: AuthService,
    private router: Router,
    private title: Title
  ) {
    this.title.setTitle('Dashboard');
  }

  ngOnInit() {

    this.authService.getProfile().subscribe({

      next: (response: any) => {
        this.fullName.set(response.user.fullName);
        this.enteredEmail.set(response.user.email);
      },

      error: (error) => {
        console.log('Profile error:', error);
        this.router.navigate(['/login']);
      }

    });

  }

  logout() {
    this.authService.logout().subscribe({

      next: () => {
        this.router.navigate(['/login']);
      },

      error: (error) => {
        console.log('Logout error:', error);
      }

    });
  }

}
