import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

  registroForm: FormGroup;
  formularioEnviado = false;

  constructor(private fb: FormBuilder) {
    this.registroForm = this.fb.group(
      {
        nombre: ['', [Validators.required]],
        apellido: ['', [Validators.required]],
        fechaNacimiento: ['', [Validators.required, this.validarEdadMinima]],
        correo: ['', [Validators.required, Validators.email]],
        password: ['', [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(18),
          Validators.pattern(/^(?=.*[A-Z])(?=.*\d).+$/)
        ]],
        confirmar: ['', [Validators.required]],
        direccion: ['']
      },
      {
        validators: this.validarPasswordsIguales
      }
    );
  }

  validarPasswordsIguales(formulario: AbstractControl): ValidationErrors | null {
    const password = formulario.get('password')?.value;
    const confirmar = formulario.get('confirmar')?.value;

    if (password && confirmar && password !== confirmar) {
      return { passwordsNoCoinciden: true };
    }

    return null;
  }

  validarEdadMinima(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const fechaNacimiento = new Date(control.value);
    const hoy = new Date();

    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
      edad--;
    }

    if (edad < 13) {
      return { edadMinima: true };
    }

    return null;
  }

  registrar() {
    this.formularioEnviado = true;

    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    console.log('Formulario válido:', this.registroForm.value);
  }

  limpiarFormulario() {
    this.registroForm.reset();
    this.formularioEnviado = false;
  }

  get nombre() {
    return this.registroForm.get('nombre');
  }

  get apellido() {
    return this.registroForm.get('apellido');
  }

  get fechaNacimiento() {
    return this.registroForm.get('fechaNacimiento');
  }

  get correo() {
    return this.registroForm.get('correo');
  }

  get password() {
    return this.registroForm.get('password');
  }

  get confirmar() {
    return this.registroForm.get('confirmar');
  }

  get direccion() {
    return this.registroForm.get('direccion');
  }
}