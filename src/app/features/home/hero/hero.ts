import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { config } from '../../../config';

/**
 * Hero: intro stagger (port of hero.js). Content is placeholder data from
 * config until the user personalizes it.
 */
@Component({
  selector: 'app-hero',
  imports: [],
  template: `
    <section class="hero">
      @for (item of items; track item.index; let i = $index) {
        <div class="fadeup" [class.mounted]="mounted()" [style.--delay]="(i + 1) * 100 + 'ms'">
          @switch (item.index) {
            @case (1) { <h1>Hi, my name is</h1> }
            @case (2) { <h2 class="big-heading">{{ name }}.</h2> }
            @case (3) { <h3 class="big-heading">I build things for the web.</h3> }
            @case (4) {
              <p>
                I'm a software engineer specializing in building (and occasionally designing)
                exceptional digital experiences. Currently, I'm focused on building accessible,
                human-centered products at <a href="https://upstatement.com/" target="_blank" rel="noreferrer">Upstatement</a>.
              </p>
            }
            @case (5) {
              <a class="email-link" href="https://www.newline.co/courses/build-a-spotify-connected-app" target="_blank" rel="noreferrer">
                Check out my course!
              </a>
            }
          }
        </div>
      }
    </section>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .hero {
      @include flex-center;
      flex-direction: column;
      align-items: flex-start;
      min-height: 100vh;
      height: 100vh;
      padding: 0;

      @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
        height: auto;
        padding-top: var(--nav-height);
      }

      h1 {
        margin: 0 0 30px 4px;
        color: var(--green);
        font-family: var(--font-mono);
        font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
        font-weight: 400;

        @media (max-width: 480px) {
          margin: 0 0 20px 2px;
        }
      }

      h2 {
        margin: 0 0 10px;
        font-size: 80px;
        line-height: 1.1;

        @media (max-width: 480px) {
          font-size: 45px;
        }
      }

      h3 {
        margin: 5px 0 10px;
        font-size: 70px;
        line-height: 0.9;
        color: var(--slate);

        @media (max-width: 480px) {
          font-size: 40px;
        }
      }

      p {
        margin: 20px 0 0;
        max-width: 540px;
      }

      .email-link {
        @include big-button;
        margin-top: 50px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  readonly name = config.siteTitle.split(' ')[0];
  readonly items = [1, 2, 3, 4, 5].map((index) => ({ index }));
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 1000); // navDelay
  }
}
