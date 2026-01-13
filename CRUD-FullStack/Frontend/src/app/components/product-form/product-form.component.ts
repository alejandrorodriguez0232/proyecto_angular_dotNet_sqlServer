import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent {
  @Input() producto: any = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  productoForm: FormGroup;

  // Add getters for form controls
  get nombre() { return this.productoForm.get('nombre') as FormControl; }
  get descripcion() { return this.productoForm.get('descripcion') as FormControl; }
  get precio() { return this.productoForm.get('precio') as FormControl; }
  get stock() { return this.productoForm.get('stock') as FormControl; }

  constructor(private fb: FormBuilder) {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      descripcion: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(500)]],
      precio: [0, [Validators.required, Validators.min(0.01), Validators.max(10000)]],
      stock: [0, [Validators.required, Validators.min(0), Validators.max(1000)]]
    });
  }

  ngOnInit(): void {
    if (this.producto) {
      this.productoForm.patchValue(this.producto);
    }
  }

  onSubmit(): void {
    if (this.productoForm.valid) {
      this.save.emit(this.productoForm.value);
    }
  }

  onCancelClick(): void {
    this.cancel.emit();
  }
}