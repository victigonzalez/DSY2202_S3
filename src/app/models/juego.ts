/**
 * Modelo (interface) que define la estructura de un juego de mesa.
 * Tener un tipo claro nos ayuda a evitar errores y a documentar los datos.
 */
export interface Juego {
  id: number;
  nombre: string;
  categoria: string;        // slug de la categoría: 'estrategia', 'familiares', etc.
  descripcion: string;
  precio: number;           // precio actual
  precioAnterior?: number;  // precio antes del descuento (opcional)
  descuento?: number;       // porcentaje de descuento (opcional)
  jugadores: string;        // ej: '2-4'
  duracion: string;         // ej: '60-120 min'
  imagen: string;           // ruta dentro de assets
}
