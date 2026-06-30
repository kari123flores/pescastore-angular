import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {

  perfilForm: FormGroup;
  formularioEnviado = false;

  constructor(private fb: FormBuilder) {
    this.perfilForm = this.fb.group({
      nombre: ['Kari Flores', [Validators.required]],
      correo: ['kari@pescastore.cl', [Validators.required, Validators.email]],
      direccion: ['Santiago, Chile']
    });
  }

  guardarPerfil() {
    this.formularioEnviado = true;

    if (this.perfilForm.invalid) {
      this.perfilForm.markAllAsTouched();
      return;
    }

    console.log('Perfil actualizado:', this.perfilForm.value);
  }

  limpiarFormulario() {
    this.perfilForm.reset({
      nombre: '',
      correo: '',
      direccion: ''
    });

    this.formularioEnviado = false;
  }

  get nombre() {
    return this.perfilForm.get('nombre');
  }

  get correo() {
    return this.perfilForm.get('correo');
  }

  get direccion() {
    return this.perfilForm.get('direccion');
  }

}