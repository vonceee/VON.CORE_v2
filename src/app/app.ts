import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // <--- 1. Import this

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
