import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent implements OnInit {

  productosCarrito: any[] = [];

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    this.productosCarrito = this.carritoService.obtenerCarrito();
  }

  get total() {
    return this.productosCarrito.reduce(
      (suma, producto) => suma + producto.precio * (producto.cantidad || 1),
      0
    );
  }

  vaciarCarrito() {
    this.carritoService.vaciarCarrito();
    this.productosCarrito = [];
  }

}