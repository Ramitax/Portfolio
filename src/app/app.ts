import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, take } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { Loader } from './layout/loader/loader';
import { SideEmail } from './layout/side-email/side-email';
import { SideSocial } from './layout/side-social/side-social';
import { Header } from './layout/header/header';
import { ReducedMotionService } from './core/reduced-motion.service';

/**
 * App shell (port of layout.js): loader gate on home only, skip link,
 * hash scroll with focus, side rails and footer.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, SideSocial, SideEmail, Loader],
  template: `
    @if (showLoader()) {
      <app-loader (finishLoading)="onFinishLoading()" />
    }
    <a class="skip-to-content" href="#content">Skip to content</a>
    <app-header />
    <app-side-social />
    <app-side-email />
    <main id="content" [class.content-hidden]="showLoader()">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: `
    // keep the page behind the loader unscrollable/invisible until revealed
    main.content-hidden {
      visibility: hidden;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnDestroy {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly reducedMotion = inject(ReducedMotionService);

  /** Loader only on first visit to home, skipped under reduced motion. */
  readonly showLoader = signal(false);

  private hashToFocus: string | null = null;
  private readonly scrollListener = (): void => {
    this.hashToFocus = null;
  };

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const isHome = this.router.url === '/' || this.router.url === '';
      const reduced = this.reducedMotion.prefersReducedMotion();
      if (isHome && !reduced) {
        this.showLoader.set(true);
      } else {
        this.handleHashScroll();
      }
      window.addEventListener('wheel', this.scrollListener, { passive: true });
      window.addEventListener('touchmove', this.scrollListener, { passive: true });
    });

    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        take(1),
      )
      .subscribe(() => this.onFinishLoading());
  }

  onFinishLoading(): void {
    if (!this.showLoader()) {
      this.handleHashScroll();
      return;
    }
    this.showLoader.set(false);
    this.handleHashScroll();
  }

  /** Port of the original hash scroll: scrollIntoView + focus. */
  private handleHashScroll(): void {
    const hash = this.router.url.split('#')[1];
    if (!hash) return;
    const el = this.document.getElementById(hash);
    if (el) {
      el.scrollIntoView();
      setTimeout(() => el.focus(), 0);
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('wheel', this.scrollListener);
    window.removeEventListener('touchmove', this.scrollListener);
  }
}
