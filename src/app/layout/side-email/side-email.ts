import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { config } from '../../config';

/**
 * Fixed right rail with vertical email link (port of side.js + email.js).
 */
@Component({
  selector: 'app-side-email',
  imports: [],
  template: `
    <div class="side" [class.mounted]="mounted()">
      <div class="wrapper fade">
        <a [href]="'mailto:' + email">{{ email }}</a>
      </div>
    </div>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .side {
      width: 40px;
      position: fixed;
      bottom: 0;
      right: 40px;
      z-index: 10;
      color: var(--light-slate);

      @include bp(1080px) {
        right: 20px;
      }
      @include bp(768px) {
        display: none;
      }
    }

    .wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;

      &::after {
        content: '';
        display: block;
        width: 1px;
        height: 90px;
        margin: 0 auto;
        background-color: var(--light-slate);
      }

      a {
        margin: 20px auto;
        padding: 10px;
        font-family: var(--font-mono);
        font-size: var(--fz-xxs);
        line-height: var(--fz-lg);
        letter-spacing: 0.1em;
        writing-mode: vertical-rl;

        &:hover,
        &:focus {
          transform: translateY(-3px);
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideEmail {
  readonly email = config.email;
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 2000); // loaderDelay on home
  }
}
