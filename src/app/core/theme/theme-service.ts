import { Injectable, signal, effect, WritableSignal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'app-theme';

  // Signal que guarda el tema actual
  theme!: WritableSignal<Theme>;

  constructor() {
    // Cargar tema inicial
    const saved = (localStorage.getItem(this.storageKey) as Theme | null) ?? 'light';
    this.theme = signal<Theme>(saved);
    // Efecto que aplica el tema automáticamente al body y guarda en localStorage
    effect(() => {
      const current = this.theme();
      document.body.setAttribute('data-bs-theme', current);
      localStorage.setItem(this.storageKey, current);
    });
  }

  toggleTheme() {
    this.theme.set(this.theme() === 'light' ? 'dark' : 'light');
  }

  setTheme(theme: Theme) {
    this.theme.set(theme);
  }
}