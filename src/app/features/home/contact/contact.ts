import { ChangeDetectionStrategy, Component } from '@angular/core';
import { config } from '../../../config';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/**
 * Contact CTA (port of contact.js).
 */
@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  templateUrl: 'contact.html',
  styleUrl: 'contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  readonly email = config.email;
}
