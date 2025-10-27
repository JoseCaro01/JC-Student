import { inject, } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthToken } from '../../features/auth/domain';

/**
 * Functional AuthGuard that protects routes requiring authentication.
 * Checks if a valid AuthToken exists and is not expired.
 */
export const authGuard: CanActivateFn = () => {
    const router = inject(Router);


    const tokenJson = localStorage.getItem('token'); // tu clave en localStorage
    if (!tokenJson) {
        router.navigate(['auth/login']);
        return false;
    }

    try {
        const token: AuthToken = JSON.parse(tokenJson);
        // Comprueba expiración
        const now = new Date();
        const expireAt = new Date(token.expiresIn * 1000);
        if (expireAt <= now) {

            localStorage.removeItem('token');
            router.navigate(['auth/login']);
            return false;
        }

        return true;
    } catch (error) {

        // Si el parse falla, borramos token y redirigimos
        localStorage.removeItem('token');
        router.navigate(['auth/login']);
        return false;
    }
};
