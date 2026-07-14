import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

/**
 * PRUEBAS UNITARIAS del servicio de autenticación (Jasmine + Karma).
 * Verifican el login, el manejo de roles y el registro de usuarios.
 */
describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    // Limpiamos el almacenamiento para que cada prueba parta desde cero.
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('debe crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('debe iniciar sesión como admin con credenciales correctas', () => {
    const ok = service.login('admin@latabernadeldado.cl', 'Admin123');
    expect(ok).toBeTrue();
    expect(service.estaLogueado()).toBeTrue();
    expect(service.esAdmin()).toBeTrue();
  });

  it('debe iniciar sesión como cliente y NO ser admin', () => {
    const ok = service.login('cliente@correo.cl', 'Cliente123');
    expect(ok).toBeTrue();
    expect(service.tieneRol('cliente')).toBeTrue();
    expect(service.esAdmin()).toBeFalse();
  });

  it('debe rechazar credenciales incorrectas', () => {
    const ok = service.login('admin@latabernadeldado.cl', 'claveMala');
    expect(ok).toBeFalse();
    expect(service.estaLogueado()).toBeFalse();
  });

  it('debe cerrar la sesión correctamente', () => {
    service.login('cliente@correo.cl', 'Cliente123');
    service.logout();
    expect(service.estaLogueado()).toBeFalse();
    expect(service.usuarioActual).toBeNull();
  });

  it('debe registrar un nuevo cliente y permitir su login', () => {
    const registrado = service.registrar({
      nombre: 'Nuevo Cliente',
      usuario: 'nuevo',
      correo: 'nuevo@correo.cl',
      password: 'Nuevo123',
      rol: 'cliente'
    });
    expect(registrado).toBeTrue();

    const ok = service.login('nuevo@correo.cl', 'Nuevo123');
    expect(ok).toBeTrue();
    expect(service.tieneRol('cliente')).toBeTrue();
  });

  it('no debe registrar un correo ya existente', () => {
    const registrado = service.registrar({
      nombre: 'Repetido',
      usuario: 'repetido',
      correo: 'admin@latabernadeldado.cl', // ya existe
      password: 'Repetido1',
      rol: 'cliente'
    });
    expect(registrado).toBeFalse();
  });
});
