import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/directives/reveal.directive';

/**
 * 404 page (port of 404.js): fadeup entrance with navDelay.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, RevealDirective],
  template: `
    <main class="container fill-height">
      <div class="fadeup" [class.mounted]="mounted()">
        <h1 class="title">404</h1>
        <p class="subtitle">Page Not Found</p>
        <a class="home-button" routerLink="/">Go Home</a>
      </div>
    </main>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .container {
      text-align: center;
    }

    .title {
      color: var(--green);
      font-family: var(--font-mono);
      font-size: clamp(var(--fz-sm), 5vw, var(--fz-lg));
      font-weight: 400;
      margin-bottom: 20px;
    }

    .subtitle {
      font-size: clamp(40px, 8vw, 80px);
      color: var(--lightest-slate);
      font-weight: 600;
      margin: 0 0 40px;
    }

    .home-button {
      @include big-button;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 1000); // navDelay
  }
}
