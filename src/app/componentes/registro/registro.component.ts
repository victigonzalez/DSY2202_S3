import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { passwordValida, coincidenPasswords, edadMinima } from '../../validadores/validadores';
import { AuthService } from '../../services/auth.service';

/**
 * Página de registro con FORMULARIO REACTIVO.
 * El formulario se define en el componente (FormGroup) con sus validadores.
 */
@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  formulario: FormGroup;
  enviado = false; // controla si ya se intentó enviar

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    // Definición del formulario reactivo con sus reglas de validación.
    this.formulario = this.fb.group(
      {
        nombre: ['', Validators.required],
        usuario: ['', Validators.required],
        correo: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, passwordValida]],
        confirmarPassword: ['', Validators.required],
        fechaNacimiento: ['', [Validators.required, edadMinima(13)]],
        direccion: [''] // opcional: sin validadores
      },
      {
        // Validador a nivel de grupo: las dos contraseñas deben coincidir.
        validators: coincidenPasswords('password', 'confirmarPassword')
      }
    );
  }

  // Acceso corto a los controles desde el HTML.
  get f() {
    return this.formulario.controls;
  }

  // Botón "Crear Cuenta": valida y, si todo está bien, registra al cliente.
  enviar(): void {
    this.enviado = true;
    if (this.formulario.valid) {
      const v = this.formulario.value;
      const ok = this.auth.registrar({
        nombre: v.nombre,
        usuario: v.usuario,
        correo: v.correo,
        password: v.password,
        rol: 'cliente',
        fechaNacimiento: v.fechaNacimiento,
        direccion: v.direccion
      });
      if (ok) {
        alert('✅ ¡Registro exitoso! Ahora puedes iniciar sesión.');
        this.router.navigate(['/login']);
      } else {
        alert('⚠️ Ese correo ya está registrado.');
      }
    }
  }

  // Botón "Limpiar": resetea el formulario.
  limpiar(): void {
    this.formulario.reset();
    this.enviado = false;
  }
}
