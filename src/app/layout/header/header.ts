import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { config } from '../../config';
import { ScrollDirectionService } from '../../core/scroll-direction.service';
import { TPipe } from '../../shared/pipes/t.pipe';
import { IconHex } from '../../shared/icons/icon-hex';
import { IconLogo } from '../../shared/icons/icon-logo';
import { MobileMenu } from '../mobile-menu/mobile-menu';

/**
 * Fixed navbar: hides on scroll-down, shrinks + shadow on scroll-up.
 * Port of nav.js; entry animations via CSS (fade/fadedown + --delay stagger).
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, IconHex, IconLogo, MobileMenu, TPipe],
  templateUrl: 'header.html',
  styleUrl: 'header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly routes = config.routes;
  private readonly scroll = inject(ScrollDirectionService);

  /** navLinks carry i18n keys instead of fixed labels. */
  readonly navLinks = config.navLinks;
    readonly isHome = true; // loader gate exists only on home, as in the original

  readonly mounted = signal(false);

  readonly showCompact = computed(
    () => this.scroll.direction() === 'up' && !this.scroll.scrolledToTop(),
  );
  readonly hidden = computed(
    () => this.scroll.direction() === 'down' && !this.scroll.scrolledToTop(),
  );

  constructor() {
    // nav entrance stagger (100ms after load, matching nav.js)
    setTimeout(() => this.mounted.set(true), 100);
  }
}
