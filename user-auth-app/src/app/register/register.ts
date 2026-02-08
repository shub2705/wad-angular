import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  registerUser(data: any) {
    this.userService.setUser(data);
    this.router.navigate(['/profile']);
  }
}
