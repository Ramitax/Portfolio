import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { config } from '../../config';
import { IconCodepen, IconGitHub, IconInstagram, IconLinkedin, IconTwitter } from '../../shared/icons/feather-icons';

/**
 * Fixed left rail with social links (port of side.js + social.js).
 */
@Component({
  selector: 'app-side-social',
  imports: [IconGitHub, IconInstagram, IconTwitter, IconLinkedin, IconCodepen],
  templateUrl: 'side-social.html',
  styleUrl: 'side-social.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideSocial {
  readonly socials = config.socialMedia;
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 2000); // loaderDelay on home
  }
}
