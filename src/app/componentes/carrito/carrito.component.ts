import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CarritoService, ItemCarrito } from '../../services/carrito.service';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Página del carrito de compras (rol cliente).
 * Muestra las líneas del carrito, permite cambiar cantidades y ver el total.
 */
@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ClpPipe],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent implements OnInit {
  items: ItemCarrito[] = [];

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    // Nos suscribimos para reflejar los cambios del carrito al instante.
    this.carritoService.items$.subscribe(items => this.items = items);
  }

  /** Total a pagar. */
  get total(): number {
    return this.carritoService.total();
  }

  /** Actualiza la cantidad de una línea. */
  cambiarCantidad(id: number, cantidad: number): void {
    this.carritoService.cambiarCantidad(id, cantidad);
  }

  /** Quita un juego del carrito. */
  quitar(id: number): void {
    this.carritoService.quitar(id);
  }

  /** Vacía el carrito. */
  vaciar(): void {
    this.carritoService.vaciar();
  }

  /**
   * Simula la finalización de la compra: muestra un mensaje de confirmación
   * y vacía el carrito. (La compra es ficticia, no hay pago real.)
   */
  finalizarCompra(): void {
    const totalFormateado = '$' + this.total.toLocaleString('es-CL');
    alert('✅ ¡Compra realizada con éxito!\n\nTotal pagado: ' + totalFormateado +
          '\nGracias por comprar en La Taberna del Dado. 🎲');
    this.carritoService.vaciar();
  }
}
