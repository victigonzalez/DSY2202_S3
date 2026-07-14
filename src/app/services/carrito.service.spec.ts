import { TestBed } from '@angular/core/testing';
import { CarritoService } from './carrito.service';
import { Juego } from '../models/juego';

/**
 * PRUEBAS UNITARIAS del servicio del carrito (Jasmine + Karma).
 * Verifican agregar, sumar cantidades, calcular el total y vaciar.
 */
describe('CarritoService', () => {
  let service: CarritoService;

  // Juegos de prueba.
  const juegoA: Juego = {
    id: 1, nombre: 'Catan', categoria: 'estrategia', descripcion: '',
    precio: 25000, jugadores: '3-4', duracion: '60 min', imagen: ''
  };
  const juegoB: Juego = {
    id: 2, nombre: 'Dixit', categoria: 'party', descripcion: '',
    precio: 20000, jugadores: '3-8', duracion: '30 min', imagen: ''
  };

  beforeEach(() => {
    // Limpiamos el almacenamiento para que cada prueba parta desde cero.
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarritoService);
  });

  it('debe crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('el carrito debe iniciar vacío', () => {
    expect(service.cantidadTotal()).toBe(0);
    expect(service.total()).toBe(0);
  });

  it('debe agregar un juego al carrito', () => {
    service.agregar(juegoA);
    expect(service.cantidadTotal()).toBe(1);
    expect(service.total()).toBe(25000);
  });

  it('debe sumar la cantidad si se agrega el mismo juego dos veces', () => {
    service.agregar(juegoA);
    service.agregar(juegoA);
    expect(service.cantidadTotal()).toBe(2);
    expect(service.total()).toBe(50000);
  });

  it('debe calcular el total con varios juegos distintos', () => {
    service.agregar(juegoA);
    service.agregar(juegoB);
    expect(service.total()).toBe(45000);
  });

  it('debe quitar un juego del carrito', () => {
    service.agregar(juegoA);
    service.agregar(juegoB);
    service.quitar(juegoA.id);
    expect(service.cantidadTotal()).toBe(1);
    expect(service.total()).toBe(20000);
  });

  it('debe vaciar el carrito', () => {
    service.agregar(juegoA);
    service.agregar(juegoB);
    service.vaciar();
    expect(service.cantidadTotal()).toBe(0);
    expect(service.obtenerItems().length).toBe(0);
  });
});
