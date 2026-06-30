import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './recuperar.component.html',
  styleUrl: './recuperar.component.css'
})
export class RecuperarComponent {

  recuperarForm: FormGroup;
  formularioEnviado = false;

  constructor(private fb: FormBuilder) {
    this.recuperarForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]]
    });
  }

  recuperarPassword() {
    this.formularioEnviado = true;

    if (this.recuperarForm.invalid) {
      this.recuperarForm.markAllAsTouched();
      return;
    }

    console.log('Correo de recuperación enviado:', this.recuperarForm.value.correo);
  }

  limpiarFormulario() {
    this.recuperarForm.reset();
    this.formularioEnviado = false;
  }

  get correo() {
    return this.recuperarForm.get('correo');
  }

}