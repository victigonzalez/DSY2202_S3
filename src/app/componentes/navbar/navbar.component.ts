import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CATEGORIAS } from '../../data/categorias';
import { Categoria } from '../../models/categoria';
import { Usuario } from '../../models/usuario';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';

/**
 * Barra de navegación responsiva (Bootstrap).
 * Muestra enlaces distintos según el rol del usuario:
 * - Visitante: Iniciar Sesión / Registro.
 * - Cliente: Carrito (con contador) / Mi Perfil / Salir.
 * - Admin: Dashboard / Productos / Mi Perfil / Salir.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  categorias: Categoria[] = CATEGORIAS;
  usuario: Usuario | null = null;   // usuario en sesión
  cantidadCarrito = 0;              // contador del carrito

  constructor(
    private auth: AuthService,
    private carrito: CarritoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Reaccionamos a los cambios de sesión y del carrito.
    this.auth.usuarioActual$.subscribe(u => this.usuario = u);
    this.carrito.items$.subscribe(() => this.cantidadCarrito = this.carrito.cantidadTotal());
  }

  /** Cierra la sesión y vuelve al inicio. */
  cerrarSesion(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
