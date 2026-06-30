import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-producto.component.html',
  styleUrl: './detalle-producto.component.css'
})
export class DetalleProductoComponent {

  producto: any;
  mensaje: string = '';

  productos = [
    {
      id: 1,
      nombre: 'Caña de Pescar',
      descripcion: 'Caña resistente ideal para pesca en ríos y lagos.',
      precio: 25990,
      imagen: 'https://placehold.co/600x400?text=Caña+de+Pescar'
    },
    {
      id: 2,
      nombre: 'Carrete Profesional',
      descripcion: 'Carrete liviano y de alta resistencia.',
      precio: 18990,
      imagen: 'https://placehold.co/600x400?text=Carrete'
    },
    {
      id: 3,
      nombre: 'Set de Señuelos',
      descripcion: 'Pack de señuelos para diferentes especies.',
      precio: 9990,
      imagen: 'https://placehold.co/600x400?text=Señuelos'
    },
    {
      id: 4,
      nombre: 'Caja Organizadora',
      descripcion: 'Caja plástica para ordenar anzuelos, líneas y accesorios.',
      precio: 12990,
      imagen: 'https://placehold.co/600x400?text=Caja'
    },
    {
      id: 5,
      nombre: 'Línea de Pesca',
      descripcion: 'Línea resistente para pesca deportiva.',
      precio: 6990,
      imagen: 'https://placehold.co/600x400?text=Línea'
    },
    {
      id: 6,
      nombre: 'Anzuelos Pack',
      descripcion: 'Pack de anzuelos de distintos tamaños.',
      precio: 3990,
      imagen: 'https://placehold.co/600x400?text=Anzuelos'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private carritoService: CarritoService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.producto = this.productos.find(producto => producto.id === id);
  }

  agregarAlCarrito() {
    this.carritoService.agregarProducto(this.producto);
    this.mensaje = 'Producto agregado al carrito correctamente.';
  }

}