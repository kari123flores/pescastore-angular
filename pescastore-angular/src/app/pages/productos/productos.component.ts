import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {

  productos = [
    {
      id: 1,
      nombre: 'Caña de Pescar',
      descripcion: 'Caña resistente ideal para pesca en ríos y lagos.',
      precio: 25990,
      imagen: 'https://placehold.co/300x200?text=Caña+de+Pescar'
    },
    {
      id: 2,
      nombre: 'Carrete Profesional',
      descripcion: 'Carrete liviano y de alta resistencia.',
      precio: 18990,
      imagen: 'https://placehold.co/300x200?text=Carrete'
    },
    {
      id: 3,
      nombre: 'Set de Señuelos',
      descripcion: 'Pack de señuelos para diferentes especies.',
      precio: 9990,
      imagen: 'https://placehold.co/300x200?text=Señuelos'
    },
    {
      id: 4,
      nombre: 'Caja Organizadora',
      descripcion: 'Caja plástica para ordenar anzuelos, líneas y accesorios.',
      precio: 12990,
      imagen: 'https://placehold.co/300x200?text=Caja'
    },
    {
      id: 5,
      nombre: 'Línea de Pesca',
      descripcion: 'Línea resistente para pesca deportiva.',
      precio: 6990,
      imagen: 'https://placehold.co/300x200?text=Línea'
    },
    {
      id: 6,
      nombre: 'Anzuelos Pack',
      descripcion: 'Pack de anzuelos de distintos tamaños.',
      precio: 3990,
      imagen: 'https://placehold.co/300x200?text=Anzuelos'
    }
  ];

}