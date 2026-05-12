import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  users: any[] = [];
  selectedId: number | null = null;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.http.get<any[]>('http://localhost:3000/users').subscribe((data) => {
      this.users = data;
      this.cdr.detectChanges(); // Fixes the 1-click delay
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

  // UPDATED: "Disable" instead of "Remove"
  disableUser(id: number) {
    this.http.put(`http://localhost:3000/disable-user/${id}`, {})
      .subscribe(() => this.getUsers());
  }

  reset() {
    this.selectedId = null;
    this.usernameInput = '';
    this.cdr.detectChanges();
  }
}