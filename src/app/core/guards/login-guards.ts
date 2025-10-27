import { inject,  } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthToken } from '../../features/auth/domain';

/**
 * Functional guard for the login page.
 * Redirects authenticated users to /course if they already have a valid token.
 */
export const loginGuard: CanActivateFn = () => {
  const router = inject(Router);

  const tokenJson = localStorage.getItem('token');
  if (!tokenJson) {
    return true; // No hay token, se permite acceso al login
  }

  try {
    const token: AuthToken = JSON.parse(tokenJson);

    // Comprueba expiración
    const now = new Date();
    const expireAt = new Date(token.expiresIn);
    if (expireAt <= now) {
      localStorage.removeItem('token');
      return true; // Token expirado, se permite acceso al login
    }

    // Token válido → redirige a /course
    router.navigate(['/course']);
    return false;
  } catch (error) {
    // Token corrupto → limpiar y permitir acceso
    localStorage.removeItem('token');
    return true;
  }
};
