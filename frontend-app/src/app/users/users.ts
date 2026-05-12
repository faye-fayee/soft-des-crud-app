import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  usernameInput: string = '';
  selectedId: number | null = null;
  
  // Use a Signal for the users list to ensure instant UI updates
  users = signal<any[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.http.get<any[]>('http://localhost:3000/users').subscribe((data) => {
      // .set() notifies the template immediately
      this.users.set(data);
    });
  }

  addUser() {
    if (!this.usernameInput.trim()) return;
    this.http.post('http://localhost:3000/add-user', { name: this.usernameInput })
      .subscribe(() => {
        this.reset();
        this.getUsers();
      });
  }

  edit(user: any) {
    this.selectedId = user.id;
    this.usernameInput = user.name;
  }

  save() {
    if (!this.selectedId || !this.usernameInput.trim()) return;
    this.http.put(`http://localhost:3000/update-user/${this.selectedId}`, { name: this.usernameInput })
      .subscribe(() => {
        this.reset();
        this.getUsers();
      });
  }

  disableUser(id: number) {
    this.http.put(`http://localhost:3000/disable-user/${id}`, {})
      .subscribe(() => {
        this.getUsers();
      });
  }

  reset() {
    this.selectedId = null;
    this.usernameInput = '';
  }
}