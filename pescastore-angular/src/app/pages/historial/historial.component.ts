import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial.component.html',
  styleUrl: './historial.component.css'
})
export class HistorialComponent {

  compras = [
    {
      fecha: '20/06/2026',
      producto: 'Caña de Pescar',
      total: 25990
    },
    {
      fecha: '22/06/2026',
      producto: 'Carrete Profesional',
      total: 18990
    },
    {
      fecha: '25/06/2026',
      producto: 'Set de Señuelos',
      total: 9990
    }
  ];

}