import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserListComponent implements OnInit {

  users: any[] = [];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {

    this.http.get<any[]>('http://localhost:5190/api/Users')
      .subscribe({
        next: (data) => {

          console.log("API Data:", data);

          this.users = data;

          this.cdr.detectChanges();

          console.log("Users Array:", this.users);

        },
        error: (err) => {
          console.error(err);
        }
      });

  }

  deleteUser(id: number): void {

    if (!confirm('Delete this user?')) {
      return;
    }

    this.http.delete(`http://localhost:5190/api/Users/${id}`)
      .subscribe({
        next: () => {

          alert("Deleted Successfully");

          this.users = this.users.filter(x => x.userId !== id);

          this.cdr.detectChanges();

        },
        error: (err) => {
          console.error(err);
        }
      });

  }

}
