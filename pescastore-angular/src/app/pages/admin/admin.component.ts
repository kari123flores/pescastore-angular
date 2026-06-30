import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

  productos = [
    {
      id: 1,
      nombre: 'Caña de Pescar',
      precio: 25990,
      stock: 10
    },
    {
      id: 2,
      nombre: 'Carrete Profesional',
      precio: 18990,
      stock: 8
    },
    {
      id: 3,
      nombre: 'Set de Señuelos',
      precio: 9990,
      stock: 15
    }
  ];

}