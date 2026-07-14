import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VentasMensuales } from '../models/ventas-mensuales';

/**
 * Servicio que consume el archivo JSON local de ventas mensuales.
 *
 * Usa HttpClient para leer 'assets/data/ventas-mensuales.json' y devuelve
 * un Observable al que el componente se suscribe.
 */
@Injectable({
  providedIn: 'root'
})
export class EstadisticasService {
  /** Ruta del JSON local dentro de los assets. */
  private readonly URL = 'assets/data/ventas-mensuales.json';

  constructor(private http: HttpClient) {}

  /** Devuelve las ventas mensuales leídas desde el JSON local. */
  obtenerVentas(): Observable<VentasMensuales> {
    return this.http.get<VentasMensuales>(this.URL);
  }
}
