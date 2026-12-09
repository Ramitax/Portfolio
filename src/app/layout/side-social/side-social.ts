import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { config } from '../../config';
import { IconCodepen, IconGitHub, IconInstagram, IconLinkedin, IconTwitter } from '../../shared/icons/feather-icons';

/**
 * Fixed left rail with social links (port of side.js + social.js).
 */
@Component({
  selector: 'app-side-social',
  imports: [IconGitHub, IconInstagram, IconTwitter, IconLinkedin, IconCodepen],
  template: `
    <div class="side" [class.mounted]="mounted()">
      <ul class="fade">
        @for (social of socials; track social.url) {
          <li>
            <a [href]="social.url" [attr.aria-label]="social.name" target="_blank" rel="noreferrer">
              @switch (social.name) {
                @case ('GitHub') { <svg app-icon-github aria-hidden="true"></svg> }
                @case ('Instagram') { <svg app-icon-instagram aria-hidden="true"></svg> }
                @case ('Twitter') { <svg app-icon-twitter aria-hidden="true"></svg> }
                @case ('Linkedin') { <svg app-icon-linkedin aria-hidden="true"></svg> }
                @case ('Codepen') { <svg app-icon-codepen aria-hidden="true"></svg> }
                @default { <svg app-icon-github aria-hidden="true"></svg> }
              }
            </a>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .side {
      width: 40px;
      position: fixed;
      bottom: 0;
      left: 40px;
      z-index: 10;
      color: var(--light-slate);

      @include bp(1080px) {
        left: 20px;
      }
      @include bp(768px) {
        display: none;
      }
    }

    ul {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 0;
      padding: 0;
      list-style: none;

      &::after {
        content: '';
        display: block;
        width: 1px;
        height: 90px;
        margin: 0 auto;
        background-color: var(--light-slate);
      }

      li {
        &:last-of-type {
          margin-bottom: 20px;
        }

        a {
          padding: 10px;

          &:hover,
          &:focus {
            transform: translateY(-3px);
          }

          svg {
            width: 20px;
            height: 20px;
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideSocial {
  readonly socials = config.socialMedia;
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 2000); // loaderDelay on home
  }
}
