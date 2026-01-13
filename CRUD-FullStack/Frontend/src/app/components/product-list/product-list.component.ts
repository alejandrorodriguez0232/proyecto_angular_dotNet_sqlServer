// src/app/components/product-list/product-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, SlicePipe } from '@angular/common';
import { NgClass } from '@angular/common';
import { ProductoService } from '../../services/producto.service';
import { ProductFormComponent } from '../product-form/product-form.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, NgClass, CurrencyPipe, SlicePipe, ProductFormComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  productos: any[] = [];
  selectedProduct: any = null;
  isEditing = false;

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => this.productos = data,
      error: (error) => console.error('Error loading products', error)
    });
  }

  onNew(): void {
    this.selectedProduct = null;
    this.isEditing = true;
  }

  onSelect(producto: any): void {
    this.selectedProduct = { ...producto };
    this.isEditing = true;
  }

  /*onSave(producto: any): void {
    if (producto.id) {
      this.productoService.updateProducto(producto.id, producto).subscribe({
        next: () => {
          this.loadProducts();
          this.isEditing = false;
        },
        error: (error) => console.error('Error updating product', error)
      });
    } else {
      this.productoService.createProducto(producto).subscribe({
        next: () => {
          this.loadProducts();
          this.isEditing = false;
        },
        error: (error) => console.error('Error creating product', error)
      });
    }
  }*/
 /*onSave(producto: any): void {
  const operation = producto.id 
    ? this.productoService.updateProducto(producto.id, producto)
    : this.productoService.createProducto(producto);

  operation.subscribe({
    next: () => {
      this.loadProducts();
      this.isEditing = false;
      this.selectedProduct = null;
    },
    error: (error) => {
      console.error('Error saving product:', error);
      // Optionally show an error message to the user
      alert('Error al guardar el producto. Por favor, intente de nuevo.');
    }
  });
}*/

  onSave(producto: any): void {
    const operation = producto.id 
      ? this.productoService.updateProducto(producto.id, producto)
      : this.productoService.createProducto(producto);

    operation.subscribe({
      next: () => {
        this.loadProducts();
        this.isEditing = false;
        this.selectedProduct = null;
        alert('Producto guardado exitosamente');
      },
      error: (error) => {
        console.error('Error saving product:', error);
        let errorMessage = 'Error al guardar el producto. Por favor, intente de nuevo.';
        if (error.status === 409) {
          errorMessage = 'Ya existe un producto con ese nombre.';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        }
        alert(errorMessage);
      }
    });
  }

  onDelete(id: number): void {
    if (confirm('¿Está seguro de eliminar este producto?')) {
      this.productoService.deleteProducto(id).subscribe({
        next: () => {
          this.loadProducts();
          this.isEditing = false;
        },
        error: (error) => console.error('Error deleting product', error)
      });
    }
  }

  onCancel(): void {
    this.isEditing = false;
    this.selectedProduct = null;
  }
}