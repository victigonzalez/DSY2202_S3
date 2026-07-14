import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PreventasData } from '../models/preventa';

/**
 * Servicio que consume el JSON de preventas desde una URL pública.
 *
 * El archivo 'preventas.json' se publica en GitHub Pages y este servicio
 * lo consume con HttpClient. Para que la demo funcione localmente, la URL
 * por defecto apunta a la copia en assets; para usar la URL pública real,
 * reemplaza URL por la de tu GitHub Pages (ver comentario).
 */
@Injectable({
  providedIn: 'root'
})
export class PreventasService {
  // URL local (funciona de inmediato al ejecutar la app).
  private readonly URL = 'assets/data/preventas.json';

  // 👉 URL pública de GitHub Pages (reemplaza por la tuya):
  // private readonly URL = 'https://victigonzalez.github.io/preventas/preventas.json';

  constructor(private http: HttpClient) {}

  /** Devuelve las preventas leídas desde la URL. */
  obtenerPreventas(): Observable<PreventasData> {
    return this.http.get<PreventasData>(this.URL);
  }
}
