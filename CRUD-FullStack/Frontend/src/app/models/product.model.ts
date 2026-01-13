// src/app/models/producto.model.ts
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  fechaCreacion: Date;
  fechaActualizacion?: Date;
}

export interface CreateProductoDTO {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}

export interface UpdateProductoDTO {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}
