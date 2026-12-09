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
  imports: [RouterLink, ClickOutsideDirective],
  template: `
    <div [appClickOutside]="menuOpen()" (clickOutside)="close()">
      <button
        #button
        class="hamburger"
        [class.open]="menuOpen()"
        (click)="toggle()"
        aria-label="Menu"
        [attr.aria-expanded]="menuOpen()">
        <div class="ham-box">
          <div class="ham-box-inner"></div>
        </div>
      </button>

      <aside
        #sidebar
        class="sidebar"
        [class.open]="menuOpen()"
        [attr.aria-hidden]="!menuOpen()"
        [attr.tabindex]="menuOpen() ? 1 : -1">
        <nav #nav aria-label="Mobile">
          <ol>
            @for (link of navLinks; track link.url; let i = $index) {
              <li>
                <a
                  [routerLink]="link.url.substring(0, link.url.indexOf('#'))"
                  [fragment]="link.url.split('#')[1]"
                  (click)="close()">
                  {{ link.label }}
                </a>
              </li>
            }
          </ol>
          <a href="/resume.pdf" class="resume-link" (click)="close()">Resume</a>
        </nav>
      </aside>
    </div>
  `,
  styles: `
    @use 'styles/mixins' as *;

    :host {
      display: none;

      @include bp(768px) {
        display: block;
      }
    }

    .hamburger {
      @include bp(768px) {
        @include flex-center;
        position: relative;
        z-index: 10;
        margin-right: -15px;
        padding: 15px;
        border: 0;
        background-color: transparent;
        color: inherit;
        text-transform: none;
        transition-timing-function: linear;
        transition-duration: 0.15s;
        transition-property: opacity, filter;
        cursor: pointer;
      }

      .ham-box {
        display: inline-block;
        position: relative;
        width: var(--hamburger-width);
        height: 24px;
      }

      .ham-box-inner {
        position: absolute;
        top: 50%;
        right: 0;
        width: var(--hamburger-width);
        height: 2px;
        border-radius: var(--border-radius);
        background-color: var(--green);
        transition-duration: 0.22s;
        transition-property: transform;
        transition-delay: 0s;
        transform: rotate(0deg);
        transition-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);

        &::before,
        &::after {
          content: '';
          display: block;
          position: absolute;
          left: auto;
          right: 0;
          width: var(--hamburger-width);
          height: 2px;
          border-radius: 4px;
          background-color: var(--green);
          transition-timing-function: ease;
          transition-duration: 0.15s;
          transition-property: transform;
        }
        &::before {
          width: 120%;
          top: -10px;
          opacity: 1;
          transition: var(--ham-before);
        }
        &::after {
          width: 80%;
          bottom: -10px;
          transform: rotate(0);
          transition: var(--ham-after);
        }
      }

      &.open .ham-box-inner {
        transition-delay: 0.12s;
        transform: rotate(225deg);
        transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);

        &::before {
          width: 100%;
          top: 0;
          opacity: 0;
          transition: var(--ham-before-active);
        }
        &::after {
          width: 100%;
          bottom: 0;
          transform: rotate(-90deg);
          transition: var(--ham-after-active);
        }
      }
    }

    .sidebar {
      @include bp(768px) {
        @include flex-center;
        position: fixed;
        top: 0;
        bottom: 0;
        right: 0;
        padding: 50px 10px;
        width: min(75vw, 400px);
        height: 100vh;
        outline: 0;
        background-color: var(--light-navy);
        box-shadow: -10px 0 30px -15px var(--navy-shadow);
        z-index: 9;
        transform: translateX(100vw);
        visibility: hidden;
        transition: var(--transition);

        &.open {
          transform: translateX(0);
          visibility: visible;
        }
      }

      nav {
        @include flex-between;
        width: 100%;
        flex-direction: column;
        color: var(--lightest-slate);
        font-family: var(--font-mono);
        text-align: center;
      }

      ol {
        padding: 0;
        margin: 0;
        list-style: none;
        width: 100%;

        li {
          position: relative;
          margin: 0 auto 20px;
          counter-increment: item 1;
          font-size: clamp(var(--fz-sm), 4vw, var(--fz-lg));

          @include bp(600px) {
            margin: 0 auto 10px;
          }

          &::before {
            content: '0' counter(item) '.';
            display: block;
            margin-bottom: 5px;
            color: var(--green);
            font-size: var(--fz-sm);
          }
        }

        a {
          @include green-link;
          width: 100%;
          padding: 3px 20px 20px;
        }
      }

      .resume-link {
        @include big-button;
        padding: 18px 50px;
        margin: 10% auto 0;
        width: max-content;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileMenu {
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
