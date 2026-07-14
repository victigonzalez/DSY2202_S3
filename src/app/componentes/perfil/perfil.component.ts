import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { edadMinima } from '../../validadores/validadores';
import { AuthService } from '../../services/auth.service';

/**
 * Página de modificación de perfil con FORMULARIO REACTIVO.
 *
 * Carga los datos del usuario que tiene la sesión activa (desde AuthService),
 * permite editar nombre, fecha de nacimiento y dirección, y guarda los cambios
 * de forma persistente. El usuario y el correo se muestran deshabilitados.
 */
@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent implements OnInit {
  formulario: FormGroup;
  enviado = false;
  guardado = false; // muestra el mensaje de éxito

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.formulario = this.fb.group({
      usuario: [{ value: '', disabled: true }],
      correo: [{ value: '', disabled: true }],
      nombre: ['', Validators.required],
      fechaNacimiento: ['', [Validators.required, edadMinima(13)]],
      direccion: [''] // opcional
    });
  }

  ngOnInit(): void {
    const u = this.auth.usuarioActual;
    if (!u) {
      // Sin sesión no debería entrar (el guard protege la ruta), pero por si acaso.
      this.router.navigate(['/login']);
      return;
    }
    // Precargamos el formulario con los datos REALES del usuario en sesión.
    this.formulario.patchValue({
      usuario: u.usuario,
      correo: u.correo,
      nombre: u.nombre,
      fechaNacimiento: u.fechaNacimiento ?? '',
      direccion: u.direccion ?? ''
    });
  }

  get f() {
    return this.formulario.controls;
  }

  /** Guarda los cambios del perfil de forma persistente. */
  enviar(): void {
    this.enviado = true;
    this.guardado = false;
    if (this.formulario.invalid) {
      return;
    }

    // getRawValue incluye también los campos deshabilitados.
    const v = this.formulario.getRawValue();
    this.auth.actualizarPerfil({
      nombre: v.nombre,
      fechaNacimiento: v.fechaNacimiento,
      direccion: v.direccion
    });
    this.guardado = true;
  }

  /** Restaura el formulario a los datos actualmente guardados. */
  limpiar(): void {
    this.enviado = false;
    this.guardado = false;
    this.ngOnInit();
  }
}
