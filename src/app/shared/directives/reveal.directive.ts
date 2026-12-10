import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, OnDestroy, PLATFORM_ID, effect, inject, input } from '@angular/core';
import { ReducedMotionService } from '../../core/reduced-motion.service';

import { RevealConfig } from '../../types/reveal-config';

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

    // A section taller than the viewport can never reach the configured
    // visible fraction (e.g. landscape phones), so it would stay hidden.
    // In that case reveal as soon as any part enters the viewport.
    const viewFactor = cfg.viewFactor ?? 0.25;
    const tallerThanViewport = node.getBoundingClientRect().height > window.innerHeight * (1 / viewFactor) * 0.9;
    const threshold = tallerThanViewport ? 0 : viewFactor;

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
      { threshold },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
