import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/** Un valor de la serie del indicador (fecha + valor). */
export interface SerieIndicador {
  fecha: string;
  valor: number;
}

/** Respuesta de la API mindicador.cl para un indicador. */
export interface RespuestaIndicador {
  codigo: string;
  nombre: string;
  unidad_medida: string;
  serie: SerieIndicador[];
}

/**
 * Servicio que consume la API REAL de indicadores económicos de Chile.
 * Obtiene el valor del dólar observado desde https://mindicador.cl/api/dolar
 * usando HttpClient.
 */
@Injectable({
  providedIn: 'root'
})
export class TipoCambioService {
  private readonly URL = 'https://mindicador.cl/api/dolar';

  constructor(private http: HttpClient) {}

  /** Devuelve la información del dólar observado desde la API. */
  obtenerDolar(): Observable<RespuestaIndicador> {
    return this.http.get<RespuestaIndicador>(this.URL);
  }
}
