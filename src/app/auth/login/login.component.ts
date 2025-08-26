import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  login() {
    // Get users from localStorage
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');

    // Check credentials
    const user = users.find(u => u.email === this.email && u.password === this.password);

    if (user) {
      // Save current logged-in user
      localStorage.setItem('currentUser', JSON.stringify(user));

      // Redirect to Home page
      this.router.navigate(['/home']);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}


