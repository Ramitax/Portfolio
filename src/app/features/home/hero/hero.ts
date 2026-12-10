import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { config } from '../../../config';

/**
 * Hero: intro stagger (port of hero.js). Content is placeholder data from
 * config until the user personalizes it.
 */
@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: 'hero.html',
  styleUrl: 'hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  readonly urls = config.urls;
  readonly name = config.siteTitle.split(' ')[0];
  readonly items = [1, 2, 3, 4, 5].map((index) => ({ index }));
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 1000); // navDelay
  }
}
