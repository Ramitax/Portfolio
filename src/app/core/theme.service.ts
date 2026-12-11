import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'dark' | 'light';

/**
 * Dark/light theme: the chosen value persists in localStorage and is applied
 * through `data-theme` on <html> (the light palette lives in styles/_tokens.scss).
 * Dark stays the default, matching the original design.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly theme = signal<Theme>('dark');

  private static readonly STORAGE_KEY = 'portfolio-theme';

  constructor() {
    const initial = this.detectTheme();
    this.theme.set(initial);
    this.apply(initial);
  }

  setTheme(theme: Theme): void {
    this.theme.set(theme);
    this.apply(theme);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(ThemeService.STORAGE_KEY, theme);
    }
  }

  toggle(): void {
    this.setTheme(this.theme() === 'light' ? 'dark' : 'light');
  }

  private detectTheme(): Theme {
    if (!isPlatformBrowser(this.platformId)) return 'dark';
    const stored = localStorage.getItem(ThemeService.STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'dark';
  }

  private apply(theme: Theme): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.documentElement.dataset['theme'] = theme;
  }
}
