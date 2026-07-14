import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Usuario, Rol } from '../models/usuario';

/**
 * Servicio de autenticación y manejo de roles.
 *
 * Los usuarios registrados se guardan en localStorage (persisten al recargar)
 * y la sesión activa también, de modo que el usuario sigue logueado tras un refresh.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly KEY_USUARIOS = 'taberna_usuarios';
  private readonly KEY_SESION = 'taberna_sesion';

  /** Usuarios de ejemplo que se crean la primera vez. */
  private readonly SEMILLA: Usuario[] = [
    {
      nombre: 'Administrador de la Taberna',
      usuario: 'admin',
      correo: 'admin@latabernadeldado.cl',
      password: 'Admin123',
      rol: 'admin'
    },
    {
      nombre: 'Cliente de Ejemplo',
      usuario: 'cliente',
      correo: 'cliente@correo.cl',
      password: 'Cliente123',
      rol: 'cliente'
    }
  ];

  private usuarios: Usuario[] = [];
  private usuarioActualSubject = new BehaviorSubject<Usuario | null>(null);

  /** Observable público para escuchar los cambios de sesión (ej: el navbar). */
  public usuarioActual$: Observable<Usuario | null> = this.usuarioActualSubject.asObservable();

  constructor() {
    // Cargar usuarios desde localStorage o sembrar los de ejemplo.
    const guardados = localStorage.getItem(this.KEY_USUARIOS);
    this.usuarios = guardados ? JSON.parse(guardados) : this.SEMILLA.map(u => ({ ...u }));
    if (!guardados) {
      this.persistirUsuarios();
    }

    // Recuperar la sesión activa si existía.
    const sesion = localStorage.getItem(this.KEY_SESION);
    if (sesion) {
      this.usuarioActualSubject.next(JSON.parse(sesion));
    }
  }

  private persistirUsuarios(): void {
    localStorage.setItem(this.KEY_USUARIOS, JSON.stringify(this.usuarios));
  }

  /** Intenta iniciar sesión. Devuelve true si las credenciales son correctas. */
  login(correo: string, password: string): boolean {
    const encontrado = this.usuarios.find(
      u => u.correo === correo && u.password === password
    );
    if (encontrado) {
      this.usuarioActualSubject.next(encontrado);
      localStorage.setItem(this.KEY_SESION, JSON.stringify(encontrado));
      return true;
    }
    return false;
  }

  /** Cierra la sesión actual. */
  logout(): void {
    this.usuarioActualSubject.next(null);
    localStorage.removeItem(this.KEY_SESION);
  }

  /** Registra un nuevo cliente. Devuelve false si el correo ya existe. */
  registrar(usuario: Usuario): boolean {
    const existe = this.usuarios.some(u => u.correo === usuario.correo);
    if (existe) {
      return false;
    }
    this.usuarios.push({ ...usuario, rol: 'cliente' });
    this.persistirUsuarios();
    return true;
  }

  /**
   * Actualiza los datos del usuario en sesión (nombre, etc.).
   * Guarda los cambios tanto en la lista de usuarios como en la sesión activa,
   * de modo que persistan al recargar.
   */
  actualizarPerfil(cambios: Partial<Usuario>): void {
    const actual = this.usuarioActual;
    if (!actual) {
      return;
    }
    // Buscar el usuario en la lista y aplicar los cambios.
    const i = this.usuarios.findIndex(u => u.correo === actual.correo);
    if (i !== -1) {
      this.usuarios[i] = { ...this.usuarios[i], ...cambios };
      this.persistirUsuarios();

      // Actualizar también la sesión activa.
      this.usuarioActualSubject.next(this.usuarios[i]);
      localStorage.setItem(this.KEY_SESION, JSON.stringify(this.usuarios[i]));
    }
  }

  /** Devuelve el usuario en sesión (o null). */
  get usuarioActual(): Usuario | null {
    return this.usuarioActualSubject.value;
  }

  /** Indica si hay una sesión activa. */
  estaLogueado(): boolean {
    return this.usuarioActual !== null;
  }

  /** Indica si el usuario en sesión tiene un rol específico. */
  tieneRol(rol: Rol): boolean {
    return this.usuarioActual?.rol === rol;
  }

  /** Atajo: indica si el usuario en sesión es administrador. */
  esAdmin(): boolean {
    return this.tieneRol('admin');
  }
}
