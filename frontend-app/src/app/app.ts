import { Component } from '@angular/core';
import { Users } from './users/users';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Users],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'frontend-app';
}