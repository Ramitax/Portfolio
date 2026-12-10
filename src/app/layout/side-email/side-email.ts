import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { config } from '../../config';

/**
 * Fixed right rail with vertical email link (port of side.js + email.js).
 */
@Component({
  selector: 'app-side-email',
  imports: [],
  templateUrl: 'side-email.html',
  styleUrl: 'side-email.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideEmail {
  readonly email = config.email;
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 2000); // loaderDelay on home
  }
}
