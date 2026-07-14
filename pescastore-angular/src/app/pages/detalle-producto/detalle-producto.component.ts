import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { CarritoService } from '../../services/carrito.service';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-producto.component.html',
  styleUrl: './detalle-producto.component.css'
})
export class DetalleProductoComponent implements OnInit {

  producto: any;
  mensaje: string = '';

  constructor(
    private route: ActivatedRoute,
    private carritoService: CarritoService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productoService.obtenerProductos().subscribe({
      next: (productos) => {
        this.producto = productos.find(
          producto => Number(producto.id) === id
        );
      },
      error: (error) => {
        console.error('Error al cargar el detalle del producto:', error);
      }
    });
  }

  agregarAlCarrito(): void {
    if (this.producto) {
      this.carritoService.agregarProducto(this.producto);
      this.mensaje = 'Producto agregado al carrito correctamente.';
    }
  }

}