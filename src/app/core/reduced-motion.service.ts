import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * prefers-reduced-motion as a signal (port of usePrefersReducedMotion).
 * False during SSR (single render tree; motion is additionally neutralized
 * by the global CSS media query).
 */
@Injectable({ providedIn: 'root' })
export class ReducedMotionService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly prefersReducedMotion = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion.set(mq.matches);
      mq.addEventListener('change', (e) => this.prefersReducedMotion.set(e.matches));
    });
  }
}
