import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {

  productos: any[] = [];

  editando = false;
  productoIdEditar: number | null = null;

  nuevoProducto = {
    nombre: '',
    descripcion: '',
    categoria: '',
    stock: 0,
    precio: 0,
    imagen: ''
  };

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (datos) => {
        this.productos = datos;
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
      }
    });
  }

  guardarProducto(): void {
    if (this.editando && this.productoIdEditar !== null) {
      this.productoService
        .actualizarProducto(this.productoIdEditar, this.nuevoProducto)
        .subscribe({
          next: () => {
            this.cargarProductos();
            this.limpiarFormulario();
          },
          error: (error) => {
            console.error('Error al actualizar producto:', error);
          }
        });
    } else {
      this.productoService.agregarProducto(this.nuevoProducto).subscribe({
        next: () => {
          this.cargarProductos();
          this.limpiarFormulario();
        },
        error: (error) => {
          console.error('Error al agregar producto:', error);
        }
      });
    }
  }

  editarProducto(producto: any): void {
    this.editando = true;
    this.productoIdEditar = producto.id;

    this.nuevoProducto = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      categoria: producto.categoria,
      stock: producto.stock,
      precio: producto.precio,
      imagen: producto.imagen
    };
  }

  eliminarProducto(id: number): void {
    const confirmar = confirm('¿Deseas eliminar este producto?');

    if (!confirmar) {
      return;
    }

    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.cargarProductos();
      },
      error: (error) => {
        console.error('Error al eliminar producto:', error);
      }
    });
  }

  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  limpiarFormulario(): void {
    this.editando = false;
    this.productoIdEditar = null;

    this.nuevoProducto = {
      nombre: '',
      descripcion: '',
      categoria: '',
      stock: 0,
      precio: 0,
      imagen: ''
    };
  }

}