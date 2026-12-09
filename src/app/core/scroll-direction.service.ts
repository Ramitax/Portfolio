import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Scroll direction + scrolled-to-top state (port of useScrollDirection +
 * nav's scrolledToTop). rAF-throttled; browser-only listeners.
 */
@Injectable({ providedIn: 'root' })
export class ScrollDirectionService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly direction = signal<'up' | 'down'>('up');
  readonly scrolledToTop = signal(true);

  private lastY = 0;
  private ticking = false;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      window.addEventListener('scroll', this.onScroll, { passive: true });
    });
  }

  private onScroll = (): void => {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      this.scrolledToTop.set(y < 50);
      if (y > this.lastY && y > 50) {
        this.direction.set('down');
      } else if (y < this.lastY) {
        this.direction.set('up');
      }
      this.lastY = y;
      this.ticking = false;
    });
  };
}
