import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Inicio de sesión con FORMULARIO REACTIVO.
 * Valida los campos y, si las credenciales son correctas, inicia sesión
 * con el AuthService y redirige según el rol del usuario.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  formulario: FormGroup;
  enviado = false;
  errorLogin = false; // true si las credenciales son incorrectas

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.formulario = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  get f() {
    return this.formulario.controls;
  }

  enviar(): void {
    this.enviado = true;
    this.errorLogin = false;
    if (this.formulario.invalid) {
      return;
    }

    const { correo, password } = this.formulario.value;
    const ok = this.auth.login(correo, password);

    if (ok) {
      // Redirige según el rol del usuario que inició sesión.
      const destino = this.auth.esAdmin() ? '/admin/dashboard' : '/';
      this.router.navigate([destino]);
    } else {
      this.errorLogin = true;
    }
  }

  limpiar(): void {
    this.formulario.reset();
    this.enviado = false;
    this.errorLogin = false;
  }
}
