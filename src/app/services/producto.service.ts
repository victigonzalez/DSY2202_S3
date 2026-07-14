import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Juego } from '../models/juego';

/**
 * Servicio que gestiona el catálogo de juegos (productos) consumiendo
 * una API REST (json-server sobre db.json) mediante HttpClient.
 *
 * Implementa el CRUD completo con los métodos HTTP:
 * - GET    → listar / obtener por id / filtrar por categoría
 * - POST   → crear un producto
 * - PUT    → actualizar un producto
 * - DELETE → eliminar un producto
 */
@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  /** URL base de la API REST (json-server). */
  private readonly API = 'http://localhost:3000/productos';

  constructor(private http: HttpClient) {}

  /** GET: todos los productos. */
  listar(): Observable<Juego[]> {
    return this.http.get<Juego[]>(this.API);
  }

  /** GET: productos de una categoría (filtro de json-server con ?categoria=). */
  porCategoria(categoria: string): Observable<Juego[]> {
    return this.http.get<Juego[]>(`${this.API}?categoria=${categoria}`);
  }

  /** GET: un producto por su id. */
  porId(id: number): Observable<Juego> {
    return this.http.get<Juego>(`${this.API}/${id}`);
  }

  /** POST: crea un producto nuevo (json-server asigna el id). */
  agregar(producto: Juego): Observable<Juego> {
    // Enviamos el producto sin id para que el backend lo genere.
    const { id, ...sinId } = producto;
    return this.http.post<Juego>(this.API, sinId);
  }

  /** PUT: actualiza un producto existente. */
  actualizar(producto: Juego): Observable<Juego> {
    return this.http.put<Juego>(`${this.API}/${producto.id}`, producto);
  }

  /** DELETE: elimina un producto por su id. */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
