/**
 * Modelo de una preventa (datos del JSON publicado).
 */
export interface Preventa {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  lanzamiento: string;
  imagen: string;
}

export interface PreventasData {
  titulo: string;
  preventas: Preventa[];
}
