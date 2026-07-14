/**
 * Modelo de usuario de la aplicación.
 * El campo 'rol' permite diferenciar privilegios:
 * - 'admin': gestiona productos y ve el dashboard.
 * - 'cliente': compra y usa el carrito.
 */
export type Rol = 'admin' | 'cliente';

export interface Usuario {
  nombre: string;
  usuario: string;
  correo: string;
  password: string;
  rol: Rol;
  fechaNacimiento?: string; // opcional
  direccion?: string;       // opcional (dirección de despacho)
}
