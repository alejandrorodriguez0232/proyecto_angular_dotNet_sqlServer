// src/app/services/producto.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = '/api/productos'; // Update with your actual API endpoint

  constructor(private http: HttpClient) { }

  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getProducto(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  /*createProducto(producto: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.apiUrl, producto, { headers }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error creating product:', error.error);
        return throwError(() => error);
      })
    );
  }

  updateProducto(id: number, producto: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, producto).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating product:', error.error);
        return throwError(() => error);
      })
    );
  }

  deleteProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error deleting product:', error.error);
        return throwError(() => error);
      })
    );
    return this.http.delete(`${this.apiUrl}/${id}`);
  }*/

  updateProducto(id: number, producto: any): Observable<any> {
    const updateDto = {
      id: id,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock
    };
    return this.http.put(`${this.apiUrl}/${id}`, updateDto).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error updating product:', error.error);
        return throwError(() => error);
      })
    );
  }

  createProducto(producto: any): Observable<any> {
    const createDto = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock
    };
    return this.http.post(this.apiUrl, createDto).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error creating product:', error.error);
        return throwError(() => error);
      })
    );
  }

  deleteProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error deleting product:', error.error);
        return throwError(() => error);
      })
    );
  }
}