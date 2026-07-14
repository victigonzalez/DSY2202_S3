/**
 * Modelo (interface) que define la estructura de una categoría de juegos.
 */
export interface Categoria {
  slug: string;        // identificador en la URL: 'estrategia', 'familiares', etc.
  nombre: string;      // nombre visible
  descripcion: string;
  icono: string;       // emoji representativo
}
