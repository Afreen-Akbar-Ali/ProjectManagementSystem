import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-user.html',
  styleUrls: ['./edit-user.css']
})
export class EditUser implements OnInit {

  userId = 0;
  fullName = '';
  email = '';
  username = '';
  password = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    this.http.get<any>(`http://localhost:5190/api/Users/${this.userId}`)
      .subscribe({
        next: (data) => {

          this.fullName = data.fullName;
          this.email = data.email;
          this.username = data.username;
          this.password = data.password;

        },
        error: (err) => {

          console.log(err);
          alert('User not found');
          this.router.navigate(['/users']);

        }
      });

  }

  updateUser(): void {

    const user = {
      userId: this.userId,
      fullName: this.fullName,
      email: this.email,
      username: this.username,
      password: this.password
    };

    this.http.put(`http://localhost:5190/api/Users/${this.userId}`, user)
      .subscribe({
        next: () => {

          alert('User Updated Successfully');

          this.router.navigate(['/users']);

        },
        error: (err) => {

          console.log(err);
          alert('Update Failed');

        }
      });

  }

}
