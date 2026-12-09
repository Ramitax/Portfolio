import { ChangeDetectionStrategy, Component } from '@angular/core';
import { config } from '../../../config';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/**
 * Contact CTA (port of contact.js).
 */
@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  template: `
    <section id="contact" appReveal>
      <h2 class="numbered-heading overline">What's Next?</h2>

      <h2 class="title">Get In Touch</h2>

      <p>
        Although I'm not currently looking for any new opportunities, my inbox is always open.
        Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>

      <a class="email-link" [href]="'mailto:' + email">Say Hello</a>
    </section>
  `,
  styles: `
    @use 'styles/mixins' as *;

    section {
      max-width: 600px;
      margin: 0 auto 100px;
      text-align: center;

      @media (max-width: 768px) {
        margin: 0 auto 50px;
      }
    }

    .overline {
      display: block;
      margin-bottom: 20px;
      color: var(--green);
      font-family: var(--font-mono);
      font-size: var(--fz-md);
      font-weight: 400;

      &::before {
        bottom: 0;
        font-size: var(--fz-sm);
      }

      &::after {
        display: none;
      }
    }

    .title {
      font-size: clamp(40px, 5vw, 60px);
    }

    p {
      max-width: 100%;
    }

    .email-link {
      @include big-button;
      margin: 50px auto 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  readonly email = config.email;
}
