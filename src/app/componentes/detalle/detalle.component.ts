import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Juego } from '../../models/juego';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Detalle de un juego.
 * Recibe el 'id' por la URL (/detalle/:id) y muestra el juego.
 * Si el usuario es cliente, puede agregarlo al carrito.
 */
@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink, ClpPipe],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.css'
})
export class DetalleComponent implements OnInit {
  juego?: Juego;

  constructor(
    private ruta: ActivatedRoute,
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.ruta.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      // GET a la API: producto por id.
      this.productoService.porId(id).subscribe({
        next: data => this.juego = data,
        error: () => this.juego = undefined
      });
    });
  }

  /** Solo los clientes pueden comprar. */
  get puedeComprar(): boolean {
    return this.auth.tieneRol('cliente');
  }

  /** Agrega el juego actual al carrito. */
  agregarAlCarrito(): void {
    if (this.juego) {
      this.carritoService.agregar(this.juego);
      alert('🛒 ' + this.juego.nombre + ' agregado al carrito.');
    }
  }
}
