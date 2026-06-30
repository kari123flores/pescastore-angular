import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent {

  productosCarrito = [
    {
      nombre: 'Caña de Pescar',
      precio: 25990,
      cantidad: 1
    },
    {
      nombre: 'Set de Señuelos',
      precio: 9990,
      cantidad: 2
    }
  ];

  get total() {
    return this.productosCarrito.reduce(
      (suma, producto) => suma + producto.precio * producto.cantidad, 0
    );
  }

  vaciarCarrito() {
    this.productosCarrito = [];
  }

}