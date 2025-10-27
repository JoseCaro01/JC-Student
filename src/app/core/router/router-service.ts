import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class RouteService {
  /** Signal que guarda la ruta actual */
  private readonly _currentRoute!: WritableSignal<string>;

  /** Exponemos el signal de solo lectura */
  readonly currentRoute!: Signal<string>;

  constructor(private router: Router) {
    this._currentRoute = signal<string>(this.router.url);
    this.currentRoute = this._currentRoute.asReadonly();
    // Escuchamos cambios de navegación
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this._currentRoute.set(event.urlAfterRedirects);
      });
  }
}
