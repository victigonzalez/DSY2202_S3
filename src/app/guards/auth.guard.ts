import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard que permite el acceso solo a usuarios con sesión iniciada.
 * Si no hay sesión, redirige al login.
 */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.estaLogueado()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
};

/**
 * Guard que permite el acceso solo a administradores.
 * Si no es admin, redirige al inicio.
 */
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.esAdmin()) {
    return true;
  }
  router.navigate(['/']);
  return false;
};
