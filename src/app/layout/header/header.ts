import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { config } from '../../config';
import { ScrollDirectionService } from '../../core/scroll-direction.service';
import { IconHex } from '../../shared/icons/icon-hex';
import { IconLogo } from '../../shared/icons/icon-logo';
import { MobileMenu } from '../mobile-menu/mobile-menu';

/**
 * Fixed navbar: hides on scroll-down, shrinks + shadow on scroll-up.
 * Port of nav.js; entry animations via CSS (fade/fadedown + --delay stagger).
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, IconHex, IconLogo, MobileMenu],
  template: `
    <header class="header" [class.scrolled-up]="showCompact()" [class.scrolled-down]="hidden()">
      <nav class="nav" aria-label="Primary">
        <div class="logo" [class.mounted]="mounted()">
          <a routerLink="/" fragment="" aria-label="home" class="fade">
            <div class="hex-container">
              <svg app-icon-hex aria-hidden="true"></svg>
            </div>
            <div class="logo-container">
              <svg app-icon-logo aria-hidden="true"></svg>
            </div>
          </a>
        </div>

        <div class="links">
          <ol>
            @for (link of navLinks; track link.url; let i = $index) {
              <li
                class="fadedown"
                [class.mounted]="mounted()"
                [style.--delay]="(isHome ? i * 100 : 0) + 'ms'">
                <a [routerLink]="link.url.substring(0, link.url.indexOf('#'))" [fragment]="link.url.split('#')[1]">
                  {{ link.label }}
                </a>
              </li>
            }
          </ol>
          <div class="fadedown" [class.mounted]="mounted()" [style.--delay]="(isHome ? navLinks.length * 100 : 0) + 'ms'">
            <a class="resume-button" [href]="resumeUrl" target="_blank" rel="noopener noreferrer">Resume</a>
          </div>
        </div>

        <app-mobile-menu [class.fade]="true" [class.mounted]="mounted()" />
      </nav>
    </header>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .header {
      @include flex-between;
      position: fixed;
      top: 0;
      z-index: 11;
      padding: 0 50px;
      width: 100%;
      height: var(--nav-height);
      background-color: rgba(10, 25, 47, 0.85);
      backdrop-filter: blur(10px);
      transition: var(--transition);

      @include bp(1080px) {
        padding: 0 40px;
      }
      @include bp(768px) {
        padding: 0 25px;
      }

      // hide on scroll down / compact on scroll up (no-preference only)
      @media (prefers-reduced-motion: no-preference) {
        &.scrolled-up {
          height: var(--nav-scroll-height);
          transform: translateY(0);
          box-shadow: 0 10px 30px -10px var(--navy-shadow);
        }
        &.scrolled-down {
          height: var(--nav-scroll-height);
          transform: translateY(calc(var(--nav-scroll-height) * -1));
          box-shadow: 0 10px 30px -10px var(--navy-shadow);
        }
      }
    }

    .nav {
      @include flex-between;
      position: relative;
      width: 100%;
      color: var(--lightest-slate);
      font-family: var(--font-mono);
      counter-reset: item 0;
      z-index: 12;

      .logo {
        @include flex-center;

        a {
          color: var(--green);
          width: 42px;
          height: 42px;
          position: relative;
          z-index: 1;

          .hex-container {
            position: absolute;
            top: 0;
            left: 0;
            z-index: -1;
            @media (prefers-reduced-motion: no-preference) {
              transition: var(--transition);
            }
          }

          .logo-container {
            position: relative;
            z-index: 1;
            svg {
              fill: none;
              user-select: none;
              polygon {
                fill: var(--navy);
              }
            }
          }

          &:hover,
          &:focus {
            outline: 0;
            transform: translate(-4px, -4px);
            .hex-container {
              transform: translate(4px, 3px);
            }
          }
        }
      }
    }

    .links {
      display: flex;
      align-items: center;

      @include bp(768px) {
        display: none;
      }

      ol {
        @include flex-between;
        padding: 0;
        margin: 0;
        list-style: none;

        li {
          margin: 0 5px;
          position: relative;
          counter-increment: item 1;
          font-size: var(--fz-xs);

          a {
            padding: 10px;

            &::before {
              content: '0' counter(item) '.';
              margin-right: 5px;
              color: var(--green);
              font-size: var(--fz-xxs);
              text-align: right;
            }
          }
        }
      }

      .resume-button {
        @include small-button;
        margin-left: 15px;
        font-size: var(--fz-xs);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly scroll = inject(ScrollDirectionService);

  readonly navLinks = config.navLinks;
  readonly resumeUrl = config.resumeUrl;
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
