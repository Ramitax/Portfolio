import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, OnDestroy, PLATFORM_ID, effect, inject, input } from '@angular/core';
import { ReducedMotionService } from '../../core/reduced-motion.service';

export interface RevealConfig {
  /** transition-delay in ms (stagger) */
  delay?: number;
  /** fraction of the element that must be visible (default 0.25) */
  viewFactor?: number;
  /** slide distance in px (default 20, from srConfig) */
  distance?: number;
  /** duration in ms (default 500, from srConfig) */
  duration?: number;
}

/**
 * One-shot scroll reveal (port of scrollreveal + srConfig).
 * IntersectionObserver + CSS transition; GPL scrollreveal is NOT used.
 * Server-side rendering is a no-op (content stays visible).
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnDestroy {
  readonly appReveal = input<RevealConfig | ''>('');

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly reducedMotion = inject(ReducedMotionService);
  private observer?: IntersectionObserver;

  constructor() {
    effect(() => {
      const reduced = this.reducedMotion.prefersReducedMotion();
      const browser = isPlatformBrowser(this.platformId);
      if (!browser || reduced) return;
      this.setup();
    });
  }

  private setup(): void {
    const cfg = (typeof this.appReveal() === 'object' ? this.appReveal() : {}) as RevealConfig;
    const node = this.el.nativeElement;
    const distance = cfg.distance ?? 20;
    const duration = cfg.duration ?? 500;
    const delay = cfg.delay ?? 0;

    node.style.opacity = '0';
    node.style.transform = `translateY(${distance}px)`;
    node.style.transition = `opacity ${duration}ms var(--easing) ${delay}ms, transform ${duration}ms var(--easing) ${delay}ms`;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.style.opacity = '1';
            node.style.transform = 'translateY(0)';
            this.observer?.unobserve(node);
          }
        }
      },
      { threshold: cfg.viewFactor ?? 0.25 },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
