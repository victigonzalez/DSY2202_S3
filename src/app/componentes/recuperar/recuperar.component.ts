import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { passwordValida, coincidenPasswords } from '../../validadores/validadores';

/**
 * Página de recuperación de contraseña con FORMULARIO REACTIVO.
 * Valida correo y la nueva contraseña (reglas + coincidencia).
 */
@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './recuperar.component.html',
  styleUrl: './recuperar.component.css'
})
export class RecuperarComponent {
  formulario: FormGroup;
  enviado = false;

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group(
      {
        correo: ['', [Validators.required, Validators.email]],
        nuevoPassword: ['', [Validators.required, passwordValida]],
        confirmarPassword: ['', Validators.required]
      },
      {
        validators: coincidenPasswords('nuevoPassword', 'confirmarPassword')
      }
    );
  }

  get f() {
    return this.formulario.controls;
  }

  enviar(): void {
    this.enviado = true;
    if (this.formulario.valid) {
      alert('✅ Contraseña actualizada.');
    }
  }

  limpiar(): void {
    this.formulario.reset();
    this.enviado = false;
  }
}
