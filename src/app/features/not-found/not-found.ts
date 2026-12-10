import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * 404 page (port of 404.js): fadeup entrance with navDelay.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: 'not-found.html',
  styleUrl: 'not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 1000); // navDelay
  }
}
