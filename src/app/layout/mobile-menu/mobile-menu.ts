import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { I18nService } from '../../core/i18n.service';
import { TPipe } from '../../shared/pipes/t.pipe';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { config } from '../../config';
import { ClickOutsideDirective } from '../../shared/directives/click-outside.directive';

/**
 * Mobile hamburger + right sidebar overlay (port of menu.js).
 * Closes on Esc, click outside, route change and resize > 768.
 * Focus is trapped inside (button + nav links) while open.
 */
@Component({
  selector: 'app-mobile-menu',
  imports: [RouterLink, ClickOutsideDirective, TPipe],
  templateUrl: 'mobile-menu.html',
  styleUrl: 'mobile-menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileMenu {
  readonly i18n = inject(I18nService);
  readonly routes = config.routes;
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');
  private readonly nav = viewChild.required<ElementRef<HTMLElement>>('nav');

  readonly navLinks = config.navLinks;
  readonly menuOpen = signal(false);

  private focusables: HTMLElement[] = [];

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      this.document.addEventListener('keydown', this.onKeyDown);
      window.addEventListener('resize', this.onResize);
      this.destroyRef.onDestroy(() => {
        this.document.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('resize', this.onResize);
      });
    });

    // close on route change
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.close());
  }

  toggle(): void {
    this.menuOpen.update((open) => !open);
  }

  close(): void {
    this.menuOpen.set(false);
    this.syncBody();
  }

  private syncBody(): void {
    this.document.body.classList.toggle('blur', this.menuOpen());
    if (this.menuOpen()) this.collectFocusables();
  }

  private collectFocusables(): void {
    const items = [this.button().nativeElement, ...Array.from(this.nav().nativeElement.querySelectorAll('a'))];
    this.focusables = items;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (!this.menuOpen()) return;
    if (e.key === 'Escape') {
      this.close();
      return;
    }
    if (e.key === 'Tab' && this.focusables.length > 1) {
      const first = this.focusables[0];
      const last = this.focusables[this.focusables.length - 1];
      if (e.shiftKey && this.document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && this.document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  private onResize = (e: UIEvent): void => {
    if ((e.currentTarget as Window).innerWidth > 768) this.close();
  };
}
