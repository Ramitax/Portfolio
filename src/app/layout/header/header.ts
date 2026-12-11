import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { config } from '../../config';
import { I18nService } from '../../core/i18n.service';
import { ScrollDirectionService } from '../../core/scroll-direction.service';
import { ThemeService } from '../../core/theme.service';
import { TPipe } from '../../shared/pipes/t.pipe';
import { IconHex } from '../../shared/icons/icon-hex';
import { IconLogo } from '../../shared/icons/icon-logo';
import { IconMoon, IconSun } from '../../shared/icons/feather-icons';
import { MobileMenu } from '../mobile-menu/mobile-menu';

/**
 * Fixed navbar: hides on scroll-down, shrinks + shadow on scroll-up.
 * Port of nav.js; entry animations via CSS (fade/fadedown + --delay stagger).
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, IconHex, IconLogo, IconSun, IconMoon, MobileMenu, TPipe],
  templateUrl: 'header.html',
  styleUrl: 'header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly routes = config.routes;
  readonly theme = inject(ThemeService);
  readonly i18n = inject(I18nService);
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
