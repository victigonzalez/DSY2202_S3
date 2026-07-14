import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Juego } from '../../models/juego';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Tarjeta de producto reutilizable (componente "hijo").
 *
 * Recibe el juego a mostrar por @Input y avisa al componente "padre"
 * cuando el usuario quiere agregarlo al carrito mediante @Output.
 * Así se demuestra el paso de datos entre componentes.
 */
@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule, RouterLink, ClpPipe],
  templateUrl: './producto-card.component.html',
  styleUrl: './producto-card.component.css'
})
export class ProductoCardComponent {
  /** Juego que muestra la tarjeta (lo entrega el componente padre). */
  @Input() juego!: Juego;

  /** Indica si se debe mostrar el botón "Agregar al carrito". */
  @Input() puedeComprar = false;

  /** Evento que se emite al padre cuando se agrega el juego al carrito. */
  @Output() agregar = new EventEmitter<Juego>();

  /** Lanza el evento hacia el componente padre. */
  onAgregar(): void {
    this.agregar.emit(this.juego);
  }
}
