import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Juego } from '../../models/juego';
import { Categoria } from '../../models/categoria';
import { CATEGORIAS } from '../../data/categorias';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';
import { ProductoCardComponent } from '../producto-card/producto-card.component';

/**
 * Página de productos de una categoría.
 * - Lee la categoría desde la URL.
 * - Permite filtrar por nombre con [(ngModel)].
 * - Muestra cada juego con el componente hijo <app-producto-card>.
 * - Solo los clientes pueden agregar al carrito.
 */
@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductoCardComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent implements OnInit {
  juegos: Juego[] = [];          // juegos de la categoría
  categoria?: Categoria;         // categoría actual
  filtro: string = '';           // texto del buscador (ngModel)

  constructor(
    private ruta: ActivatedRoute,
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.ruta.paramMap.subscribe(params => {
      const slug = params.get('categoria') ?? '';
      this.categoria = CATEGORIAS.find(c => c.slug === slug);
      this.filtro = '';
      // GET a la API: productos de la categoría.
      this.productoService.porCategoria(slug).subscribe({
        next: data => this.juegos = data,
        error: () => this.juegos = []
      });
    });
  }

  /** Lista filtrada por el texto del buscador. */
  get juegosFiltrados(): Juego[] {
    const texto = this.filtro.trim().toLowerCase();
    if (!texto) {
      return this.juegos;
    }
    return this.juegos.filter(j => j.nombre.toLowerCase().includes(texto));
  }

  /** Solo los clientes logueados pueden comprar. */
  get puedeComprar(): boolean {
    return this.auth.tieneRol('cliente');
  }

  /** Recibe el evento del componente hijo y agrega el juego al carrito. */
  agregarAlCarrito(juego: Juego): void {
    this.carritoService.agregar(juego);
  }
}
