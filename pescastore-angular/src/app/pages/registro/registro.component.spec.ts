import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RegistroComponent } from './registro.component';

describe('RegistroComponent', () => {
  let component: RegistroComponent;
  let fixture: ComponentFixture<RegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe ser inválido cuando el formulario está vacío', () => {
    expect(component.registroForm.valid).toBeFalse();
  });

  it('debe ser válido cuando todos los datos son correctos', () => {
    component.registroForm.setValue({
      nombre: 'Kari',
      apellido: 'Flores',
      fechaNacimiento: '2000-01-01',
      correo: 'kari@gmail.com',
      password: 'Kari123',
      confirmar: 'Kari123',
      direccion: 'Santiago'
    });

    expect(component.registroForm.valid).toBeTrue();
  });

  it('debe ser inválido cuando las contraseñas no coinciden', () => {
    component.registroForm.setValue({
      nombre: 'Kari',
      apellido: 'Flores',
      fechaNacimiento: '2000-01-01',
      correo: 'kari@gmail.com',
      password: 'Kari123',
      confirmar: 'Otra123',
      direccion: 'Santiago'
    });

    expect(component.registroForm.valid).toBeFalse();
    expect(component.registroForm.hasError('passwordsNoCoinciden')).toBeTrue();
  });

});