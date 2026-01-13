import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,  // Add this line
  imports: [RouterOutlet],
  template: `
    <h1>Welcome to {{title}}!</h1>

    <router-outlet />
  `,
   styles: [`
    .container {
      padding: 20px;
    }
  `],
})
export class App {
  title = 'frontend';
}
