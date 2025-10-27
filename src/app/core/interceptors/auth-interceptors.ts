import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpHandlerFn, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Intercepts outgoing HTTP requests to automatically attach
 * the Authorization header with the Bearer token.
 */
export function authInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const tokenString = localStorage.getItem('token');
  let accessToken: string | null = null;

  if (tokenString) {
    try {
      const tokenObj = JSON.parse(tokenString);
      accessToken = tokenObj.accessToken || null;
    } catch (e) {
      console.error('Error parsing token from localStorage', e);
    }
  }

  // Clona la request solo si hay accessToken
  const authReq = accessToken
    ? req.clone({ setHeaders: { Authorization: `Bearer ${accessToken}` } })
    : req;

  return next(authReq);
}