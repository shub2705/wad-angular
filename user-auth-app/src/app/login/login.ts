import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { UserService } from '../user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  error = '';
  loggedInUser: any = null;

  constructor(private userService: UserService) {}

  loginUser(data: any) {
    const user = this.userService.getUser();

    if (
      user &&
      user.username === data.username &&
      user.password === data.password
    ) {
      this.loggedInUser = user;
      this.error = '';
    } else {
      this.loggedInUser = null;
      this.error = 'Invalid username or password';
    }
  }
}
