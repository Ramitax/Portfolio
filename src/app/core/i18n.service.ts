import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

export type Language = 'en' | 'es';

/**
 * Lightweight i18n: translations live in public/i18n/<lang>.json and are
 * fetched at runtime. The chosen language persists in localStorage and
 * defaults to the browser language (English fallback).
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly available: Language[] = ['en', 'es'];
  readonly language = signal<Language>('en');
  readonly translations = signal<Record<string, unknown>>({});

  private static readonly STORAGE_KEY = 'portfolio-lang';

  constructor() {
    const initial = this.detectLanguage();
    this.language.set(initial);
    this.load(initial);
  }

  setLanguage(lang: Language): void {
    this.language.set(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(I18nService.STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    }
    this.load(lang);
  }

  /** Dot-path lookup: t('nav.about') -> string; missing keys return the path. */
  t(path: string): string {
    const value = path
      .split('.')
      .reduce<unknown>(
        (node, key) =>
          node && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined,
        this.translations(),
      );
    return typeof value === 'string' ? value : path;
  }

  /** Array lookup for lists (e.g. about.skills). */
  tList(path: string): string[] {
    const value = path
      .split('.')
      .reduce<unknown>(
        (node, key) =>
          node && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined,
        this.translations(),
      );
    return Array.isArray(value) ? (value as string[]) : [];
  }

  private detectLanguage(): Language {
    if (!isPlatformBrowser(this.platformId)) return 'en';
    const stored = localStorage.getItem(I18nService.STORAGE_KEY) as Language | null;
    if (stored && this.available.includes(stored)) return stored;
    const browser = navigator.language.slice(0, 2).toLowerCase();
    return this.available.includes(browser as Language) ? (browser as Language) : 'en';
  }

  private load(lang: Language): void {
    this.http.get<Record<string, unknown>>(`i18n/${lang}.json`).subscribe({
      next: (data) => this.translations.set(data),
      // network/missing file: keep previous translations, never blank the UI
      error: () => this.translations.set(this.translations()),
    });
  }
}
