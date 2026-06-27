import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-user.html',
  styleUrls: ['./add-user.css']
})
export class AddUser {

  fullName = '';
  email = '';
  username = '';
  password = '';
  message = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  saveUser() {

    const user = {
      fullName: this.fullName,
      email: this.email,
      username: this.username,
      password: this.password
    };

    this.http.post(
      'http://localhost:5190/api/Users',
      user
    ).subscribe({
      next: () => {
        alert('User Added Successfully');
        this.router.navigate(['/users']);
      },
      error: (err) => {
        console.log(err);
        this.message = 'Unable to add user';
      }
    });

  }

}
