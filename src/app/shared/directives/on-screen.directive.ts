import { isPlatformBrowser } from '@angular/common';
import { DestroyRef, Directive, ElementRef, OnDestroy, PLATFORM_ID, inject, output } from '@angular/core';

/**
 * Emits true/false while the host element intersects the viewport
 * (port of useOnScreen).
 */
@Directive({
  selector: '[appOnScreen]',
})
export class OnScreenDirective implements OnDestroy {
  readonly screenState = output<boolean>();

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        this.screenState.emit(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0 },
    );
    this.observer.observe(this.el.nativeElement);
    this.destroyRef.onDestroy(() => this.observer?.disconnect());
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
