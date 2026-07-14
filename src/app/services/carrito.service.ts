import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Juego } from '../models/juego';

/** Una línea del carrito: un juego y su cantidad. */
export interface ItemCarrito {
  juego: Juego;
  cantidad: number;
}

/**
 * Servicio del carrito de compras (rol cliente).
 *
 * Guarda las líneas del carrito en localStorage (persisten al recargar) y
 * expone un observable para que el navbar muestre el contador en tiempo real.
 */
@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private readonly KEY = 'taberna_carrito';
  private items: ItemCarrito[] = [];

  private itemsSubject = new BehaviorSubject<ItemCarrito[]>([]);
  public items$: Observable<ItemCarrito[]> = this.itemsSubject.asObservable();

  constructor() {
    const guardado = localStorage.getItem(this.KEY);
    if (guardado) {
      this.items = JSON.parse(guardado);
    }
    this.itemsSubject.next([...this.items]);
  }

  /** Agrega un juego al carrito. Si ya estaba, suma una unidad. */
  agregar(juego: Juego): void {
    const existente = this.items.find(i => i.juego.id === juego.id);
    if (existente) {
      existente.cantidad++;
    } else {
      this.items.push({ juego, cantidad: 1 });
    }
    this.emitir();
  }

  /** Quita por completo un juego del carrito. */
  quitar(id: number): void {
    this.items = this.items.filter(i => i.juego.id !== id);
    this.emitir();
  }

  /** Cambia la cantidad de una línea (mínimo 1). */
  cambiarCantidad(id: number, cantidad: number): void {
    const item = this.items.find(i => i.juego.id === id);
    if (item) {
      item.cantidad = cantidad < 1 ? 1 : cantidad;
      this.emitir();
    }
  }

  /** Devuelve las líneas actuales del carrito. */
  obtenerItems(): ItemCarrito[] {
    return this.items;
  }

  /** Suma de todas las cantidades (para el contador del navbar). */
  cantidadTotal(): number {
    return this.items.reduce((suma, i) => suma + i.cantidad, 0);
  }

  /** Precio total del carrito. */
  total(): number {
    return this.items.reduce((suma, i) => suma + i.juego.precio * i.cantidad, 0);
  }

  /** Vacía el carrito. */
  vaciar(): void {
    this.items = [];
    this.emitir();
  }

  /** Notifica a los suscriptores y guarda en localStorage. */
  private emitir(): void {
    this.itemsSubject.next([...this.items]);
    localStorage.setItem(this.KEY, JSON.stringify(this.items));
  }
}
