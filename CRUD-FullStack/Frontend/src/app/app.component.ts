// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ProductListComponent],
  template: `
    <div class="container mt-4">
      <h1>Gestión de Productos</h1>
      <div class="row">
        <div class="col-12">
          <app-product-list></app-product-list>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'frontend';
}